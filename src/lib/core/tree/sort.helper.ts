import type { CommentSortOption, NormalizedComment } from '../types/comment.type';

function sortRepliesChronologically<T>(replies: NormalizedComment<T>[]): NormalizedComment<T>[] {
  return [...replies]
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .map((node) =>
      node.replies && node.replies.length > 0
        ? { ...node, replies: sortRepliesChronologically(node.replies) }
        : node
    );
}

/**
 * Sorts root comments (pinned first, then by `sortOption`) and sorts all
 * nested reply branches chronologically (oldest first).
 *
 * @param tree - Comment tree to sort.
 * @param sortOption - Sort order: `'newest'`, `'oldest'`, `'mostUpvoted'`, or `'mostReplies'`.
 * @returns A new sorted comment tree.
 * @example
 * ```ts
 * const sorted = sortCommentTree(tree, 'newest');
 * ```
 */
export function sortCommentTree<T = unknown>(
  tree: NormalizedComment<T>[],
  sortOption: CommentSortOption = 'newest'
): NormalizedComment<T>[] {
  const sorted = [...tree].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;

    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();

    switch (sortOption) {
      case 'oldest':
        return dateA - dateB;
      case 'mostUpvoted': {
        const reactionsA = (a.reactions || []).reduce((acc, r) => acc + r.count, 0);
        const reactionsB = (b.reactions || []).reduce((acc, r) => acc + r.count, 0);
        if (reactionsB !== reactionsA) {
          return reactionsB - reactionsA;
        }
        return dateB - dateA;
      }
      case 'mostReplies': {
        const repliesA = a.replies?.length || 0;
        const repliesB = b.replies?.length || 0;
        if (repliesB !== repliesA) {
          return repliesB - repliesA;
        }
        return dateB - dateA;
      }
      case 'newest':
      default:
        return dateB - dateA;
    }
  });

  return sorted.map((node) => {
    if (node.replies && node.replies.length > 0) {
      return {
        ...node,
        replies: sortRepliesChronologically(node.replies),
      };
    }
    return node;
  });
}
