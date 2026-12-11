import type { WarningKind } from './warningKinds';

export interface IResolver {
  getLocalEffectStyles(): Promise<EffectStyle[]>;
  getLocalVariableCollections(): Promise<VariableCollection[]>;
  getLocalVariables(): Promise<Variable[]>;
  getLocalGridStyles(): Promise<GridStyle[]>;
  getLocalTextStyles(): Promise<TextStyle[]>;
  getLocalPaintStyles(): Promise<PaintStyle[]>;
  getVariableById(variableId: string): Promise<Variable | null>;
  getVariableCollectionById(id: string): Promise<VariableCollection | null>;
  /**
   * Values by mode of `variable` as seen from the extended collection
   * `collection`, with its overrides applied, keyed by the extension's mode
   * ids. When the source can tell (the Plugin API), the export uses it instead
   * of resolving the overrides of the extension chain itself.
   */
  getValuesByModeForCollection?(
    variable: Variable,
    collection: VariableCollection
  ): Promise<Variable['valuesByMode']>;
  /**
   * Receives the warnings of the export (skipped variables and styles,
   * aliases to missing variables, …). Without it they go to `console.warn`.
   * `kind` names what the warning is about, without the file's names.
   */
  warn?(message: string, kind?: WarningKind): void;
}
