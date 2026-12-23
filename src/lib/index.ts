'use client';

// Main Universal Component (Zero MUI / Zero UI Framework Dependencies)
export { UniversalNestedComments as NestedComments } from './ui/default/components/UniversalNestedComments';
export { DefaultCommentList as CommentList } from './ui/default/components/DefaultCommentList';
export { DefaultCommentItem as CommentItem } from './ui/default/components/DefaultCommentItem';
export type { DefaultCommentItemProps as CommentItemProps } from './ui/default/components/DefaultCommentItem';
export { DefaultCommentComposer as CommentComposer } from './ui/default/components/DefaultCommentComposer';
export type { DefaultCommentComposerProps as CommentComposerProps } from './ui/default/components/DefaultCommentComposer';
export { DefaultCommentAvatar as CommentAvatar } from './ui/default/components/DefaultCommentAvatar';
export type { DefaultCommentAvatarProps as CommentAvatarProps } from './ui/default/components/DefaultCommentAvatar';
export { DefaultCommentActions as CommentActions } from './ui/default/components/DefaultCommentActions';
export type { DefaultCommentActionsProps as CommentActionsProps } from './ui/default/components/DefaultCommentActions';
export { DefaultEmojiReactionPicker as EmojiReactionPicker } from './ui/default/components/DefaultEmojiReactionPicker';
export type { DefaultEmojiReactionPickerProps as EmojiReactionPickerProps } from './ui/default/components/DefaultEmojiReactionPicker';
export { DefaultThreadConnector as ThreadConnector } from './ui/default/components/DefaultThreadConnector';
export type { DefaultThreadConnectorProps as ThreadConnectorProps } from './ui/default/components/DefaultThreadConnector';
export { DefaultMentionPopover as MentionPopover } from './ui/default/components/DefaultMentionPopover';
export type { DefaultMentionPopoverProps as MentionPopoverProps } from './ui/default/components/DefaultMentionPopover';
export { DEFAULT_COMMENTS_CSS } from './ui/default/defaultStyles';
export { defaultUIAdapter, resolveUIAdapter } from './ui/default/primitives';
export { renderUniversalTokens } from './ui/default/formatTokens';

// Re-export all headless hooks, context, schema adapters, utilities, and types
export * from './headless';
