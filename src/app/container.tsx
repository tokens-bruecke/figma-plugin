import React, { useState, useEffect } from 'react';

import { useDidUpdate } from './hooks/useDidUpdate';

import { LoadingView } from './views/LoadingView';
import { EmptyView } from './views/EmptyView';
import { PendingImportI, SettingsView } from './views/SettingsView';

import { CodePreviewView, PushSelectionI } from './views/CodePreviewView';
import { Toast, ToastRefI } from './components/Toast';
import { COMPOSED_COLOR_ISSUE_URL } from '@common/transform/tokensToVariables';
import { importTokensFile } from './api/importTokensFile';
import { track } from './api/analytics';
import {
  createDefaultConfig,
  createProfileFromConfig,
  sanitizeMultiTenantConfig,
} from './controller/storageConfig';
import {
  getChangedServerTargets,
  mergeSharedProfile,
} from './controller/sharedProfiles';
import {
  PluginEnvironmentContext,
  canImportTokens,
  defaultPluginEnvironment,
  isPanelLayout,
} from './pluginEnvironment';

import styles from './styles.module.scss';

const sharedTargetServerNames: { [S in ServerType]?: string } = {
  gitlab: 'GitLab',
  gitlabMergeRequest: 'GitLab MR',
};

// The dragged window height doesn't go below this
const minFrameHeight = 360;

