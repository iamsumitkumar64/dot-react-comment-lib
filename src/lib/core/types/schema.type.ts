import type { CommentAuthor, NormalizedComment } from './comment.type';

export type CommentSchemaPreset =
  | 'default'
  | 'chat'
  | 'typeorm'
  | 'prisma'
  | 'supabase'
  | 'snake-case'
  /** @deprecated Use 'chat' or 'typeorm' instead. Will be removed in v3.0.0. */
  | 'room-chat';

export type KeyOrGetter<T, R> = keyof T | ((item: T) => R);

export interface CommentFieldMapping<T = Record<string, unknown>> {
  idKey?: KeyOrGetter<T, string>;
  parentIdKey?: KeyOrGetter<T, string | null | undefined>;
  contentKey?: KeyOrGetter<T, string>;
  createdAtKey?: KeyOrGetter<T, Date | string | number>;
  updatedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
  deletedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
  authorKey?: KeyOrGetter<T, CommentAuthor>;
  authorIdKey?: KeyOrGetter<T, string>;
  authorNameKey?: KeyOrGetter<T, string>;
  authorAvatarKey?: KeyOrGetter<T, string | null | undefined>;
  authorRoleKey?: KeyOrGetter<T, string | null | undefined>;
  reactionsKey?: KeyOrGetter<T, import('./comment.type').CommentReaction[] | undefined>;
  voteScoreKey?: KeyOrGetter<T, number | undefined>;
  userVoteKey?: KeyOrGetter<T, import('./comment.type').CommentVoteDirection | undefined>;
  attachmentsKey?: KeyOrGetter<T, import('./comment.type').CommentAttachment[] | undefined>;
  isPinnedKey?: KeyOrGetter<T, boolean | undefined>;
  replyCountKey?: KeyOrGetter<T, number | undefined>;
  repliesKey?: KeyOrGetter<T, T[] | undefined>;
}

export interface TypeOrmCommentLike {
  uuid: string;
  message_parent_uuid?: string | null;
  message: string;
  created_at: Date | string;
  updated_at?: Date | string;
  deleted_at?: Date | string | null;
  author_id?: string;
  author_name?: string;
  author_avatar?: string;
  author_role?: string;
  user?: {
    uuid?: string;
    id?: string;
    name?: string;
    username?: string;
    avatar?: string;
    avatarUrl?: string;
    role?: string;
  };
  reactions?: import('./comment.type').CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

export interface PrismaCommentLike {
  id: string;
  parentId?: string | null;
  content: string;
  createdAt: Date | string;
  updatedAt?: Date | string | null;
  deletedAt?: Date | string | null;
  authorId?: string;
  author?: {
    id: string;
    name: string;
    avatarUrl?: string | null;
    image?: string | null;
    role?: string | null;
  };
  user?: {
    id: string;
    name: string;
    image?: string | null;
    avatarUrl?: string | null;
    role?: string | null;
  };
  reactions?: import('./comment.type').CommentReaction[];
  isPinned?: boolean;
  _count?: { replies?: number };
  replies?: PrismaCommentLike[];
}

export interface SupabaseCommentLike {
  id: string;
  parent_id?: string | null;
  content?: string;
  body?: string;
  created_at: Date | string;
  updated_at?: Date | string | null;
  deleted_at?: Date | string | null;
  user_id?: string;
  author_id?: string;
  profiles?: {
    id?: string;
    full_name?: string;
    username?: string;
    name?: string;
    avatar_url?: string | null;
    role?: string | null;
  };
  reactions?: import('./comment.type').CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

export interface SnakeCaseCommentLike {
  id: string;
  parent_id?: string | null;
  content: string;
  created_at: Date | string;
  updated_at?: Date | string | null;
  deleted_at?: Date | string | null;
  author_id?: string;
  author_name?: string;
  author_avatar?: string | null;
  author_role?: string | null;
  reactions?: import('./comment.type').CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

export type ChatEntityLike = TypeOrmCommentLike;
/** @deprecated Use `ChatEntityLike` or `TypeOrmCommentLike` instead. Will be removed in v3.0.0. */
export type RoomChatEntityLike = ChatEntityLike;
export type NormalizeCommentFn<T> = (raw: T) => NormalizedComment<T>;
