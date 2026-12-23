'use client';

// Pure Headless Context & Hooks (zero UI framework dependencies)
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

export { roomChatSchemaMapping } from './adapters/roomChatAdapter';
export type { RoomChatEntityLike } from './adapters/roomChatAdapter';

// Pure Utilities & Token Parser
export { formatRelativeTime } from './utils/dateFormatter';
export { getInitials, stringToColor } from './utils/avatarUtils';
export { defaultLabels } from './utils/defaultLabels';
export { parseCommentTokens } from './utils/parseCommentTokens';
export type { CommentToken, ParseCommentTokensOptions } from './utils/parseCommentTokens';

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
  CommentStyleValue,
  CommentClassNames,
  NestedCommentsProps,
  CommentUIAdapter,
  AdapterButtonProps,
  AdapterTextareaProps,
  AdapterInputProps,
  AdapterSelectProps,
  AdapterSelectOption,
  AdapterAvatarProps,
  AdapterChipProps,
  AdapterDialogProps,
} from './types';
