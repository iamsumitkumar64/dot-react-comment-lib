import { CommentFieldMapping, CommentReaction } from '../types';

/**
 * TypeORM-style comment row (e.g. `uuid`, `message_parent_uuid`, `message`, `created_at`)
 */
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
  reactions?: CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

/**
 * Prisma-style comment record (`id`, `parentId`, `content`, `createdAt`, `author`/`user`, `replies`)
 */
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
  reactions?: CommentReaction[];
  isPinned?: boolean;
  _count?: { replies?: number };
  replies?: PrismaCommentLike[];
}

/**
 * Supabase / Postgres snake_case comment row (`id`, `parent_id`, `content`/`body`, `created_at`, `profiles`)
 */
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
  reactions?: CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

/**
 * Generic snake_case SQL / REST API comment row
 */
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
  reactions?: CommentReaction[];
  is_pinned?: boolean;
  reply_count?: number;
}

/**
 * Pre-configured adapter for TypeORM entities using `uuid` and `message_parent_uuid`.
 */
export const typeOrmSchemaMapping: CommentFieldMapping<TypeOrmCommentLike> = {
  idKey: 'uuid',
  parentIdKey: 'message_parent_uuid',
  contentKey: 'message',
  createdAtKey: 'created_at',
  updatedAtKey: 'updated_at',
  deletedAtKey: 'deleted_at',
  authorKey: (item) => {
    const raw = item as unknown as Record<string, unknown>;
    const user = item.user;
    if (user) {
      return {
        id: String(user.uuid || user.id || item.author_id || 'user-1'),
        name: user.name || user.username || item.author_name || 'User',
        avatarUrl: user.avatarUrl || user.avatar || item.author_avatar,
        role: user.role || item.author_role,
      };
    }
    return {
      id: String(item.author_id || raw.user_id || raw.authorId || item.uuid || 'user-1'),
      name: String(item.author_name || raw.user_name || raw.authorName || 'User'),
      avatarUrl: (item.author_avatar || raw.avatar_url || raw.avatar) as string | undefined,
      role: (item.author_role || raw.role) as string | undefined,
    };
  },
  reactionsKey: 'reactions',
  isPinnedKey: 'is_pinned',
  replyCountKey: 'reply_count',
};

/**
 * Pre-configured adapter for Prisma models (camelCase + optional `_count.replies`).
 */
export const prismaSchemaMapping: CommentFieldMapping<PrismaCommentLike> = {
  idKey: 'id',
  parentIdKey: 'parentId',
  contentKey: 'content',
  createdAtKey: 'createdAt',
  updatedAtKey: 'updatedAt',
  deletedAtKey: 'deletedAt',
  authorKey: (item) => {
    const person = item.author || item.user;
    return {
      id: String(person?.id || item.authorId || 'anonymous'),
      name: person?.name || 'Anonymous',
      avatarUrl: person?.avatarUrl ?? person?.image ?? undefined,
      role: person?.role ?? undefined,
    };
  },
  reactionsKey: 'reactions',
  isPinnedKey: 'isPinned',
  replyCountKey: (item) => item._count?.replies,
  repliesKey: 'replies',
};

/**
 * Pre-configured adapter for Supabase / PostgREST rows with joined `profiles`.
 */
export const supabaseSchemaMapping: CommentFieldMapping<SupabaseCommentLike> = {
  idKey: 'id',
  parentIdKey: 'parent_id',
  contentKey: (item) => item.content ?? item.body ?? '',
  createdAtKey: 'created_at',
  updatedAtKey: 'updated_at',
  deletedAtKey: 'deleted_at',
  authorKey: (item) => {
    const profile = item.profiles;
    return {
      id: String(profile?.id || item.user_id || item.author_id || 'anonymous'),
      name: profile?.full_name || profile?.name || profile?.username || 'Anonymous',
      avatarUrl: profile?.avatar_url ?? undefined,
      role: profile?.role ?? undefined,
    };
  },
  reactionsKey: 'reactions',
  isPinnedKey: 'is_pinned',
  replyCountKey: 'reply_count',
};

/**
 * Pre-configured adapter for generic snake_case SQL / REST APIs.
 */
export const snakeCaseSchemaMapping: CommentFieldMapping<SnakeCaseCommentLike> = {
  idKey: 'id',
  parentIdKey: 'parent_id',
  contentKey: 'content',
  createdAtKey: 'created_at',
  updatedAtKey: 'updated_at',
  deletedAtKey: 'deleted_at',
  authorKey: (item) => ({
    id: String(item.author_id || 'anonymous'),
    name: item.author_name || 'Anonymous',
    avatarUrl: item.author_avatar ?? undefined,
    role: item.author_role ?? undefined,
  }),
  reactionsKey: 'reactions',
  isPinnedKey: 'is_pinned',
  replyCountKey: 'reply_count',
};
