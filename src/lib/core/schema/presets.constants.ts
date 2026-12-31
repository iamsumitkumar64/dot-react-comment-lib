import type {
  ChatEntityLike,
  CommentFieldMapping,
  PrismaCommentLike,
  RoomChatEntityLike,
  SnakeCaseCommentLike,
  SupabaseCommentLike,
  TypeOrmCommentLike,
} from '../types/schema.type';

/**
 * Flexible fallback field mapping supporting camelCase, snake_case, and nested `author`/`user` shapes.
 *
 * @example
 * ```ts
 * const normalized = normalizeComment(row, defaultFieldMapping);
 * ```
 */
export const defaultFieldMapping: CommentFieldMapping<Record<string, unknown>> = {
  idKey: (item) => String(item.id || item._id || item.uuid || ''),
  parentIdKey: (item) =>
    (item.parentId ?? item.parent_id ?? item.message_parent_uuid ?? null) as string | null,
  contentKey: (item) => String(item.content ?? item.message ?? item.text ?? item.body ?? ''),
  createdAtKey: (item) =>
    (item.createdAt ?? item.created_at ?? item.timestamp ?? new Date()) as Date | string | number,
  updatedAtKey: (item) =>
    (item.updatedAt ?? item.updated_at ?? undefined) as Date | string | number | undefined,
  deletedAtKey: (item) =>
    (item.deletedAt ?? item.deleted_at ?? undefined) as Date | string | number | undefined,
  authorKey: (item) => {
    if (item.author && typeof item.author === 'object') {
      return item.author as CommentFieldMapping extends never ? never : any;
    }
    if (item.user && typeof item.user === 'object') {
      const user = item.user as Record<string, unknown>;
      return {
        id: String(user.id || user.uuid || 'anonymous'),
        name: String(user.name || user.username || 'Anonymous'),
        avatarUrl: (user.avatarUrl || user.avatar || user.image) as string | undefined,
        role: user.role as string | undefined,
        email: user.email as string | undefined,
        badge: user.badge as string | undefined,
      };
    }
    return {
      id: String(item.authorId || item.userId || item.user_id || 'anonymous'),
      name: String(item.authorName || item.userName || item.user_name || 'Anonymous'),
      avatarUrl: (item.authorAvatar || item.userAvatar || item.avatar_url) as string | undefined,
      role: (item.authorRole || item.role) as string | undefined,
      email: (item.authorEmail || item.email) as string | undefined,
    };
  },
  reactionsKey: (item) => (Array.isArray(item.reactions) ? item.reactions : []),
  isPinnedKey: (item) => Boolean(item.isPinned ?? item.is_pinned ?? item.pinned),
  replyCountKey: (item) => {
    const countObj = item._count as Record<string, unknown> | undefined;
    return (item.replyCount ?? item.reply_count ?? countObj?.replies) as number | undefined;
  },
  repliesKey: (item) => (item.replies ?? item.children) as Record<string, unknown>[] | undefined,
};

/**
 * Field mapping preset for TypeORM entities (`uuid`, `message_parent_uuid`, `message`, `created_at`, `user`).
 *
 * @example
 * ```tsx
 * <NestedComments comments={rows} schema={typeOrmSchemaMapping} />
 * ```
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
 * Field mapping preset for Prisma models (`id`, `parentId`, `content`, `createdAt`, `author`/`user`, `_count.replies`).
 *
 * @example
 * ```tsx
 * <NestedComments comments={rows} schema={prismaSchemaMapping} />
 * ```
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
 * Field mapping preset for Supabase rows (`id`, `parent_id`, `content`/`body`, `created_at`, `profiles`).
 *
 * @example
 * ```tsx
 * <NestedComments comments={rows} schema={supabaseSchemaMapping} />
 * ```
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
 * Field mapping preset for flat snake_case API/SQL payloads (`parent_id`, `created_at`, `author_id`, `author_name`).
 *
 * @example
 * ```tsx
 * <NestedComments comments={rows} schema={snakeCaseSchemaMapping} />
 * ```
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

/**
 * Field mapping preset for chat/room-message entities (alias of `typeOrmSchemaMapping`).
 *
 * @example
 * ```tsx
 * <NestedComments comments={rows} schema={chatSchemaMapping} />
 * ```
 */
export const chatSchemaMapping: CommentFieldMapping<ChatEntityLike> = typeOrmSchemaMapping;

/** @deprecated Use `chatSchemaMapping` or `typeOrmSchemaMapping` instead. */
export const roomChatSchemaMapping: CommentFieldMapping<RoomChatEntityLike> = chatSchemaMapping;
