/// <reference path="./node_modules/@figma/plugin-typings/index.d.ts" />

type colorModeType =
  | 'hex'
  | 'rgba-object'
  | 'rgba-css'
  | 'srgb-dtcg'
  | 'hsla-object'
  | 'hsla-css'
  | 'hsl-dtcg'
  | 'oklch-dtcg';

type stylesType = 'text' | 'colors' | 'effects' | 'grids';

type JSONSettingsStyleType = {
  isIncluded: boolean;
  customName: string;
};

interface IncludedStylesI {
  text: JSONSettingsStyleType;
  effects: JSONSettingsStyleType;
  grids: JSONSettingsStyleType;
  colors: JSONSettingsStyleType;
}

interface JsonbinCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  id?: string;
  name: string;
  secretKey: string;
  /** Added on the Import tab: pulled from, but Push to server skips it */
  pullOnly?: boolean;
}

interface GithubCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  /** Added on the Import tab: pulled from, but Push to server skips it */
  pullOnly?: boolean;
  token: string;
  repo: string;
  branch: string;
  fileName: string;
  owner: string;
  commitMessage?: string;
}

interface GithubPullRequestCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  token: string;
  repo: string;
  baseBranch: string;
  branch: string;
  fileName: string;
  owner: string;
  commitMessage?: string;
  pullRequestTitle?: string;
  pullRequestBody?: string;
}

interface GitlabCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  /** Added on the Import tab: pulled from, but Push to server skips it */
  pullOnly?: boolean;
  owner: string;
  host: string;
  repo: string;
  branch: string;
  fileName: string;
  token: string;
  commitMessage?: string;
}

interface GitlabMergeRequestCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  owner: string;
  host: string;
  repo: string;
  baseBranch: string;
  branch: string;
  fileName: string;
  token: string;
  commitMessage?: string;
  mergeRequestTitle?: string;
  mergeRequestDescription?: string;
}

interface CustomURLCredentialsI {
  isEnabled: boolean;
  /** Added on the Export tab with "Use for pushing only": the Import tab doesn't list it */
  pushOnly?: boolean;
  url: string;
  method: 'POST' | 'PUT';
  headers: string;
  /** Added on the Import tab: pulled from, but Push to server skips it */
  pullOnly?: boolean;
}

interface ExportSettingsI {
  includedStyles: IncludedStylesI;
  includeScopes: boolean;
  useDTCG: boolean;
  includeValueStringKeyToAlias: boolean;
  colorMode: colorModeType;
  storeStyleInCollection: string;
  includeFigmaMetaData: boolean;
  usePercentageOpacity: boolean;
  expandEasingPresets: boolean;
  splitByCollection: boolean;
  splitByMode: boolean;
  omitCollectionNames: boolean;
  omitCreatedAt?: boolean;
}

interface ServerSettingsI {
  jsonbin: JsonbinCredentialsI;
  github: GithubCredentialsI;
  githubPullRequest: GithubPullRequestCredentialsI;
  gitlab: GitlabCredentialsI;
  gitlabMergeRequest: GitlabMergeRequestCredentialsI;
  customURL: CustomURLCredentialsI;
}
type JSONSettingsConfigI = ExportSettingsI & {
  servers: ServerSettingsI;
  /**
   * Figma names of the collections a Git push leaves out while the files are
   * split. A list of exclusions, so new collections are pushed by default.
   */
  excludedCollections?: string[];
  /**
   * Name Download JSON saves under, with or without `.json`. A split export
   * downloads as `<name>.zip`. Empty means `design.tokens`.
   */
  downloadFileName?: string;
};

type ProfileId = string;

type SettingsProfileI = JSONSettingsConfigI & {
  profileName: string;
  updatedAt: number;
  /** Id of the profile shared in the file that this local profile follows */
  sharedId?: string;
  /** `updatedAt` of that shared profile when it was last applied here */
  sharedUpdatedAt?: number;
};

