import { getComposedColorParts, isComposedColor } from './color/composeColor';

/** Metadata of a variable an import can change next to its values */
export type VariableDetailT = 'description' | 'scopes' | 'codeSyntax';

export interface VariableChangeI {
  variable: Variable;
  /** Created by this import */
  isNew: boolean;
  /** A token that could not be imported; its error says why */
  isSkipped: boolean;
  /** Value of a mode before the import and what the import wrote, by mode id */
  values: Map<string, { before: unknown; after: unknown }>;
  details: Set<VariableDetailT>;
}

export interface CollectionChangeI {
  collection: VariableCollection;
  isNew: boolean;
  /** The placeholder mode of a fresh collection that got its real name */
  renamedMode?: { from: string; to: string };
  addedModes: string[];
  /** Every variable a token matched, changed or not, by variable id */
  variables: Map<string, VariableChangeI>;
}

// Figma stores numbers as 32-bit floats, so 0.1 comes back as 0.10000000149
const NUMBER_TOLERANCE = 1e-5;
// Most color formats hold 8 bits per channel. A color that differs by less
// than half a step is the same color, rounded by its export
const CHANNEL_TOLERANCE = 0.5 / 255 + 1e-6;

const isSameNumber = (a: number, b: number) =>
  Math.abs(a - b) <= NUMBER_TOLERANCE * Math.max(1, Math.abs(a));

const isObject = (value: any): value is Record<string, any> =>
  typeof value === 'object' && value !== null;

const isRGB = (value: any) => isObject(value) && typeof value.r === 'number';

/** Whether writing `after` over `before` leaves a variable as it was */
export const isSameValue = (before: any, after: any): boolean => {
  if (typeof before === 'number' && typeof after === 'number') {
    return isSameNumber(before, after);
  }

  if (!isObject(before) || !isObject(after)) return before === after;

  if (isComposedColor(before) || isComposedColor(after)) {
    if (!isComposedColor(before) || !isComposedColor(after)) return false;

    // Figma has returned these in two shapes
    const from = getComposedColorParts(before);
    const to = getComposedColorParts(after);
    return (
      isSameValue(from.baseColor, to.baseColor) &&
      isSameValue(from.opacity, to.opacity)
    );
  }

  if (isRGB(before) && isRGB(after)) {
    return ['r', 'g', 'b', 'a'].every(
      (channel) =>
        Math.abs((before[channel] ?? 1) - (after[channel] ?? 1)) <=
        CHANNEL_TOLERANCE
    );
  }

  // An alias, or an easing: a preset may come with its curve attached, which
  // the import leaves out
  if (before.type !== after.type) return false;
  if (before.type === 'VARIABLE_ALIAS') return before.id === after.id;

  return Object.keys(after).every((key) =>
    isSameValue(before[key], after[key])
  );
};

export const isVariableChanged = (change: VariableChangeI) =>
  change.details.size > 0 ||
  [...change.values.values()].some(
    ({ before, after }) => !isSameValue(before, after)
  );

/**
 * What an import does, noted while it runs. The import counts the variables
 * it really changed with it, and the preview lists them.
 */
export class ImportChanges {
  readonly collections = new Map<string, CollectionChangeI>();

  collection(collection: VariableCollection, isNew = false) {
    let change = this.collections.get(collection.id);
    if (!change) {
      change = { collection, isNew, addedModes: [], variables: new Map() };
      this.collections.set(collection.id, change);
    }
    return change;
  }

  variable(
    collection: VariableCollection,
    variable: Variable,
    isNew = false
  ): VariableChangeI {
    const { variables } = this.collection(collection);
    let change = variables.get(variable.id);
    if (!change) {
      change = {
        variable,
        isNew,
        isSkipped: false,
        values: new Map(),
        details: new Set(),
      };
      variables.set(variable.id, change);
    }
    return change;
  }

  /** Notes a written value. A mode written twice keeps its first `before` */
  value(
    collection: VariableCollection,
    variable: Variable,
    modeId: string,
    before: unknown,
    after: unknown
  ) {
    const { values } = this.variable(collection, variable);
    values.set(modeId, {
      before: values.has(modeId) ? values.get(modeId).before : before,
      after,
    });
  }

  /** Existing variables that ended up different, each counted once */
  countUpdated() {
    const updated = new Set<string>();
    this.collections.forEach(({ variables }) => {
      variables.forEach((change, id) => {
        if (!change.isNew && isVariableChanged(change)) updated.add(id);
      });
    });
    return updated.size;
  }
}
