// Every screenshot in the docs, as a stored plugin config plus the clicks
// that bring the UI into the state to capture. Shared by the harness (which
// renders `profiles`) and capture.mjs (which runs `steps` and `crop`).
//
// crop: texts whose boxes, joined, form the region to keep. Without it the
// whole plugin window is captured.

const styles = (included) => ({
  text: { isIncluded: included.includes('text'), customName: 'Typography-styles' },
  effects: { isIncluded: included.includes('effects'), customName: 'Effect-styles' },
  grids: { isIncluded: false, customName: 'Grid-styles' },
  colors: { isIncluded: included.includes('colors'), customName: 'Color-styles' },
});

const servers = {
  jsonbin: { isEnabled: true, name: 'design.tokens', secretKey: '$2a$10$demoaccesskeyonly', id: '' },
  github: {
    isEnabled: true,
    token: 'github_pat_11ADEMO0demo0demo0demo',
    owner: 'acme',
    repo: 'design-tokens',
    branch: 'main',
    fileName: 'tokens/design.tokens.json',
    commitMessage: 'chore: update tokens',
  },
  githubPullRequest: {
    isEnabled: true,
    token: 'github_pat_11ADEMO0demo0demo0demo',
    owner: 'acme',
    repo: 'design-tokens',
    baseBranch: 'main',
    branch: 'tokens-update',
    fileName: 'tokens/design.tokens.json',
    commitMessage: '',
    prTitle: 'Update design tokens',
    prBody: '',
  },
  gitlab: {
    isEnabled: true,
    host: '',
    token: 'glpat-demo0demo0demo0demo',
    owner: 'acme/design',
    repo: 'design-tokens',
    branch: 'main',
    fileName: 'tokens/design.tokens.json',
    commitMessage: '',
  },
  gitlabMergeRequest: {
    isEnabled: true,
    host: '',
    token: 'glpat-demo0demo0demo0demo',
    owner: 'acme/design',
    repo: 'design-tokens',
    baseBranch: 'main',
    branch: '',
    fileName: 'tokens/design.tokens.json',
    commitMessage: '',
    mergeRequestTitle: '',
    mergeRequestDescription: '',
  },
  customURL: {
    isEnabled: true,
    url: 'https://api.example.com/tokens',
    method: 'POST',
    headers: '{ "Authorization": "Bearer …" }',
  },
};

const profile = (overrides = {}) => ({
  profileName: 'Default profile',
  includedStyles: styles([]),
  ...overrides,
});

// The preview is 100vh tall, which in Figma is the plugin window. Here the
// window is a div on a taller page, so the preview's bottom toolbar would
// fall below it: size the preview to the window instead
const fitPreview = async (page) => {
  // the preview renders once the tokens arrive
  await page.getByRole('button', { name: 'Update', exact: true }).waitFor();
  await page.evaluate(() => {
    const frame = document.getElementById('frame');
    const update = [...frame.querySelectorAll('button')].find(
      (button) => button.textContent.trim() === 'Update'
    );
    const preview = update.closest('section').parentElement.closest('section');
    preview.style.height = `${frame.offsetHeight}px`;
  });
};

const only = (...ids) =>
  Object.fromEntries(ids.map((id) => [id, servers[id]]));

const serverScene = (id, label) => ({
  profiles: { default: profile({ servers: only(id) }) },
  steps: async (page) => {
    await page.getByText(label, { exact: true }).first().click();
  },
});

const color = (value, dark) => ({
  $type: 'color',
  $value: value,
  $extensions: { mode: { Light: value, Dark: dark } },
});
const space = (value) => ({
  $type: 'dimension',
  $value: { value, unit: 'px' },
});

// Compared with demoSnapshot.ts: some values changed, some tokens added
const reviewedTokens = {
  Theme: {
    text: { primary: color('{Core.color.gray.80}', '{Core.color.gray.0}') },
    accent: {
      default: color('{Core.color.blue.50}', '{Core.color.blue.30}'),
      hover: color('{Core.color.blue.60}', '#99d6ff'),
      pressed: color('{Core.color.blue.70}', '{Core.color.blue.10}'),
    },
  },
  Spacing: { space: { 4: space(4), 8: space(8), 12: space(10), 64: space(64) } },
};