type MultiTenantConfigI = {
  activeProfileId: ProfileId;
  profiles: Record<ProfileId, SettingsProfileI>;
};

/** Profiles shared through the file (`figma.root` pluginData), without credentials */
type SharedProfilesI = Record<string, SettingsProfileI>;

/** Where the plugin runs. Dev Mode is read-only and shows the UI in the Inspect panel */
interface PluginEnvironmentI {
  editorType: 'figma' | 'figjam' | 'dev' | 'slides' | 'buzz';
  mode: string;
  isVSCode: boolean;
}

interface PluginTokenI {
  $value: string;
  $type?: TokenType;
  $description: string;
  scopes?: VariableScope[];
  $extensions: {
    mode: Object;
    // Marks easings exported as strings, so the import recreates an EASING
    // variable. Older exports also used it for string, boolean and
    // percentage-opacity tokens; the import still reads those.
    figmaType?: VariableResolvedDataType;
    // The scopes of an opacity variable when `includeScopes` is off, so the
    // import can tell it from a plain number
    figmaScopes?: VariableScope[];
    figma?: {
      variableId: string;
      codeSyntax: {
        WEB?: string;
        iOS?: string;
        ANDROID?: string;
      };
      collection: {
        id: string;
        name: string;
        defaultModeId: string;
      };
    };
  };
}

type ServerType = keyof ServerSettingsI;

/** A value of the import preview, as text and, for colors, as CSS */
interface ImportPreviewValueI {
  text: string;
  color?: string;
}

interface ImportPreviewVariableI {
  name: string;
  /** Only the modes that change. `mode` is left out with a single mode */
  values: {
    mode?: string;
    /** Left out for a new variable */
    before?: ImportPreviewValueI;
    after: ImportPreviewValueI;
  }[];
  details: ('description' | 'scopes' | 'codeSyntax')[];
}

interface ImportPreviewCollectionI {
  name: string;
  isNew: boolean;
  renamedMode?: { from: string; to: string };
  addedModes: string[];
  added: ImportPreviewVariableI[];
  changed: ImportPreviewVariableI[];
  unchangedCount: number;
  /** Variables of the collection without a token. An import keeps them */
  notInFile: string[];
}

interface ImportPreviewI {
  collections: ImportPreviewCollectionI[];
  /** Tokens the import skips, and why */
  issues: string[];
}

interface TokensMessageI {
  type:
    | 'getTokens'
    | 'setTokens'
    | 'tokensError'
    | 'previewImport'
    | 'importPreview'
    | 'importPreviewError'
    | 'importTokens'
    | 'importResult';
  tokens: any;
  role: 'preview' | 'push' | 'download' | 'import';
  server: ServerType[];
  /** Why it failed, with `tokensError` and `importPreviewError` */
  message?: string;
  /** What the export skipped or could not resolve, with `setTokens` */
  warnings?: string[];
  /** The kinds of those warnings (`WARNING_KINDS`), counted by the UI */
  warningKinds?: string[];
  /** What the import would do, with `importPreview` */
  preview?: ImportPreviewI;
  result?: {
    success: boolean;
    message: string;
    collectionsCreated: number;
    composedColorsRejected?: number;
    variablesCreated: number;
    errors: string[];
  };
}

interface MetaPropsI {
  useDTCG: boolean;
  spec?: string;
  colorMode: colorModeType;
  variableCollections: string[] | undefined;
  // The mode of a split-by-mode file, so the import writes to that mode
  mode?: string;
  createdAt?: string;
}

interface ToastIPropsI {
  title: string;
  message: string;
  link?: {
    label: string;
    url: string;
  };
  /** Text for a "Copy details" button, e.g. the full list of errors */
  copyText?: string;
  /** Called after "Copy details" copied `copyText` */
  onCopy?: () => void;
  options: {
    type?: 'success' | 'error' | 'warn' | 'info';
    timeout?: number;
    onClose?: () => void;
  };
}
