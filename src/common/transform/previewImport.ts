import type { IResolver } from '@common/resolver';
import { getComposedColorParts, isComposedColor } from './color/composeColor';
import {
  CollectionChangeI,
  ImportChanges,
  isSameValue,
  isVariableChanged,
  VariableChangeI,
} from './importChanges';
import { makeDuration, normalizeEasing } from './motion';
import { ImportVariablesApiI, tokensToVariables } from './tokensToVariables';

const isAlias = (value: any): value is VariableAlias =>
  value?.type === 'VARIABLE_ALIAS';

const describeValue = (value: any) =>
  Array.isArray(value) ? 'array' : typeof value;

// Figma rejects these too, e.g. the object of a typography token for a
// string variable. The import then reports the token as an error
const assertValueFits = (type: VariableResolvedDataType, value: any) => {
  if (isAlias(value)) return;

  const expected: Partial<Record<VariableResolvedDataType, string>> = {
    BOOLEAN: 'boolean',
    FLOAT: 'number',
    STRING: 'string',
    TIMING: 'number',
    COLOR: 'object',
    EASING: 'object',
  };
  const isInvalid = typeof value === 'number' && !Number.isFinite(value);

  if (isInvalid || (expected[type] && typeof value !== expected[type])) {
    throw new Error(
      `Expected ${expected[type]}, received ${
        isInvalid ? String(value) : describeValue(value)
      }`
    );
  }
};

/**
 * A copy of the file's variables in memory, with the part of
 * `figma.variables` an import uses. Nothing written to it reaches the file.
 */
const createSandbox = async (resolver: IResolver) => {
  const originalCollections = await resolver.getLocalVariableCollections();
  const originalVariables = await resolver.getLocalVariables();
  let nextId = 1;

  const copyCollection = (source: {
    id: string;
    name: string;
    modes: { modeId: string; name: string }[];
    defaultModeId: string;
    variableIds: string[];
    isExtension?: boolean;
  }) => {
    const modes = source.modes.map(({ modeId, name }) => ({ modeId, name }));

    return {
      id: source.id,
      name: source.name,
      modes,
      defaultModeId: source.defaultModeId,
      variableIds: [...(source.variableIds ?? [])],
      isExtension: source.isExtension === true,
      renameMode(modeId: string, name: string) {
        modes.find((mode) => mode.modeId === modeId).name = name;
      },
      addMode(name: string) {
        const modeId = `preview-mode:${nextId++}`;
        modes.push({ modeId, name });
        return modeId;
      },
    } as unknown as VariableCollection;
  };

  const copyVariable = (
    source: Pick<Variable, 'id' | 'name' | 'variableCollectionId'> &
      Partial<Variable>
  ) => {
    const codeSyntax = { ...source.codeSyntax };
    const valuesByMode = { ...source.valuesByMode };

    // Read one by one: the properties of Figma's objects are getters, which
    // a spread doesn't copy
    return {
      id: source.id,
      name: source.name,
      variableCollectionId: source.variableCollectionId,
      resolvedType: source.resolvedType,
      description: source.description ?? '',
      scopes: [...(source.scopes ?? [])],
      codeSyntax,
      valuesByMode,
      setValueForMode(modeId: string, value: VariableValue) {
        assertValueFits(source.resolvedType, value);
        valuesByMode[modeId] = value;
      },
      setVariableCodeSyntax(platform: CodeSyntaxPlatform, value: string) {
        codeSyntax[platform] = value;
      },
      removeVariableCodeSyntax(platform: CodeSyntaxPlatform) {
        delete codeSyntax[platform];
      },
    } as unknown as Variable;
  };

  const collections = originalCollections.map(copyCollection);
  const variables = originalVariables.map(copyVariable);

  const api: ImportVariablesApiI = {
    getVariableCollectionByIdAsync: async (id) =>
      collections.find((collection) => collection.id === id) ?? null,
    createVariableCollection: (name) => {
      const modeId = `preview-mode:${nextId++}`;
      const collection = copyCollection({
        id: `preview-collection:${nextId++}`,
        name,
        modes: [{ modeId, name: 'Mode 1' }],
        defaultModeId: modeId,
        variableIds: [],
      });
      collections.push(collection);
      return collection;
    },
    createVariable: (name, collection, resolvedType) => {
      const variable = copyVariable({
        id: `preview-variable:${nextId++}`,
        name,
        variableCollectionId: collection.id,
        resolvedType,
      });
      collection.variableIds.push(variable.id);
      variables.push(variable);
      return variable;
    },
  };

  // By id: a design system can hold thousands of variables
  const originals = new Map(
    originalVariables.map((variable) => [variable.id, variable])
  );

  const sandboxResolver = {
    getLocalVariableCollections: async () => [...collections],
    getLocalVariables: async () => [...variables],
    ...(resolver.getValuesByModeForCollection && {
      // Figma answers for its own objects, not for the copies
      getValuesByModeForCollection: async (
        variable: Variable,
        collection: VariableCollection
      ) =>
        resolver.getValuesByModeForCollection(
          originals.get(variable.id),
          originalCollections.find(({ id }) => id === collection.id)
        ),
    }),
  } as unknown as IResolver;

  return { api, sandboxResolver, variables };
};

