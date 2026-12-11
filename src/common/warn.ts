import { IResolver } from './resolver';
import { WarningKind } from './warningKinds';

/**
 * Reports a warning of the export through the resolver, so the library API
 * can keep it out of the console. The plugin and the CLI log it with
 * `console.warn` (stderr for the CLI, so `--stdout` stays pipeable).
 */
export const warn = (
  resolver: Pick<IResolver, 'warn'> | undefined,
  message: string,
  kind: WarningKind
) => {
  if (resolver?.warn) {
    resolver.warn(message, kind);
  } else {
    console.warn(message);
  }
};
