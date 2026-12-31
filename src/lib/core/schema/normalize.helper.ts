import type { CommentAuthor, CommentReaction, NormalizedComment } from '../types/comment.type';
import type { CommentFieldMapping } from '../types/schema.type';
import { defaultFieldMapping } from './presets.constants';
import { resolveValue } from './resolve-schema.helper';

/**
 * Normalizes a raw database/API comment row into a unified `NormalizedComment<T>`
 * using either a custom `CommentFieldMapping<T>` or `defaultFieldMapping`.
 * Recursively normalizes nested `replies` when present.
 *
 * @param rawItem - Raw comment object from your database or API.
 * @param mapping - Optional field mapping (resolved from a preset or custom adapter).
 * @param currentDepth - Initial nesting depth (defaults to `0`).
 * @returns A normalized comment object with `raw` preserved.
 * @example
 * ```ts
 * const normalized = normalizeComment(prismaRow, prismaSchemaMapping);
 * ```
 */
export function normalizeComment<T = Record<string, unknown>>(
  rawItem: T,
  mapping?: CommentFieldMapping<T>,
  currentDepth = 0
): NormalizedComment<T> {
  const map = mapping || (defaultFieldMapping as unknown as CommentFieldMapping<T>);

  const id = resolveValue(rawItem, map.idKey, '') ?? '';
  const parentId = resolveValue(rawItem, map.parentIdKey, null) ?? null;
  const content = resolveValue(rawItem, map.contentKey, '') ?? '';
  const createdAt = resolveValue(rawItem, map.createdAtKey, new Date()) ?? new Date();
  const updatedAt = resolveValue(rawItem, map.updatedAtKey, undefined);
  const deletedAt = resolveValue(rawItem, map.deletedAtKey, undefined);

  let author: CommentAuthor;
  const directAuthor = resolveValue(rawItem, map.authorKey, undefined);
  if (directAuthor && typeof directAuthor === 'object') {
    author = directAuthor;
  } else {
    const authorId = resolveValue(rawItem, map.authorIdKey, 'anonymous') || 'anonymous';
    const authorName = resolveValue(rawItem, map.authorNameKey, 'Anonymous') || 'Anonymous';
    const authorAvatar = resolveValue(rawItem, map.authorAvatarKey, undefined);
    const authorRole = resolveValue(rawItem, map.authorRoleKey, undefined);

    author = {
      id: String(authorId),
      name: String(authorName),
      avatarUrl: authorAvatar,
      role: authorRole,
    };
  }

  const reactions = resolveValue(rawItem, map.reactionsKey, []) || [];
  const isPinned = Boolean(resolveValue(rawItem, map.isPinnedKey, false));
  const replyCount = resolveValue(rawItem, map.replyCountKey, undefined);

  const rawReplies = resolveValue(rawItem, map.repliesKey, undefined);
  let replies: NormalizedComment<T>[] | undefined = undefined;
  if (Array.isArray(rawReplies) && rawReplies.length > 0) {
    replies = rawReplies.map((reply) => normalizeComment(reply, mapping, currentDepth + 1));
  }

  return {
    id: String(id),
    parentId: parentId ? String(parentId) : null,
    content: String(content),
    createdAt,
    updatedAt: updatedAt ? updatedAt : null,
    deletedAt: deletedAt ? deletedAt : null,
    author,
    reactions: reactions as CommentReaction[],
    isPinned,
    depth: currentDepth,
    replyCount: typeof replyCount === 'number' ? replyCount : undefined,
    replies,
    raw: rawItem,
  };
}
