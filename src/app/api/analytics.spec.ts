import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// trackOnce remembers what it sent for the whole module, so every test
// imports a fresh copy
const loadAnalytics = async () => {
  vi.resetModules();
  return import('./analytics');
};

const sentPaths = (fetch: ReturnType<typeof vi.fn>) =>
  fetch.mock.calls.map(([url]) => new URL(url).searchParams.get('p'));

describe('analytics', () => {
  const nodeEnv = process.env.NODE_ENV;
  let fetch: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    process.env.NODE_ENV = 'production';
    fetch = vi.fn(() => Promise.resolve());
    vi.stubGlobal('fetch', fetch);
  });

  afterEach(() => {
    process.env.NODE_ENV = nodeEnv;
    vi.unstubAllGlobals();
  });

  test('trackOnce sends a path once while the plugin is open', async () => {
    const { trackOnce } = await loadAnalytics();

    trackOnce('/export-warnings/copy');
    trackOnce('/export-warnings/copy');

    expect(sentPaths(fetch)).toStrictEqual(['/export-warnings/copy']);
  });

  test('export warnings count once per session, per kind', async () => {
    const { trackExportWarnings } = await loadAnalytics();

    trackExportWarnings(['missing-alias', 'skipped-style']);
    trackExportWarnings(['missing-alias', 'collection-renamed']);

    expect(sentPaths(fetch)).toStrictEqual([
      '/export-warnings',
      '/export-warnings/missing-alias',
      '/export-warnings/skipped-style',
      '/export-warnings/collection-renamed',
    ]);
  });

  test('only known kinds are sent, never other text', async () => {
    const { trackExportWarnings } = await loadAnalytics();

    trackExportWarnings(['Skipped variable "brand/secret"', 'missing-alias']);

    expect(sentPaths(fetch)).toStrictEqual([
      '/export-warnings',
      '/export-warnings/missing-alias',
    ]);
  });

  test('nothing is sent outside production builds', async () => {
    process.env.NODE_ENV = 'development';
    const { trackExportWarnings } = await loadAnalytics();

    trackExportWarnings(['missing-alias']);

    expect(fetch).not.toHaveBeenCalled();
  });
});
