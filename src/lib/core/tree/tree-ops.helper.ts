import type { NormalizedComment } from '../types/comment.type';

function syncReplyDepths<T>(node: NormalizedComment<T>, depth: number, maxDepth: number): void {
  node.depth = Math.min(depth, maxDepth);
  if (node.replies && node.replies.length > 0) {
    node.replies.forEach((reply) => syncReplyDepths(reply, node.depth + 1, maxDepth));
  }
}

/**
 * Converts a flat list of normalized comments into a cycle-safe nested tree
 * by linking each item to its `parentId` and computing `depth` (clamped to `maxDepth`).
 *
 * @param comments - Flat array of `NormalizedComment<T>` items.
 * @param maxDepth - Maximum depth value assigned to nested nodes (defaults to `Infinity`).
 * @returns Array of root comments with nested `replies`.
 * @example
 * ```ts
 * const tree = buildCommentTree(normalizedRows, 4);
 * ```
 */
export function buildCommentTree<T = unknown>(
  comments: NormalizedComment<T>[],
  maxDepth = Infinity
): NormalizedComment<T>[] {
  const commentMap = new Map<string, NormalizedComment<T>>();
  const parentOf = new Map<string, string | null>();
  const rootComments: NormalizedComment<T>[] = [];

  comments.forEach((c) => {
    commentMap.set(c.id, {
      ...c,
      replies: c.replies ? c.replies.map((r) => ({ ...r })) : [],
      depth: 0,
    });
  });

  const createsCycle = (candidateParentId: string, childId: string): boolean => {
    if (candidateParentId === childId) return true;
    const visited = new Set<string>([childId]);
    let curr: string | null | undefined = candidateParentId;
    while (curr) {
      if (visited.has(curr)) return true;
      visited.add(curr);
      curr = parentOf.get(curr);
    }
    return false;
  };

  commentMap.forEach((comment) => {
    if (
      comment.parentId &&
      commentMap.has(comment.parentId) &&
      !createsCycle(comment.parentId, comment.id)
    ) {
      const parent = commentMap.get(comment.parentId)!;
      if (!parent.replies) {
        parent.replies = [];
      }
      parentOf.set(comment.id, comment.parentId);
      parent.replies.push(comment);
    } else {
      parentOf.set(comment.id, null);
      rootComments.push(comment);
    }
  });

  rootComments.forEach((root) => syncReplyDepths(root, 0, maxDepth));
  return rootComments;
}

/**
 * Flattens a nested comment tree back into a pre-order linear array.
 *
 * @param tree - Nested array of root `NormalizedComment<T>` nodes.
 * @returns Flat array containing every comment in depth-first order.
 * @example
 * ```ts
 * const allComments = flattenCommentTree(tree);
 * ```
 */
export function flattenCommentTree<T = unknown>(
  tree: NormalizedComment<T>[]
): NormalizedComment<T>[] {
  const result: NormalizedComment<T>[] = [];

  function traverse(nodes: NormalizedComment<T>[]) {
    nodes.forEach((node) => {
      result.push(node);
      if (node.replies && node.replies.length > 0) {
        traverse(node.replies);
      }
    });
  }

  traverse(tree);
  return result;
}

/**
 * Recursively searches a comment tree for a comment matching `id`.
 *
 * @param tree - Nested array of `NormalizedComment<T>` nodes.
 * @param id - Target comment ID to find.
 * @returns The matching `NormalizedComment<T>`, or `null` if not found.
 * @example
 * ```ts
 * const target = findCommentInTree(tree, 'comment-42');
 * ```
 */
export function findCommentInTree<T = unknown>(
  tree: NormalizedComment<T>[],
  id: string
): NormalizedComment<T> | null {
  for (const node of tree) {
    if (node.id === id) return node;
    if (node.replies && node.replies.length > 0) {
      const found = findCommentInTree(node.replies, id);
      if (found) return found;
    }
  }
  return null;
}

/**
 * Immutably inserts a new comment as a root node (when `parentId` is `null`)
 * or as a child reply under the matching `parentId`, updating `depth`.
 *
 * @param tree - Current comment tree.
 * @param newComment - Normalized comment to insert.
 * @param parentId - Parent comment ID, or `null` to prepend at root.
 * @param maxDepth - Maximum depth clamp (defaults to `Infinity`).
 * @returns A new comment tree with `newComment` inserted.
 * @example
 * ```ts
 * const nextTree = insertCommentInTree(tree, newComment, 'parent-1');
 * ```
 */
export function insertCommentInTree<T = unknown>(
  tree: NormalizedComment<T>[],
  newComment: NormalizedComment<T>,
  parentId: string | null = null,
  maxDepth = Infinity
): NormalizedComment<T>[] {
  if (!parentId) {
    return [{ ...newComment, parentId: null, depth: 0 }, ...tree];
  }

  let inserted = false;

  const insertRecursive = (nodes: NormalizedComment<T>[]): NormalizedComment<T>[] =>
    nodes.map((node) => {
      if (node.id === parentId) {
        inserted = true;
        return {
          ...node,
          replies: [
            ...(node.replies || []),
            { ...newComment, depth: Math.min(node.depth + 1, maxDepth) },
          ],
        };
      }
      if (node.replies && node.replies.length > 0) {
        return {
          ...node,
          replies: insertRecursive(node.replies),
        };
      }
      return node;
    });

  const nextTree = insertRecursive(tree);
  if (!inserted) {
    return [{ ...newComment, parentId: null, depth: 0 }, ...tree];
  }
  return nextTree;
}

/**
 * Immutably updates a single comment matching `id` anywhere in the tree.
 *
 * @param tree - Current comment tree.
 * @param id - ID of the comment to update.
 * @param updater - Pure transform function receiving the matched comment.
 * @returns A new comment tree with the updated node.
 * @example
 * ```ts
 * const nextTree = updateCommentInTree(tree, '101', (c) => ({ ...c, isPinned: true }));
 * ```
 */
export function updateCommentInTree<T = unknown>(
  tree: NormalizedComment<T>[],
  id: string,
  updater: (comment: NormalizedComment<T>) => NormalizedComment<T>
): NormalizedComment<T>[] {
  return tree.map((node) => {
    if (node.id === id) {
      return updater(node);
    }
    if (node.replies && node.replies.length > 0) {
      return {
        ...node,
        replies: updateCommentInTree(node.replies, id, updater),
      };
    }
    return node;
  });
}

/**
 * Immutably soft-deletes (clears content and sets `deletedAt`) or permanently
 * removes a comment matching `id` from the tree.
 *
 * @param tree - Current comment tree.
 * @param id - ID of the comment to delete.
 * @param softDelete - When `true` (default), keeps the node as a deleted placeholder; when `false`, removes it.
 * @returns A new comment tree reflecting the deletion.
 * @example
 * ```ts
 * const nextTree = deleteCommentInTree(tree, '101', true);
 * ```
 */
export function deleteCommentInTree<T = unknown>(
  tree: NormalizedComment<T>[],
  id: string,
  softDelete = true
): NormalizedComment<T>[] {
  if (softDelete) {
    return updateCommentInTree(tree, id, (node) => ({
      ...node,
      deletedAt: new Date(),
      content: '',
    }));
  }

  return tree
    .filter((node) => node.id !== id)
    .map((node) => {
      if (node.replies && node.replies.length > 0) {
        return {
          ...node,
          replies: deleteCommentInTree(node.replies, id, false),
        };
      }
      return node;
    });
}
