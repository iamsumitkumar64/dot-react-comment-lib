import React__default from 'react';
import { NestedCommentsProps, NormalizedComment, CommentAuthor, CommentMentionUser, CommentUIAdapter, ParseCommentTokensOptions } from './headless.mjs';
export { AdapterAvatarProps, AdapterButtonProps, AdapterChipProps, AdapterDialogProps, AdapterInputProps, AdapterSelectOption, AdapterSelectProps, AdapterTextareaProps, CommentClassNames, CommentContextValue, CommentCustomRenderers, CommentCustomStyles, CommentFieldMapping, CommentLabels, CommentPermissions, CommentProvider, CommentProviderProps, CommentReaction, CommentSchemaPreset, CommentSortOption, CommentStyleValue, CommentToken, ComposerRenderProps, KeyOrGetter, NestedCommentsConfig, PrismaCommentLike, RoomChatEntityLike, SnakeCaseCommentLike, SupabaseCommentLike, TypeOrmCommentLike, UseCommentTreeOptions, buildCommentTree, defaultConfig, defaultFieldMapping, defaultLabels, deleteCommentInTree, findCommentInTree, flattenCommentTree, formatRelativeTime, getInitials, insertCommentInTree, normalizeComment, parseCommentTokens, prismaSchemaMapping, resolveSchemaMapping, resolveValue, roomChatSchemaMapping, snakeCaseSchemaMapping, sortCommentTree, stringToColor, supabaseSchemaMapping, typeOrmSchemaMapping, updateCommentInTree, useCommentContext, useCommentTree } from './headless.mjs';

declare function UniversalNestedComments<T = Record<string, unknown>>({ comments: rawComments, schema, currentUser, config, permissions, labels, styles, classes, renderers, onSubmitComment, onEditComment, onDeleteComment, onReactComment, onPinComment, onReportComment, onSortChange, hasMore, isLoadingMore, onLoadMore, onLoadReplies, mentionUsers, onSearchMentions, onMentionClick, searchQuery, onSearchChange, highlightedCommentId, formatDate, uiAdapter, className, style, }: NestedCommentsProps<T>): React__default.JSX.Element;

declare const DefaultCommentList: React__default.FC;

interface DefaultCommentItemProps<T = unknown> {
    comment: NormalizedComment<T>;
    depth?: number;
}
declare function DefaultCommentItem<T = unknown>({ comment, depth, }: DefaultCommentItemProps<T>): React__default.JSX.Element | null;

