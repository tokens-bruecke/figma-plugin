import { WARNING_KINDS } from '@common/warningKinds';

// Anonymous usage counters via GoatCounter's public pixel endpoint.
// Only fixed event names are sent: never token data, file names, URLs,
// or anything else read from the Figma plugin API.
const ENDPOINT = 'https://tokens-bruecke.goatcounter.com/count';

const isEnabled = () => process.env.NODE_ENV === 'production';

/**
 * @param path fixed event path, e.g. "/push/github"
 * @param event true for actions, false for a "plugin opened" pageview
 */
export const track = (path: string, event = true) => {
  if (!isEnabled()) return;

  try {
    const params = new URLSearchParams({
      p: path,
      rnd: String(Date.now()),
    });
    if (event) params.set('e', 'true');

    fetch(`${ENDPOINT}?${params}`, { mode: 'no-cors', keepalive: true }).catch(
      () => {}
    );
  } catch {
    // analytics must never break the plugin
  }
};

const trackedOnce = new Set<string>();

/**
 * Counts `path` at most once while the plugin is open, so an event that can
 * repeat (every export of the same file) counts sessions, not exports.
 */
export const trackOnce = (path: string) => {
  if (trackedOnce.has(path)) return;
  trackedOnce.add(path);
  track(path);
};

/**
 * An export that warned: `/export-warnings` and one event per kind, e.g.
 * `/export-warnings/missing-alias`. Only the fixed kind names of
 * `WARNING_KINDS` are sent, never a warning's text.
 */
export const trackExportWarnings = (kinds: readonly string[] = []) => {
  trackOnce('/export-warnings');

  for (const kind of kinds) {
    if ((WARNING_KINDS as readonly string[]).includes(kind)) {
      trackOnce(`/export-warnings/${kind}`);
    }
  }
};
