import { CommentAuthor, CommentMentionUser } from '../../../lib';

export const DEMO_USERS: Record<'admin' | 'author' | 'member' | 'guest', CommentAuthor> = {
  admin: {
    id: 'usr-1',
    name: 'Aarav Sharma',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
  },
  author: {
    id: 'usr-2',
    name: 'Priya Patel',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Author',
  },
  member: {
    id: 'usr-3',
    name: 'Rohan Mehta',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Member',
  },
  guest: {
    id: 'usr-4',
    name: 'Guest Viewer',
    role: 'Guest',
  },
};

export const DEMO_MENTION_USERS: CommentMentionUser[] = [
  { id: 'usr-1', name: 'Aarav Sharma', handle: 'aarav', role: 'Admin', avatarUrl: DEMO_USERS.admin.avatarUrl },
  { id: 'usr-2', name: 'Priya Patel', handle: 'priya', role: 'Author', avatarUrl: DEMO_USERS.author.avatarUrl },
  { id: 'usr-3', name: 'Rohan Mehta', handle: 'rohan', role: 'Member', avatarUrl: DEMO_USERS.member.avatarUrl },
  { id: 'usr-5', name: 'Elena Vance', handle: 'elena', role: 'Maintainer' },
];

export const STANDARD_DEMO_COMMENTS = [
  {
    id: '101',
    parentId: null,
    content: 'Welcome to **dot-react-comment-lib**! Check the docs at https://github.com/iamsumitkumar64/dot-react-comment-lib and tag @priya to test mentions.',
    createdAt: '2025-02-14T06:00:00.000Z',
    author: DEMO_USERS.admin,
    isPinned: true,
    reactions: [
      { emoji: '🔥', count: 6, hasReacted: true, users: ['Aarav Sharma', 'Priya Patel'] },
      { emoji: '👏', count: 3, hasReacted: false, users: ['Rohan Mehta'] },
    ],
  },
  {
    id: '102',
    parentId: '101',
    content: 'Nested replies build automatically from flat rows. Try `useCommentTree` for instant optimistic updates!',
    createdAt: '2025-02-14T06:30:00.000Z',
    author: DEMO_USERS.author,
    reactions: [{ emoji: '❤️', count: 2, hasReacted: false, users: ['Aarav Sharma'] }],
  },
  {
    id: '103',
    parentId: '102',
    content: 'Deep-linking with `highlightedCommentId="103"` auto-expands this collapsed branch and scrolls right here.',
    createdAt: '2025-02-14T07:15:00.000Z',
    author: DEMO_USERS.member,
    reactions: [],
  },
  {
    id: '104',
    parentId: null,
    content: 'Soft-deleted parent comment example below — child replies remain intact in placeholder mode.',
    createdAt: '2025-02-14T05:00:00.000Z',
    deletedAt: '2025-02-14T05:10:00.000Z',
    author: DEMO_USERS.member,
    reactions: [],
  },
  {
    id: '105',
    parentId: '104',
    content: 'I am a reply under a soft-deleted comment — my context is still preserved!',
    createdAt: '2025-02-14T05:20:00.000Z',
    author: DEMO_USERS.author,
    reactions: [{ emoji: '👍', count: 1, hasReacted: false }],
  },
];

export const TYPEORM_DEMO_ROWS = [
  {
    uuid: 't-1',
    message_parent_uuid: null,
    message: 'Mapped automatically via schema="typeorm" (uuid, message_parent_uuid, message).',
    created_at: '2025-02-14T08:00:00.000Z',
    author_id: 'usr-1',
    author_name: 'Aarav Sharma',
    author_avatar: DEMO_USERS.admin.avatarUrl,
    author_role: 'Admin',
    is_pinned: true,
    reactions: [{ emoji: '🚀', count: 4, hasReacted: true }],
  },
  {
    uuid: 't-2',
    message_parent_uuid: 't-1',
    message: 'Orphan replies (if parent uuid is missing) also promote safely to root level!',
    created_at: '2025-02-14T08:15:00.000Z',
    author_id: 'usr-2',
    author_name: 'Priya Patel',
    author_avatar: DEMO_USERS.author.avatarUrl,
    author_role: 'Author',
    reactions: [],
  },
];

export const PRISMA_DEMO_ROWS = [
  {
    id: 'p-1',
    parentId: null,
    content: 'Prisma model row with `author` relation and `_count.replies`.',
    createdAt: '2025-02-14T09:00:00.000Z',
    author: { id: 'usr-2', name: 'Priya Patel', avatarUrl: DEMO_USERS.author.avatarUrl, role: 'Author' },
    _count: { replies: 1 },
    reactions: [{ emoji: '🎉', count: 3, hasReacted: false }],
  },
  {
    id: 'p-2',
    parentId: 'p-1',
    content: 'Nested Prisma reply resolved via `schema="prisma"`.',
    createdAt: '2025-02-14T09:10:00.000Z',
    author: { id: 'usr-3', name: 'Rohan Mehta', avatarUrl: DEMO_USERS.member.avatarUrl, role: 'Member' },
  },
];

export const SUPABASE_DEMO_ROWS = [
  {
    id: 's-1',
    parent_id: null,
    body: 'Supabase row with `profiles` join (`full_name`, `avatar_url`).',
    created_at: '2025-02-14T10:00:00.000Z',
    profiles: { id: 'usr-1', full_name: 'Aarav Sharma', avatar_url: DEMO_USERS.admin.avatarUrl, role: 'Admin' },
    reactions: [{ emoji: '👍', count: 2, hasReacted: true }],
  },
];
