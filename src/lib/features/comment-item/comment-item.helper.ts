import type { CommentAuthor, NormalizedComment } from '../../core/types/comment.type';

export function resolvePermission<T>(
  rule: boolean | ((comment: NormalizedComment<T>, user?: CommentAuthor) => boolean) | undefined,
  comment: NormalizedComment<T>,
  user: CommentAuthor | undefined,
  fallback: boolean
): boolean {
  if (typeof rule === 'function') return rule(comment, user);
  if (typeof rule === 'boolean') return rule;
  return fallback;
}
