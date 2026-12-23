import { SxProps, Theme } from '@mui/material/styles';
import { NormalizedComment, CommentAuthor, CommentMentionUser, CommentCustomStyles, NestedCommentsProps, CommentUIAdapter } from './headless.mjs';
export { AdapterAvatarProps, AdapterButtonProps, AdapterChipProps, AdapterDialogProps, AdapterInputProps, AdapterSelectOption, AdapterSelectProps, AdapterTextareaProps, CommentClassNames, CommentContextValue, CommentCustomRenderers, CommentFieldMapping, CommentLabels, CommentPermissions, CommentProvider, CommentProviderProps, CommentReaction, CommentSchemaPreset, CommentSortOption, CommentStyleValue, CommentToken, ComposerRenderProps, KeyOrGetter, NestedCommentsConfig, ParseCommentTokensOptions, PrismaCommentLike, RoomChatEntityLike, SnakeCaseCommentLike, SupabaseCommentLike, TypeOrmCommentLike, UseCommentTreeOptions, buildCommentTree, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree } from './headless.mjs';
import React__default from 'react';

declare function NestedComments<T = Record<string, unknown>>({ comments: rawComments, schema, currentUser, config, permissions, labels, styles, classes, renderers, onSubmitComment, onEditComment, onDeleteComment, onReactComment, onPinComment, onReportComment, onSortChange, hasMore, isLoadingMore, onLoadMore, onLoadReplies, mentionUsers, onSearchMentions, onMentionClick, searchQuery, onSearchChange, highlightedCommentId, formatDate, className, sx, }: MuiNestedCommentsProps<T>): React__default.JSX.Element;

declare const CommentList: React__default.FC;

interface CommentItemProps {
    comment: NormalizedComment;
}
declare const CommentItem: React__default.NamedExoticComponent<CommentItemProps>;

interface CommentComposerProps {
    parentId?: string | null;
    parentComment?: NormalizedComment;
    placeholder?: string;
    isReply?: boolean;
    initialValue?: string;
    isEdit?: boolean;
    onCancel?: () => void;
    onSuccess?: () => void;
    autoFocus?: boolean;
}
declare const CommentComposer: React__default.NamedExoticComponent<CommentComposerProps>;

interface CommentAvatarProps {
    author: CommentAuthor;
    comment?: NormalizedComment;
    size?: number;
}
declare const CommentAvatar: React__default.NamedExoticComponent<CommentAvatarProps>;

interface CommentActionsProps {
    comment: NormalizedComment;
}
declare const CommentActions: React__default.NamedExoticComponent<CommentActionsProps>;

interface EmojiReactionPickerProps {
    comment: NormalizedComment;
}
declare const EmojiReactionPicker: React__default.NamedExoticComponent<EmojiReactionPickerProps>;

interface ThreadConnectorProps {
    onToggleCollapse?: () => void;
    isCollapsed?: boolean;
}
declare const ThreadConnector: React__default.NamedExoticComponent<ThreadConnectorProps>;

interface MentionPopoverProps {
    open: boolean;
    anchorEl: HTMLElement | null;
    users: CommentMentionUser[];
    activeIndex: number;
    onSelect: (user: CommentMentionUser) => void;
}
declare const MentionPopover: React__default.FC<MentionPopoverProps>;

interface FormatCommentContentOptions {
    linkifyUrls?: boolean;
    enableBasicFormatting?: boolean;
    enableMentions?: boolean;
    mentionUsers?: CommentMentionUser[];
    onMentionClick?: (user: CommentMentionUser | string) => void;
}
/**
 * Safely renders comment text with optional URL linkification, `@mention` highlighting,
 * and lightweight inline formatting (`**bold**`, `*italic*`, `` `code` ``) for MUI.
 */
declare function formatCommentContent(text: string, options?: FormatCommentContentOptions): React__default.ReactNode;

type MuiCommentCustomStyles = {
    [K in keyof CommentCustomStyles]?: SxProps<Theme>;
};
interface MuiNestedCommentsProps<T = Record<string, unknown>> extends Omit<NestedCommentsProps<T>, 'styles'> {
    styles?: MuiCommentCustomStyles;
    sx?: SxProps<Theme>;
}

/**
 * Creates a CommentUIAdapter backed by Material UI primitives so you can also
 * pass `uiAdapter={createMuiAdapter()}` to the universal `<NestedComments />`.
 */
declare function createMuiAdapter(): CommentUIAdapter;

export { CommentActions, type CommentActionsProps, CommentAuthor, CommentAvatar, type CommentAvatarProps, CommentComposer, type CommentComposerProps, CommentCustomStyles, CommentItem, type CommentItemProps, CommentList, CommentMentionUser, CommentUIAdapter, EmojiReactionPicker, type EmojiReactionPickerProps, type FormatCommentContentOptions, MentionPopover, type MentionPopoverProps, type MuiCommentCustomStyles, NestedComments as MuiNestedComments, type MuiNestedCommentsProps, NestedComments, NestedCommentsProps, NormalizedComment, ThreadConnector, type ThreadConnectorProps, createMuiAdapter, formatCommentContent };
