'use client';

import React, { useState, type CSSProperties } from 'react';
import { getVersionBundle } from '../../../data/versions';
import { NestedComments, useCommentTree } from '../../../lib';
import { CodeBlock } from '../CodeBlock';
import { useDocsVersion } from '../DocsVersionProvider';
import { DEMO_MENTION_USERS, DEMO_USERS, STANDARD_DEMO_COMMENTS } from './sampleData';

type ThemePresetKey = 'default' | 'indigo' | 'emerald' | 'slate';

const THEME_VARS: Record<ThemePresetKey, CSSProperties> = {
  default: {},
  indigo: {
    '--drc-accent': '#4f46e5',
    '--drc-accent-soft': 'rgba(79, 70, 229, 0.12)',
    '--drc-border': '#e2e8f0',
    '--drc-radius': '12px',
  } as CSSProperties,
  emerald: {
    '--drc-accent': '#059669',
    '--drc-accent-soft': 'rgba(5, 150, 105, 0.12)',
    '--drc-border': '#d1fae5',
    '--drc-radius': '14px',
  } as CSSProperties,
  slate: {
    '--drc-accent': '#0f172a',
    '--drc-accent-soft': 'rgba(15, 23, 42, 0.08)',
    '--drc-border': '#cbd5e1',
    '--drc-radius': '6px',
  } as CSSProperties,
};

const THEME_SNIPPETS: Record<ThemePresetKey, string> = {
  default: `// Zero UI library dependencies (only React 18/19 required)
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  mentionUsers={mentionUsers}
  config={{ enableMentions: true, enableBasicFormatting: true, showSearchControl: true }}
/>`,
  indigo: `// Indigo rounded CSS token overrides
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  style={{ '--drc-accent': '#4f46e5', '--drc-radius': '12px' } as React.CSSProperties}
/>`,
  emerald: `// Emerald soft CSS token overrides
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  style={{ '--drc-accent': '#059669', '--drc-radius': '14px' } as React.CSSProperties}
/>`,
  slate: `// Slate sharp CSS token overrides
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  style={{ '--drc-accent': '#0f172a', '--drc-radius': '6px' } as React.CSSProperties}
/>`,
};

export const FrameworkAdapterDemo: React.FC = () => {
  const { version } = useDocsVersion();
  const bundle = getVersionBundle(version);
  const [theme, setTheme] = useState<ThemePresetKey>('default');
  const { comments, addComment, editComment, deleteComment, reactToComment, pinComment } =
    useCommentTree({
      initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
      currentUser: DEMO_USERS.admin,
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--text-secondary)] m-0">
          Pick a CSS token theme preset below — zero external UI dependencies required:
        </p>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
          {bundle.meta.shortLabel} · {bundle.playground.installCommand}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['default', 'Zero-Dep Default'],
            ['indigo', 'Indigo Rounded'],
            ['emerald', 'Emerald Soft'],
            ['slate', 'Slate Sharp'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTheme(key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              theme === key
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          mentionUsers={DEMO_MENTION_USERS}
          config={{
            enableMentions: true,
            enableBasicFormatting: true,
            showSearchControl: true,
            linkifyUrls: true,
          }}
          style={THEME_VARS[theme]}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
          onEditComment={({ id, content }) => editComment(id, content)}
          onDeleteComment={({ id }) => deleteComment(id, true)}
          onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
          onPinComment={({ id }) => pinComment(id)}
        />
      </div>

      <CodeBlock code={THEME_SNIPPETS[theme]} title={`${theme}-theme.tsx`} />
    </div>
  );
};
