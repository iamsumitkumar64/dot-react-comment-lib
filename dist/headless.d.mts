import * as React from 'react';
import React__default, { ReactNode, CSSProperties } from 'react';

interface CommentAuthor {
    id: string;
    name: string;
    avatarUrl?: string | null;
    role?: string | null;
    email?: string | null;
    badge?: string | null;
    customData?: Record<string, unknown>;
}
interface CommentReaction {
    emoji: string;
    count: number;
    users?: (string | CommentAuthor)[];
    hasReacted?: boolean;
}
type CommentVoteDirection = 'up' | 'down' | null;
interface CommentAttachment {
    id: string;
    url: string;
    name: string;
    mimeType?: string;
    size?: number;
    type?: 'image' | 'file';
}
interface CommentMentionUser {
    id: string;
    name: string;
    avatarUrl?: string | null;
    handle?: string;
    role?: string | null;
}
interface NormalizedComment<TRaw = unknown> {
    id: string;
    parentId: string | null;
    content: string;
    createdAt: Date | string | number;
    updatedAt?: Date | string | number | null;
    deletedAt?: Date | string | number | null;
    author: CommentAuthor;
    reactions?: CommentReaction[];
    voteScore?: number;
    userVote?: CommentVoteDirection;
    attachments?: CommentAttachment[];
    isPinned?: boolean;
    depth: number;
    replyCount?: number;
    replies?: NormalizedComment<TRaw>[];
    raw?: TRaw;
}
type CommentSortOption = 'newest' | 'oldest' | 'mostUpvoted' | 'mostReplies';

interface CommentPermissions<T = unknown> {
    canReply?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
    canEdit?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
    canDelete?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
    canReact?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
    canPin?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
    canReport?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
}

type CommentSchemaPreset = 'default' | 'chat' | 'typeorm' | 'prisma' | 'supabase' | 'snake-case'
/** @deprecated Use 'chat' or 'typeorm' instead. Will be removed in v3.0.0. */
 | 'room-chat';
type KeyOrGetter<T, R> = keyof T | ((item: T) => R);
interface CommentFieldMapping<T = Record<string, unknown>> {
    idKey?: KeyOrGetter<T, string>;
    parentIdKey?: KeyOrGetter<T, string | null | undefined>;
    contentKey?: KeyOrGetter<T, string>;
    createdAtKey?: KeyOrGetter<T, Date | string | number>;
    updatedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
    deletedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
    authorKey?: KeyOrGetter<T, CommentAuthor>;
    authorIdKey?: KeyOrGetter<T, string>;
    authorNameKey?: KeyOrGetter<T, string>;
    authorAvatarKey?: KeyOrGetter<T, string | null | undefined>;
    authorRoleKey?: KeyOrGetter<T, string | null | undefined>;
    reactionsKey?: KeyOrGetter<T, CommentReaction[] | undefined>;
    voteScoreKey?: KeyOrGetter<T, number | undefined>;
    userVoteKey?: KeyOrGetter<T, CommentVoteDirection | undefined>;
    attachmentsKey?: KeyOrGetter<T, CommentAttachment[] | undefined>;
    isPinnedKey?: KeyOrGetter<T, boolean | undefined>;
    replyCountKey?: KeyOrGetter<T, number | undefined>;
    repliesKey?: KeyOrGetter<T, T[] | undefined>;
}
interface TypeOrmCommentLike {
    uuid: string;
    message_parent_uuid?: string | null;
    message: string;
    created_at: Date | string;
    updated_at?: Date | string;
    deleted_at?: Date | string | null;
    author_id?: string;
    author_name?: string;
    author_avatar?: string;
    author_role?: string;
    user?: {
        uuid?: string;
        id?: string;
        name?: string;
        username?: string;
        avatar?: string;
        avatarUrl?: string;
        role?: string;
    };
    reactions?: CommentReaction[];
    is_pinned?: boolean;
    reply_count?: number;
}
interface PrismaCommentLike {
    id: string;
    parentId?: string | null;
    content: string;
    createdAt: Date | string;
    updatedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    authorId?: string;
    author?: {
        id: string;
        name: string;
        avatarUrl?: string | null;
        image?: string | null;
        role?: string | null;
    };
    user?: {
        id: string;
        name: string;
        image?: string | null;
        avatarUrl?: string | null;
        role?: string | null;
    };
    reactions?: CommentReaction[];
    isPinned?: boolean;
    _count?: {
        replies?: number;
    };
    replies?: PrismaCommentLike[];
}
interface SupabaseCommentLike {
    id: string;
    parent_id?: string | null;
    content?: string;
    body?: string;
    created_at: Date | string;
    updated_at?: Date | string | null;
    deleted_at?: Date | string | null;
    user_id?: string;
    author_id?: string;
    profiles?: {
        id?: string;
        full_name?: string;
        username?: string;
        name?: string;
        avatar_url?: string | null;
        role?: string | null;
    };
    reactions?: CommentReaction[];
    is_pinned?: boolean;
    reply_count?: number;
}
interface SnakeCaseCommentLike {
    id: string;
    parent_id?: string | null;
    content: string;
    created_at: Date | string;
    updated_at?: Date | string | null;
    deleted_at?: Date | string | null;
    author_id?: string;
    author_name?: string;
    author_avatar?: string | null;
    author_role?: string | null;
    reactions?: CommentReaction[];
    is_pinned?: boolean;
    reply_count?: number;
}
type ChatEntityLike = TypeOrmCommentLike;
/** @deprecated Use `ChatEntityLike` or `TypeOrmCommentLike` instead. Will be removed in v3.0.0. */
type RoomChatEntityLike = ChatEntityLike;

