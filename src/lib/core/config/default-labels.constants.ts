import type { CommentLabels } from '../types/config.type';

/**
 * Default English UI labels and validation messages merged with user `labels`.
 *
 * @example
 * ```ts
 * const customLabels = { ...defaultLabels, postButton: 'Publish', title: 'Discussion' };
 * ```
 */
export const defaultLabels: CommentLabels = {
  title: 'Comments',
  writeCommentPlaceholder: 'Write a thoughtful comment...',
  writeReplyPlaceholder: 'Write a reply...',
  postButton: 'Comment',
  replyButton: 'Reply',
  cancelButton: 'Cancel',
  saveButton: 'Save changes',
  editAction: 'Edit',
  deleteAction: 'Delete',
  replyAction: 'Reply',
  pinAction: 'Pin to top',
  unpinAction: 'Unpin',
  reportAction: 'Report',
  editedTag: 'edited',
  pinnedTag: 'Pinned',
  deletedMessage: 'This comment has been deleted.',
  loadMoreReplies: 'Load more replies',
  loadMoreComments: 'Load more comments',
  loadingMore: 'Loading...',
  hideReplies: 'Hide replies',
  viewReplies: (count: number) =>
    count === 1 ? '1 reply' : `${count} replies`,
  noComments: 'No comments yet. Start the conversation!',
  searchPlaceholder: 'Search comments...',
  noSearchResults: 'No comments match your search.',
  sortNewest: 'Newest first',
  sortOldest: 'Oldest first',
  sortPopular: 'Most upvoted',
  confirmDeleteTitle: 'Delete Comment',
  confirmDeleteBody: 'Are you sure you want to delete this comment? This action cannot be undone.',
  validationRequired: 'Comment cannot be empty.',
  validationMinLength: (min: number) => `Comment must be at least ${min} characters.`,
  validationMaxLength: (max: number) => `Comment cannot exceed ${max} characters.`,
};
