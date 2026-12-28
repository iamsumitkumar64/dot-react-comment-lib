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

export interface FeatureSubOption {
  id: string;
  label: string;
  summary: string;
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
  subOptions?: FeatureSubOption[];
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
    title: 'Zero-Dependency CSS Token Themes',
    category: 'Styling & Renderers',
    level: 'Zero-Config',
    badge: 'CSS Modules + --drc-*',
    summary:
      'Works out-of-the-box with zero UI libraries installed—customize via --drc-* CSS custom properties, Tailwind classes, or headless hooks.',
    useCases: [
      'Use directly in Tailwind, Next.js, or plain React with zero external UI dependencies.',
      'Override --drc-* CSS variables on any container to match your brand palette and border radius.',
      'Build a completely custom UI using dot-react-comment-lib/headless.',
    ],
    propsUsed: [
      'style',
      'styles',
      'classes',
      'dot-react-comment-lib',
      'dot-react-comment-lib/headless',
    ],
    edgeCases: [
      {
        scenario: 'Default (zero-config)',
        behavior: 'Uses scoped CSS Modules and --drc-* design tokens. Nothing extra to install.',
        configOrProp: '<NestedComments comments={comments} />',
      },
      {
        scenario: 'Custom headless UI',
        behavior: 'Import useCommentTree and CommentProvider from dot-react-comment-lib/headless.',
        configOrProp: "from 'dot-react-comment-lib/headless'",
      },
    ],
    defaultCode: `// 1. Zero-Dependency Default (Tailwind / CSS Modules / Any React App)
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments comments={comments} currentUser={currentUser} />

// 2. Theme via --drc-* CSS Custom Properties
<NestedComments
  comments={comments}
  currentUser={currentUser}
  style={{
    '--drc-accent': '#4f46e5',
    '--drc-radius': '12px',
    '--drc-surface': '#ffffff',
  } as React.CSSProperties}
/>

// 3. Headless Mode (Bring Your Own UI)
import { CommentProvider, useCommentTree } from 'dot-react-comment-lib/headless';`,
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
      'Gradually migrating legacy `schema="room-chat"` usages to `schema="chat"` or `schema="typeorm"` without breaking existing code.',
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
        behavior: 'Deprecated alias for `schema="chat"` / `schema="typeorm"`. Logs a dev warning.',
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
    propsUsed: ['config.enableNesting', 'config.maxDepth', 'config.maxDepthBehavior', 'config.indentMode', 'config.maxVisualDepth', 'config.continueThreadDepth', 'config.showReplyToContext', 'config.initialVisibleReplies'],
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
    subOptions: [
      {
        id: 'depth-collapse',
        label: 'Depth & Collapse',
        summary: 'Nesting depth limits, thread guide lines, and initial collapse state.',
      },
      {
        id: 'anti-squish',
        label: 'Anti-Squish Deep Replies',
        summary: 'Prevent horizontal squishing in deep reply chains with indentMode & maxVisualDepth.',
      },
      {
        id: 'reply-truncation',
        label: 'Reply Truncation',
        summary: 'Cap initially visible replies per thread and reveal more on click.',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    enableNesting: true,
    maxDepth: 5,
    maxDepthBehavior: 'flatten',
    indentMode: 'capped',      // 'capped' | 'flat-replies' | 'step'
    maxVisualDepth: 4,         // Stops side-shifting after depth 4
    showReplyToContext: 'deep',
    continueThreadDepth: 6,    // Optional "Continue this thread →" drill-down
    initialVisibleReplies: 3,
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
    title: 'Emoji Reactions, Voting & Lazy Picker',
    category: 'Reactions & Actions',
    level: 'Zero-Config',
    badge: 'Reactions + voteMode',
    summary:
      'Interactive reaction chips, upvote/downvote score pills (voteMode), customizable quick-reaction bar, and a lazy-loaded full emoji picker.',
    useCases: [
      'Adding Slack/GitHub-style emoji reactions or Reddit-style upvote/downvote (`voteMode: "updown"`) controls.',
      'Keeping initial bundle size small: `emoji-picker-react` is only fetched when a user opens the picker.',
    ],
    propsUsed: ['config.enableReactions', 'config.quickReactions', 'config.enableEmojiPicker', 'config.voteMode', 'onReactComment', 'onVoteComment'],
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
    subOptions: [
      {
        id: 'emoji-reactions',
        label: 'Emoji Reactions & Picker',
        summary: 'Toggle reaction chips and the categorized emoji picker popover.',
      },
      {
        id: 'voting',
        label: 'Upvotes / Downvotes',
        summary: 'Configure Reddit/HN-style voting via voteMode: "none" | "upvote" | "updown".',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    enableReactions: true,
    enableEmojiPicker: true,
    voteMode: 'updown',
    quickReactions: ['👍', '❤️', '🔥', '🎉', '🚀', '👀'],
  }}
  onReactComment={({ id, emoji, action }) => console.log(id, emoji, action)}
  onVoteComment={({ id, direction }) => console.log('vote:', id, direction)}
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
      'Style any UI slot with CSSProperties `styles`, Tailwind/CSS `classes`, i18n `labels`, attachments, draft persistence, and custom `renderers` (`authorBadge`, `footer`, `composerToolbarExtra`).',
    useCases: [
      'Matching your design system (rounded bubbles, minimal borders, brand accent colors) via `styles` and `--drc-*` tokens.',
      'Enabling file/image attachments, `localStorage` draft recovery, character counter, and permalink Copy Link.',
      'Extending author badges, comment footers, and composer toolbars via `renderers.authorBadge`, `footer`, and `composerToolbarExtra`.',
    ],
    propsUsed: ['styles', 'classes', 'labels', 'renderers', 'config.enableAttachments', 'config.persistDrafts', 'config.showCharacterCount', 'getCommentUrl'],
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
    subOptions: [
      {
        id: 'slot-styles',
        label: 'Slot Styles & Labels',
        summary: 'Customize avatar visibility, card styles via styles, and copy via labels.',
      },
      {
        id: 'attachments-drafts',
        label: 'Attachments & Drafts',
        summary: 'Enable image/file attachments, localStorage draft auto-save, and character counter.',
      },
      {
        id: 'renderers-permalink',
        label: 'Extra Renderers & Permalink',
        summary: 'Inject authorBadge / composerToolbarExtra renderers and copyable permalinks.',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{
    enableAttachments: true,
    persistDrafts: true,
    draftKey: 'my-thread',
    showCharacterCount: true,
  }}
  getCommentUrl={(c) => \`#comment-\${c.id}\`}
  labels={{ title: 'Discussion', postButton: 'Publish' }}
  styles={{
    commentItem: { padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' },
    composerSubmitButton: { borderRadius: 99 },
  }}
  renderers={{
    authorBadge: (author) => author.role ? <span>✓ {author.role}</span> : null,
    composerToolbarExtra: () => <span>Markdown supported</span>,
    emptyState: () => <p>Be the first to share your thoughts!</p>,
  }}
/>`,
  },
];

export function getFeatureBySlug(slug: string): FeatureDefinition | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
