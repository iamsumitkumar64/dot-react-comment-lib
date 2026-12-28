import type { CommentAuthor, NormalizedComment } from '../../core/types/comment.type';

export interface CommentAvatarProps<T = unknown> {
  author: CommentAuthor;
  comment?: NormalizedComment<T>;
  size?: number;
}