const toHexChannel = (channel: number) =>
  Math.round(channel * 255)
    .toString(16)
    .padStart(2, '0');

const formatNumber = (value: number) => String(Number(value.toFixed(4)));

/**
 * What importing the tokens would do, without touching the file. It runs the
 * real import on a copy of the variables, so both always agree. Only what
 * Figma itself refuses, such as more modes than the plan allows, shows up
 * just in the import.
 */
export const previewImport = async (
  tokensData: any | any[],
  resolver: IResolver
): Promise<ImportPreviewI> => {
  const { api, sandboxResolver, variables } = await createSandbox(resolver);
  const changes = new ImportChanges();
  const result = await tokensToVariables(tokensData, sandboxResolver, {
    api,
    changes,
  });

  if (!result.success) {
    throw new Error(result.message);
  }

  const variableNames = new Map(variables.map(({ id, name }) => [id, name]));

  const getAliasName = async (id: string) => {
    if (!variableNames.has(id)) {
      // e.g. a library variable
      const variable = await resolver.getVariableById(id).catch(() => null);
      variableNames.set(id, variable?.name ?? 'missing variable');
    }
    return variableNames.get(id);
  };

  const formatValue = async (
    value: any,
    type: VariableResolvedDataType
  ): Promise<ImportPreviewValueI> => {
    if (value === undefined || value === null) return { text: 'no value' };

    if (isAlias(value)) return { text: `{${await getAliasName(value.id)}}` };

    if (isComposedColor(value)) {
      const { baseColor, opacity } = getComposedColorParts(value);
      const base = await formatValue(baseColor, type);
      const alpha = isAlias(opacity)
        ? (await formatValue(opacity, 'FLOAT')).text
        : `${formatNumber(opacity)}%`;
      return { text: `${base.text} · ${alpha}` };
    }

    if (type === 'COLOR' && typeof value.r === 'number') {
      const { r, g, b, a = 1 } = value;
      const hex = `#${[r, g, b].map(toHexChannel).join('')}`;
      return {
        text: a < 1 ? `${hex} · ${Number((a * 100).toFixed(1))}%` : hex,
        color: `${hex}${toHexChannel(a)}`,
      };
    }

    if (type === 'TIMING' && typeof value === 'number') {
      return { text: String(makeDuration(value, false)) };
    }

    if (type === 'EASING') {
      const easing = normalizeEasing(value, false).value;
      return {
        text: Array.isArray(easing)
          ? `cubic-bezier(${easing.join(', ')})`
          : easing,
      };
    }

    return {
      text: typeof value === 'number' ? formatNumber(value) : String(value),
    };
  };

  const formatVariable = async (
    { collection }: CollectionChangeI,
    { variable, isNew, values, details }: VariableChangeI
  ): Promise<ImportPreviewVariableI> => {
    const changedModes = collection.modes.filter(({ modeId }) => {
      const value = values.get(modeId);
      return value && (isNew || !isSameValue(value.before, value.after));
    });

    return {
      name: variable.name,
      values: await Promise.all(
        changedModes.map(async ({ modeId, name }) => {
          const { before, after } = values.get(modeId);
          return {
            // A single mode needs no label
            ...(collection.modes.length > 1 && { mode: name }),
            ...(!isNew && {
              before: await formatValue(before, variable.resolvedType),
            }),
            after: await formatValue(after, variable.resolvedType),
          };
        })
      ),
      details: isNew ? [] : [...details],
    };
  };

  const collections = await Promise.all(
    [...changes.collections.values()].map(
      async (change): Promise<ImportPreviewCollectionI> => {
        const { collection, isNew, renamedMode, addedModes } = change;
        const matched = [...change.variables.values()];
        const imported = matched.filter(({ isSkipped }) => !isSkipped);
        const added = imported.filter((variable) => variable.isNew);
        const changed = imported.filter(
          (variable) => !variable.isNew && isVariableChanged(variable)
        );

        return {
          name: collection.name,
          isNew,
          ...(renamedMode && { renamedMode }),
          // A new collection lists its modes with its variables
          addedModes: isNew ? [] : addedModes,
          added: await Promise.all(
            added.map((variable) => formatVariable(change, variable))
          ),
          changed: await Promise.all(
            changed.map((variable) => formatVariable(change, variable))
          ),
          unchangedCount: imported.length - added.length - changed.length,
          // The variables of an extended collection belong to its root
          notInFile: collection.isExtension
            ? []
            : variables
                .filter(
                  ({ id, variableCollectionId }) =>
                    variableCollectionId === collection.id &&
                    !change.variables.has(id)
                )
                .map(({ name }) => name),
        };
      }
    )
  );

  return { collections, issues: result.errors };
};

/** Whether importing would leave the file as it is */
export const isEmptyPreview = ({ collections }: ImportPreviewI) =>
  collections.every(
    ({ isNew, renamedMode, addedModes, added, changed }) =>
      !isNew &&
      !renamedMode &&
      addedModes.length === 0 &&
      added.length === 0 &&
      changed.length === 0
  );
