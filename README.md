<div align="center">

<br />

# `dot-react-comment-lib`

**Zero-dependency, responsive nested threaded comments for React 18/19 & Next.js**  
Built with scoped CSS Modules, `--drc-*` design tokens, and a vertical-slice headless core.

<br />

[![Live Showcase](https://img.shields.io/badge/Live_Showcase-dot--react--comment--lib.vercel.app-0A544E?style=for-the-badge)](https://dot-react-comment-lib.vercel.app)
[![npm version](https://img.shields.io/npm/v/dot-react-comment-lib.svg?style=for-the-badge&color=059669)](https://www.npmjs.com/package/dot-react-comment-lib)
[![npm downloads](https://img.shields.io/npm/dm/dot-react-comment-lib.svg?style=for-the-badge&color=4F46E5)](https://www.npmjs.com/package/dot-react-comment-lib)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

**[Feature Directory](https://dot-react-comment-lib.vercel.app)** · **[24 Theme References](https://dot-react-comment-lib.vercel.app/references)** · **[Live Playground](https://dot-react-comment-lib.vercel.app/playground)** · **[API Reference](#-api-reference)** · **[NPM](https://www.npmjs.com/package/dot-react-comment-lib)**

</div>

---

## ✨ Why `dot-react-comment-lib`

| Capability | What You Get Out-of-the-Box |
| :--- | :--- |
| **Zero UI Dependencies** | Scoped CSS Modules auto-injected at runtime — no MUI, Tailwind, or CSS setup required. |
| **Mobile-First Responsive** | Built-in `@media` breakpoints (`768px`, `640px`, `480px`, `360px`), adaptive thread indentation, and viewport-safe emoji/mention popovers. |
| **Universal DB Presets** | Drop-in presets for **`chat`**, **`typeorm`**, **`prisma`**, **`supabase`**, and **`snake-case`**, plus custom `CommentFieldMapping<T>`. |
| **Mentions & Formatting** | Keyboard-navigable `@mention` autocomplete (`↑/↓/Enter/Tab/Escape`), XSS-safe URL linkification, and `**bold**` / `*italic*` / `` `code` ``. |
| **Optimistic UI + Rollback** | `useCommentTree` hook with `runOptimistic()` snapshot rollback and `onError` handling. |
| **Headless & Themeable** | Override `--drc-*` CSS variables, `styles` (`CSSProperties`), `classes`, `renderers`, or use `dot-react-comment-lib/headless`. |

---

## 🌐 Live Showcase & Interactive Docs

Explore every feature with **Live Interactive Studios, Copy-Ready Recipes, and Edge Cases** at **[dot-react-comment-lib.vercel.app](https://dot-react-comment-lib.vercel.app)**:

| Page | Description | Link |
| :--- | :--- | :--- |
| **Feature Directory** | Searchable catalog of all 12 modules with live interactive demos | [dot-react-comment-lib.vercel.app](https://dot-react-comment-lib.vercel.app) |
| **24 Theme References** | Modern SaaS, Forum Upvote, GitHub PR, Helpdesk, Glass, HUD & more | [/references](https://dot-react-comment-lib.vercel.app/references) |
| **Interactive Playground** | Toggle props, RBAC roles, sorting, and copy live-synced JSX | [/playground](https://dot-react-comment-lib.vercel.app/playground) |

---

## 📦 Installation & Versions

```bash
npm install dot-react-comment-lib@latest
```

| Entrypoint | Purpose |
| :--- | :--- |
| `dot-react-comment-lib` | Full responsive `<NestedComments />` UI + all headless hooks & utilities |
| `dot-react-comment-lib/headless` | Pure React hooks, `CommentProvider`, schema adapters, and token parser |

| Version | Published | Support Status | Notes |
| :--- | :--- | :--- | :--- |
| **`v3.0.1`** | Dec 28, 2026 | **Latest · Active** | Nested feature sub-options UI, `indentMode` & `maxVisualDepth`, draft auto-save, `voteMode`, attachments, permalinks, reply truncation, extra renderers |
| `v3.0.0` | Dec 28, 2026 | **Supported (v3.x)** | Zero-dependency CSS Modules, `--drc-*` tokens, vertical-slice core, responsive breakpoints |
| `v2.0.0` | Dec 23, 2026 | Stopped (EOL) | Support permanently stopped (no current or future updates) — upgrade with `npm install dot-react-comment-lib@latest` |
| `v1.0.2` | Dec 21, 2026 | Stopped (EOL) | Support permanently stopped (no current or future updates) — upgrade with `npm install dot-react-comment-lib@latest` |
| `v1.0.1` | Nov 16, 2026 | Stopped (EOL) | Support permanently stopped (no current or future updates) — upgrade with `npm install dot-react-comment-lib@latest` |
| `v1.0.0` | Aug 17, 2026 | Stopped (EOL) | Initial public npm release; support permanently stopped — upgrade with `npm install dot-react-comment-lib@latest` |

> **Support Policy:** **`v3.0.0`, `v3.0.1`, and all future `v3+` releases** are actively supported. **`v1.x` and `v2.x` are permanently stopped (End of Life)** with no current or future support or updates.

---

## 🚀 Quick Start & Recipes

### 1. Zero-Config Usage

```tsx
'use client';

import { NestedComments } from 'dot-react-comment-lib';

const comments = [
  {
    id: '1',
    parentId: null,
    content: 'Welcome to the discussion! Check https://react.dev',
    createdAt: '2026-12-28T08:00:00.000Z',
    author: { id: 'u1', name: 'Aarav Sharma', role: 'Admin' },
  },
  {
    id: '2',
    parentId: '1',
    content: 'Nested reply built automatically from flat rows.',
    createdAt: '2026-12-28T08:30:00.000Z',
    author: { id: 'u2', name: 'Priya Patel' },
  },
];

export default function BasicComments() {
  return (
    <NestedComments
      comments={comments}
      currentUser={{ id: 'u1', name: 'Aarav Sharma', role: 'Admin' }}
      onSubmitComment={({ content, parentId }) => {
        console.log('Submit:', content, 'Parent:', parentId);
      }}
    />
  );
}
```

---

### 2. Database Schema Presets & Custom Adapters

Pass a built-in preset (`'default' | 'chat' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'`) or a custom `CommentFieldMapping<T>`:

```tsx
<NestedComments
  comments={dbRows}
  schema="chat" // 'default' | 'chat' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'
  currentUser={currentUser}
/>
```

```tsx
import { NestedComments, type CommentFieldMapping } from 'dot-react-comment-lib';

const customAdapter: CommentFieldMapping<MyApiRow> = {
  idKey: 'comment_id',
  parentIdKey: 'reply_to_id',
  contentKey: 'body_text',
  createdAtKey: 'timestamp',
  replyCountKey: 'total_replies',
  authorKey: (item) => ({
    id: item.user_info.user_id,
    name: item.user_info.display_name,
    avatarUrl: item.user_info.avatar_link,
  }),
};

<NestedComments comments={rows} schema={customAdapter} />;
```

---

### 3. `--drc-*` CSS Token Theming & Slot Overrides

Style any slot using `--drc-*` CSS custom properties, `styles` (`CSSProperties`), or Tailwind `classes`:

```tsx
<NestedComments
  comments={comments}
  currentUser={currentUser}
  style={{
    '--drc-accent': '#0a544e',
    '--drc-accent-soft': 'rgba(10, 84, 78, 0.12)',
    '--drc-radius': '12px',
    '--drc-surface': '#ffffff',
  } as React.CSSProperties}
  styles={{
    commentItem: { padding: 12, borderRadius: 10, border: '1px solid #e2e8f0' },
    composerSubmitButton: { borderRadius: 999 },
    threadLine: { backgroundColor: '#0a544e' },
  }}
  classes={{
    root: 'my-comments-root',
    commentBody: 'text-sm leading-relaxed',
  }}
  labels={{
    title: 'Discussion',
    postButton: 'Publish',
  }}
/>
```

---

### 4. `@Mentions`, Formatting, Search & Deep-Linking

```tsx
<NestedComments
  comments={comments}
  currentUser={currentUser}
  mentionUsers={[
    { id: 'u1', name: 'Aarav Sharma', handle: 'aarav', role: 'Admin' },
    { id: 'u2', name: 'Priya Patel', handle: 'priya', role: 'Author' },
  ]}
  onMentionClick={(user) => console.log('Clicked mention:', user)}
  highlightedCommentId="103"
  config={{
    enableMentions: true,
    linkifyUrls: true,
    enableBasicFormatting: true,
    showSearchControl: true,
  }}
/>
```

---

### 5. Pagination & Lazy Replies

```tsx
<NestedComments
  comments={comments}
  hasMore={hasNextPage}
  isLoadingMore={isFetchingNextPage}
  onLoadMore={() => fetchNextPage()}
  onLoadReplies={(parentComment) => fetchRepliesFor(parentComment.id)}
/>
```

---

### 6. Optimistic UI & Rollback (`useCommentTree`)

```tsx
import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

export function OptimisticComments({ initialData }) {
  const { comments, addComment, editComment, deleteComment, reactToComment, runOptimistic } =
    useCommentTree({
      initialData,
      schema: 'chat',
      currentUser,
      onError: (err) => console.error('Action failed, rolled back:', err),
    });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      onSubmitComment={async ({ content, parentId }) => {
        await runOptimistic(
          () => addComment(content, parentId),
          () => api.postComment({ content, parentId })
        );
      }}
      onEditComment={({ id, content }) => editComment(id, content)}
      onDeleteComment={({ id }) => deleteComment(id, true)}
      onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
    />
  );
}
```

---

### 7. Headless Mode (`dot-react-comment-lib/headless`)

```tsx
import { CommentProvider, useCommentContext, useCommentTree } from 'dot-react-comment-lib/headless';

function CustomCommentList() {
  const { comments, handleSubmitComment } = useCommentContext();
  return (
    <div>
      {comments.map((c) => (
        <article key={c.id}>{c.content}</article>
      ))}
    </div>
  );
}
```

---

## 📖 API Reference

<details>
<summary><strong>&lt;NestedComments /&gt; Props</strong></summary>

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `comments` | `T[]` | `[]` | Raw comment rows (flat list or nested tree). |
| `schema` | `CommentFieldMapping<T> \| CommentSchemaPreset` | `'default'` | Preset (`'default'`, `'chat'`, `'typeorm'`, `'prisma'`, `'supabase'`, `'snake-case'`) or custom mapping. |
| `currentUser` | `CommentAuthor` | `undefined` | Currently logged-in user. |
| `config` | `NestedCommentsConfig` | `{}` | Behavior, layout, formatting, and validation options. |
| `permissions` | `CommentPermissions<T>` | `{}` | Boolean or predicate checks for reply, edit, delete, pin, react, report. |
| `styles` / `classes` | `CommentCustomStyles` / `CommentClassNames` | `{}` | Slot-level `CSSProperties` and CSS class names. |
| `labels` | `Partial<CommentLabels>` | `{}` | i18n text and validation overrides. |
| `renderers` | `CommentCustomRenderers<T>` | `{}` | Custom slot renderers (`avatar`, `authorBadge`, `header`, `body`, `actions`, `footer`, `composer`, `composerToolbarExtra`, `emptyState`). |
| `onVoteComment` | `({ id, direction, comment }) => Promise<void> \| void` | `undefined` | Callback when upvoting/downvoting (`voteMode`). |
| `onUploadAttachment` | `(file: File) => Promise<CommentAttachment>` | `undefined` | Custom async file uploader for composer attachments. |
| `getCommentUrl` / `onCopyLink` | `(comment) => string` / `({ id, url, comment }) => void` | `undefined` | Enables permalink "Copy link" action button. |
| `mentionUsers` | `CommentMentionUser[]` | `undefined` | Static user list for `@mention` autocomplete. |
| `onSearchMentions` | `(query: string) => Promise<CommentMentionUser[]> \| CommentMentionUser[]` | `undefined` | Async/sync search callback for `@mentions`. |
| `onMentionClick` | `(user: CommentMentionUser \| string) => void` | `undefined` | Callback when a highlighted `@mention` is clicked. |
| `hasMore` / `isLoadingMore` | `boolean` | `false` | Controls top-level `"Load more comments"` button and spinner. |
| `onLoadMore` | `() => Promise<void> \| void` | `undefined` | Callback to load next page of root comments. |
| `onLoadReplies` | `(parent: NormalizedComment<T>) => Promise<void> \| void` | `undefined` | Callback to lazy-load replies when `replyCount > replies.length`. |
| `searchQuery` / `onSearchChange` | `string` / `(q: string) => void` | `undefined` | Controlled search input state. |
| `highlightedCommentId` | `string \| null` | `undefined` | Auto-expands ancestors, highlights, and scrolls to the comment. |
| `formatDate` | `(date) => string` | `formatRelativeTime` | Custom timestamp formatter. |

</details>

<details>
<summary><strong>NestedCommentsConfig Options</strong></summary>

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enableNesting` | `boolean` | `true` | `false` renders a flat linear comment list. |
| `maxDepth` / `maxDepthBehavior` | `number` / `'hide-reply' \| 'flatten'` | `Infinity` / `'hide-reply'` | Max reply depth and whether to hide Reply or flatten new replies. |
| `indentMode` / `maxVisualDepth` | `'capped' \| 'flat-replies' \| 'step'` / `number` | `'capped'` / `4` | Prevents UI breakage on deep threads by capping horizontal shift. |
| `showReplyToContext` | `'deep' \| 'always' \| 'never'` | `'deep'` | Shows `↳ Replying to @Name` pill when visual indent is capped. |
| `continueThreadDepth` | `number` | `Infinity` | Shows `"Continue this thread →"` drill-down at deep levels. |
| `indentSize` | `number` | `28` | Desktop pixel indentation per nesting level (scales automatically on mobile). |
| `showAvatars` / `avatarShape` | `boolean` / `'circle' \| 'rounded' \| 'square'` | `true` / `'circle'` | Toggle or style user avatars. |
| `showThreadLines` | `boolean` | `true` | Draw interactive vertical thread connector lines. |
| `collapsible` / `defaultExpanded` | `boolean` | `true` / `true` | Collapse/expand reply branches. |
| `enableReactions` / `enableEmojiPicker` | `boolean` | `true` / `true` | Reaction chips and lazy-loaded full emoji picker. |
| `quickReactions` | `string[]` | `['👍','❤️','🔥','🎉','🚀','👀']` | Quick reaction emoji list. |
| `softDeleteHandling` | `'placeholder' \| 'hide'` | `'placeholder'` | Keep deleted placeholder with replies or hide subtree. |
| `composerPosition` | `'top' \| 'bottom' \| 'both' \| 'none'` | `'top'` | Placement of the main composer. |
| `showSortControl` / `sortBy` | `boolean` / `CommentSortOption` | `true` / `'newest'` | Sort dropdown (`newest`, `oldest`, `mostUpvoted`, `mostReplies`). |
| `enableMentions` | `boolean` | `false` | Enable `@mention` autocomplete and highlighting. |
| `linkifyUrls` | `boolean` | `true` | Convert URLs into safe external links. |
| `enableBasicFormatting` | `boolean` | `false` | Enable `**bold**`, `*italic*`, `` `inline code` ``. |
| `showSearchControl` | `boolean` | `false` | Show header search bar. |
| `initialVisibleReplies` | `number` | `Infinity` | Client-side reply truncation limit (`"Show N more replies"`). |
| `voteMode` | `'none' \| 'upvote' \| 'updown'` | `'none'` | Enable upvote or upvote/downvote score controls. |
| `enableAttachments` / `maxAttachments` | `boolean` / `number` | `false` / `5` | Enable file/image attachments via picker, paste, or drop. |
| `persistDrafts` / `draftKey` | `boolean` / `string` | `false` / `'default'` | Auto-save unsent drafts in `localStorage`. |
| `showCharacterCount` | `boolean` | `false` | Display live character count in composer toolbar. |
| `minContentLength` / `maxContentLength` | `number` | `1` / `5000` | Built-in content length validation bounds. |

</details>

<details>
<summary><strong>CSS Design Tokens (--drc-*)</strong></summary>

| Token | Default | Purpose |
| :--- | :--- | :--- |
| `--drc-bg` | `transparent` | Root container background |
| `--drc-surface` | `#ffffff` | Composer, select, and popover surface |
| `--drc-surface-subtle` | `#f8fafc` | Empty state and chip background |
| `--drc-surface-hover` | `#f1f5f9` | Hover background for buttons and chips |
| `--drc-border` | `#e2e8f0` | Borders and vertical thread lines |
| `--drc-border-focus` | `#6366f1` | Focus ring border color |
| `--drc-text` / `--drc-text-muted` | `#0f172a` / `#64748b` | Primary and muted text colors |
| `--drc-accent` / `--drc-accent-soft` | `#4f46e5` / `rgba(79, 70, 229, 0.1)` | Primary accent and soft badge/highlight tint |
| `--drc-danger` | `#dc2626` | Validation errors and delete actions |
| `--drc-radius` / `--drc-radius-sm` | `10px` / `6px` | Container and control border radii |

</details>

<details>
<summary><strong>Deprecated Aliases & Migration</strong></summary>

| Legacy Alias | Recommended Replacement | Status |
| :--- | :--- | :--- |
| `schema="room-chat"` | `schema="chat"` / `schema="typeorm"` | Supported (`@deprecated` alias, logs dev warning) |
| `roomChatSchemaMapping` | `chatSchemaMapping` / `typeOrmSchemaMapping` | Supported (`@deprecated` alias) |
| `RoomChatEntityLike` | `ChatEntityLike` / `TypeOrmCommentLike` | Supported (`@deprecated` alias) |

</details>

---

<div align="center">

MIT © [Sumit Kumar](https://github.com/iamsumitkumar64)

</div>
