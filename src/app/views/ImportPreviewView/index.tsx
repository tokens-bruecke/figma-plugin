import React from 'react';
import styles from './styles.module.scss';

import { Button, Panel, PanelHeader, Stack, Text } from 'react-figma-ui/ui';

import { isEmptyPreview } from '@common/transform/previewImport';

interface ViewProps {
  preview: ImportPreviewI;
  /** Where the tokens come from: a file name or a server */
  source: string;
  isImporting: boolean;
  onImport: () => void;
  onCancel: () => void;
}

// Rendering thousands of rows would freeze the plugin
const MAX_ROWS = 200;

const detailLabels: Record<ImportPreviewVariableI['details'][number], string> =
  {
    description: 'Description',
    scopes: 'Scopes',
    codeSyntax: 'Code syntax',
  };

const Value = ({ value }: { value: ImportPreviewValueI }) => (
  <span className={styles.value}>
    {value.color && (
      <span className={styles.swatch} aria-hidden>
        <span style={{ background: value.color }} />
      </span>
    )}
    {value.text}
  </span>
);

const VariableRow = ({ variable }: { variable: ImportPreviewVariableI }) => (
  <li className={styles.variable}>
    <Text className={styles.variableName}>{variable.name}</Text>
    {variable.values.map(({ mode, before, after }) => (
      <Text key={mode ?? ''} className={styles.change}>
        {mode && <span>{mode}: </span>}
        {before && (
          <>
            <Value value={before} />
            <span aria-label="becomes"> → </span>
          </>
        )}
        <Value value={after} />
      </Text>
    ))}
    {variable.details.length > 0 && (
      <Text className={styles.change}>
        {variable.details.map((detail) => detailLabels[detail]).join(', ')}{' '}
        updated
      </Text>
    )}
  </li>
);

interface GroupProps {
  title: string;
  count: number;
  hint?: string;
  isOpen?: boolean;
  /** One row per item, already cut to `MAX_ROWS` */
  children: React.ReactNode;
}

const Group = ({ title, count, hint, isOpen, children }: GroupProps) => {
  if (count === 0) return null;

  return (
    <details className={styles.group} open={isOpen}>
      <summary>
        <Text>
          {title} <span className={styles.count}>{count}</span>
        </Text>
      </summary>
      {hint && <Text className={styles.hint}>{hint}</Text>}
      <ul>{children}</ul>
      {count > MAX_ROWS && (
        <Text className={styles.hint}>and {count - MAX_ROWS} more</Text>
      )}
    </details>
  );
};

const CollectionSection = ({
  collection,
}: {
  collection: ImportPreviewCollectionI;
}) => {
  const { renamedMode, addedModes, added, changed, notInFile } = collection;

  return (
    <section className={styles.collection}>
      <Text className={styles.collectionName}>
        {collection.name}
        {collection.isNew && <span className={styles.badge}>New</span>}
      </Text>

      {renamedMode && (
        <Text className={styles.hint}>
          Mode {renamedMode.from} becomes {renamedMode.to}
        </Text>
      )}
      {addedModes.length > 0 && (
        <Text className={styles.hint}>
          New {addedModes.length === 1 ? 'mode' : 'modes'}:{' '}
          {addedModes.join(', ')}
        </Text>
      )}

      <Group title="Changed" count={changed.length} isOpen>
        {changed.slice(0, MAX_ROWS).map((variable) => (
          <VariableRow key={variable.name} variable={variable} />
        ))}
      </Group>
      <Group title="Added" count={added.length}>
        {added.slice(0, MAX_ROWS).map((variable) => (
          <VariableRow key={variable.name} variable={variable} />
        ))}
      </Group>
      <Group
        title="Not in the import"
        count={notInFile.length}
        hint="These variables stay as they are."
      >
        {notInFile.slice(0, MAX_ROWS).map((name) => (
          <li key={name} className={styles.variable}>
            <Text className={styles.variableName}>{name}</Text>
          </li>
        ))}
      </Group>
      {collection.unchangedCount > 0 && (
        <Text className={styles.hint}>
          {collection.unchangedCount} unchanged
        </Text>
      )}
    </section>
  );
};

/** What an import would change in the file, before it runs. */
export const ImportPreviewView = ({
  preview,
  source,
  isImporting,
  onImport,
  onCancel,
}: ViewProps) => {
  const { collections, issues } = preview;
  const isEmpty = isEmptyPreview(preview);

  const count = (key: 'added' | 'changed') =>
    collections.reduce((sum, collection) => sum + collection[key].length, 0);

  const summary = (() => {
    if (collections.length === 0) return 'No tokens found.';
    if (!isEmpty) {
      return `${count('changed')} changed, ${count('added')} added`;
    }
    return issues.length > 0
      ? 'Nothing to import.'
      : 'Nothing to import: the variables already match.';
  })();

  return (
    <Panel hasLeftRightPadding={false} hasTopBottomPadding bottomBorder={false}>
      <Stack hasLeftRightPadding={false}>
        <PanelHeader
          title="Review import"
          isActive
          hasBackButton
          onClick={isImporting ? undefined : onCancel}
        />
      </Stack>

      <Stack hasLeftRightPadding hasTopBottomPadding>
        <div className={styles.content}>
          <div className={styles.summary}>
            <Text className={styles.source}>From {source}</Text>
            <Text className={styles.hint}>{summary}</Text>
          </div>

          <div className={styles.list} tabIndex={0}>
            <Group title="Skipped" count={issues.length} isOpen>
              {issues.slice(0, MAX_ROWS).map((issue, index) => (
                <li key={index} className={styles.variable}>
                  <Text className={styles.issue}>{issue}</Text>
                </li>
              ))}
            </Group>
            {collections.map((collection, index) => (
              <CollectionSection key={index} collection={collection} />
            ))}
          </div>

          <div className={styles.actions}>
            <Button
              label="Cancel"
              secondary
              disabled={isImporting}
              onClick={onCancel}
            />
            <Button
              label="Import"
              loading={isImporting}
              disabled={isEmpty}
              onClick={onImport}
            />
          </div>
        </div>
      </Stack>
    </Panel>
  );
};
