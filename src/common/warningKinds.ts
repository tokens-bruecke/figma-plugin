/**
 * What an export warning is about, as a fixed name. The plugin counts these
 * (anonymously, see docs/content/privacy.md), so they must never carry
 * anything read from the file: the message holds the names, the kind doesn't.
 */
export const WARNING_KINDS = [
  // something is missing from the output
  'skipped-variable',
  'skipped-style',
  'extended-not-local',
  'extended-omitted',
  'missing-alias',
  'missing-alias-collection',
  'mode-not-found',
  // values got overwritten
  'collection-collision',
  'variable-collision',
  // exported, but changed or partial
  'collection-renamed',
  'paints-left-out',
  'effects-left-out',
  'styles-collection-missing',
  'extended-figma-read-failed',
] as const;

export type WarningKind = (typeof WARNING_KINDS)[number];
