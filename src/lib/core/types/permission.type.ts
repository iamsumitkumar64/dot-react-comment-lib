import type { CommentAuthor, NormalizedComment } from './comment.type';

export interface CommentPermissions<T = unknown> {
  canReply?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canEdit?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canDelete?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canReact?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canPin?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canReport?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
}
