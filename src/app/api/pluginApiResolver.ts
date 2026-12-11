import { IResolver } from '@common/resolver';
import type { WarningKind } from '@common/warningKinds';

export class PluginAPIResolver implements IResolver {
  /**
   * @param onWarning receives the warnings of the export, so the UI can show
   * them. They are logged to the console either way.
   */
  constructor(
    private readonly onWarning?: (message: string, kind?: WarningKind) => void
  ) {}

  warn(message: string, kind?: WarningKind) {
    console.warn(message);
    this.onWarning?.(message, kind);
  }

  async getLocalEffectStyles(): Promise<EffectStyle[]> {
    return figma.getLocalEffectStylesAsync();
  }

  async getLocalVariableCollections(): Promise<VariableCollection[]> {
    return figma.variables.getLocalVariableCollectionsAsync();
  }

  async getLocalVariables(): Promise<Variable[]> {
    return figma.variables.getLocalVariablesAsync();
  }

  async getLocalGridStyles(): Promise<GridStyle[]> {
    return figma.getLocalGridStylesAsync();
  }

  async getLocalTextStyles(): Promise<TextStyle[]> {
    return figma.getLocalTextStylesAsync();
  }

  async getLocalPaintStyles(): Promise<PaintStyle[]> {
    return figma.getLocalPaintStylesAsync();
  }

  async getVariableById(variableId: string): Promise<Variable | null> {
    return figma.variables.getVariableByIdAsync(variableId);
  }

  async getVariableCollectionById(
    id: string
  ): Promise<VariableCollection | null> {
    return figma.variables.getVariableCollectionByIdAsync(id);
  }

  async getValuesByModeForCollection(
    variable: Variable,
    collection: VariableCollection
  ): Promise<Variable['valuesByMode']> {
    return variable.valuesByModeForCollectionAsync(collection);
  }
}
