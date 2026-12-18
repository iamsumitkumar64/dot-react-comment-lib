'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CommentSortOption, NestedComments, useCommentTree } from '../../lib';
import { DemoMuiTheme } from './SiteThemeProvider';
import { CodeBlock } from './CodeBlock';
import {
  DEMO_MENTION_USERS,
  DEMO_USERS,
  STANDARD_DEMO_COMMENTS,
} from './demos/sampleData';

export const PlaygroundClient: React.FC = () => {
  const [roleKey, setRoleKey] = useState<'admin' | 'author' | 'guest'>('admin');
  const [enableNesting, setEnableNesting] = useState(true);
  const [maxDepth, setMaxDepth] = useState(4);
  const [showAvatars, setShowAvatars] = useState(true);
  const [showThreadLines, setShowThreadLines] = useState(true);
  const [enableReactions, setEnableReactions] = useState(true);
  const [enableMentions, setEnableMentions] = useState(true);
  const [enableBasicFormatting, setEnableBasicFormatting] = useState(true);
  const [showSearchControl, setShowSearchControl] = useState(true);
  const [sortBy, setSortBy] = useState<CommentSortOption>('newest');
  const [activeTab, setActiveTab] = useState<'split' | 'preview' | 'code'>('split');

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

    return `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${userSnippet};

const mentionUsers = ${mentionUsersJson};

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
      currentUser={currentUser}
      mentionUsers={mentionUsers}
      config={{
        enableNesting: ${enableNesting},
        maxDepth: ${maxDepth},
        showAvatars: ${showAvatars},
        showThreadLines: ${showThreadLines},
        enableReactions: ${enableReactions},
        enableMentions: ${enableMentions},
        enableBasicFormatting: ${enableBasicFormatting},
        showSearchControl: ${showSearchControl},
        linkifyUrls: true,
        sortBy: '${sortBy}',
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
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-3">
        <Link href="/" className="hover:text-[var(--text-primary)]">
          Directory
        </Link>
        <span>/</span>
        <span className="font-semibold text-[var(--text-primary)]">Full Playground</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Interactive Playground</h1>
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

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Acting User (RBAC)
            </label>
            <select
              value={roleKey}
              onChange={(e) => setRoleKey(e.target.value as 'admin' | 'author' | 'guest')}
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            >
              <option value="admin">Aarav Sharma (Admin)</option>
              <option value="author">Priya Patel (Author)</option>
              <option value="guest">Guest Viewer (Read-only)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Sort By (<code className="font-mono">config.sortBy</code>)
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as CommentSortOption)}
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)]"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="mostUpvoted">Most upvoted</option>
              <option value="mostReplies">Most replies</option>
            </select>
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

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs font-medium">
            {[
              ['enableNesting', enableNesting, setEnableNesting],
              ['showAvatars', showAvatars, setShowAvatars],
              ['showThreadLines', showThreadLines, setShowThreadLines],
              ['enableReactions', enableReactions, setEnableReactions],
              ['enableMentions', enableMentions, setEnableMentions],
              ['enableBasicFormatting', enableBasicFormatting, setEnableBasicFormatting],
              ['showSearchControl', showSearchControl, setShowSearchControl],
            ].map(([label, val, setter]) => (
              <label key={label as string} className="flex items-center justify-between cursor-pointer">
                <span className="font-mono">{label as string}</span>
                <input
                  type="checkbox"
                  checked={val as boolean}
                  onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
              </label>
            ))}
          </div>
        </aside>

        {/* Live Component + Live Generated Code */}
        <div className="space-y-6 min-w-0">
          {activeTab !== 'code' && (
            <div className="p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] min-w-0">
              <DemoMuiTheme>
                <NestedComments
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
