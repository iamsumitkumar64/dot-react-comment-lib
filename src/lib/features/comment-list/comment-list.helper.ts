import type { NormalizedComment } from '../../core/types/comment.type';

export function filterCommentsTree<T>(
  nodes: NormalizedComment<T>[],
  query: string
): NormalizedComment<T>[] {
  const q = query.trim().toLowerCase();
  if (!q) return nodes;

  const result: NormalizedComment<T>[] = [];
  for (const node of nodes) {
    const selfMatch =
      node.content.toLowerCase().includes(q) || node.author.name.toLowerCase().includes(q);
    const filteredReplies = node.replies ? filterCommentsTree(node.replies, q) : [];
    if (selfMatch || filteredReplies.length > 0) {
      result.push({
        ...node,
        replies: selfMatch ? node.replies : filteredReplies,
      });
    }
  }
  return result;
}

export function countAllComments<T>(
  nodes: NormalizedComment<T>[],
  softDeleteHandling: 'placeholder' | 'hide' = 'placeholder'
): number {
  let count = 0;
  for (const n of nodes) {
    if (n.deletedAt && softDeleteHandling === 'hide') {
      continue;
    }
    if (!n.deletedAt) count += 1;
    if (n.replies) count += countAllComments(n.replies, softDeleteHandling);
  }
  return count;
}