interface DefaultCommentComposerProps {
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
declare const DefaultCommentComposer: React__default.FC<DefaultCommentComposerProps>;

interface DefaultCommentAvatarProps {
    author: CommentAuthor;
    comment?: NormalizedComment<unknown>;
    size?: number;
}
declare const DefaultCommentAvatar: React__default.FC<DefaultCommentAvatarProps>;

interface DefaultCommentActionsProps<T = unknown> {
    comment: NormalizedComment<T>;
    canReply: boolean;
    canEdit: boolean;
    canDelete: boolean;
    canPin: boolean;
    canReport: boolean;
}
declare function DefaultCommentActions<T = unknown>({ comment, canReply, canEdit, canDelete, canPin, canReport, }: DefaultCommentActionsProps<T>): React__default.JSX.Element | null;

interface DefaultEmojiReactionPickerProps<T = unknown> {
    comment: NormalizedComment<T>;
    canReact: boolean;
}
declare function DefaultEmojiReactionPicker<T = unknown>({ comment, canReact, }: DefaultEmojiReactionPickerProps<T>): React__default.JSX.Element | null;

interface DefaultThreadConnectorProps {
    onClick?: () => void;
    title?: string;
}
declare const DefaultThreadConnector: React__default.FC<DefaultThreadConnectorProps>;

interface DefaultMentionPopoverProps {
    users: CommentMentionUser[];
    activeIndex: number;
    loading?: boolean;
    onSelect: (user: CommentMentionUser) => void;
}
declare const DefaultMentionPopover: React__default.FC<DefaultMentionPopoverProps>;

declare const DEFAULT_COMMENTS_CSS = "\n.drc-root {\n  --drc-bg: #ffffff;\n  --drc-bg-subtle: #f8fafc;\n  --drc-bg-hover: #f1f5f9;\n  --drc-border: #e2e8f0;\n  --drc-text: #0f172a;\n  --drc-text-muted: #64748b;\n  --drc-accent: #4f46e5;\n  --drc-accent-soft: rgba(79, 70, 229, 0.1);\n  --drc-danger: #dc2626;\n  --drc-radius: 10px;\n  font-family: inherit;\n  color: var(--drc-text);\n  width: 100%;\n  max-width: 800px;\n  margin: 0 auto;\n  box-sizing: border-box;\n}\n[data-theme=\"dark\"] .drc-root, .dark .drc-root {\n  --drc-bg: #0f172a;\n  --drc-bg-subtle: #1e293b;\n  --drc-bg-hover: #334155;\n  --drc-border: #334155;\n  --drc-text: #f8fafc;\n  --drc-text-muted: #94a3b8;\n  --drc-accent: #6366f1;\n  --drc-accent-soft: rgba(99, 102, 241, 0.18);\n}\n.drc-root *, .drc-root *::before, .drc-root *::after { box-sizing: border-box; }\n.drc-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px solid var(--drc-border); }\n.drc-header-left { display: flex; align-items: center; gap: 8px; }\n.drc-header-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.drc-title { font-size: 1.05rem; font-weight: 700; margin: 0; }\n.drc-badge { display: inline-flex; align-items: center; justify-content: center; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; background: var(--drc-bg-subtle); border: 1px solid var(--drc-border); color: var(--drc-text-muted); }\n.drc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-family: inherit; font-size: 0.8125rem; font-weight: 600; border-radius: 8px; padding: 6px 12px; cursor: pointer; border: 1px solid transparent; transition: background-color 140ms, border-color 140ms, opacity 140ms; }\n.drc-btn:disabled { opacity: 0.5; cursor: not-allowed; }\n.drc-btn-sm { padding: 4px 8px; font-size: 0.75rem; }\n.drc-btn-primary { background: var(--drc-accent); color: #ffffff; }\n.drc-btn-primary:hover:not(:disabled) { opacity: 0.92; }\n.drc-btn-secondary { background: var(--drc-bg); color: var(--drc-text); border-color: var(--drc-border); }\n.drc-btn-secondary:hover:not(:disabled) { background: var(--drc-bg-hover); }\n.drc-btn-ghost { background: transparent; color: var(--drc-text-muted); }\n.drc-btn-ghost:hover:not(:disabled) { background: var(--drc-bg-hover); color: var(--drc-text); }\n.drc-btn-danger { background: var(--drc-danger); color: #ffffff; }\n.drc-input, .drc-select, .drc-textarea { font-family: inherit; font-size: 0.875rem; color: var(--drc-text); background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: 8px; outline: none; transition: border-color 140ms, box-shadow 140ms; }\n.drc-input:focus, .drc-select:focus, .drc-textarea:focus { border-color: var(--drc-accent); box-shadow: 0 0 0 2px var(--drc-accent-soft); }\n.drc-input { padding: 6px 10px; }\n.drc-select-wrap { position: relative; display: inline-block; }\n.drc-select-trigger { display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; font-family: inherit; font-size: 0.8125rem; font-weight: 600; color: var(--drc-text); background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: 8px; cursor: pointer; outline: none; transition: border-color 140ms, box-shadow 140ms; }\n.drc-select-trigger:hover { border-color: var(--drc-accent); }\n.drc-select-trigger:focus { border-color: var(--drc-accent); box-shadow: 0 0 0 2px var(--drc-accent-soft); }\n.drc-select-menu { position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 60; min-width: 165px; background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: var(--drc-radius); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14); padding: 4px; }\n.drc-select-option { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; text-align: left; padding: 6px 8px; border: none; background: transparent; color: var(--drc-text); border-radius: 6px; cursor: pointer; font-family: inherit; font-size: 0.8125rem; }\n.drc-select-option:hover { background: var(--drc-bg-hover); }\n.drc-select-option-active { background: var(--drc-accent-soft); color: var(--drc-accent); font-weight: 600; }\n.drc-textarea { width: 100%; padding: 10px 12px; resize: vertical; line-height: 1.5; min-height: 76px; }\n.drc-composer { border: 1px solid var(--drc-border); border-radius: var(--drc-radius); background: var(--drc-bg); padding: 10px; margin-bottom: 14px; position: relative; }\n.drc-composer-toolbar { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; gap: 8px; }\n.drc-composer-error { color: var(--drc-danger); font-size: 0.75rem; margin-top: 4px; }\n.drc-avatar { display: inline-flex; align-items: center; justify-content: center; font-weight: 700; color: #fff; overflow: hidden; flex-shrink: 0; font-size: 0.75rem; }\n.drc-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }\n.drc-comment-item { padding: 10px 12px; border-radius: var(--drc-radius); transition: background-color 150ms; }\n.drc-comment-item-highlighted { background: var(--drc-accent-soft); outline: 1px solid var(--drc-accent); }\n.drc-comment-row { display: flex; gap: 10px; align-items: flex-start; }\n.drc-comment-main { flex: 1; min-width: 0; }\n.drc-comment-header { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 4px; }\n.drc-author-name { font-weight: 700; font-size: 0.875rem; }\n.drc-timestamp { font-size: 0.75rem; color: var(--drc-text-muted); }\n.drc-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; border: 1px solid var(--drc-border); background: var(--drc-bg-subtle); color: var(--drc-text); cursor: pointer; }\n.drc-chip-active { border-color: var(--drc-accent); background: var(--drc-accent-soft); color: var(--drc-accent); }\n.drc-comment-body { font-size: 0.875rem; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }\n.drc-deleted-text { font-style: italic; color: var(--drc-text-muted); font-size: 0.84rem; }\n.drc-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-top: 6px; }\n.drc-reactions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 6px; position: relative; }\n.drc-thread-wrap { position: relative; }\n.drc-thread-line { position: absolute; left: 16px; top: 0; bottom: 0; width: 2px; background: var(--drc-border); cursor: pointer; border-radius: 2px; transition: background-color 140ms; }\n.drc-thread-line:hover { background: var(--drc-accent); }\n.drc-popover { position: absolute; z-index: 50; margin-top: 4px; background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: var(--drc-radius); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14); padding: 4px; min-width: 190px; }\n.drc-mention-item { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; padding: 6px 8px; border: none; background: transparent; color: var(--drc-text); border-radius: 6px; cursor: pointer; font-family: inherit; font-size: 0.8125rem; }\n.drc-mention-item:hover, .drc-mention-item-active { background: var(--drc-accent-soft); }\n.drc-dialog-backdrop { position: fixed; inset: 0; z-index: 999; background: rgba(0, 0, 0, 0.45); display: flex; align-items: center; justify-content: center; padding: 16px; }\n.drc-dialog { background: var(--drc-bg); color: var(--drc-text); border: 1px solid var(--drc-border); border-radius: 12px; max-width: 400px; width: 100%; padding: 18px; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2); }\n.drc-link { color: var(--drc-accent); text-decoration: underline; word-break: break-all; }\n.drc-inline-code { padding: 1px 5px; border-radius: 4px; background: var(--drc-bg-subtle); border: 1px solid var(--drc-border); font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.85em; }\n.drc-mention { color: var(--drc-accent); font-weight: 600; }\n.drc-mention-clickable { cursor: pointer; }\n.drc-mention-clickable:hover { text-decoration: underline; }\n.drc-empty { text-align: center; padding: 28px 16px; border: 1px dashed var(--drc-border); border-radius: var(--drc-radius); color: var(--drc-text-muted); }\n";

declare const defaultUIAdapter: Required<CommentUIAdapter>;
declare function resolveUIAdapter(adapter?: CommentUIAdapter): Required<CommentUIAdapter>;

declare function renderUniversalTokens(text: string, options?: ParseCommentTokensOptions & {
    onMentionClick?: (user: CommentMentionUser | string) => void;
}): React__default.ReactNode;

export { DefaultCommentActions as CommentActions, type DefaultCommentActionsProps as CommentActionsProps, CommentAuthor, DefaultCommentAvatar as CommentAvatar, type DefaultCommentAvatarProps as CommentAvatarProps, DefaultCommentComposer as CommentComposer, type DefaultCommentComposerProps as CommentComposerProps, DefaultCommentItem as CommentItem, type DefaultCommentItemProps as CommentItemProps, DefaultCommentList as CommentList, CommentMentionUser, CommentUIAdapter, DEFAULT_COMMENTS_CSS, DefaultEmojiReactionPicker as EmojiReactionPicker, type DefaultEmojiReactionPickerProps as EmojiReactionPickerProps, DefaultMentionPopover as MentionPopover, type DefaultMentionPopoverProps as MentionPopoverProps, UniversalNestedComments as NestedComments, NestedCommentsProps, NormalizedComment, ParseCommentTokensOptions, DefaultThreadConnector as ThreadConnector, type DefaultThreadConnectorProps as ThreadConnectorProps, defaultUIAdapter, renderUniversalTokens, resolveUIAdapter };
