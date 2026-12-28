'use client';

import React, { useMemo, useState, type CSSProperties } from 'react';
import { NestedComments, useCommentTree } from '../../lib';
import type { ReferencePreset } from '../../data/referencePresets';
import { CodeBlock } from './CodeBlock';
import { DEMO_USERS, STANDARD_DEMO_COMMENTS } from './demos/sampleData';

export interface ReferencePresetCardProps {
  preset: ReferencePreset;
  globalEnableNesting: boolean;
  globalShowAvatars: boolean | null;
  globalEnableReactions: boolean;
}

function toPascalCase(id: string): string {
  return id
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function indentBlock(json: string, spaces: number): string {
  const pad = ' '.repeat(spaces);
  return json
    .split('\n')
    .map((line, i) => (i === 0 ? line : `${pad}${line}`))
    .join('\n');
}

function buildFullPresetCode(
  preset: ReferencePreset,
  mergedConfig: Record<string, unknown>,
  hasOverride: boolean
): string {
  const componentName = `${toPascalCase(preset.id)}Comments`;
  const labelsProp = preset.labels
    ? `\n        labels={${indentBlock(JSON.stringify(preset.labels, null, 2), 8)}}`
    : '';
  const overrideNote = hasOverride ? ' // Includes active gallery overrides' : '';

  return `// ${preset.name} (${preset.group})
// ${preset.description}
import React from 'react';
import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = {
  id: 'u1',
  name: 'Aarav Sharma',
  role: 'Admin',
  avatarUrl: 'https://i.pravatar.cc/150?img=11',
};

const initialComments = [
  {
    id: '101',
    parentId: null,
    content: 'Check **${preset.name}** styling with @mentions and https://dot-react-comment-lib.vercel.app',
    createdAt: '2025-02-14T10:30:00.000Z',
    author: currentUser,
    isPinned: true,
    reactions: [{ emoji: '👍', count: 4, hasReacted: false }],
  },
];

export function ${componentName}() {
  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <div style={${indentBlock(JSON.stringify(preset.wrapperStyle, null, 2), 4)}}>
      <NestedComments
        comments={comments}
        currentUser={currentUser}${overrideNote}
        config={${indentBlock(JSON.stringify(mergedConfig, null, 2), 8)}}
        styles={${indentBlock(JSON.stringify(preset.styles, null, 2), 8)}}${labelsProp}
        onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
        onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
      />
    </div>
  );
}`;
}

export const ReferencePresetCard: React.FC<ReferencePresetCardProps> = ({
  preset,
  globalEnableNesting,
  globalShowAvatars,
  globalEnableReactions,
}) => {
  const [view, setView] = useState<'preview' | 'code'>('preview');

  const { comments, addComment, reactToComment, voteComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const scopedVars: CSSProperties = useMemo(
    () =>
      ({
        '--drc-accent': preset.primaryColor,
        '--drc-surface': preset.paperBg,
        '--drc-text': preset.textColor || (preset.colorScheme === 'dark' ? '#f8fafc' : '#0f172a'),
        '--drc-text-muted': preset.colorScheme === 'dark' ? '#94a3b8' : '#64748b',
        '--drc-border': preset.colorScheme === 'dark' ? 'rgba(148, 163, 184, 0.25)' : '#e2e8f0',
      }) as CSSProperties,
    [preset]
  );

  const mergedConfig = useMemo(
    () => ({
      ...preset.config,
      enableNesting: globalEnableNesting,
      enableReactions: globalEnableReactions,
      showAvatars: globalShowAvatars !== null ? globalShowAvatars : preset.config.showAvatars ?? true,
      showSortControl: false,
      linkifyUrls: true,
      enableBasicFormatting: true,
    }),
    [preset.config, globalEnableNesting, globalEnableReactions, globalShowAvatars]
  );

  const liveCodeExample = useMemo(() => {
    const hasOverride =
      !globalEnableNesting || !globalEnableReactions || globalShowAvatars !== null;
    return buildFullPresetCode(preset, mergedConfig, hasOverride);
  }, [preset, mergedConfig, globalEnableNesting, globalEnableReactions, globalShowAvatars]);

  return (
    <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden flex flex-col">
      <div className="p-3 sm:p-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3 flex-wrap">
        <div className="flex-1 min-w-0 w-full sm:w-auto">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="font-bold text-base m-0 text-[var(--text-primary)]">{preset.name}</h3>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[var(--accent)] text-[var(--accent)]">
              {preset.group}
            </span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
            {preset.description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {preset.swatches.map((hex, i) => (
              <span
                key={i}
                title={hex}
                className="w-3.5 h-3.5 rounded-full border border-[var(--border-subtle)] inline-block"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>

          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setView('preview')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                view === 'preview'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                  : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              Live
            </button>
            <button
              type="button"
              onClick={() => setView('code')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                view === 'code'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                  : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              Code
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 flex-1 min-w-0">
        {view === 'preview' ? (
          <div style={{ ...preset.wrapperStyle, ...scopedVars }}>
            <NestedComments
              comments={comments}
              currentUser={DEMO_USERS.admin}
              config={mergedConfig}
              styles={preset.styles}
              labels={preset.labels}
              getCommentUrl={(c) => `#${preset.id}-${c.id}`}
              onSubmitComment={({ content, parentId, attachments }) => {
                addComment(content, parentId, DEMO_USERS.admin, attachments);
              }}
              onReactComment={({ id, emoji }) => {
                reactToComment(id, emoji);
              }}
              onVoteComment={({ id, direction }) => {
                voteComment(id, direction);
              }}
            />
          </div>
        ) : (
          <CodeBlock
            code={liveCodeExample}
            title={`${preset.id}.tsx (full explanatory recipe)`}
            maxHeightClassName="max-h-[440px] overflow-y-auto"
          />
        )}
      </div>
    </div>
  );
};