const Container = () => {
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  // Lives here rather than in a view: an import from the empty view switches
  // to the settings view, and the result has to survive that switch
  const toastRef = React.useRef<ToastRefI>(null);

  const [generatedTokens, setGeneratedTokens] = useState({});
  // Set by the settings while a Git push leaves collections out
  const [pushSelection, setPushSelection] = useState<PushSelectionI | null>(
    null
  );

  const [isLoading, setIsLoading] = useState(true);

  const [frameHeight, setFrameHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const [manualFrameHeight, setManualFrameHeight] = useState<number | null>(
    null
  );
  const [isCodePreviewOpen, setIsCodePreviewOpen] = useState(false);
  // from opening the output until its tokens arrive: the pane shows a skeleton
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);

  const [currentView, setCurrentView] = useState('main');
  const [fileHasVariables, setFileHasVariables] = useState(false);
  // Collection names of the open file. Kept out of the stored profile, so
  // the stored config can't overwrite them when it arrives later
  const [variableCollections, setVariableCollections] = useState<string[]>([]);
  // From choosing the tokens until their review shows, and during the import
  const [isImporting, setIsImporting] = useState(false);
  // The tokens the review is about. A ref, as the listener below keeps the
  // state of the first render
  const pendingImportRef = React.useRef<PendingImportI | null>(null);
  const [importPreview, setImportPreview] = useState<ImportPreviewI | null>(
    null
  );

  // Unknown until the controller answers. The views wait for it so that
  // Design-only controls (import) never flash up in Dev Mode
  const [environment, setEnvironment] = useState<PluginEnvironmentI | null>(
    null
  );
  const isPanel = !!environment && isPanelLayout(environment);
  const [sharedProfiles, setSharedProfiles] = useState<SharedProfilesI>({});

  const [multiTenantConfig, setMultiTenantConfig] =
    useState<MultiTenantConfigI>(createDefaultConfig());
  const [isStorageLoaded, setIsStorageLoaded] = useState(false);

  const activeProfileId = multiTenantConfig.activeProfileId;
  const JSONsettingsConfig =
    (multiTenantConfig.profiles[activeProfileId] as JSONSettingsConfigI) ||
    ({} as JSONSettingsConfigI);

  const setJSONsettingsConfig = (
    updater: React.SetStateAction<JSONSettingsConfigI>
  ) => {
    setMultiTenantConfig((prev) => {
      const currentProfile = prev.profiles[prev.activeProfileId];
      const nextProfile =
        typeof updater === 'function'
          ? (
              updater as (prevState: JSONSettingsConfigI) => JSONSettingsConfigI
            )(currentProfile)
          : updater;

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [prev.activeProfileId]: {
            ...nextProfile,
            profileName: currentProfile.profileName,
            updatedAt: Date.now(),
          },
        },
      };
    });
  };

  const setActiveProfileId = (nextProfileId: string) => {
    setMultiTenantConfig((prev) => {
      if (!prev.profiles[nextProfileId]) {
        return prev;
      }

      return {
        ...prev,
        activeProfileId: nextProfileId,
      };
    });
  };

  const addProfile = (profileName: string) => {
    const normalizedProfileName = profileName.trim();

    if (!normalizedProfileName) {
      return;
    }

    setMultiTenantConfig((prev) => {
      const profileId = `profile-${Date.now()}`;
      const nextProfile = createProfileFromConfig(
        normalizedProfileName,
        {} as JSONSettingsConfigI
      );

      return {
        ...prev,
        activeProfileId: profileId,
        profiles: {
          ...prev.profiles,
          [profileId]: nextProfile,
        },
      };
    });
  };

  const renameProfile = (profileId: string, profileName: string) => {
    const normalizedProfileName = profileName.trim();

    if (!normalizedProfileName) {
      return;
    }

    setMultiTenantConfig((prev) => {
      if (!prev.profiles[profileId]) {
        return prev;
      }

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [profileId]: {
            ...prev.profiles[profileId],
            profileName: normalizedProfileName,
            updatedAt: Date.now(),
          },
        },
      };
    });
  };

  const deleteProfile = (profileId: string) => {
    setMultiTenantConfig((prev) => {
      if (!prev.profiles[profileId]) {
        return prev;
      }

      const profileIds = Object.keys(prev.profiles);

      if (profileIds.length <= 1) {
        return prev;
      }

      const { [profileId]: _, ...restProfiles } = prev.profiles;
      const nextActiveProfileId =
        prev.activeProfileId === profileId
          ? Object.keys(restProfiles)[0]
          : prev.activeProfileId;

      return {
        ...prev,
        activeProfileId: nextActiveProfileId,
        profiles: restProfiles,
      };
    });
  };

  // A copy of a profile shared in the file. The developer only adds their
  // own credentials
  const adoptSharedProfile = (sharedId: string) => {
    const shared = sharedProfiles[sharedId];

    if (!shared) return;

    track('/shared-profile/adopt');

    setMultiTenantConfig((prev) => {
      const profileId = `profile-${Date.now()}`;

      return {
        ...prev,
        activeProfileId: profileId,
        profiles: {
          ...prev.profiles,
          [profileId]: mergeSharedProfile(undefined, shared, sharedId),
        },
      };
    });

    toastRef.current?.show({
      title: 'Profile added',
      message: `"${shared.profileName}" is now a local profile. Credentials are not shared: add your own token in the server settings before you push.`,
      options: { type: 'success', timeout: 8000 },
    });
  };

  const updateFromSharedProfile = (profileId: string) => {
    const currentLocal = multiTenantConfig.profiles[profileId];
    const currentShared =
      currentLocal?.sharedId && sharedProfiles[currentLocal.sharedId];
    const changedTargets = currentShared
      ? getChangedServerTargets(currentLocal, currentShared)
      : [];

    if (currentShared) {
      track('/shared-profile/update');
    }

    if (changedTargets.length) {
      const serverNames = changedTargets
        .map((serverId) => sharedTargetServerNames[serverId] ?? serverId)
        .join(' and ');

      toastRef.current?.show({
        title: 'Check your server settings',
        message: `The shared profile sends ${serverNames} to another host. Your credentials were removed and the server was turned off: check the host, then add your credentials again.`,
        options: { type: 'warn', timeout: 10000 },
      });
    }

    setMultiTenantConfig((prev) => {
      const local = prev.profiles[profileId];
      const shared = local?.sharedId && sharedProfiles[local.sharedId];

      if (!shared) return prev;

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [profileId]: mergeSharedProfile(local, shared, local.sharedId),
        },
      };
    });
  };

  const linkSharedProfile = (
    profileId: string,
    link: Pick<SettingsProfileI, 'sharedId' | 'sharedUpdatedAt'>
  ) => {
    setMultiTenantConfig((prev) => {
      if (!prev.profiles[profileId]) return prev;

      return {
        ...prev,
        profiles: {
          ...prev.profiles,
          [profileId]: { ...prev.profiles[profileId], ...link },
        },
      };
    });
  };

  const shareProfileInFile = (profileId: string) => {
    const profile = multiTenantConfig.profiles[profileId];

    if (!profile) return;

    const sharedId = profile.sharedId ?? `shared-${Date.now()}`;
    const updatedAt = Date.now();

    // Sharing an already shared profile publishes its changes
    track(
      profile.sharedId ? '/shared-profile/reshare' : '/shared-profile/share'
    );

    // The controller strips the credentials before it stores anything, and
    // answers with `sharedProfileLinked` once the file has the profile
    parent.postMessage(
      {
        pluginMessage: {
          type: 'shareProfile',
          profileId,
          sharedId,
          profile,
          updatedAt,
        },
      },
      '*'
    );
  };

  const unshareProfileInFile = (profileId: string) => {
    const sharedId = multiTenantConfig.profiles[profileId]?.sharedId;

    if (!sharedId) return;

    track('/shared-profile/unshare');

    parent.postMessage(
      { pluginMessage: { type: 'unshareProfile', profileId, sharedId } },
      '*'
    );
  };

  const commonProps = {
    JSONsettingsConfig,
    setJSONsettingsConfig,
    setCurrentView,
    multiTenantConfig,
    setActiveProfileId,
    addProfile,
    renameProfile,
    deleteProfile,
    sharedProfiles,
    adoptSharedProfile,
    updateFromSharedProfile,
    shareProfileInFile,
    unshareProfileInFile,
  };

  //////////////////////
  // HANDLE FUNCTIONS //
  //////////////////////

  // Asks the controller what importing the tokens would change. The answer
  // arrives as `importPreview` and opens the review
  const reviewImport = (pendingImport: PendingImportI) => {
    pendingImportRef.current = pendingImport;
    setIsImporting(true);
    parent.postMessage(
      {
        pluginMessage: {
          type: 'previewImport',
          tokens: pendingImport.tokens,
          role: 'import',
        } as TokensMessageI,
      },
      '*'
    );
  };

  const closeImportReview = () => {
    pendingImportRef.current = null;
    setImportPreview(null);
    setCurrentView('main');
  };

  // Sends the reviewed tokens to the controller for import. The result
  // arrives as `importResult`
  const confirmImport = () => {
    const pendingImport = pendingImportRef.current;
    if (!pendingImport) return;

    track(pendingImport.server ? `/pull/${pendingImport.server}` : '/import');
    setIsImporting(true);
    parent.postMessage(
      {
        pluginMessage: {
          type: 'importTokens',
          tokens: pendingImport.tokens,
          role: 'import',
        } as TokensMessageI,
      },
      '*'
    );
  };

  const handleImportTokens = async () => {
    setIsImporting(true);

    try {
      const file = await importTokensFile();

      if (file) {
        reviewImport({ tokens: file.tokens, source: file.name });
      } else {
        setIsImporting(false);
      }
    } catch (error) {
      console.error('Import error:', error);
      toastRef.current?.show({
        title: 'Import Error',
        message: error instanceof Error ? error.message : String(error),
        options: {
          type: 'error',
          timeout: 5000,
        },
      });
      setIsImporting(false);
    }
  };

  /////////////////
  // USE EFFECTS //
  /////////////////

  // Load stored config and collections from Figma
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const message = event.data?.pluginMessage;
      if (!message) return;

      const { type, hasVariables, variableCollections, storageConfig, result } =
        message;

      if (type === 'pluginEnvironment') {
        setEnvironment(message.environment);

        // The open pageview fires before the editor is known
        if (message.environment?.editorType === 'dev') {
          track('/dev');
        }
      }

      if (type === 'sharedProfiles') {
        setSharedProfiles(message.sharedProfiles || {});
      }

      // Linked only after the file was written, so a failed share leaves
      // the local profile as it was
      if (type === 'sharedProfileLinked') {
        linkSharedProfile(message.profileId, message.link);
      }

      if (type === 'sharedProfilesError') {
        toastRef.current?.show({
          title: 'Could not update the shared profiles',
          message: message.message,
          options: { type: 'error' },
        });
      }

      if (type === 'importPreview') {
        setIsImporting(false);
        setImportPreview(message.preview);
        setCurrentView('importPreview');
      }

      if (type === 'importPreviewError') {
        setIsImporting(false);
        pendingImportRef.current = null;
        toastRef.current?.show({
          title: 'Could not read the tokens',
          message: message.message,
          options: { type: 'error' },
        });
      }

      if (type === 'importResult') {
        setIsImporting(false);
        closeImportReview();

        if (result) {
          const hasIssues = result.errors.length > 0;
          toastRef.current?.show({
            title: result.success
              ? hasIssues
                ? 'Imported with issues'
                : 'Import Successful'
              : 'Import Failed',
            message: result.message,
            ...(hasIssues && {
              copyText: [result.message, ...result.errors].join('\n'),
            }),
            ...(result.composedColorsRejected > 0 && {
              link: {
                label: 'Figma issue #375: update Figma to import these',
                url: COMPOSED_COLOR_ISSUE_URL,
              },
            }),
            options: {
              type: result.success ? (hasIssues ? 'warn' : 'success') : 'error',
              // leave time to read the issues
              timeout: hasIssues ? 60000 : 10000,
            },
          });

          // Log errors if any
          if (result.errors.length > 0) {
            console.error('Import errors:', result.errors);
          }
        }
      }

      // stored config arrives first; only then may the UI write back
      if (type === 'storageConfig') {
        if (storageConfig) {
          setMultiTenantConfig(sanitizeMultiTenantConfig(storageConfig));
        }
        setIsStorageLoaded(true);
      }

      // check if file has variables
      // the export for the output arrived, or failed (the toast says why)
      if (
        (type === 'setTokens' && message.role === 'preview') ||
        type === 'tokensError'
      ) {
        setIsPreviewLoading(false);
      }

      if (type === 'checkForVariables') {
        setFileHasVariables(hasVariables);
        setIsLoading(false);

        track(hasVariables ? '/ready' : '/empty');

        setVariableCollections(variableCollections || []);
      }
    };

    window.addEventListener('message', handleMessage);

    track('/', false);

    parent.postMessage(
      { pluginMessage: { type: 'getPluginEnvironment' } },
      '*'
    );
    parent.postMessage({ pluginMessage: { type: 'getStorageConfig' } }, '*');
    parent.postMessage({ pluginMessage: { type: 'getSharedProfiles' } }, '*');
    parent.postMessage({ pluginMessage: { type: 'checkForVariables' } }, '*');

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  // Track the content height
  useEffect(() => {
    // The Inspect panel can't be resized by the plugin
    if (!environment || isPanel) return;

    const resizeObserver = new ResizeObserver((entries) => {
      // Don't track content height while preview is open — the flex row
      // includes the preview pane and doesn't represent SettingsView height.
      if (isCodePreviewOpen) return;

      setContentHeight(entries[0].contentRect.height);
    });

    if (wrapperRef.current) {
      resizeObserver.observe(wrapperRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [isCodePreviewOpen, environment, isPanel]);

  // The window fits the content, or keeps the height the user dragged it
  // to while the content is taller. The dragged height itself is kept, so a
  // short tab doesn't shrink it for the others
  useEffect(() => {
    if (!environment || isPanel || contentHeight <= 0) return;

    const height = Math.round(
      manualFrameHeight === null
        ? contentHeight
        : Math.min(manualFrameHeight, contentHeight)
    );
    setFrameHeight(height);

    parent.postMessage(
      {
        pluginMessage: {
          type: 'resizeUIHeight',
          height,
        },
      },
      '*'
    );
  }, [manualFrameHeight, contentHeight, environment, isPanel]);

  // pass changes to figma controller, but never before the stored
  // config has been loaded, otherwise defaults would overwrite it
  useDidUpdate(() => {
    if (!isStorageLoaded) return;

    parent.postMessage(
      {
        pluginMessage: {
          type: 'JSONSettingsConfig',
          config: multiTenantConfig,
        },
      },
      '*'
    );
  }, [multiTenantConfig, isStorageLoaded]);

  // Open the output, then ask for its tokens. In this order, as the
  // controller handles one message at a time and an export can take a
  // moment: the window widens at once and shows a skeleton meanwhile
  useDidUpdate(() => {
    if (!isPanel) {
      parent.postMessage(
        {
          pluginMessage: {
            type: 'openCodePreview',
            isCodePreviewOpen,
            height: frameHeight,
          },
        },
        '*'
      );
    }

    if (isCodePreviewOpen) {
      setIsPreviewLoading(true);
      parent.postMessage(
        {
          pluginMessage: {
            type: 'getTokens',
            role: 'preview',
          } as TokensMessageI,
        },
        '*'
      );
    }
  }, [isCodePreviewOpen]);

  // Dragging can't make the window taller than the content, nor shorter
  // than 360 px, unless the content itself is shorter
  const handleResizeHeight = (height: number) => {
    const maxHeight = Math.round(contentHeight || frameHeight);
    const minHeight = Math.min(minFrameHeight, maxHeight);
    setManualFrameHeight(
      Math.round(Math.max(minHeight, Math.min(height, maxHeight)))
    );
  };

  // Back to fitting the content
  const handleResetHeight = () => {
    setManualFrameHeight(null);
  };

  /////////////////////
  // RENDER FUNCTION //
  /////////////////////

  const renderView = () => {
    if (isLoading || !environment) {
      return <LoadingView />;
    }

    const onImportTokens = canImportTokens(environment)
      ? handleImportTokens
      : undefined;
    const onReviewImport = canImportTokens(environment)
      ? reviewImport
      : undefined;

    // Figma Design opens a file without variables on the Import tab. Dev
    // Mode can't import, so it says so
    if (!fileHasVariables && !onImportTokens) {
      return <EmptyView setFileHasVariables={setFileHasVariables} />;
    }

    // In the panel the preview replaces the settings instead of sitting
    // beside them. The settings stay mounted: they receive the tokens
    const isSettingsHidden = isPanel && isCodePreviewOpen;

    return (
      <SettingsView
        {...commonProps}
        isHidden={isSettingsHidden}
        onImportTokens={onImportTokens}
        onReviewImport={onReviewImport}
        onConfirmImport={confirmImport}
        onCancelImport={closeImportReview}
        importPreview={importPreview}
        importSource={pendingImportRef.current?.source ?? ''}
        isImporting={isImporting}
        hasNoVariables={!fileHasVariables}
        variableCollections={variableCollections}
        isCodePreviewOpen={isCodePreviewOpen}
        setIsCodePreviewOpen={setIsCodePreviewOpen}
        setGeneratedTokens={setGeneratedTokens}
        onPushSelectionChange={setPushSelection}
        currentView={currentView}
        frameHeight={frameHeight}
        onResizeHeight={handleResizeHeight}
        onResetHeight={handleResetHeight}
      />
    );
  };

  // In Figma for VS Code, target="_blank" links do nothing. Route them all
  // through figma.openExternal instead of touching every link
  const handleLinkClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!environment?.isVSCode) return;

    const link = (event.target as HTMLElement).closest?.(
      'a[target="_blank"]'
    ) as HTMLAnchorElement | null;

    if (!link?.href) return;

    event.preventDefault();
    parent.postMessage(
      { pluginMessage: { type: 'openExternal', url: link.href } },
      '*'
    );
  };

  return (
    <PluginEnvironmentContext.Provider
      value={environment ?? defaultPluginEnvironment}
    >
      <div
        ref={wrapperRef}
        className={`${styles.container} ${isPanel ? styles.panelLayout : ''}`}
        onClickCapture={handleLinkClick}
      >
        <Toast ref={toastRef} />
        {renderView()}
        {isCodePreviewOpen && (
          <CodePreviewView
            generatedTokens={generatedTokens}
            pushSelection={pushSelection}
            isLoading={isPreviewLoading}
            onClose={isPanel ? () => setIsCodePreviewOpen(false) : undefined}
          />
        )}
      </div>
    </PluginEnvironmentContext.Provider>
  );
};

export default Container;
