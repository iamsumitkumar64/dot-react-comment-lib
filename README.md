<div align="center">

# `dot-react-comment-lib`

**High-performance, ultra-customizable nested threaded comments library for React & Next.js**  
Zero UI dependencies out-of-the-box — works with Tailwind, Plain CSS, HeroUI, Ant Design, MUI, or any React setup.

[![Live Demo](https://img.shields.io/badge/Live_Showcase-dot--react--comment--lib.vercel.app-4F46E5?style=for-the-badge)](https://dot-react-comment-lib.vercel.app)
[![npm version](https://img.shields.io/npm/v/dot-react-comment-lib.svg?style=for-the-badge&color=059669)](https://www.npmjs.com/package/dot-react-comment-lib)
[![npm downloads](https://img.shields.io/npm/dm/dot-react-comment-lib.svg?style=for-the-badge)](https://www.npmjs.com/package/dot-react-comment-lib)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

**[🌐 Live Feature Directory](https://dot-react-comment-lib.vercel.app)** · **[🎨 16 Theme References](https://dot-react-comment-lib.vercel.app/references)** · **[🎛️ Interactive Playground](https://dot-react-comment-lib.vercel.app/playground)** · **[📦 NPM](https://www.npmjs.com/package/dot-react-comment-lib)** · **[💻 GitHub](https://github.com/iamsumitkumar64/dot-react-comment-lib)**

</div>

---

## ✨ Live Showcase & Interactive Docs

Explore every feature with **Use-Cases, Live Interactive UI, Copy-Ready Code, and Edge Cases** at **[https://dot-react-comment-lib.vercel.app](https://dot-react-comment-lib.vercel.app)**:

| Section | What You'll Find | Link |
| :--- | :--- | :--- |
| **Feature Directory** | Searchable catalog of all 11 modules with live studios | [dot-react-comment-lib.vercel.app](https://dot-react-comment-lib.vercel.app) |
| **16 Theme References** | Modern, Corporate, Robotic/HUD, Glass, Brutalist, CRT Terminal & more | [/references](https://dot-react-comment-lib.vercel.app/references) |
| **Full Playground** | Combine all props, roles, sorting, mentions, and formatting live | [/playground](https://dot-react-comment-lib.vercel.app/playground) |

---

## ⚡ Key Capabilities

- **🔄 Universal Database Schema Adapters**: Built-in presets for **`typeorm`**, **`prisma`**, **`supabase`**, and **`snake-case`**, plus custom `CommentFieldMapping` for any REST/GraphQL/MongoDB shape.
- **🧵 Flexible Threading & Layout**: Multi-level nested threads (`maxDepth`, `indentSize`, clickable `ThreadConnector` lines, collapsible branches) or flat linear comments (`enableNesting: false`).
- **💬 `@Mentions` & Async Autocomplete**: Keyboard-navigable `@user` popover (`↑/↓/Enter/Tab/Escape`), static `mentionUsers` or async `onSearchMentions`, and `onMentionClick`.
- **🔗 Safe Linkify & Inline Formatting**: Automatic XSS-safe URL linkification (`linkifyUrls: true`) and opt-in inline `**bold**`, `*italic*`, `` `code` `` (`enableBasicFormatting: true`).
- **🔍 Search, Deep-Linking & Pagination**: Header search bar (`showSearchControl`), auto-expanding `highlightedCommentId` deep-links, top-level pagination (`hasMore` / `onLoadMore`), and per-thread lazy replies (`onLoadReplies`).
- **⚡ Optimistic UI with Rollback**: `useCommentTree` hook with `runOptimistic()` snapshot rollback and `onError` handling.
- **💤 Lazy-Loaded Emoji Picker**: `emoji-picker-react` (~300 KB) loads dynamically only when opened, keeping initial bundles fast.
- **🔒 RBAC Permissions & Moderation**: Per-comment predicates (`canReply`, `canEdit`, `canDelete`, `canReact`, `canPin`, `canReport`), soft-delete modes (`'placeholder' | 'hide'`), and pinned-first sorting.
- **🎨 Total Slot Customization**: Style any element with `styles` (`CSSProperties`), Tailwind/CSS `classes`, `uiAdapter` (HeroUI, AntD, MUI), i18n `labels`, or custom `renderers`.

---

## 📦 Installation

```bash
npm install dot-react-comment-lib
```

**Works out-of-the-box with React 18/19 — no MUI required.**

If you want to plug into a specific UI library, use the matching subpath:

| UI Setup | Import |
| :--- | :--- |
| **Default (Zero-Dep / Tailwind / Plain CSS)** | `import { NestedComments } from 'dot-react-comment-lib'` |
| **Material UI (MUI)** | `import { NestedComments } from 'dot-react-comment-lib/mui'` |
| **HeroUI** | `import { createHeroUIAdapter } from 'dot-react-comment-lib/heroui'` |
| **Ant Design** | `import { createAntdAdapter } from 'dot-react-comment-lib/antd'` |
| **Headless Hooks Only** | `import { useCommentTree } from 'dot-react-comment-lib/headless'` |

---

## 🚀 Usage Guide

### 1. Zero-Config Usage

```tsx
'use client';

import { NestedComments } from 'dot-react-comment-lib';

const comments = [
  {
    id: '1',
    parentId: null,
    content: 'This is a top-level comment! Check https://dot-react-comment-lib.vercel.app',
    createdAt: '2025-02-14T08:00:00.000Z',
    author: { id: 'u1', name: 'Aarav Sharma', role: 'Admin' },
  },
  {
    id: '2',
    parentId: '1',
    content: 'Nested reply built automatically from flat rows.',
    createdAt: '2025-02-14T08:30:00.000Z',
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

Pass a built-in preset (`'default' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'`) or a custom `CommentFieldMapping<T>`:

```tsx
// Built-in preset for TypeORM, Prisma, Supabase, or snake_case SQL rows
<NestedComments
  comments={dbRows}
  schema="typeorm" // 'default' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'
  currentUser={currentUser}
/>
```

```tsx
// Custom field mapping for any API shape
import { NestedComments, CommentFieldMapping } from 'dot-react-comment-lib';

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

### 3. `@Mentions`, Formatting, Search & Deep-Linking

```tsx
<NestedComments
  comments={comments}
  currentUser={currentUser}
  mentionUsers={[
    { id: 'u1', name: 'Aarav Sharma', handle: 'aarav', role: 'Admin' },
    { id: 'u2', name: 'Priya Patel', handle: 'priya', role: 'Author' },
  ]}
  onMentionClick={(user) => console.log('Clicked mention:', user)}
  highlightedCommentId="103" // Auto-expands parent threads & scrolls to #103
  config={{
    enableMentions: true,
    linkifyUrls: true,
    enableBasicFormatting: true, // Supports **bold**, *italic*, `inline code`
    showSearchControl: true,     // Header search bar preserving parent context
  }}
/>
```

---

### 4. Pagination & Lazy Reply Loading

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

### 5. Optimistic UI & Automatic Rollback (`useCommentTree`)

```tsx
import { useCommentTree, NestedComments } from 'dot-react-comment-lib';

export function OptimisticComments({ initialData }) {
  const { comments, addComment, editComment, deleteComment, reactToComment, runOptimistic } =
    useCommentTree({
      initialData,
      schema: 'typeorm',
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

### 6. Permissions, Styles & Custom Renderers

```tsx
<NestedComments
  comments={comments}
  currentUser={currentUser}
  permissions={{
    canReply: (_, user) => user?.role !== 'Guest',
    canEdit: (comment, user) => user?.role === 'Admin' || comment.author.id === user?.id,
    canDelete: (comment, user) => user?.role === 'Admin' || comment.author.id === user?.id,
    canPin: (_, user) => user?.role === 'Admin',
  }}
  styles={{
    commentItem: { p: 1.5, borderRadius: 2.5, border: '1px solid', borderColor: 'divider' },
    composerSubmitButton: { borderRadius: 99 },
    threadLine: { bgcolor: 'primary.main' },
  }}
  labels={{
    title: 'Discussion',
    postButton: 'Publish',
  }}
/>
```

> Explore **16 full theme & layout recipes** (Modern SaaS, Robotic HUD, Liquid Glass, Neo-Brutalist, CRT Terminal, etc.) at **[dot-react-comment-lib.vercel.app/references](https://dot-react-comment-lib.vercel.app/references)**.

---

## 🔄 Backward Compatibility & Migration

All `v1.0.x` APIs remain **100% backward compatible**. No breaking changes were introduced:

| Legacy (`v1.0.x`) | New Recommended Name | Status |
| :--- | :--- | :--- |
| `schema="room-chat"` | `schema="typeorm"` | Supported (`@deprecated` alias) |
| `roomChatSchemaMapping` | `typeOrmSchemaMapping` | Supported (`@deprecated` alias) |
| `RoomChatEntityLike` | `TypeOrmCommentLike` | Supported (`@deprecated` alias) |

New `config` options (`enableMentions`, `enableBasicFormatting`, `showSearchControl`, `optimistic`) are **opt-in (`false` by default)** so existing UIs behave identically unless enabled. `linkifyUrls` defaults to `true` and safely renders external `<Link>` elements without affecting `renderers.body`.

---

## 📖 API Reference

### `<NestedComments />` Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `comments` | `T[]` | `[]` | Raw comment rows (flat list or nested tree). |
| `schema` | `CommentFieldMapping<T> \| CommentSchemaPreset` | `'default'` | Preset (`'default'`, `'typeorm'`, `'prisma'`, `'supabase'`, `'snake-case'`) or custom mapping. |
| `currentUser` | `CommentAuthor` | `undefined` | Currently logged-in user. |
| `config` | `NestedCommentsConfig` | `{}` | Behavior, layout, formatting, and validation options. |
| `permissions` | `CommentPermissions<T>` | `{}` | Boolean or predicate checks for reply, edit, delete, pin, react, report. |
| `uiAdapter` | `CommentUIAdapter` | `undefined` | Optional UI adapter for Ant Design, HeroUI, MUI, or custom components. |
| `styles` / `classes` | `CommentCustomStyles` / `CommentClassNames` | `{}` | Slot-level `CSSProperties` (or MUI `sx` via `/mui`) and CSS class names. |
| `labels` | `Partial<CommentLabels>` | `{}` | i18n text and validation overrides. |
| `renderers` | `CommentCustomRenderers<T>` | `{}` | Custom slot renderers (`avatar`, `header`, `body`, `actions`, `composer`, `emptyState`). |
| `mentionUsers` | `CommentMentionUser[]` | `undefined` | Static user list for `@mention` autocomplete. |
| `onSearchMentions` | `(query: string) => Promise<CommentMentionUser[]> \| CommentMentionUser[]` | `undefined` | Async/sync search callback for `@mentions`. |
| `onMentionClick` | `(user: CommentMentionUser \| string) => void` | `undefined` | Callback when a highlighted `@mention` is clicked. |
| `hasMore` / `isLoadingMore` | `boolean` | `false` | Controls top-level `"Load more comments"` button and spinner. |
| `onLoadMore` | `() => Promise<void> \| void` | `undefined` | Callback to load next page of root comments. |
| `onLoadReplies` | `(parent: NormalizedComment<T>) => Promise<void> \| void` | `undefined` | Callback to lazy-load replies when `replyCount > replies.length`. |
| `searchQuery` / `onSearchChange` | `string` / `(q: string) => void` | `undefined` | Controlled search input state. |
| `highlightedCommentId` | `string \| null` | `undefined` | Auto-expands ancestors, highlights, and scrolls to the comment. |
| `formatDate` | `(date) => string` | `formatRelativeTime` | Custom timestamp formatter. |

### `config` Options (`NestedCommentsConfig`)

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `enableNesting` | `boolean` | `true` | `false` renders a flat linear comment list. |
| `maxDepth` | `number` | `Infinity` | Maximum reply nesting depth. |
| `indentSize` | `number` | `28` | Pixel indentation per nesting level. |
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
| `minContentLength` / `maxContentLength` | `number` | `1` / `5000` | Zod validation bounds. |

---

## 📄 License

MIT © [Sumit Kumar](https://github.com/iamsumitkumar64)
