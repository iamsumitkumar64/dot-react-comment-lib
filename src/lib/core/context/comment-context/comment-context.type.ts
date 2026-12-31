import type { ReactNode } from 'react';
import type {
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
  mentionUsers?: CommentMentionUser[];
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
  handleSubmitComment: (content: string, parentId?: string | null) => Promise<boolean>;
  handleEditComment: (id: string, content: string) => Promise<boolean>;
  handleDeleteComment: (id: string) => Promise<boolean>;
  handleReactComment: (id: string, emoji: string) => Promise<boolean>;
  handlePinComment: (id: string) => Promise<boolean>;
  handleReportComment: (id: string) => Promise<boolean>;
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
  mentionUsers?: CommentMentionUser[];
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
  onSubmitComment?: (data: {
    content: string;
    parentId: string | null;
    parentComment?: NormalizedComment<T>;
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
