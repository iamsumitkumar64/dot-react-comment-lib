'use client';

// Main Component
export { NestedComments } from './components/NestedComments';

// Subcomponents for custom compositions
export { CommentList } from './components/CommentList';
export { CommentItem } from './components/CommentItem';
export type { CommentItemProps } from './components/CommentItem';
export { CommentComposer } from './components/CommentComposer';
export type { CommentComposerProps } from './components/CommentComposer';
export { CommentAvatar } from './components/CommentAvatar';
export type { CommentAvatarProps } from './components/CommentAvatar';
export { CommentActions } from './components/CommentActions';
export type { CommentActionsProps } from './components/CommentActions';
export { EmojiReactionPicker } from './components/EmojiReactionPicker';
export type { EmojiReactionPickerProps } from './components/EmojiReactionPicker';
export { ThreadConnector } from './components/ThreadConnector';
export type { ThreadConnectorProps } from './components/ThreadConnector';
export { MentionPopover } from './components/MentionPopover';
export type { MentionPopoverProps } from './components/MentionPopover';

// Context & Hooks
export {
  CommentProvider,
  useCommentContext,
  defaultConfig,
} from './context/CommentContext';
export type {
  CommentContextValue,
  CommentProviderProps,
} from './context/CommentContext';
export { useCommentTree } from './hooks/useCommentTree';
export type { UseCommentTreeOptions } from './hooks/useCommentTree';

// Adapters & Data Transformers
export {
  defaultFieldMapping,
  normalizeComment,
  buildCommentTree,
  flattenCommentTree,
  findCommentInTree,
  insertCommentInTree,
  updateCommentInTree,
  deleteCommentInTree,
  sortCommentTree,
  resolveValue,
  resolveSchemaMapping,
} from './adapters/schemaAdapter';

export {
  typeOrmSchemaMapping,
  prismaSchemaMapping,
  supabaseSchemaMapping,
  snakeCaseSchemaMapping,
} from './adapters/presets';
export type {
  TypeOrmCommentLike,
  PrismaCommentLike,
  SupabaseCommentLike,
  SnakeCaseCommentLike,
} from './adapters/presets';

export {
  roomChatSchemaMapping,
} from './adapters/roomChatAdapter';
export type { RoomChatEntityLike } from './adapters/roomChatAdapter';

// Utilities
export { formatRelativeTime } from './utils/dateFormatter';
export { getInitials, stringToColor } from './utils/avatarUtils';
export { defaultLabels } from './utils/defaultLabels';
export { formatCommentContent } from './utils/formatCommentContent';
export type { FormatCommentContentOptions } from './utils/formatCommentContent';

// Types
export type {
  CommentAuthor,
  CommentMentionUser,
  CommentReaction,
  NormalizedComment,
  CommentFieldMapping,
  CommentSchemaPreset,
  KeyOrGetter,
  CommentSortOption,
  CommentLabels,
  CommentCustomRenderers,
  ComposerRenderProps,
  NestedCommentsConfig,
  CommentPermissions,
  CommentCustomStyles,
  CommentClassNames,
  NestedCommentsProps,
} from './types';
