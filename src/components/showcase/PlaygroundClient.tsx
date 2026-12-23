'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CommentSortOption, NestedComments, useCommentTree } from '../../lib';
import { antdThemeVars } from '../../lib/antd';
import { herouiThemeVars } from '../../lib/heroui';
import { NestedComments as MuiNestedComments } from '../../lib/mui';
import { getVersionBundle, LATEST_VERSION } from '../../data/versions';
import { DemoMuiTheme } from './SiteThemeProvider';
import { CodeBlock } from './CodeBlock';
import { StyledSelect } from './StyledSelect';
import { VersionBanner } from './VersionBanner';
import {
  DEMO_MENTION_USERS,
  DEMO_USERS,
  STANDARD_DEMO_COMMENTS,
} from './demos/sampleData';

export interface PlaygroundClientProps {
  version?: string;
}

export const PlaygroundClient: React.FC<PlaygroundClientProps> = ({
  version = LATEST_VERSION,
}) => {
  const bundle = getVersionBundle(version);
  const caps = bundle.playground;
  const [roleKey, setRoleKey] = useState<'admin' | 'author' | 'guest'>('admin');
  const [enableNesting, setEnableNesting] = useState(true);
  const [maxDepth, setMaxDepth] = useState(4);
  const [showAvatars, setShowAvatars] = useState(true);
  const [showThreadLines, setShowThreadLines] = useState(true);
  const [enableReactions, setEnableReactions] = useState(true);
  const [enableMentions, setEnableMentions] = useState(caps.supportsMentions);
  const [enableBasicFormatting, setEnableBasicFormatting] = useState(caps.supportsBasicFormatting);
  const [showSearchControl, setShowSearchControl] = useState(caps.supportsSearchControl);
  const [sortBy, setSortBy] = useState<CommentSortOption>('newest');
  const [activeTab, setActiveTab] = useState<'split' | 'preview' | 'code'>('split');
  const [uiFramework, setUiFramework] = useState<'default' | 'mui' | 'heroui' | 'antd'>('default');

  const currentUser = DEMO_USERS[roleKey];

  const { comments, addComment, editComment, deleteComment, reactToComment, pinComment, setTree } =
    useCommentTree({
      initialData: STANDARD_DEMO_COMMENTS,
      currentUser,
      sortBy,
    });

  const generatedCode = useMemo(() => {
    const userSnippet =
      roleKey === 'admin'
        ? `{ id: 'u1', name: 'Aarav Sharma', role: 'Admin', avatar: '/avatars/aarav.png' }`
        : roleKey === 'author'
          ? `{ id: 'u2', name: 'Priya Patel', role: 'Author', avatar: '/avatars/priya.png' }`
          : `{ id: 'guest', name: 'Guest Viewer', role: 'Guest' }`;

    const mentionUsersJson = JSON.stringify(DEMO_MENTION_USERS, null, 2);
    const initialCommentsJson = JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2);

    const configLines = [
      `        enableNesting: ${enableNesting},`,
      `        maxDepth: ${maxDepth},`,
      `        showAvatars: ${showAvatars},`,
      `        showThreadLines: ${showThreadLines},`,
      `        enableReactions: ${enableReactions},`,
      ...(caps.supportsMentions ? [`        enableMentions: ${enableMentions},`] : []),
      ...(caps.supportsBasicFormatting
        ? [`        enableBasicFormatting: ${enableBasicFormatting},`]
        : []),
      ...(caps.supportsSearchControl ? [`        showSearchControl: ${showSearchControl},`] : []),
      ...(caps.supportsLinkifyUrls ? [`        linkifyUrls: true,`] : []),
      `        sortBy: '${sortBy}',`,
    ].join('\n');

    const mentionUsersDecl = caps.supportsMentions ? `\nconst mentionUsers = ${mentionUsersJson};\n` : '';
    const mentionUsersProp = caps.supportsMentions ? `\n      mentionUsers={mentionUsers}` : '';

    const frameworkImport =
      caps.supportsFrameworkSwitcher && uiFramework === 'mui'
        ? `import { NestedComments, useCommentTree } from 'dot-react-comment-lib/mui';`
        : caps.supportsFrameworkSwitcher && uiFramework === 'heroui'
          ? `import { Button, Textarea, Input, Avatar, Chip } from '@heroui/react';\nimport { NestedComments, useCommentTree } from 'dot-react-comment-lib';\nimport { createHeroUIAdapter, herouiThemeVars } from 'dot-react-comment-lib/heroui';\n\nconst uiAdapter = createHeroUIAdapter({ Button, Textarea, Input, Avatar, Chip });`
          : caps.supportsFrameworkSwitcher && uiFramework === 'antd'
            ? `import { Button, Input, Select, Avatar, Tag, Modal } from 'antd';\nimport { NestedComments, useCommentTree } from 'dot-react-comment-lib';\nimport { createAntdAdapter, antdThemeVars } from 'dot-react-comment-lib/antd';\n\nconst uiAdapter = createAntdAdapter({ Button, Input, Select, Avatar, Tag, Modal });`
            : `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';`;

    const adapterProp =
      caps.supportsFrameworkSwitcher && (uiFramework === 'heroui' || uiFramework === 'antd')
        ? `\n      uiAdapter={uiAdapter}\n      style={${uiFramework === 'heroui' ? 'herouiThemeVars' : 'antdThemeVars'}}`
        : '';

    return `// ${caps.installCommand}
${frameworkImport}

const currentUser = ${userSnippet};
${mentionUsersDecl}
const initialComments = ${initialCommentsJson};

export function CommentsPlayground() {
  const {
    comments,
    addComment,
    editComment,
    deleteComment,
    reactToComment,
    pinComment,
  } = useCommentTree({
    initialData: initialComments,
    currentUser,
    sortBy: '${sortBy}',
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}${mentionUsersProp}${adapterProp}
      config={{
${configLines}
      }}
      permissions={{
        canReply: (_, u) => u?.role !== 'Guest',
        canReact: (_, u) => u?.role !== 'Guest',
        canEdit: (c, u) => c.author.id === u?.id,
        canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
        canPin: (_, u) => u?.role === 'Admin',
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId, currentUser)}
      onEditComment={({ id, content }) => editComment(id, content)}
      onDeleteComment={({ id }) => deleteComment(id, true)}
      onReactComment={({ id, emoji }) => reactToComment(id, emoji, currentUser)}
      onPinComment={({ id }) => pinComment(id)}
    />
  );
}`;
  }, [
    caps,
    roleKey,
    sortBy,
    enableNesting,
    maxDepth,
    showAvatars,
    showThreadLines,
    enableReactions,
    enableMentions,
    enableBasicFormatting,
    showSearchControl,
    uiFramework,
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <VersionBanner version={bundle.meta.version} latestHref="/playground" />

      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-3">
        <Link href="/" className="hover:text-[var(--text-primary)]">
          Directory
        </Link>
        <span>/</span>
        <span className="font-semibold text-[var(--text-primary)]">
          Full Playground · {bundle.meta.shortLabel}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Interactive Playground ({bundle.meta.shortLabel})
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Toggle any preference on the left and copy the exact live-synced JSX code on the right.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            {(['split', 'preview', 'code'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg capitalize cursor-pointer transition-colors ${
                  activeTab === tab
                    ? 'bg-[var(--accent)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab === 'split' ? 'Preview + Code' : tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setTree(
                STANDARD_DEMO_COMMENTS.map((c) => ({
                  ...c,
                  depth: 0,
                  replies: [],
                }))
              )
            }
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] cursor-pointer"
          >
            ↺ Reset Comments
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        {/* Sticky Controls Panel */}
        <aside className="lg:sticky lg:top-24 p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4">
          <h2 className="text-sm font-bold">Live Configuration</h2>

          {caps.supportsFrameworkSwitcher && (
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                UI Framework (<code className="font-mono">uiAdapter</code>)
              </label>
              <StyledSelect
                ariaLabel="Select UI framework"
                value={uiFramework}
                onChange={(val) => setUiFramework(val as 'default' | 'mui' | 'heroui' | 'antd')}
                options={[
                  { value: 'default', label: 'Zero-Dep Default' },
                  { value: 'mui', label: 'Material UI (mui)' },
                  { value: 'heroui', label: 'HeroUI (heroui)' },
                  { value: 'antd', label: 'Ant Design (antd)' },
                ]}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Acting User (RBAC)
            </label>
            <StyledSelect
              ariaLabel="Select acting user"
              value={roleKey}
              onChange={(val) => setRoleKey(val as 'admin' | 'author' | 'guest')}
              options={[
                { value: 'admin', label: 'Aarav Sharma (Admin)' },
                { value: 'author', label: 'Priya Patel (Author)' },
                { value: 'guest', label: 'Guest Viewer (Read-only)' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Sort By (<code className="font-mono">config.sortBy</code>)
            </label>
            <StyledSelect
              ariaLabel="Select comment sort order"
              value={sortBy}
              onChange={(val) => setSortBy(val as CommentSortOption)}
              options={[
                { value: 'newest', label: 'Newest first' },
                { value: 'oldest', label: 'Oldest first' },
                { value: 'mostUpvoted', label: 'Most upvoted' },
                { value: 'mostReplies', label: 'Most replies' },
              ]}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              <code className="font-mono">config.maxDepth</code>: {maxDepth}
            </label>
            <input
              type="range"
              min={0}
              max={6}
              value={maxDepth}
              onChange={(e) => setMaxDepth(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)] text-xs font-medium">
            {[
              ['enableNesting', enableNesting, setEnableNesting, true],
              ['showAvatars', showAvatars, setShowAvatars, true],
              ['showThreadLines', showThreadLines, setShowThreadLines, true],
              ['enableReactions', enableReactions, setEnableReactions, true],
              ['enableMentions', enableMentions, setEnableMentions, caps.supportsMentions],
              [
                'enableBasicFormatting',
                enableBasicFormatting,
                setEnableBasicFormatting,
                caps.supportsBasicFormatting,
              ],
              ['showSearchControl', showSearchControl, setShowSearchControl, caps.supportsSearchControl],
            ]
              .filter(([, , , supported]) => Boolean(supported))
              .map(([label, val, setter]) => {
                const checked = Boolean(val);
                return (
                  <div key={label as string} className="flex items-center justify-between gap-2">
                    <span className="font-mono">{label as string}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={label as string}
                      onClick={() => (setter as (v: boolean) => void)(!checked)}
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        checked ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                          checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
          </div>
        </aside>

        {/* Live Component + Live Generated Code */}
        <div className="space-y-6 min-w-0">
          {activeTab !== 'code' && (
            <div className="p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] min-w-0">
              <DemoMuiTheme>
                {caps.supportsFrameworkSwitcher && uiFramework === 'mui' ? (
                  <MuiNestedComments
                    comments={comments}
                    currentUser={currentUser}
                    mentionUsers={DEMO_MENTION_USERS}
                    config={{
                      enableNesting,
                      maxDepth,
                      showAvatars,
                      showThreadLines,
                      enableReactions,
                      enableMentions,
                      enableBasicFormatting,
                      showSearchControl,
                      linkifyUrls: true,
                      sortBy,
                    }}
                    permissions={{
                      canReply: (_, u) => u?.role !== 'Guest',
                      canReact: (_, u) => u?.role !== 'Guest',
                      canEdit: (c, u) => c.author.id === u?.id,
                      canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
                      canPin: (_, u) => u?.role === 'Admin',
                    }}
                    onSubmitComment={({ content, parentId }) => {
                      addComment(content, parentId, currentUser);
                    }}
                    onEditComment={({ id, content }) => {
                      editComment(id, content);
                    }}
                    onDeleteComment={({ id }) => {
                      deleteComment(id, true);
                    }}
                    onReactComment={({ id, emoji }) => {
                      reactToComment(id, emoji, currentUser);
                    }}
                    onPinComment={({ id }) => {
                      pinComment(id);
                    }}
                  />
                ) : (
                  <NestedComments
                    comments={comments}
                    currentUser={currentUser}
                    mentionUsers={DEMO_MENTION_USERS}
                    style={
                      caps.supportsFrameworkSwitcher && uiFramework === 'heroui'
                        ? herouiThemeVars
                        : caps.supportsFrameworkSwitcher && uiFramework === 'antd'
                          ? antdThemeVars
                          : undefined
                    }
                    config={{
                      enableNesting,
                      maxDepth,
                      showAvatars,
                      showThreadLines,
                      enableReactions,
                      enableMentions,
                      enableBasicFormatting,
                      showSearchControl,
                      linkifyUrls: true,
                      sortBy,
                    }}
                    permissions={{
                      canReply: (_, u) => u?.role !== 'Guest',
                      canReact: (_, u) => u?.role !== 'Guest',
                      canEdit: (c, u) => c.author.id === u?.id,
                      canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
                      canPin: (_, u) => u?.role === 'Admin',
                    }}
                    onSubmitComment={({ content, parentId }) => {
                      addComment(content, parentId, currentUser);
                    }}
                    onEditComment={({ id, content }) => {
                      editComment(id, content);
                    }}
                    onDeleteComment={({ id }) => {
                      deleteComment(id, true);
                    }}
                    onReactComment={({ id, emoji }) => {
                      reactToComment(id, emoji, currentUser);
                    }}
                    onPinComment={({ id }) => {
                      pinComment(id);
                    }}
                  />
                )}
              </DemoMuiTheme>
            </div>
          )}

          {activeTab !== 'preview' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-bold">Exact Live Code for Current Preferences</h2>
                <span className="text-xs text-[var(--text-secondary)]">
                  Auto-updates as you toggle controls
                </span>
              </div>
              <CodeBlock
                code={generatedCode}
                title="CommentsPlayground.tsx (with data & live params)"
                maxHeightClassName="max-h-[520px] overflow-y-auto"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
