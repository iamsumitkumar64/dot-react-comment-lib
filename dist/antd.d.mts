import React__default, { CSSProperties } from 'react';
import { CommentUIAdapter } from './headless.mjs';
export { AdapterAvatarProps, AdapterButtonProps, AdapterChipProps, AdapterDialogProps, AdapterInputProps, AdapterSelectOption, AdapterSelectProps, AdapterTextareaProps, CommentAuthor, CommentClassNames, CommentContextValue, CommentCustomRenderers, CommentCustomStyles, CommentFieldMapping, CommentLabels, CommentMentionUser, CommentPermissions, CommentProvider, CommentProviderProps, CommentReaction, CommentSchemaPreset, CommentSortOption, CommentStyleValue, CommentToken, ComposerRenderProps, KeyOrGetter, NestedCommentsConfig, NestedCommentsProps, NormalizedComment, ParseCommentTokensOptions, PrismaCommentLike, RoomChatEntityLike, SnakeCaseCommentLike, SupabaseCommentLike, TypeOrmCommentLike, UseCommentTreeOptions, buildCommentTree, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree } from './headless.mjs';

interface AntdComponentsInput {
    Button?: React__default.ComponentType<any>;
    Input?: React__default.ComponentType<any> & {
        TextArea?: React__default.ComponentType<any>;
    };
    Select?: React__default.ComponentType<any>;
    Avatar?: React__default.ComponentType<any>;
    Tag?: React__default.ComponentType<any>;
    Modal?: React__default.ComponentType<any>;
}
/**
 * CSS custom properties matching Ant Design 5 tokens for the zero-dep fallback/wrapper.
 */
declare const antdThemeVars: CSSProperties;
/**
 * Creates a CommentUIAdapter backed by Ant Design components (`import { Button, Input, Select, Avatar, Tag, Modal } from 'antd'`).
 */
declare function createAntdAdapter(antd: AntdComponentsInput): CommentUIAdapter;

export { type AntdComponentsInput, CommentUIAdapter, antdThemeVars, createAntdAdapter };
