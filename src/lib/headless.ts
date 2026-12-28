'use client';

export { defaultConfig } from './core/config/default-config.constants';
export { defaultLabels } from './core/config/default-labels.constants';
export {
  CommentProvider,
  useCommentContext,
} from './core/context/comment-context';
export type {
  CommentContextValue,
  CommentProviderProps,
} from './core/context/comment-context/comment-context.type';
export { getInitials, stringToColor } from './core/formatting/avatar.helper';
export { formatRelativeTime } from './core/formatting/date.helper';
export { parseCommentTokens } from './core/formatting/parse-tokens.helper';
export type {
  CommentToken,
  ParseCommentTokensOptions,
} from './core/formatting/parse-tokens.type';
export { normalizeComment } from './core/schema/normalize.helper';
export {
  chatSchemaMapping,
  defaultFieldMapping,
  prismaSchemaMapping,
  roomChatSchemaMapping,
  snakeCaseSchemaMapping,
  supabaseSchemaMapping,
  typeOrmSchemaMapping,
} from './core/schema/presets.constants';
export {
  resolveSchemaMapping,
  resolveValue,
} from './core/schema/resolve-schema.helper';
export { sortCommentTree } from './core/tree/sort.helper';
export {
  buildCommentTree,
  deleteCommentInTree,
  findCommentInTree,
  flattenCommentTree,
  insertCommentInTree,
  updateCommentInTree,
} from './core/tree/tree-ops.helper';
export { useCommentTree } from './core/tree/use-comment-tree.hook';
export type { UseCommentTreeOptions } from './core/tree/use-comment-tree.hook';
export type {
  CommentAttachment,
  CommentAuthor,
  CommentMentionUser,
  CommentReaction,
  CommentSortOption,
  CommentVoteDirection,
  NormalizedComment,
} from './core/types/comment.type';
export type {
  CommentClassNames,
  CommentCustomRenderers,
  CommentCustomStyles,
  CommentLabels,
  CommentStyleValue,
  ComposerRenderProps,
  NestedCommentsConfig,
  NestedCommentsProps,
} from './core/types/config.type';
export type { CommentPermissions } from './core/types/permission.type';
export type {
  ChatEntityLike,
  CommentFieldMapping,
  CommentSchemaPreset,
  KeyOrGetter,
  PrismaCommentLike,
  RoomChatEntityLike,
  SnakeCaseCommentLike,
  SupabaseCommentLike,
  TypeOrmCommentLike,
} from './core/types/schema.type';
export type { CommentValidationResult } from './core/types/validation.type';
