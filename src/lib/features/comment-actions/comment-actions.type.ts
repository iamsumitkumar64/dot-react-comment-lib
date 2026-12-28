import type { NormalizedComment } from '../../core/types/comment.type';

export interface CommentActionsProps<T = unknown> {
  comment: NormalizedComment<T>;
  canReply: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canPin: boolean;
  canReport: boolean;
}
