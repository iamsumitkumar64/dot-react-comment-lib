import type { CommentMentionUser } from '../../../core/types/comment.type';

export interface MentionPopoverProps {
  users: CommentMentionUser[];
  activeIndex: number;
  loading?: boolean;
  onSelect: (user: CommentMentionUser) => void;
}
