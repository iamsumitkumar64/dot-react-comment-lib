'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CommentSortOption, NestedComments, useCommentTree } from '../../lib';
import { getVersionBundle } from '../../data/versions';
import { CodeBlock } from './CodeBlock';
import { useDocsVersion } from './DocsVersionProvider';
import pgStyles from './PlaygroundClient.module.css';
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

export const PlaygroundClient: React.FC<PlaygroundClientProps> = ({ version }) => {
  const { version: contextVersion } = useDocsVersion();
  const activeVersion = version ?? contextVersion;
  const bundle = getVersionBundle(activeVersion);
  const caps = bundle.playground;
  const [roleKey, setRoleKey] = useState<'admin' | 'author' | 'guest'>('admin');
  const [enableNesting, setEnableNesting] = useState(true);
  const [maxDepth, setMaxDepth] = useState(4);
  const [indentMode, setIndentMode] = useState<'capped' | 'flat-replies' | 'step'>('capped');
  const [maxVisualDepth, setMaxVisualDepth] = useState(3);
  const [showAvatars, setShowAvatars] = useState(true);
  const [showThreadLines, setShowThreadLines] = useState(true);
  const [enableReactions, setEnableReactions] = useState(true);
  const [enableMentions, setEnableMentions] = useState(caps.supportsMentions);
  const [enableBasicFormatting, setEnableBasicFormatting] = useState(caps.supportsBasicFormatting);
  const [showSearchControl, setShowSearchControl] = useState(caps.supportsSearchControl);
  const [enableVotes, setEnableVotes] = useState(true);
  const [enableAttachments, setEnableAttachments] = useState(true);
  const [persistDrafts, setPersistDrafts] = useState(false);
  const [showCharacterCount, setShowCharacterCount] = useState(true);
  const [sortBy, setSortBy] = useState<CommentSortOption>('newest');
  const [activeTab, setActiveTab] = useState<'split' | 'preview' | 'code'>('split');
  const [themePreset, setThemePreset] = useState<'default' | 'indigo' | 'emerald' | 'slate'>('default');
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  const currentUser = DEMO_USERS[roleKey];

  const { comments, addComment, editComment, deleteComment, reactToComment, voteComment, pinComment, setTree } =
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
      ...(caps.supportsAntiSquish
        ? [`        indentMode: '${indentMode}',`, `        maxVisualDepth: ${maxVisualDepth},`]
        : []),
      `        showAvatars: ${showAvatars},`,
      `        showThreadLines: ${showThreadLines},`,
      `        enableReactions: ${enableReactions},`,
      ...(caps.supportsMentions ? [`        enableMentions: ${enableMentions},`] : []),
      ...(caps.supportsBasicFormatting
        ? [`        enableBasicFormatting: ${enableBasicFormatting},`]
        : []),
      ...(caps.supportsSearchControl ? [`        showSearchControl: ${showSearchControl},`] : []),
      ...(caps.supportsVotes && enableVotes ? [`        voteMode: 'updown',`] : []),
      ...(caps.supportsAttachments ? [`        enableAttachments: ${enableAttachments},`] : []),
      ...(caps.supportsDrafts ? [`        persistDrafts: ${persistDrafts},`] : []),
      ...(caps.supportsLinkifyUrls ? [`        linkifyUrls: true,`] : []),
      `        sortBy: '${sortBy}',`,
    ].join('\n');

    const mentionUsersDecl = caps.supportsMentions ? `\nconst mentionUsers = ${mentionUsersJson};\n` : '';
    const mentionUsersProp = caps.supportsMentions ? `\n      mentionUsers={mentionUsers}` : '';

    const themeVarsMap: Record<'indigo' | 'emerald' | 'slate', Record<string, string>> = {
      indigo: { '--drc-accent': '#4f46e5', '--drc-radius': '12px' },
      emerald: { '--drc-accent': '#059669', '--drc-radius': '14px' },
      slate: { '--drc-accent': '#0f172a', '--drc-radius': '6px' },
    };

    const adapterProp =
      caps.supportsFrameworkSwitcher && themePreset !== 'default'
        ? `\n      style={${JSON.stringify(themeVarsMap[themePreset])} as React.CSSProperties}`
        : '';

    return `// ${caps.installCommand}
import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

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
    indentMode,
    maxVisualDepth,
    showAvatars,
    showThreadLines,
    enableReactions,
    enableMentions,
    enableBasicFormatting,
    showSearchControl,
    enableVotes,
    enableAttachments,
    persistDrafts,
    themePreset,
  ]);

  return (
    <div className={pgStyles.pageWrap}>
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

      <div className={pgStyles.headerRow}>
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Interactive Playground ({bundle.meta.shortLabel})
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
            Toggle any preference and copy the exact live-synced JSX code.
          </p>
        </div>
        <div className={pgStyles.headerControls}>
          <div className="inline-flex flex-wrap rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 text-xs font-semibold">
            {(['split', 'preview', 'code'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg capitalize cursor-pointer transition-colors ${activeTab === tab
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
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)] cursor-pointer"
          >
            ↺ Reset Comments
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setMobileControlsOpen((o) => !o)}
        aria-expanded={mobileControlsOpen}
        className={pgStyles.mobileToggleBtn}
      >
        <span>🎛️ Live Configuration</span>
        <span>{mobileControlsOpen ? 'Hide ▲' : 'Show ▼'}</span>
      </button>

      <div className={pgStyles.grid}>
        <aside
          className={`${pgStyles.sidebar} ${!mobileControlsOpen ? pgStyles.sidebarCollapsed : ''}`}
        >
          <h2 className="text-sm font-bold">Live Configuration</h2>

          {caps.supportsFrameworkSwitcher && (
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                CSS Token Theme (<code className="font-mono">--drc-*</code>)
              </label>
              <StyledSelect
                ariaLabel="Select CSS token theme"
                value={themePreset}
                onChange={(val) => setThemePreset(val as 'default' | 'indigo' | 'emerald' | 'slate')}
                options={[
                  { value: 'default', label: 'Zero-Dep Default' },
                  { value: 'indigo', label: 'Indigo Rounded' },
                  { value: 'emerald', label: 'Emerald Soft' },
                  { value: 'slate', label: 'Slate Sharp' },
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

          {caps.supportsAntiSquish && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Indent Mode (<code className="font-mono">indentMode</code>)
                </label>
                <StyledSelect
                  ariaLabel="Select indent mode"
                  value={indentMode}
                  onChange={(val) => setIndentMode(val as 'capped' | 'flat-replies' | 'step')}
                  options={[
                    { value: 'capped', label: 'Capped (Recommended)' },
                    { value: 'flat-replies', label: 'Flat Replies (YouTube)' },
                    { value: 'step', label: 'Step (Unlimited)' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  <code className="font-mono">config.maxVisualDepth</code>: {maxVisualDepth}
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={maxVisualDepth}
                  onChange={(e) => setMaxVisualDepth(Number(e.target.value))}
                  className="w-full accent-[var(--accent)]"
                />
              </div>
            </>
          )}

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
              ['voteMode (updown)', enableVotes, setEnableVotes, Boolean(caps.supportsVotes)],
              ['enableAttachments', enableAttachments, setEnableAttachments, Boolean(caps.supportsAttachments)],
              ['persistDrafts', persistDrafts, setPersistDrafts, Boolean(caps.supportsDrafts)],
              ['showCharacterCount', showCharacterCount, setShowCharacterCount, Boolean(caps.supportsDrafts)],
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
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${checked ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                        }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
                          }`}
                      />
                    </button>
                  </div>
                );
              })}
          </div>
        </aside>

        {/* Live Component + Live Generated Code */}
        <div className={pgStyles.mainCol}>
          {activeTab !== 'code' && (
            <div className={pgStyles.previewCard}>
                <NestedComments
                  comments={comments}
                  currentUser={currentUser}
                  mentionUsers={DEMO_MENTION_USERS}
                  style={
                    caps.supportsFrameworkSwitcher && themePreset === 'indigo'
                      ? ({ '--drc-accent': '#4f46e5', '--drc-radius': '12px' } as React.CSSProperties)
                      : caps.supportsFrameworkSwitcher && themePreset === 'emerald'
                        ? ({ '--drc-accent': '#059669', '--drc-radius': '14px' } as React.CSSProperties)
                        : caps.supportsFrameworkSwitcher && themePreset === 'slate'
                          ? ({ '--drc-accent': '#0f172a', '--drc-radius': '6px' } as React.CSSProperties)
                          : undefined
                  }
                  config={{
                    enableNesting,
                    maxDepth,
                    indentMode: caps.supportsAntiSquish ? indentMode : 'step',
                    maxVisualDepth: caps.supportsAntiSquish ? maxVisualDepth : 5,
                    showAvatars,
                    showThreadLines,
                    enableReactions,
                    enableMentions: caps.supportsMentions && enableMentions,
                    enableBasicFormatting: caps.supportsBasicFormatting && enableBasicFormatting,
                    showSearchControl: caps.supportsSearchControl && showSearchControl,
                    voteMode: caps.supportsVotes && enableVotes ? 'updown' : 'none',
                    enableAttachments: Boolean(caps.supportsAttachments && enableAttachments),
                    persistDrafts: Boolean(caps.supportsDrafts && persistDrafts),
                    draftKey: 'playground-demo',
                    showCharacterCount: Boolean(caps.supportsDrafts && showCharacterCount),
                    linkifyUrls: caps.supportsLinkifyUrls,
                    sortBy,
                  }}
                  getCommentUrl={(c) => `#comment-${c.id}`}
                  permissions={{
                    canReply: (_, u) => u?.role !== 'Guest',
                    canReact: (_, u) => u?.role !== 'Guest',
                    canEdit: (c, u) => c.author.id === u?.id,
                    canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
                    canPin: (_, u) => u?.role === 'Admin',
                  }}
                  onSubmitComment={({ content, parentId, attachments }) => {
                      addComment(content, parentId, currentUser, attachments);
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
                    onVoteComment={({ id, direction }) => {
                      voteComment(id, direction);
                    }}
                    onPinComment={({ id }) => {
                      pinComment(id);
                    }}
                  />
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
