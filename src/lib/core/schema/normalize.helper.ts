import type { CommentAuthor, CommentReaction, NormalizedComment } from '../types/comment.type';
import type { CommentFieldMapping } from '../types/schema.type';
import { defaultFieldMapping } from './presets.constants';
import { resolveValue } from './resolve-schema.helper';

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
  const voteScore = resolveValue(rawItem, map.voteScoreKey, undefined);
  const userVote = resolveValue(rawItem, map.userVoteKey, undefined);
  const attachments = resolveValue(rawItem, map.attachmentsKey, undefined);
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
    voteScore: typeof voteScore === 'number' ? voteScore : undefined,
    userVote: userVote ?? undefined,
    attachments: Array.isArray(attachments) ? attachments : undefined,
    isPinned,
    depth: currentDepth,
    replyCount: typeof replyCount === 'number' ? replyCount : undefined,
    replies,
    raw: rawItem,
  };
}
