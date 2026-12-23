import React__default, { CSSProperties } from 'react';
import { CommentUIAdapter } from './headless.mjs';
export { AdapterAvatarProps, AdapterButtonProps, AdapterChipProps, AdapterDialogProps, AdapterInputProps, AdapterSelectOption, AdapterSelectProps, AdapterTextareaProps, CommentAuthor, CommentClassNames, CommentContextValue, CommentCustomRenderers, CommentCustomStyles, CommentFieldMapping, CommentLabels, CommentMentionUser, CommentPermissions, CommentProvider, CommentProviderProps, CommentReaction, CommentSchemaPreset, CommentSortOption, CommentStyleValue, CommentToken, ComposerRenderProps, KeyOrGetter, NestedCommentsConfig, NestedCommentsProps, NormalizedComment, ParseCommentTokensOptions, PrismaCommentLike, RoomChatEntityLike, SnakeCaseCommentLike, SupabaseCommentLike, TypeOrmCommentLike, UseCommentTreeOptions, buildCommentTree, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree } from './headless.mjs';

interface HeroUIComponentsInput {
    Button?: React__default.ComponentType<any>;
    Textarea?: React__default.ComponentType<any>;
    Input?: React__default.ComponentType<any>;
    Avatar?: React__default.ComponentType<any>;
    Chip?: React__default.ComponentType<any>;
}
/**
 * CSS custom properties matching HeroUI tokens for the zero-dep fallback/wrapper.
 */
declare const herouiThemeVars: CSSProperties;
/**
 * Creates a CommentUIAdapter backed by HeroUI (`@heroui/react`) components.
 */
declare function createHeroUIAdapter(heroui: HeroUIComponentsInput): CommentUIAdapter;

export { CommentUIAdapter, type HeroUIComponentsInput, createHeroUIAdapter, herouiThemeVars };
