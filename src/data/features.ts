export type FeatureCategory =
  | 'Schema & Data'
  | 'Threading & Layout'
  | 'Composer & Mentions'
  | 'Reactions & Actions'
  | 'Search & Pagination'
  | 'Styling & Renderers';

export type IntegrationLevel = 'Zero-Config' | 'Configurable' | 'Advanced';

export interface FeatureEdgeCase {
  scenario: string;
  behavior: string;
  configOrProp: string;
}

export interface FeatureDefinition {
  slug: string;
  title: string;
  category: FeatureCategory;
  level: IntegrationLevel;
  badge?: string;
  summary: string;
  useCases: string[];
  propsUsed: string[];
  edgeCases: FeatureEdgeCase[];
  defaultCode: string;
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  'Schema & Data',
  'Threading & Layout',
  'Composer & Mentions',
  'Reactions & Actions',
  'Search & Pagination',
  'Styling & Renderers',
];

export const INTEGRATION_LEVELS: IntegrationLevel[] = [
  'Zero-Config',
  'Configurable',
  'Advanced',
];

export const FEATURES: FeatureDefinition[] = [
  {
    slug: 'framework-adapters',
    title: 'Works With Any UI Framework',
    category: 'Styling & Renderers',
    level: 'Zero-Config',
    badge: 'New in v2.0.0',
    summary:
      'Works out-of-the-box with zero UI libraries installed—or plug in MUI, HeroUI, Ant Design, or Tailwind.',
    useCases: [
      'Use directly in Tailwind, Next.js, or plain React with no MUI required.',
      'Plug in Ant Design or HeroUI in 3 lines using uiAdapter.',
      'Keep existing MUI apps working via dot-react-comment-lib/mui.',
    ],
    propsUsed: [
      'uiAdapter',
      'dot-react-comment-lib/mui',
      'dot-react-comment-lib/heroui',
      'dot-react-comment-lib/antd',
      'dot-react-comment-lib/headless',
    ],
    edgeCases: [
      {
        scenario: 'Default (no uiAdapter)',
        behavior: 'Uses clean built-in HTML + CSS variables. Nothing extra to install.',
        configOrProp: '<NestedComments comments={comments} />',
      },
      {
        scenario: 'Existing MUI app with SxProps',
        behavior: 'Import from dot-react-comment-lib/mui and keep your existing styles unchanged.',
        configOrProp: "from 'dot-react-comment-lib/mui'",
      },
    ],
    defaultCode: `// 1. Zero-Dependency Default (Tailwind / Plain CSS / Any Framework)
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments comments={comments} currentUser={currentUser} />

// 2. Ant Design Integration
import { Button, Input, Select, Avatar, Tag, Modal } from 'antd';
import { createAntdAdapter } from 'dot-react-comment-lib/antd';

const antdAdapter = createAntdAdapter({ Button, Input, Select, Avatar, Tag, Modal });
<NestedComments comments={comments} uiAdapter={antdAdapter} />

// 3. HeroUI Integration
import { Button, Textarea, Input, Avatar, Chip } from '@heroui/react';
import { createHeroUIAdapter } from 'dot-react-comment-lib/heroui';

const herouiAdapter = createHeroUIAdapter({ Button, Textarea, Input, Avatar, Chip });
<NestedComments comments={comments} uiAdapter={herouiAdapter} />

// 4. Backward-Compatible MUI Integration
import { NestedComments as MuiComments } from 'dot-react-comment-lib/mui';
<MuiComments comments={comments} styles={{ commentItem: { p: 2, borderRadius: 2 } }} />`,
  },
  {
    slug: 'schema-adapters',
    title: 'Universal DB Schema Presets',
    category: 'Schema & Data',
    level: 'Zero-Config',
    badge: 'typeorm / prisma / supabase',
    summary:
      'Map flat database rows or pre-nested trees from TypeORM, Prisma, Supabase, or custom APIs without transforming your backend payload.',
    useCases: [
      'Connecting directly to TypeORM (`uuid`, `message_parent_uuid`, `message`), Prisma (`id`, `parentId`, `_count`), or Supabase (`parent_id`, `profiles`) responses.',
      'Gradually migrating legacy `schema="room-chat"` usages to `schema="typeorm"` without breaking existing code.',
      'Handling custom enterprise APIs using `CommentFieldMapping` with key names or getter functions.',
    ],
    propsUsed: ['schema', 'comments', 'resolveSchemaMapping', 'CommentFieldMapping'],
    edgeCases: [
      {
        scenario: 'Orphan reply (`parentId` does not exist in dataset)',
        behavior: 'Automatically promoted to root level (`depth: 0`) so no comment is silently dropped.',
        configOrProp: 'buildCommentTree()',
      },
      {
        scenario: 'Legacy `schema="room-chat"` prop',
        behavior: 'Continues to work seamlessly as an alias for `schema="typeorm"`.',
        configOrProp: 'schema="room-chat"',
      },
      {
        scenario: 'Missing optional author avatar or role',
        behavior: 'Falls back to deterministic initials & color avatar without throwing.',
        configOrProp: 'normalizeComment()',
      },
    ],
    defaultCode: `import { NestedComments } from 'dot-react-comment-lib';

// Works directly with TypeORM, Prisma, Supabase, or snake_case rows
<NestedComments
  comments={dbRows}
  schema="typeorm" // 'default' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'
  currentUser={{ id: 'u1', name: 'Aarav Sharma' }}
/>`,
  },
  {
    slug: 'threading-nesting',
    title: 'Nested Threading & Max Depth',
    category: 'Threading & Layout',
    level: 'Configurable',
    badge: 'maxDepth / flat mode',
    summary:
      'Toggle between deep Reddit-style nested threads and flat linear comments, with configurable depth caps, indentation, and interactive thread lines.',
    useCases: [
      'Enforcing shallow 1-level or 2-level replies on mobile viewports while allowing deeper threads on desktop.',
      'Switching to flat sequential comments (`enableNesting: false`) for product reviews or activity logs.',
      'Letting users collapse noisy sub-threads by clicking the vertical `ThreadConnector` line or reply pill.',
    ],
    propsUsed: ['config.enableNesting', 'config.maxDepth', 'config.indentSize', 'config.showThreadLines', 'config.collapsible', 'config.defaultExpanded'],
    edgeCases: [
      {
        scenario: 'Comment reaches `config.maxDepth`',
        behavior: 'Reply button is automatically hidden on items at `depth >= maxDepth` to prevent deeper nesting.',
        configOrProp: 'config.maxDepth',
      },
      {
        scenario: 'Flat mode (`enableNesting: false`)',
        behavior: 'Ignores `parentId` hierarchy and renders all comments in a clean, sorted linear list.',
        configOrProp: 'config.enableNesting={false}',
      },
      {
        scenario: 'Default collapsed threads',
        behavior: 'Set `defaultExpanded: false` so long threads load compactly with `"N replies"` pills.',
        configOrProp: 'config.defaultExpanded={false}',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    enableNesting: true,
    maxDepth: 2,
    indentSize: 28,
    showThreadLines: true,
    collapsible: true,
    defaultExpanded: true,
  }}
/>`,
  },
  {
    slug: 'mentions-autocomplete',
    title: '@Mentions & Async Search',
    category: 'Composer & Mentions',
    level: 'Configurable',
    badge: 'New in Phase 1',
    summary:
      'Trigger keyboard-navigable `@user` autocomplete in the composer, highlight mentions in comment bodies, and handle mention clicks.',
    useCases: [
      'Tagging teammates in project discussions or code reviews using a static `mentionUsers` list.',
      'Querying a backend `/users?q=` endpoint via async `onSearchMentions(query)`.',
      'Opening a user profile popover or navigating on `onMentionClick`.',
    ],
    propsUsed: ['config.enableMentions', 'mentionUsers', 'onSearchMentions', 'onMentionClick'],
    edgeCases: [
      {
        scenario: 'Keyboard navigation inside mention popover',
        behavior: '`ArrowUp`/`ArrowDown` moves selection, `Enter`/`Tab` inserts `@handle`, `Escape` closes popover without cancelling reply.',
        configOrProp: 'MentionPopover',
      },
      {
        scenario: '`@` inside an email or URL',
        behavior: 'URLs are split first, and mention regex requires start-of-line or whitespace before `@`.',
        configOrProp: 'formatCommentContent()',
      },
      {
        scenario: 'Async `onSearchMentions` throws an error',
        behavior: 'Gracefully clears suggestions without crashing the composer.',
        configOrProp: 'onSearchMentions',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  mentionUsers={users}
  onMentionClick={(user) => console.log('Clicked:', user)}
  config={{
    enableMentions: true,
  }}
/>`,
  },
  {
    slug: 'linkify-formatting',
    title: 'Safe URL Linkify & Formatting',
    category: 'Composer & Mentions',
    level: 'Zero-Config',
    badge: 'New in Phase 1',
    summary:
      'Automatically turn URLs into safe external links and opt into lightweight inline formatting (`**bold**`, `*italic*`, `` `code` ``) with zero Markdown bloat.',
    useCases: [
      'Making pasted documentation/PR links immediately clickable in comments (`linkifyUrls: true` by default).',
      'Allowing technical teams to format inline `code` snippets and **bold** callouts without shipping a heavy Markdown parser.',
    ],
    propsUsed: ['config.linkifyUrls', 'config.enableBasicFormatting', 'renderers.body'],
    edgeCases: [
      {
        scenario: 'URLs with trailing punctuation (e.g. `https://example.com.`)',
        behavior: 'Trailing `.`, `,`, `)` are excluded from the `href` so links never break.',
        configOrProp: 'config.linkifyUrls',
      },
      {
        scenario: 'XSS / HTML injection in comment text',
        behavior: 'Renders pure React elements (`<Link>`, `<strong>`, `<code>`) — never `dangerouslySetInnerHTML`.',
        configOrProp: 'formatCommentContent()',
      },
      {
        scenario: 'Custom `renderers.body` provided',
        behavior: 'Your custom body renderer takes full precedence.',
        configOrProp: 'renderers.body',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    linkifyUrls: true,
    enableBasicFormatting: true,
  }}
/>`,
  },
  {
    slug: 'reactions-emoji-picker',
    title: 'Emoji Reactions & Lazy Picker',
    category: 'Reactions & Actions',
    level: 'Zero-Config',
    badge: '~300KB Lazy Loaded',
    summary:
      'Interactive reaction chips with user tooltips, customizable quick-reaction bar, and a dynamically lazy-loaded full emoji picker.',
    useCases: [
      'Adding Slack/GitHub-style emoji reactions with active state (`hasReacted`) and who-reacted tooltips.',
      'Keeping initial bundle size small: `emoji-picker-react` is only fetched when a user opens the picker.',
    ],
    propsUsed: ['config.enableReactions', 'config.quickReactions', 'config.enableEmojiPicker', 'onReactComment'],
    edgeCases: [
      {
        scenario: 'Toggling an existing reaction',
        behavior: 'Calls `onReactComment` with `action: "remove"` if `hasReacted` is true, or `"add"` otherwise.',
        configOrProp: 'onReactComment',
      },
      {
        scenario: 'Disabling full picker while keeping quick reactions',
        behavior: 'Set `enableEmojiPicker: false` and `enableReactions: true` to restrict reactions to `quickReactions`.',
        configOrProp: 'config.enableEmojiPicker',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    enableReactions: true,
    enableEmojiPicker: true,
    quickReactions: ['👍', '❤️', '🔥', '🎉', '🚀', '👀'],
  }}
  onReactComment={({ id, emoji, action }) => {
    console.log(id, emoji, action);
  }}
/>`,
  },
  {
    slug: 'permissions-rbac',
    title: 'Role-Based Permissions (RBAC)',
    category: 'Reactions & Actions',
    level: 'Configurable',
    badge: 'Admin / Author / Guest',
    summary:
      'Control `canReply`, `canEdit`, `canDelete`, `canReact`, `canPin`, and `canReport` globally or per-comment via predicate functions.',
    useCases: [
      'Allowing Admins/Moderators to pin or delete any comment, while Authors can only edit/delete their own.',
      'Enforcing read-only Guest mode where `canReply` and `canReact` return `false`.',
      'Locking a specific thread by returning `false` from `canReply(comment)` when a comment is archived.',
    ],
    propsUsed: ['permissions', 'currentUser'],
    edgeCases: [
      {
        scenario: 'Guest / unauthenticated viewer',
        behavior: 'Actions menu, reply buttons, and reaction triggers are cleanly hidden when predicates return `false`.',
        configOrProp: 'permissions.canReply',
      },
      {
        scenario: 'Author vs Moderator delete access',
        behavior: 'Default `canEdit` / `canDelete` checks `currentUser.id === comment.author.id` unless overridden.',
        configOrProp: 'permissions.canDelete',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  currentUser={currentUser}
  permissions={{
    canReply: (_, user) => user?.role !== 'Guest',
    canEdit: (c, user) => c.author.id === user?.id,
    canDelete: (c, user) => user?.role === 'Admin' || c.author.id === user?.id,
    canPin: (_, user) => user?.role === 'Admin',
    canReact: (_, user) => user?.role !== 'Guest',
  }}
/>`,
  },
  {
    slug: 'soft-delete-moderation',
    title: 'Soft Delete & Pinning',
    category: 'Threading & Layout',
    level: 'Configurable',
    badge: 'placeholder vs hide',
    summary:
      'Preserve nested reply context with `"[This comment has been deleted.]"` placeholders or completely hide deleted subtrees, plus pinned-first sorting.',
    useCases: [
      'Keeping valuable child replies intact when a parent comment is deleted (`softDeleteHandling: "placeholder"`).',
      'Removing deleted spam comments and their replies completely (`softDeleteHandling: "hide"`).',
      'Highlighting important announcements at the top of the thread using `isPinned` + `onPinComment`.',
    ],
    propsUsed: ['config.softDeleteHandling', 'onPinComment', 'onDeleteComment'],
    edgeCases: [
      {
        scenario: 'Soft-deleted parent with active child replies',
        behavior: 'In `"placeholder"` mode, parent actions/reactions are hidden, author shows `"Deleted"`, and child replies stay readable.',
        configOrProp: 'config.softDeleteHandling="placeholder"',
      },
      {
        scenario: 'Pinned comment vs sort order',
        behavior: 'Pinned root comments always stay above non-pinned comments regardless of `newest`/`oldest`/`mostUpvoted`.',
        configOrProp: 'sortCommentTree()',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    softDeleteHandling: 'placeholder', // 'placeholder' | 'hide'
  }}
  onPinComment={({ id, isPinned }) => togglePin(id, isPinned)}
/>`,
  },
  {
    slug: 'search-deep-linking',
    title: 'Search & Highlighted Deep-Link',
    category: 'Search & Pagination',
    level: 'Configurable',
    badge: 'New in Phase 1',
    summary:
      'Filter comments by keyword or author in the header bar, and deep-link directly to any nested comment with automatic ancestor expansion.',
    useCases: [
      'Adding a live search bar (`showSearchControl: true`) to long discussion threads.',
      'Navigating from a notification (`/post#comment-103`) using `highlightedCommentId` so collapsed parent threads open automatically.',
    ],
    propsUsed: ['config.showSearchControl', 'searchQuery', 'onSearchChange', 'highlightedCommentId'],
    edgeCases: [
      {
        scenario: 'Search matches a deeply nested reply',
        behavior: 'Parent comments are preserved in the filtered tree so the reply never loses its thread context.',
        configOrProp: 'config.showSearchControl',
      },
      {
        scenario: '`highlightedCommentId` points inside a collapsed branch',
        behavior: 'Ancestor threads are automatically expanded and the target comment scrolls smoothly into view.',
        configOrProp: 'highlightedCommentId',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  highlightedCommentId="103"
  config={{
    showSearchControl: true,
    defaultExpanded: false,
  }}
/>`,
  },
  {
    slug: 'pagination-lazy-replies',
    title: 'Pagination & Lazy Reply Loading',
    category: 'Search & Pagination',
    level: 'Configurable',
    badge: 'New in Phase 1',
    summary:
      'Load top-level comments incrementally with `hasMore` / `onLoadMore`, and lazy-fetch remaining replies per thread via `onLoadReplies`.',
    useCases: [
      'Paginating large comment sections (e.g. 20 root comments per page) with a `"Load more comments"` button.',
      'Showing `"Load more replies"` on viral threads where `replyCount` exceeds initially loaded replies.',
    ],
    propsUsed: ['hasMore', 'isLoadingMore', 'onLoadMore', 'onLoadReplies', 'replyCount'],
    edgeCases: [
      {
        scenario: 'Double-clicking Load More while request is in flight',
        behavior: 'Button disables and shows a loading spinner (`isLoadingMore` / internal `isLoadingReplies`) to prevent duplicate fetches.',
        configOrProp: 'isLoadingMore',
      },
      {
        scenario: 'All replies already loaded (`replyCount <= replies.length`)',
        behavior: 'The per-thread `"Load more replies"` button is automatically hidden.',
        configOrProp: 'onLoadReplies',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  hasMore={hasMore}
  isLoadingMore={isLoading}
  onLoadMore={fetchNextPage}
  onLoadReplies={(parent) => fetchReplies(parent.id)}
/>`,
  },
  {
    slug: 'optimistic-tree-hook',
    title: 'useCommentTree & Optimistic UI',
    category: 'Schema & Data',
    level: 'Advanced',
    badge: 'Rollback Support',
    summary:
      'Manage local/optimistic comment trees with `useCommentTree` and automatically roll back failed async mutations using `runOptimistic`.',
    useCases: [
      'Instant UI feedback when posting, editing, reacting, or pinning without waiting for a slow network round-trip.',
      'Automatically restoring the previous tree snapshot and triggering `onError` if an API request fails.',
    ],
    propsUsed: ['useCommentTree', 'runOptimistic', 'onError'],
    edgeCases: [
      {
        scenario: 'Network / API call rejects during `runOptimistic`',
        behavior: 'Reverts `tree` to the exact pre-mutation snapshot and invokes `onError(err)`.',
        configOrProp: 'runOptimistic()',
      },
      {
        scenario: 'Total recursive comment count',
        behavior: '`totalComments` recalculates across all nesting levels automatically.',
        configOrProp: 'totalComments',
      },
    ],
    defaultCode: `const { comments, addComment, runOptimistic } = useCommentTree({
  initialData,
  schema: 'typeorm',
  currentUser,
  onError: (err) => toast.error('Failed, rolled back!'),
});

await runOptimistic(
  () => addComment(content, parentId),
  () => api.postComment({ content, parentId })
);`,
  },
  {
    slug: 'custom-styles-renderers',
    title: 'Custom Styles, Labels & Renderers',
    category: 'Styling & Renderers',
    level: 'Advanced',
    badge: 'Full Slot Control',
    summary:
      'Style any UI slot with CSS styles, Tailwind classes, i18n labels, custom renderers, or MUI sx (via /mui).',
    useCases: [
      'Matching your design system (rounded bubbles, minimal borders, brand accent colors) via `styles`.',
      'Translating all UI strings and validation messages into Spanish, French, Hindi, or any language via `labels`.',
      'Replacing the default avatar or comment body with custom JSX via `renderers`.',
    ],
    propsUsed: ['styles', 'classes', 'labels', 'renderers', 'composerPosition'],
    edgeCases: [
      {
        scenario: 'Partial `labels` override',
        behavior: 'Merged with `defaultLabels` so you only specify the strings you want to change.',
        configOrProp: 'labels',
      },
      {
        scenario: 'Hiding avatars globally (`showAvatars: false`)',
        behavior: 'Skips rendering `CommentAvatar` even if `avatarUrl` is present.',
        configOrProp: 'config.showAvatars={false}',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  labels={{ title: 'Discussion', postButton: 'Publish' }}
  styles={{
    commentItem: { p: 1.5, borderRadius: 2, border: '1px solid', borderColor: 'divider' },
    composerSubmitButton: { borderRadius: 99 },
  }}
  renderers={{
    emptyState: () => <p>Be the first to share your thoughts!</p>,
  }}
/>`,
  },
];

export function getFeatureBySlug(slug: string): FeatureDefinition | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
