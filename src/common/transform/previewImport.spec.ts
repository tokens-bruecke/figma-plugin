import { afterEach, describe, expect, test, vi } from 'vitest';
import { getTokens } from '@common/export';
import type { IResolver } from '@common/resolver';
import { defaultConfig } from '@cli/defaults';
import { isEmptyPreview, previewImport } from './previewImport';
import { splitTokensIntoFiles } from './splitTokensIntoFiles';

const alias = (id: string) => ({ type: 'VARIABLE_ALIAS', id });

/** Like Figma, which stores numbers as 32-bit floats */
const float = (value: number) => Math.fround(value);

const color = (r: number, g: number, b: number, a = 1) => ({
  r: float(r),
  g: float(g),
  b: float(b),
  a: float(a),
});

const createFile = () => {
  const collections: any[] = [
    {
      id: 'C:core',
      name: '1. Core',
      modes: [{ modeId: 'core', name: 'Value' }],
      defaultModeId: 'core',
      variableIds: [],
    },
    {
      id: 'C:theme',
      name: 'Theme',
      modes: [
        { modeId: 'light', name: 'Light' },
        { modeId: 'dark', name: 'Dark' },
      ],
      defaultModeId: 'light',
      variableIds: [],
    },
  ];
  const variables: any[] = [];

  const add = (
    collection: any,
    name: string,
    resolvedType: string,
    valuesByMode: Record<string, unknown>,
    scopes = ['ALL_SCOPES']
  ) => {
    const variable = {
      id: `V:${name}`,
      name,
      variableCollectionId: collection.id,
      resolvedType,
      description: '',
      scopes,
      codeSyntax: {},
      valuesByMode,
      setValueForMode: () => {
        throw new Error('The preview wrote to the file');
      },
    };
    variables.push(variable);
    collection.variableIds.push(variable.id);
    return variable;
  };

  const [core, theme] = collections;
  add(core, 'blue', 'COLOR', { core: color(0.05, 0.6, 1) });
  add(core, 'shade', 'COLOR', { core: color(0.1, 0.2, 0.3, 0.4) });
  add(core, 'size', 'FLOAT', { core: float(1.3) }, ['GAP']);
  add(core, 'half', 'FLOAT', { core: 50 }, ['COLOR_OPACITY']);
  add(core, 'name', 'STRING', { core: 'Inter' });
  add(core, 'flag', 'BOOLEAN', { core: true });
  add(core, 'fast', 'TIMING', { core: float(0.3) }, []);
  add(core, 'curve', 'EASING', { core: { type: 'EASE_IN' } }, []);
  add(theme, 'bg', 'COLOR', {
    light: alias('V:blue'),
    dark: color(0, 0, 0),
  });
  add(theme, 'veil', 'COLOR', {
    light: { color: alias('V:blue'), opacity: 50 },
    dark: { color: alias('V:blue'), opacity: alias('V:half') },
  });

  const resolver = {
    getLocalVariableCollections: async () => collections,
    getLocalVariables: async () => variables,
    getVariableCollectionById: async (id: string) =>
      collections.find((collection) => collection.id === id) ?? null,
    getVariableById: async (id: string) =>
      variables.find((variable) => variable.id === id) ?? null,
    getLocalEffectStyles: async () => [],
    getLocalGridStyles: async () => [],
    getLocalTextStyles: async () => [],
    getLocalPaintStyles: async () => [],
    warn: () => {},
  } as unknown as IResolver;

  return { collections, variables, resolver };
};

const collectionOf = (preview: ImportPreviewI, name: string) =>
  preview.collections.find((collection) => collection.name === name);