interface CommentLabels {
    title: string;
    writeCommentPlaceholder: string;
    writeReplyPlaceholder: string;
    postButton: string;
    replyButton: string;
    cancelButton: string;
    saveButton: string;
    editAction: string;
    deleteAction: string;
    replyAction: string;
    pinAction: string;
    unpinAction: string;
    reportAction: string;
    copyLinkAction: string;
    copiedLinkTag: string;
    attachFileAction: string;
    uploadingAttachment: string;
    editedTag: string;
    pinnedTag: string;
    deletedMessage: string;
    replyingTo: (name: string) => string;
    continueThread: string;
    backToFullThread: string;
    loadMoreReplies: string;
    loadMoreComments: string;
    loadingMore: string;
    hideReplies: string;
    viewReplies: (count: number) => string;
    showMoreReplies: (count: number) => string;
    noComments: string;
    searchPlaceholder: string;
    noSearchResults: string;
    sortNewest: string;
    sortOldest: string;
    sortPopular: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    validationRequired: string;
    validationMinLength: (min: number) => string;
    validationMaxLength: (max: number) => string;
}
type CommentStyleValue = CSSProperties;
interface CommentCustomStyles {
    root?: CommentStyleValue;
    header?: CommentStyleValue;
    title?: CommentStyleValue;
    countBadge?: CommentStyleValue;
    sortSelect?: CommentStyleValue;
    composer?: CommentStyleValue;
    composerInput?: CommentStyleValue;
    composerToolbar?: CommentStyleValue;
    composerSubmitButton?: CommentStyleValue;
    composerCancelButton?: CommentStyleValue;
    composerEmojiButton?: CommentStyleValue;
    commentItem?: CommentStyleValue;
    avatar?: CommentStyleValue;
    commentHeader?: CommentStyleValue;
    authorName?: CommentStyleValue;
    authorBadge?: CommentStyleValue;
    timestamp?: CommentStyleValue;
    pinnedBadge?: CommentStyleValue;
    editedTag?: CommentStyleValue;
    commentBody?: CommentStyleValue;
    attachmentsContainer?: CommentStyleValue;
    actionsContainer?: CommentStyleValue;
    voteContainer?: CommentStyleValue;
    voteButton?: CommentStyleValue;
    replyButton?: CommentStyleValue;
    editButton?: CommentStyleValue;
    deleteButton?: CommentStyleValue;
    pinButton?: CommentStyleValue;
    moreMenuButton?: CommentStyleValue;
    reactionsContainer?: CommentStyleValue;
    reactionChip?: CommentStyleValue;
    activeReactionChip?: CommentStyleValue;
    addReactionButton?: CommentStyleValue;
    threadLine?: CommentStyleValue;
    collapseButton?: CommentStyleValue;
    repliesContainer?: CommentStyleValue;
    footer?: CommentStyleValue;
    emptyState?: CommentStyleValue;
    deletedCommentText?: CommentStyleValue;
    loadMoreButton?: CommentStyleValue;
    searchInput?: CommentStyleValue;
    highlightedComment?: CommentStyleValue;
}
interface CommentClassNames {
    root?: string;
    header?: string;
    title?: string;
    countBadge?: string;
    composer?: string;
    commentItem?: string;
    commentHeader?: string;
    avatar?: string;
    authorName?: string;
    authorBadge?: string;
    commentBody?: string;
    attachments?: string;
    actions?: string;
    reactions?: string;
    threadLine?: string;
    replies?: string;
    footer?: string;
    emptyState?: string;
    loadMoreButton?: string;
    searchInput?: string;
    highlightedComment?: string;
}
interface ComposerRenderProps {
    parentId?: string | null;
    placeholder?: string;
    isReply?: boolean;
    onSubmit: (content: string, attachments?: CommentAttachment[]) => Promise<boolean | void> | boolean | void;
    onCancel?: () => void;
    autoFocus?: boolean;
}
interface CommentCustomRenderers<T = unknown> {
    avatar?: (author: CommentAuthor, comment: NormalizedComment<T>) => ReactNode;
    authorBadge?: (author: CommentAuthor, comment: NormalizedComment<T>) => ReactNode;
    header?: (comment: NormalizedComment<T>, defaultHeader: ReactNode) => ReactNode;
    body?: (comment: NormalizedComment<T>, defaultBody: ReactNode) => ReactNode;
    actions?: (comment: NormalizedComment<T>, defaultActions: ReactNode) => ReactNode;
    footer?: (comment: NormalizedComment<T>) => ReactNode;
    composer?: (props: ComposerRenderProps) => ReactNode;
    composerToolbarExtra?: (props: {
        parentId?: string | null;
        isEdit?: boolean;
    }) => ReactNode;
    emptyState?: () => ReactNode;
}
interface NestedCommentsConfig {
    enableNesting?: boolean;
    maxDepth?: number;
    maxDepthBehavior?: 'hide-reply' | 'flatten';
    indentMode?: 'capped' | 'flat-replies' | 'step';
    maxVisualDepth?: number;
    showReplyToContext?: 'deep' | 'always' | 'never';
    continueThreadDepth?: number;
    indentSize?: number;
    showAvatars?: boolean;
    avatarShape?: 'circle' | 'rounded' | 'square';
    showThreadLines?: boolean;
    collapsible?: boolean;
    defaultExpanded?: boolean;
    initialVisibleReplies?: number;
    enableReactions?: boolean;
    quickReactions?: string[];
    enableEmojiPicker?: boolean;
    voteMode?: 'none' | 'upvote' | 'updown';
    enableAttachments?: boolean;
    maxAttachments?: number;
    acceptedFileTypes?: string;
    persistDrafts?: boolean;
    draftKey?: string;
    showCharacterCount?: boolean;
    softDeleteHandling?: 'placeholder' | 'hide';
    composerPosition?: 'top' | 'bottom' | 'both' | 'none';
    showSortControl?: boolean;
    sortBy?: CommentSortOption;
    minContentLength?: number;
    maxContentLength?: number;
    autoFocusOnReply?: boolean;
    enableMentions?: boolean;
    linkifyUrls?: boolean;
    enableBasicFormatting?: boolean;
    showSearchControl?: boolean;
    optimistic?: boolean;
}
interface NestedCommentsProps<T = Record<string, unknown>> {
    comments: T[];
    schema?: CommentFieldMapping<T> | CommentSchemaPreset;
    currentUser?: CommentAuthor;
    config?: NestedCommentsConfig;
    permissions?: CommentPermissions<T>;
    labels?: Partial<CommentLabels>;
    styles?: CommentCustomStyles;
    classes?: CommentClassNames;
    renderers?: CommentCustomRenderers<T>;
    onSubmitComment?: (data: {
        content: string;
        parentId: string | null;
        parentComment?: NormalizedComment<T>;
        attachments?: CommentAttachment[];
    }) => Promise<void> | void;
    onEditComment?: (data: {
        id: string;
        content: string;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onDeleteComment?: (data: {
        id: string;
        comment: NormalizedComment<T>;
        isPermanent?: boolean;
    }) => Promise<void> | void;
    onReactComment?: (data: {
        id: string;
        emoji: string;
        comment: NormalizedComment<T>;
        action: 'add' | 'remove';
    }) => Promise<void> | void;
    onVoteComment?: (data: {
        id: string;
        direction: 'up' | 'down';
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onPinComment?: (data: {
        id: string;
        isPinned: boolean;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onReportComment?: (data: {
        id: string;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
    getCommentUrl?: (comment: NormalizedComment<T>) => string;
    onCopyLink?: (data: {
        id: string;
        url: string;
        comment: NormalizedComment<T>;
    }) => void;
    onSortChange?: (sort: CommentSortOption) => void;
    hasMore?: boolean;
    isLoadingMore?: boolean;
    onLoadMore?: () => Promise<void> | void;
    onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
    onContinueThread?: (comment: NormalizedComment<T>) => void;
    mentionUsers?: CommentMentionUser[];
    onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
    onMentionClick?: (user: CommentMentionUser | string) => void;
    searchQuery?: string;
    onSearchChange?: (query: string) => void;
    highlightedCommentId?: string | null;
    formatDate?: (date: Date | string | number) => string;
    className?: string;
    style?: CSSProperties;
}

declare const defaultConfig: Required<NestedCommentsConfig>;

declare const defaultLabels: CommentLabels;

interface CommentContextValue<T = unknown> {
    comments: NormalizedComment<T>[];
    currentUser?: CommentAuthor;
    config: Required<NestedCommentsConfig>;
    permissions: CommentPermissions<T>;
    labels: CommentLabels;
    renderers: CommentCustomRenderers<T>;
    styles: CommentCustomStyles;
    classes: CommentClassNames;
    sortBy: CommentSortOption;
    setSortBy: (sort: CommentSortOption) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    highlightedCommentId?: string | null;
    focusedCommentId: string | null;
    setFocusedCommentId: (id: string | null) => void;
    activeReplyId: string | null;
    setActiveReplyId: (id: string | null) => void;
    activeEditId: string | null;
    setActiveEditId: (id: string | null) => void;
    collapsedIds: Set<string>;
    toggleCollapse: (id: string) => void;
    isCollapsed: (id: string) => boolean;
    hasMore?: boolean;
    isLoadingMore?: boolean;
    onLoadMore?: () => Promise<void> | void;
    onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
    onContinueThread?: (comment: NormalizedComment<T>) => void;
    mentionUsers?: CommentMentionUser[];
    onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
    onMentionClick?: (user: CommentMentionUser | string) => void;
    onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
    getCommentUrl?: (comment: NormalizedComment<T>) => string;
    hasCopyLink: boolean;
    handleSubmitComment: (content: string, parentId?: string | null, attachments?: CommentAttachment[]) => Promise<boolean>;
    handleEditComment: (id: string, content: string) => Promise<boolean>;
    handleDeleteComment: (id: string) => Promise<boolean>;
    handleReactComment: (id: string, emoji: string) => Promise<boolean>;
    handleVoteComment: (id: string, direction: 'up' | 'down') => Promise<boolean>;
    handlePinComment: (id: string) => Promise<boolean>;
    handleReportComment: (id: string) => Promise<boolean>;
    handleCopyLink: (id: string) => Promise<string | null>;
    formatDate: (date: Date | string | number) => string;
}
interface CommentProviderProps<T = unknown> {
    children: ReactNode;
    comments: NormalizedComment<T>[];
    currentUser?: CommentAuthor;
    config?: NestedCommentsConfig;
    permissions?: CommentPermissions<T>;
    labels?: Partial<CommentLabels>;
    styles?: CommentCustomStyles;
    classes?: CommentClassNames;
    renderers?: CommentCustomRenderers<T>;
    formatDate?: (date: Date | string | number) => string;
    sortBy?: CommentSortOption;
    onSortChange?: (sort: CommentSortOption) => void;
    searchQuery?: string;
    onSearchChange?: (query: string) => void;
    highlightedCommentId?: string | null;
    hasMore?: boolean;
    isLoadingMore?: boolean;
    onLoadMore?: () => Promise<void> | void;
    onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
    onContinueThread?: (comment: NormalizedComment<T>) => void;
    mentionUsers?: CommentMentionUser[];
    onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
    onMentionClick?: (user: CommentMentionUser | string) => void;
    onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
    getCommentUrl?: (comment: NormalizedComment<T>) => string;
    onCopyLink?: (data: {
        id: string;
        url: string;
        comment: NormalizedComment<T>;
    }) => void;
    onSubmitComment?: (data: {
        content: string;
        parentId: string | null;
        parentComment?: NormalizedComment<T>;
        attachments?: CommentAttachment[];
    }) => Promise<void> | void;
    onEditComment?: (data: {
        id: string;
        content: string;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onDeleteComment?: (data: {
        id: string;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onReactComment?: (data: {
        id: string;
        emoji: string;
        comment: NormalizedComment<T>;
        action: 'add' | 'remove';
    }) => Promise<void> | void;
    onVoteComment?: (data: {
        id: string;
        direction: 'up' | 'down';
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onPinComment?: (data: {
        id: string;
        isPinned: boolean;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
    onReportComment?: (data: {
        id: string;
        comment: NormalizedComment<T>;
    }) => Promise<void> | void;
}

declare function CommentProvider<T = unknown>({ children, comments, currentUser, config: userConfig, permissions, labels: userLabels, styles, classes, renderers, formatDate, sortBy: controlledSortBy, onSortChange, searchQuery: controlledSearchQuery, onSearchChange, highlightedCommentId, hasMore, isLoadingMore, onLoadMore, onLoadReplies, onContinueThread, mentionUsers, onSearchMentions, onMentionClick, onUploadAttachment, getCommentUrl, onCopyLink, onSubmitComment, onEditComment, onDeleteComment, onReactComment, onVoteComment, onPinComment, onReportComment, }: CommentProviderProps<T>): React__default.JSX.Element;
declare function useCommentContext<T = unknown>(): CommentContextValue<T>;

declare function getInitials(name?: string | null): string;
declare function stringToColor(str?: string | null): string;

declare function formatRelativeTime(dateInput: Date | string | number | undefined | null): string;

type CommentToken = {
    type: 'text';
    value: string;
} | {
    type: 'url';
    value: string;
} | {
    type: 'bold';
    children: CommentToken[];
} | {
    type: 'italic';
    children: CommentToken[];
} | {
    type: 'code';
    value: string;
} | {
    type: 'mention';
    raw: string;
    handle: string;
    user?: CommentMentionUser;
};
interface ParseCommentTokensOptions {
    linkifyUrls?: boolean;
    enableBasicFormatting?: boolean;
    enableMentions?: boolean;
    mentionUsers?: CommentMentionUser[];
}

declare function parseCommentTokens(text: string, options?: ParseCommentTokensOptions): CommentToken[];

declare function normalizeComment<T = Record<string, unknown>>(rawItem: T, mapping?: CommentFieldMapping<T>, currentDepth?: number): NormalizedComment<T>;

declare const defaultFieldMapping: CommentFieldMapping<Record<string, unknown>>;
declare const typeOrmSchemaMapping: CommentFieldMapping<TypeOrmCommentLike>;
declare const prismaSchemaMapping: CommentFieldMapping<PrismaCommentLike>;
declare const supabaseSchemaMapping: CommentFieldMapping<SupabaseCommentLike>;
declare const snakeCaseSchemaMapping: CommentFieldMapping<SnakeCaseCommentLike>;
declare const chatSchemaMapping: CommentFieldMapping<ChatEntityLike>;
/** @deprecated Use `chatSchemaMapping` or `typeOrmSchemaMapping` instead. Will be removed in v3.0.0. */
declare const roomChatSchemaMapping: CommentFieldMapping<RoomChatEntityLike>;

declare function resolveSchemaMapping<T = Record<string, unknown>>(schema?: CommentFieldMapping<T> | CommentSchemaPreset): CommentFieldMapping<T> | undefined;
declare function resolveValue<T, R>(item: T, keyOrGetter?: KeyOrGetter<T, R>, defaultValue?: R): R | undefined;

declare function sortCommentTree<T = unknown>(tree: NormalizedComment<T>[], sortOption?: CommentSortOption): NormalizedComment<T>[];

declare function buildCommentTree<T = unknown>(comments: NormalizedComment<T>[], maxDepth?: number): NormalizedComment<T>[];
declare function flattenCommentTree<T = unknown>(tree: NormalizedComment<T>[]): NormalizedComment<T>[];
declare function findCommentInTree<T = unknown>(tree: NormalizedComment<T>[], id: string): NormalizedComment<T> | null;
declare function insertCommentInTree<T = unknown>(tree: NormalizedComment<T>[], newComment: NormalizedComment<T>, parentId?: string | null, maxDepth?: number): NormalizedComment<T>[];
declare function updateCommentInTree<T = unknown>(tree: NormalizedComment<T>[], id: string, updater: (comment: NormalizedComment<T>) => NormalizedComment<T>): NormalizedComment<T>[];
declare function deleteCommentInTree<T = unknown>(tree: NormalizedComment<T>[], id: string, softDelete?: boolean): NormalizedComment<T>[];

interface UseCommentTreeOptions<T = Record<string, unknown>> {
    initialData?: T[];
    schema?: CommentFieldMapping<T> | CommentSchemaPreset;
    enableNesting?: boolean;
    maxDepth?: number;
    sortBy?: CommentSortOption;
    currentUser?: CommentAuthor;
    onError?: (error: unknown) => void;
}
declare function useCommentTree<T = Record<string, unknown>>({ initialData, schema, enableNesting, maxDepth, sortBy, currentUser, onError, }: UseCommentTreeOptions<T>): {
    comments: NormalizedComment<T>[];
    rawTree: NormalizedComment<T>[];
    setTree: React.Dispatch<React.SetStateAction<NormalizedComment<T>[]>>;
    sortBy: CommentSortOption;
    setSortBy: React.Dispatch<React.SetStateAction<CommentSortOption>>;
    addComment: (content: string, parentId?: string | null, author?: CommentAuthor, attachments?: CommentAttachment[]) => NormalizedComment<T>;
    editComment: (id: string, newContent: string) => void;
    deleteComment: (id: string, softDelete?: boolean) => void;
    reactToComment: (id: string, emoji: string, user?: CommentAuthor) => void;
    voteComment: (id: string, direction: "up" | "down") => void;
    pinComment: (id: string) => void;
    runOptimistic: <R>(mutate: () => void, remoteAction?: () => Promise<R> | R) => Promise<R | undefined>;
    totalComments: number;
};

interface CommentValidationResult {
    valid: boolean;
    error?: string;
}

export { type ChatEntityLike, type CommentAttachment, type CommentAuthor, type CommentClassNames, type CommentContextValue, type CommentCustomRenderers, type CommentCustomStyles, type CommentFieldMapping, type CommentLabels, type CommentMentionUser, type CommentPermissions, CommentProvider, type CommentProviderProps, type CommentReaction, type CommentSchemaPreset, type CommentSortOption, type CommentStyleValue, type CommentToken, type CommentValidationResult, type CommentVoteDirection, type ComposerRenderProps, type KeyOrGetter, type NestedCommentsConfig, type NestedCommentsProps, type NormalizedComment, type ParseCommentTokensOptions, type PrismaCommentLike, type RoomChatEntityLike, type SnakeCaseCommentLike, type SupabaseCommentLike, type TypeOrmCommentLike, type UseCommentTreeOptions, buildCommentTree, chatSchemaMapping, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree };
