import type { NormalizedComment } from '../../core/types/comment.type';

export interface CommentItemProps<T = unknown> {
  comment: NormalizedComment<T>;
  depth?: number;
  parentAuthorName?: string;
}
