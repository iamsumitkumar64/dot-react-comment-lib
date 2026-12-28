export interface CommentAuthor {
  id: string;
  name: string;
  avatarUrl?: string | null;
  role?: string | null;
  email?: string | null;
  badge?: string | null;
  customData?: Record<string, unknown>;
}

export interface CommentReaction {
  emoji: string;
  count: number;
  users?: (string | CommentAuthor)[];
  hasReacted?: boolean;
}

export type CommentVoteDirection = 'up' | 'down' | null;

export interface CommentAttachment {
  id: string;
  url: string;
  name: string;
  mimeType?: string;
  size?: number;
  type?: 'image' | 'file';
}

export interface CommentMentionUser {
  id: string;
  name: string;
  avatarUrl?: string | null;
  handle?: string;
  role?: string | null;
}

export interface NormalizedComment<TRaw = unknown> {
  id: string;
  parentId: string | null;
  content: string;
  createdAt: Date | string | number;
  updatedAt?: Date | string | number | null;
  deletedAt?: Date | string | number | null;
  author: CommentAuthor;
  reactions?: CommentReaction[];
  voteScore?: number;
  userVote?: CommentVoteDirection;
  attachments?: CommentAttachment[];
  isPinned?: boolean;
  depth: number;
  replyCount?: number;
  replies?: NormalizedComment<TRaw>[];
  raw?: TRaw;
}

export type CommentSortOption = 'newest' | 'oldest' | 'mostUpvoted' | 'mostReplies';
