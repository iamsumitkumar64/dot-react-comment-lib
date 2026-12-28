import React__default from 'react';
import { NormalizedComment, CommentAuthor, CommentMentionUser, NestedCommentsProps, ParseCommentTokensOptions } from './headless.mjs';
export { ChatEntityLike, CommentAttachment, CommentClassNames, CommentContextValue, CommentCustomRenderers, CommentCustomStyles, CommentFieldMapping, CommentLabels, CommentPermissions, CommentProvider, CommentProviderProps, CommentReaction, CommentSchemaPreset, CommentSortOption, CommentStyleValue, CommentToken, CommentValidationResult, CommentVoteDirection, ComposerRenderProps, KeyOrGetter, NestedCommentsConfig, PrismaCommentLike, RoomChatEntityLike, SnakeCaseCommentLike, SupabaseCommentLike, TypeOrmCommentLike, UseCommentTreeOptions, buildCommentTree, chatSchemaMapping, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree } from './headless.mjs';

interface CommentActionsProps<T = unknown> {
    comment: NormalizedComment<T>;
    canReply: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canPin: boolean;
    canReport: boolean;
}

declare function CommentActions<T = unknown>({ comment, canReply, canEdit, canDelete, canPin, canReport, }: CommentActionsProps<T>): React__default.JSX.Element | null;

interface CommentAvatarProps<T = unknown> {
    author: CommentAuthor;
    comment?: NormalizedComment<T>;
    size?: number;
}

declare function CommentAvatar<T = unknown>({ author, comment, size, }: CommentAvatarProps<T>): React__default.JSX.Element | null;

interface CommentComposerProps {
    parentId?: string | null;
    initialValue?: string;
    isEdit?: boolean;
    isReply?: boolean;
    placeholder?: string;
    autoFocus?: boolean;
    onCancel?: () => void;
    onSuccess?: () => void;
    onSubmitOverride?: (content: string) => Promise<boolean> | boolean;
}

declare const CommentComposer: React__default.FC<CommentComposerProps>;

interface MentionPopoverProps {
    users: CommentMentionUser[];
    activeIndex: number;
    loading?: boolean;
    onSelect: (user: CommentMentionUser) => void;
}

declare const MentionPopover: React__default.FC<MentionPopoverProps>;

interface CommentItemProps<T = unknown> {
    comment: NormalizedComment<T>;
    depth?: number;
    parentAuthorName?: string;
}

declare function CommentItem<T = unknown>({ comment, depth, parentAuthorName, }: CommentItemProps<T>): React__default.JSX.Element | null;

declare const CommentList: React__default.FC;

interface EmojiReactionPickerProps<T = unknown> {
    comment: NormalizedComment<T>;
    canReact: boolean;
}

declare function EmojiReactionPicker<T = unknown>({ comment, canReact, }: EmojiReactionPickerProps<T>): React__default.JSX.Element | null;

declare function NestedComments<T = Record<string, unknown>>({ comments: rawComments, schema, currentUser, config, permissions, labels, styles: customStyles, classes, renderers, onSubmitComment, onEditComment, onDeleteComment, onReactComment, onVoteComment, onPinComment, onReportComment, onUploadAttachment, getCommentUrl, onCopyLink, onSortChange, hasMore, isLoadingMore, onLoadMore, onLoadReplies, onContinueThread, mentionUsers, onSearchMentions, onMentionClick, searchQuery, onSearchChange, highlightedCommentId, formatDate, className, style, }: NestedCommentsProps<T>): React__default.JSX.Element;

interface ThreadConnectorProps {
    onClick?: () => void;
}

declare const ThreadConnector: React__default.FC<ThreadConnectorProps>;

interface RenderTokensOptions extends ParseCommentTokensOptions {
    onMentionClick?: (user: CommentMentionUser | string) => void;
    linkClassName?: string;
    mentionClassName?: string;
    codeClassName?: string;
}
declare function renderCommentTokens(text: string, options?: RenderTokensOptions): React__default.ReactNode;

export { CommentActions, type CommentActionsProps, CommentAuthor, CommentAvatar, type CommentAvatarProps, CommentComposer, type CommentComposerProps, CommentItem, type CommentItemProps, CommentList, CommentMentionUser, EmojiReactionPicker, type EmojiReactionPickerProps, MentionPopover, type MentionPopoverProps, NestedComments, NestedCommentsProps, NormalizedComment, ParseCommentTokensOptions, type RenderTokensOptions, ThreadConnector, type ThreadConnectorProps, renderCommentTokens };
