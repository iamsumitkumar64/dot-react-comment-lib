import type { CommentMentionUser } from '../types/comment.type';

export type CommentToken =
  | { type: 'text'; value: string }
  | { type: 'url'; value: string }
  | { type: 'bold'; children: CommentToken[] }
  | { type: 'italic'; children: CommentToken[] }
  | { type: 'code'; value: string }
  | { type: 'mention'; raw: string; handle: string; user?: CommentMentionUser };

export interface ParseCommentTokensOptions {
  linkifyUrls?: boolean;
  enableBasicFormatting?: boolean;
  enableMentions?: boolean;
  mentionUsers?: CommentMentionUser[];
}
