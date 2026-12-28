import type { NormalizedComment } from '../types/comment.type';

function syncReplyDepths<T>(node: NormalizedComment<T>, depth: number, maxDepth: number): void {
  node.depth = Math.min(depth, maxDepth);
  if (node.replies && node.replies.length > 0) {
    node.replies.forEach((reply) => syncReplyDepths(reply, node.depth + 1, maxDepth));
  }
}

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
