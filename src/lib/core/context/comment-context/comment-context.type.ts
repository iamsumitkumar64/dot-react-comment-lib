import type { ReactNode } from 'react';
import type {
  CommentAttachment,
  CommentAuthor,
  CommentMentionUser,
  CommentSortOption,
  NormalizedComment,
} from '../../types/comment.type';
import type {
  CommentClassNames,
  CommentCustomRenderers,
  CommentCustomStyles,
  CommentLabels,
  NestedCommentsConfig,
} from '../../types/config.type';
import type { CommentPermissions } from '../../types/permission.type';

export interface CommentContextValue<T = unknown> {
  comments: NormalizedComment<T>[];
  currentUser?: CommentAuthor;
  config: Required<NestedCommentsConfig>;
  permissions: CommentPermissions<T>;
  labels: CommentLabels;
  renderers: CommentCustomRenderers<T>;
  styles: CommentCustomStyles;
  classes: CommentClassNames;
  sortBy: CommentSortOption;
  setSortBy: (sort: CommentSortOption) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  highlightedCommentId?: string | null;
  focusedCommentId: string | null;
  setFocusedCommentId: (id: string | null) => void;
  activeReplyId: string | null;
  setActiveReplyId: (id: string | null) => void;
  activeEditId: string | null;
  setActiveEditId: (id: string | null) => void;
  collapsedIds: Set<string>;
  toggleCollapse: (id: string) => void;
  isCollapsed: (id: string) => boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => Promise<void> | void;
  onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
  onContinueThread?: (comment: NormalizedComment<T>) => void;
  mentionUsers?: CommentMentionUser[];
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
  onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
  getCommentUrl?: (comment: NormalizedComment<T>) => string;
  hasCopyLink: boolean;
  handleSubmitComment: (
    content: string,
    parentId?: string | null,
    attachments?: CommentAttachment[]
  ) => Promise<boolean>;
  handleEditComment: (id: string, content: string) => Promise<boolean>;
  handleDeleteComment: (id: string) => Promise<boolean>;
  handleReactComment: (id: string, emoji: string) => Promise<boolean>;
  handleVoteComment: (id: string, direction: 'up' | 'down') => Promise<boolean>;
  handlePinComment: (id: string) => Promise<boolean>;
  handleReportComment: (id: string) => Promise<boolean>;
  handleCopyLink: (id: string) => Promise<string | null>;
  formatDate: (date: Date | string | number) => string;
}

export interface CommentProviderProps<T = unknown> {
  children: ReactNode;
  comments: NormalizedComment<T>[];
  currentUser?: CommentAuthor;
  config?: NestedCommentsConfig;
  permissions?: CommentPermissions<T>;
  labels?: Partial<CommentLabels>;
  styles?: CommentCustomStyles;
  classes?: CommentClassNames;
  renderers?: CommentCustomRenderers<T>;
  formatDate?: (date: Date | string | number) => string;
  sortBy?: CommentSortOption;
  onSortChange?: (sort: CommentSortOption) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  highlightedCommentId?: string | null;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => Promise<void> | void;
  onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
  onContinueThread?: (comment: NormalizedComment<T>) => void;
  mentionUsers?: CommentMentionUser[];
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
  onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
  getCommentUrl?: (comment: NormalizedComment<T>) => string;
  onCopyLink?: (data: { id: string; url: string; comment: NormalizedComment<T> }) => void;
  onSubmitComment?: (data: {
    content: string;
    parentId: string | null;
    parentComment?: NormalizedComment<T>;
    attachments?: CommentAttachment[];
  }) => Promise<void> | void;
  onEditComment?: (data: {
    id: string;
    content: string;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;
  onDeleteComment?: (data: {
    id: string;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;
  onReactComment?: (data: {
    id: string;
    emoji: string;
    comment: NormalizedComment<T>;
    action: 'add' | 'remove';
  }) => Promise<void> | void;
  onVoteComment?: (data: {
    id: string;
    direction: 'up' | 'down';
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;
  onPinComment?: (data: {
    id: string;
    isPinned: boolean;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;
  onReportComment?: (data: {
    id: string;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;
}