describe('previewImport', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test.each([
    'hex',
    'rgba-object',
    'rgba-css',
    'srgb-dtcg',
    'hsl-dtcg',
    'oklch-dtcg',
  ] as colorModeType[])(
    'finds nothing to change in an export of the same file (%s)',
    async (colorMode) => {
      const { resolver } = createFile();
      const tokens = await getTokens(resolver, {
        ...defaultConfig,
        colorMode,
        useDTCG: true,
        includeScopes: true,
        includeFigmaMetaData: true,
      });

      const preview = await previewImport(tokens, resolver);

      expect(preview.issues).toEqual([]);
      expect(preview.collections.flatMap(({ changed }) => changed)).toEqual([]);
      expect(isEmptyPreview(preview)).toBe(true);
      expect(
        preview.collections.map((c) => [c.name, c.unchangedCount])
      ).toEqual([
        ['1. Core', 8],
        ['Theme', 2],
      ]);
    }
  );

  test('finds nothing to change in the files of a split export', async () => {
    const { resolver } = createFile();
    const split = { splitByCollection: true, splitByMode: true };
    const tokens = await getTokens(resolver, { ...defaultConfig, ...split });
    const files = splitTokensIntoFiles(tokens, split, '');

    const preview = await previewImport(
      files.map((file) => JSON.parse(file.content)),
      resolver
    );

    expect(files.length).toBeGreaterThan(2);
    expect(preview.issues).toEqual([]);
    expect(isEmptyPreview(preview)).toBe(true);
    // One entry per collection, not per file
    expect(preview.collections).toHaveLength(2);
  });

  test('lists added, changed, unchanged and missing variables', async () => {
    const { resolver } = createFile();

    const preview = await previewImport(
      {
        '1- Core': {
          blue: { $type: 'color', $value: '#ff0000' },
          size: { $type: 'dimension', $value: { value: 1.3, unit: 'px' } },
          red: { $type: 'color', $value: '#ff000080' },
        },
      },
      resolver
    );

    expect(preview.issues).toEqual([]);
    expect(preview.collections).toEqual([
      {
        name: '1. Core',
        isNew: false,
        addedModes: [],
        added: [
          {
            name: 'red',
            values: [
              { after: { text: '#ff0000 · 50.2%', color: '#ff000080' } },
            ],
            details: [],
          },
        ],
        changed: [
          {
            name: 'blue',
            values: [
              {
                before: { text: '#0d99ff', color: '#0d99ffff' },
                after: { text: '#ff0000', color: '#ff0000ff' },
              },
            ],
            details: [],
          },
        ],
        unchangedCount: 1,
        notInFile: ['shade', 'half', 'name', 'flag', 'fast', 'curve'],
      },
    ]);
  });

  test('shows only the modes that change, with their names', async () => {
    const { resolver } = createFile();

    const preview = await previewImport(
      {
        Theme: {
          bg: {
            $type: 'color',
            $value: '#111111',
            $description: 'Page background',
            $extensions: {
              mode: { Dark: '#111111', Light: '{1- Core.blue}' },
            },
          },
        },
      },
      resolver
    );

    // The alias points at a collection the file doesn't hold, but Figma does
    expect(preview.issues).toEqual([]);
    expect(collectionOf(preview, 'Theme').changed).toEqual([
      {
        name: 'bg',
        values: [
          {
            mode: 'Dark',
            before: { text: '#000000', color: '#000000ff' },
            after: { text: '#111111', color: '#111111ff' },
          },
        ],
        details: ['description'],
      },
    ]);
  });

  test('describes aliases, opacity and motion values', async () => {
    const { resolver } = createFile();

    const preview = await previewImport(
      {
        New: {
          link: { $type: 'color', $value: '{1- Core.blue}' },
          later: { $type: 'color', $value: '{Other.pink}' },
          veil: {
            $type: 'color',
            $value: { components: '{1- Core.blue}', alpha: 0.25 },
          },
          slow: { $type: 'duration', $value: { value: 450, unit: 'ms' } },
          move: { $type: 'cubicBezier', $value: [0.1, 0.2, 0.3, 0.9] },
          on: { $type: 'boolean', $value: false },
        },
        Other: { pink: { $type: 'color', $value: '#ff00ff' } },
      },
      resolver
    );

    const added = collectionOf(preview, 'New');
    expect(added.isNew).toBe(true);
    expect(added.added.map((v) => [v.name, v.values[0].after.text])).toEqual([
      ['link', '{blue}'],
      ['later', '{pink}'],
      ['veil', '{blue} · 25%'],
      ['slow', '450ms'],
      ['move', 'cubic-bezier(0.1, 0.2, 0.3, 0.9)'],
      ['on', 'false'],
    ]);
  });

  test('announces new modes and the renamed placeholder mode', async () => {
    const { resolver, collections } = createFile();
    collections[0].modes[0].name = 'Mode 1';
    const mode = (value: number) => ({
      $type: 'number',
      $value: value,
      $extensions: { mode: { Compact: value, Wide: value } },
    });

    const preview = await previewImport(
      { '1- Core': { size: mode(4) }, Theme: { size: mode(4) } },
      resolver
    );

    expect(preview.collections[0]).toMatchObject({
      renamedMode: { from: 'Mode 1', to: 'Compact' },
      addedModes: ['Wide'],
    });
    expect(preview.collections[1]).toMatchObject({
      addedModes: ['Compact', 'Wide'],
    });
    // The file itself keeps its modes
    expect(collections[0].modes).toEqual([{ modeId: 'core', name: 'Mode 1' }]);
    expect(collections[1].modes).toHaveLength(2);
  });

  test('lists tokens it skips as issues, not as missing variables', async () => {
    const { resolver } = createFile();

    const preview = await previewImport(
      {
        Theme: {
          bg: { $type: 'dimension', $value: '4px' },
          veil: { $type: 'color', $value: '{Nowhere.blue}' },
          heading: { $type: 'typography', $value: { fontSize: '18px' } },
        },
      },
      resolver
    );

    expect(preview.issues).toEqual([
      expect.stringMatching(/^Variable "bg" is COLOR in Figma/),
      expect.stringMatching(/^Failed to set value for variable "heading"/),
      expect.stringMatching(/^Alias reference not found for "Theme\/veil"/),
    ]);
    expect(collectionOf(preview, 'Theme').notInFile).toEqual([]);
    expect(collectionOf(preview, 'Theme').changed).toEqual([]);
  });

  test('compares an extended collection with the values it inherits', async () => {
    const { resolver, collections } = createFile();
    collections.push({
      id: 'C:brand',
      name: 'Brand B',
      isExtension: true,
      modes: [
        { modeId: 'b:light', name: 'Light' },
        { modeId: 'b:dark', name: 'Dark' },
      ],
      defaultModeId: 'b:light',
      variableIds: ['V:bg'],
    });
    resolver.getValuesByModeForCollection = async () => ({
      'b:light': color(1, 1, 1),
      'b:dark': color(0, 0, 0),
    });

    const preview = await previewImport(
      {
        'Brand B': {
          bg: {
            $type: 'color',
            $value: '#ffffff',
            $extensions: { mode: { Light: '#ffffff', Dark: '#222222' } },
          },
        },
      },
      resolver
    );

    expect(preview.issues).toEqual([]);
    expect(collectionOf(preview, 'Brand B')).toMatchObject({
      changed: [
        {
          name: 'bg',
          values: [{ mode: 'Dark', before: { text: '#000000' } }],
        },
      ],
      notInFile: [],
    });
  });

  test('never touches Figma', async () => {
    const figmaApi = new Proxy(
      {},
      {
        get: () => {
          throw new Error('The preview used figma');
        },
      }
    );
    vi.stubGlobal('figma', { variables: figmaApi });
    const { resolver, variables, collections } = createFile();
    const before = JSON.stringify({ variables, collections });

    const preview = await previewImport(
      {
        '1- Core': {
          blue: { $type: 'color', $value: '#ff0000', $description: 'New' },
        },
        Extra: { gap: { $type: 'number', $value: 4 } },
      },
      resolver
    ).catch((error) => error);

    expect(preview).not.toBeInstanceOf(Error);
    expect(JSON.stringify({ variables, collections })).toBe(before);
  });
});
