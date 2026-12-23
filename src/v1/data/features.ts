import type { FeatureCategory, FeatureDefinition } from '../../data/features';

export const V1_0_0_FEATURE_CATEGORIES: FeatureCategory[] = [
  'Schema & Data',
  'Threading & Layout',
  'Reactions & Actions',
  'Styling & Renderers',
];

export const V1_0_0_FEATURES: FeatureDefinition[] = [
  {
    slug: 'schema-adapters',
    title: 'DB Schema Adapters (room-chat & Custom)',
    category: 'Schema & Data',
    level: 'Zero-Config',
    badge: 'room-chat / CommentFieldMapping',
    summary:
      'Map flat database rows or pre-nested trees from TypeORM (`schema="room-chat"`) or custom APIs via `CommentFieldMapping` without transforming your backend payload.',
    useCases: [
      'Connecting directly to TypeORM chat entities using the built-in `schema="room-chat"` preset (`uuid`, `message_parent_uuid`, `message`).',
      'Mapping custom REST or GraphQL payloads with `CommentFieldMapping` key names or getter functions.',
      'Normalizing flat comment arrays into nested comment trees automatically.',
    ],
    propsUsed: ['schema', 'comments', 'roomChatSchemaMapping', 'CommentFieldMapping'],
    edgeCases: [
      {
        scenario: 'Orphan reply (`parentId` does not exist in dataset)',
        behavior: 'Automatically promoted to root level (`depth: 0`) so no comment is silently dropped.',
        configOrProp: 'buildCommentTree()',
      },
      {
        scenario: 'Missing optional author avatar or role',
        behavior: 'Falls back to deterministic initials & color avatar without throwing.',
        configOrProp: 'normalizeComment()',
      },
    ],
    defaultCode: `import { NestedComments } from 'dot-react-comment-lib';

// v1.0.0: Use schema="room-chat" for TypeORM-style rows or pass a custom CommentFieldMapping
<NestedComments
  comments={dbRows}
  schema="room-chat"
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
      'Toggle between deep nested threads and flat linear comments, with configurable depth caps, indentation, and collapsible thread lines.',
    useCases: [
      'Enforcing shallow 1-level or 2-level replies on mobile viewports while allowing deeper threads on desktop.',
      'Switching to flat sequential comments (`enableNesting: false`) for product reviews or activity logs.',
      'Letting users collapse sub-threads by clicking the vertical `ThreadConnector` line or reply pill.',
    ],
    propsUsed: [
      'config.enableNesting',
      'config.maxDepth',
      'config.indentSize',
      'config.showThreadLines',
      'config.collapsible',
      'config.defaultExpanded',
    ],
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
    slug: 'reactions-emoji-picker',
    title: 'Lazy Emoji Picker & Reactions',
    category: 'Reactions & Actions',
    level: 'Zero-Config',
    badge: 'Lazy-loaded',
    summary:
      'Toggle emoji reactions on any comment with a dynamically imported `emoji-picker-react` popover that adds zero weight to your initial bundle.',
    useCases: [
      'Letting users react with quick emojis or pick any emoji from the full picker.',
      'Keeping initial page load fast by lazy-loading `emoji-picker-react` only when the picker opens.',
      'Persisting toggled reactions via `onReactComment({ id, emoji })`.',
    ],
    propsUsed: ['config.enableReactions', 'onReactComment'],
    edgeCases: [
      {
        scenario: 'Reactions disabled (`enableReactions: false`)',
        behavior: 'Hides both the reaction chips and the add-reaction button.',
        configOrProp: 'config.enableReactions={false}',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  currentUser={currentUser}
  config={{ enableReactions: true }}
  onReactComment={({ id, emoji }) => {
    console.log('Toggle reaction', id, emoji);
  }}
/>`,
  },
  {
    slug: 'permissions-rbac',
    title: 'RBAC Permissions & Pinned Comments',
    category: 'Reactions & Actions',
    level: 'Configurable',
    badge: 'Per-comment predicates',
    summary:
      'Control reply, edit, delete, react, pin, and report capabilities per comment using booleans or `(comment, currentUser) => boolean` predicates.',
    useCases: [
      'Allowing only Admins to pin announcements while authors can edit/delete their own comments.',
      'Putting guests in read-only mode by returning `false` from `canReply` and `canReact`.',
    ],
    propsUsed: ['permissions.canReply', 'permissions.canEdit', 'permissions.canDelete', 'permissions.canReact', 'permissions.canPin', 'permissions.canReport'],
    edgeCases: [
      {
        scenario: 'Unauthenticated `currentUser` (`undefined`)',
        behavior: 'Predicates receive `undefined` as the second argument so you can safely deny write actions.',
        configOrProp: 'permissions',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  currentUser={currentUser}
  permissions={{
    canReply: (_, user) => Boolean(user),
    canEdit: (comment, user) => comment.author.id === user?.id,
    canDelete: (comment, user) => user?.role === 'Admin' || comment.author.id === user?.id,
    canPin: (_, user) => user?.role === 'Admin',
  }}
/>`,
  },
  {
    slug: 'soft-delete-moderation',
    title: 'Soft Delete & Moderation Modes',
    category: 'Reactions & Actions',
    level: 'Configurable',
    badge: 'placeholder / hide',
    summary:
      'Preserve thread context when a parent comment is deleted using `"placeholder"` mode, or remove it cleanly with `"hide"` mode.',
    useCases: [
      'Keeping nested child replies intact when a parent comment is moderated (`softDeleteBehavior: "placeholder"`).',
      'Hiding deleted leaf comments completely (`softDeleteBehavior: "hide"`).',
    ],
    propsUsed: ['config.softDeleteBehavior', 'onDeleteComment', 'labels.deletedPlaceholder'],
    edgeCases: [
      {
        scenario: 'Deleted parent with active replies',
        behavior: 'Placeholder keeps the thread tree connected so child replies are not orphaned.',
        configOrProp: 'config.softDeleteBehavior="placeholder"',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  config={{ softDeleteBehavior: 'placeholder' }}
  labels={{ deletedPlaceholder: '[This comment was removed]' }}
  onDeleteComment={({ id }) => handleDelete(id)}
/>`,
  },
  {
    slug: 'custom-styles-renderers',
    title: 'Custom Styles, Labels & Renderers',
    category: 'Styling & Renderers',
    level: 'Advanced',
    badge: 'styles / classes / renderers',
    summary:
      'Override every visual slot with MUI `sx` styles, CSS class names, localized `labels`, or custom React `renderers` while keeping all tree logic.',
    useCases: [
      'Matching your brand design system with `styles={{ commentItem, composerInput, threadLine }}`.',
      'Localizing UI strings for international audiences using `labels`.',
      'Replacing the avatar, header, body, actions, or empty state with custom JSX via `renderers`.',
    ],
    propsUsed: ['styles', 'classes', 'labels', 'renderers'],
    edgeCases: [
      {
        scenario: 'Custom `renderers.body` provided',
        behavior: 'Delegates full body rendering to your custom function.',
        configOrProp: 'renderers.body',
      },
    ],
    defaultCode: `<NestedComments
  comments={comments}
  labels={{ title: 'Discussion', postButton: 'Post Reply' }}
  styles={{
    commentItem: { borderRadius: 2, border: '1px solid #E2E8F0', p: 1.5 },
    composerSubmitButton: { borderRadius: 2, textTransform: 'none' },
  }}
/>`,
  },
];