export const scenes = {
  // Hero and "Show output": settings next to the generated JSON
  overview: {
    profiles: {
      default: profile({
        includedStyles: styles(['text', 'effects']),
        servers: only('github'),
      }),
    },
    previewHeight: 640,
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
    },
  },

  settings: {
    profiles: { default: profile({ includedStyles: styles(['text']) }) },
  },

  'add-styles-to': {
    profiles: {
      default: profile({ includedStyles: styles(['text', 'effects']) }),
    },
    steps: async (page) => {
      await page.getByText('Keep separate', { exact: true }).click();
    },
    crop: ['Include styles', 'Spacing', 'DTCG 2025.10 format'],
  },

  'advanced-settings': {
    profiles: { default: profile() },
    steps: async (page) => {
      await page.getByText('Advanced settings', { exact: true }).click();
    },
  },

  // Download JSON and the "…" that opens Download settings
  'download-button': {
    profiles: { default: profile({ servers: only('github') }) },
    crop: ['Download JSON'],
  },

  'download-settings': {
    profiles: { default: profile({ downloadFileName: 'brand.tokens' }) },
    steps: async (page) => {
      await page.getByRole('button', { name: 'Download settings' }).click();
    },
  },

  // A split export downloads a .zip, and the hint links to the split setting
  'download-settings-split': {
    profiles: { default: profile({ splitByCollection: true }) },
    steps: async (page) => {
      await page.getByRole('button', { name: 'Download settings' }).click();
    },
  },

  'rename-styles': {
    profiles: { default: profile({ includedStyles: styles(['text', 'effects']) }) },
    crop: ['Include styles', 'Color-styles'],
    // Frames of an animation: clear the name, then type a new one
    animate: async (page, frame) => {
      const input = page.locator('#style-text input, input#style-text').first();
      await frame(4);
      await input.click();
      await page.keyboard.press('End');
      await frame(3);
      for (let i = 0; i < 'Typography-styles'.length; i++) {
        await page.keyboard.press('Backspace');
        await frame(1);
      }
      for (const char of 'Text') {
        await page.keyboard.type(char);
        await frame(2);
      }
      await frame(12);
    },
  },

  'servers-menu': {
    profiles: { default: profile() },
    steps: async (page) => {
      await page.getByText('Push to server', { exact: true }).click();
    },
    crop: ['DTCG 2025.10 format', 'JSONBin', 'Custom URL', 'Download JSON'],
  },

  'server-added': {
    profiles: { default: profile({ servers: only('jsonbin') }) },
    crop: ['Advanced settings', 'Download JSON'],
  },

  // Split by collection with one collection left out of Git pushes
  'collections-row': {
    profiles: {
      default: profile({
        splitByCollection: true,
        excludedCollections: ['Spacing'],
        servers: only('github'),
      }),
    },
    crop: ['Advanced settings', 'Download JSON'],
  },

  collections: {
    profiles: {
      default: profile({
        splitByCollection: true,
        excludedCollections: ['Spacing'],
        servers: only('github'),
      }),
    },
    steps: async (page) => {
      await page.getByText('Collections', { exact: true }).click();
    },
  },

  // Import mode with a GitHub server
  'pull-from-git': {
    profiles: { default: profile({ servers: only('github') }) },
    steps: async (page) => {
      await page.getByText('Import', { exact: true }).first().click();
      await page.mouse.move(0, 0);
    },
  },

  // The review of a pull. The GitHub API is stubbed with tokens that differ
  // a little from the variables of the demo file
  'import-preview': {
    profiles: { default: profile({ servers: only('github') }) },
    steps: async (page) => {
      const cors = {
        'access-control-allow-origin': '*',
        'access-control-allow-headers': '*',
      };
      await page.route('https://api.github.com/**', (route) => {
        const url = route.request().url();
        const reply = (body) =>
          route.fulfill({
            status: 200,
            headers: cors,
            contentType: 'application/json',
            body: JSON.stringify(body),
          });

        if (route.request().method() === 'OPTIONS') {
          return route.fulfill({ status: 204, headers: cors });
        }
        if (url.includes('/branches/')) {
          return reply({ commit: { commit: { tree: { sha: 'tree' } } } });
        }
        if (url.includes('/git/trees/')) {
          return reply({
            truncated: false,
            tree: [
              { path: 'tokens/design.tokens.json', type: 'blob', sha: 'file' },
            ],
          });
        }
        return reply({
          encoding: 'base64',
          content: Buffer.from(JSON.stringify(reviewedTokens)).toString(
            'base64'
          ),
        });
      });
      await page.getByText('Import', { exact: true }).first().click();
      await page.getByRole('button', { name: 'Pull from GitHub' }).click();
      await page.mouse.move(0, 0);
      await page.getByText('Review import', { exact: true }).waitFor();
    },
  },

  jsonbin: serverScene('jsonbin', 'JSONBin'),
  github: serverScene('github', 'GitHub'),
  'github-pr': serverScene('githubPullRequest', 'GitHub PR'),
  gitlab: serverScene('gitlab', 'GitLab'),
  'gitlab-mr': serverScene('gitlabMergeRequest', 'GitLab MR'),
  'custom-url': serverScene('customURL', 'Custom URL'),

  profiles: {
    activeProfileId: 'web',
    profiles: {
      web: profile({ profileName: 'Web' }),
      ios: profile({ profileName: 'iOS', colorMode: 'rgba-object' }),
      android: profile({ profileName: 'Android', colorMode: 'hex' }),
    },
    steps: async (page) => {
      await page.getByText('Web', { exact: true }).first().click();
    },
    crop: ['Web', 'Android', 'Profile settings…', 'Include styles'],
  },

  'share-profile': {
    activeProfileId: 'web',
    profiles: { web: profile({ profileName: 'Web' }) },
    steps: async (page) => {
      await page.getByText('Web', { exact: true }).first().click();
      await page.getByText('Profile settings…', { exact: true }).click();
    },
  },

  'shared-profiles': {
    activeProfileId: 'web',
    profiles: {
      web: profile({ profileName: 'Web' }),
      ios: profile({ profileName: 'iOS' }),
    },
    sharedProfiles: {
      'design-system': profile({ profileName: 'Design system', updatedAt: 1 }),
    },
    steps: async (page) => {
      await page.getByText('Web', { exact: true }).first().click();
    },
    crop: ['Web', 'Design system', 'Profile settings…', 'Include styles'],
  },

  // Has to be the same object in both places: a profile linked to a shared
  // one shows Update when their timestamps differ
  'shared-profile-detail': {
    activeProfileId: 'ds',
    profiles: {
      ds: profile({ profileName: 'Design system', sharedId: 'design-system', sharedUpdatedAt: 1 }),
    },
    sharedProfiles: {
      'design-system': profile({ profileName: 'Design system', updatedAt: 1 }),
    },
    steps: async (page) => {
      await page.getByText('Design system', { exact: true }).first().click();
      await page.getByText('Profile settings…', { exact: true }).click();
    },
  },

  'shared-profile-update': {
    activeProfileId: 'ds',
    profiles: {
      ds: profile({ profileName: 'Design system', sharedId: 'design-system', sharedUpdatedAt: 1 }),
    },
    sharedProfiles: {
      'design-system': profile({ profileName: 'Design system', updatedAt: 2 }),
    },
    crop: ['Design system', 'The shared profile changed in this file.', 'Show output'],
  },

  'dev-mode': {
    environment: { editorType: 'dev', mode: 'inspect', isVSCode: false },
    profiles: {
      default: profile({ includedStyles: styles(['text']), servers: only('github') }),
    },
  },

  // The output after Collapse all: the collections as an index
  'output-collapse-all': {
    profiles: {
      default: profile({
        includedStyles: styles(['text', 'effects']),
        servers: only('github'),
      }),
    },
    previewHeight: 640,
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
      await fitPreview(page);
      await page.getByTitle('Collapse all').click();
    },
  },

  // The output of a push that leaves Spacing out, switched to To push
  'output-to-push': {
    profiles: {
      default: profile({
        splitByCollection: true,
        excludedCollections: ['Spacing'],
        servers: only('github'),
      }),
    },
    previewHeight: 640,
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
      await fitPreview(page);
      await page.getByRole('radio', { name: /To push/ }).click();
      // the index shows that only Core and Theme are left
      await page.getByTitle('Collapse all').click();
    },
  },

  // The Graph tab, linked tokens only, with an alias and its chain picked
  'output-graph': {
    profiles: {
      default: profile({ servers: only('github') }),
    },
    previewHeight: 640,
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
      await fitPreview(page);
      await page.getByText('Graph', { exact: true }).click();
      await page.getByTitle('Hide tokens that neither alias nor are aliased').click();
      await page.waitForTimeout(400);
      await page.locator('[data-node][title$="accent.default"]').click();
    },
  },

  // The Graph tab zoomed out: every token a block of its own color
  'output-graph-overview': {
    profiles: {
      default: profile({
        includedStyles: styles(['text', 'effects']),
        servers: only('github'),
      }),
    },
    previewHeight: 640,
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
      await fitPreview(page);
      await page.getByText('Graph', { exact: true }).click();
      await page.getByTitle('Zoom to fit (Shift+1)').click();
    },
  },

  'dev-mode-output': {
    environment: { editorType: 'dev', mode: 'inspect', isVSCode: false },
    profiles: { default: profile({ servers: only('github') }) },
    steps: async (page) => {
      await page.getByText('Show output', { exact: true }).click();
    },
  },

  empty: {
    hasVariables: false,
    profiles: { default: profile() },
  },

  'pull-servers-menu': {
    hasVariables: false,
    profiles: { default: profile() },
    steps: async (page) => {
      await page.getByText('Pull from server', { exact: true }).click();
    },
    crop: ['Pull from server', 'Custom URL', 'Import from JSON file'],
  },
};
