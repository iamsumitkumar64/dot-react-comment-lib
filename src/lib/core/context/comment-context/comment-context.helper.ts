import type { NormalizedComment } from '../../types/comment.type';

export function findCommentAncestors<T>(
  nodes: NormalizedComment<T>[],
  targetId: string,
  ancestors: string[] = []
): string[] | null {
  for (const node of nodes) {
    if (node.id === targetId) return ancestors;
    if (node.replies && node.replies.length > 0) {
      const found = findCommentAncestors(node.replies, targetId, [...ancestors, node.id]);
      if (found) return found;
    }
  }
  return null;
}
