import type { CSSProperties, ReactNode } from 'react';
import type {
  CommentAttachment,
  CommentAuthor,
  CommentMentionUser,
  CommentSortOption,
  NormalizedComment,
} from './comment.type';
import type { CommentPermissions } from './permission.type';
import type { CommentFieldMapping, CommentSchemaPreset } from './schema.type';

export interface CommentLabels {
  title: string;
  writeCommentPlaceholder: string;
  writeReplyPlaceholder: string;
  postButton: string;
  replyButton: string;
  cancelButton: string;
  saveButton: string;
  editAction: string;
  deleteAction: string;
  replyAction: string;
  pinAction: string;
  unpinAction: string;
  reportAction: string;
  copyLinkAction: string;
  copiedLinkTag: string;
  attachFileAction: string;
  uploadingAttachment: string;
  editedTag: string;
  pinnedTag: string;
  deletedMessage: string;
  replyingTo: (name: string) => string;
  continueThread: string;
  backToFullThread: string;
  loadMoreReplies: string;
  loadMoreComments: string;
  loadingMore: string;
  hideReplies: string;
  viewReplies: (count: number) => string;
  showMoreReplies: (count: number) => string;
  noComments: string;
  searchPlaceholder: string;
  noSearchResults: string;
  sortNewest: string;
  sortOldest: string;
  sortPopular: string;
  confirmDeleteTitle: string;
  confirmDeleteBody: string;
  validationRequired: string;
  validationMinLength: (min: number) => string;
  validationMaxLength: (max: number) => string;
}

export type CommentStyleValue = CSSProperties;

export interface CommentCustomStyles {
  root?: CommentStyleValue;
  header?: CommentStyleValue;
  title?: CommentStyleValue;
  countBadge?: CommentStyleValue;
  sortSelect?: CommentStyleValue;
  composer?: CommentStyleValue;
  composerInput?: CommentStyleValue;
  composerToolbar?: CommentStyleValue;
  composerSubmitButton?: CommentStyleValue;
  composerCancelButton?: CommentStyleValue;
  composerEmojiButton?: CommentStyleValue;
  commentItem?: CommentStyleValue;
  avatar?: CommentStyleValue;
  commentHeader?: CommentStyleValue;
  authorName?: CommentStyleValue;
  authorBadge?: CommentStyleValue;
  timestamp?: CommentStyleValue;
  pinnedBadge?: CommentStyleValue;
  editedTag?: CommentStyleValue;
  commentBody?: CommentStyleValue;
  attachmentsContainer?: CommentStyleValue;
  actionsContainer?: CommentStyleValue;
  voteContainer?: CommentStyleValue;
  voteButton?: CommentStyleValue;
  replyButton?: CommentStyleValue;
  editButton?: CommentStyleValue;
  deleteButton?: CommentStyleValue;
  pinButton?: CommentStyleValue;
  moreMenuButton?: CommentStyleValue;
  reactionsContainer?: CommentStyleValue;
  reactionChip?: CommentStyleValue;
  activeReactionChip?: CommentStyleValue;
  addReactionButton?: CommentStyleValue;
  threadLine?: CommentStyleValue;
  collapseButton?: CommentStyleValue;
  repliesContainer?: CommentStyleValue;
  footer?: CommentStyleValue;
  emptyState?: CommentStyleValue;
  deletedCommentText?: CommentStyleValue;
  loadMoreButton?: CommentStyleValue;
  searchInput?: CommentStyleValue;
  highlightedComment?: CommentStyleValue;
}

export interface CommentClassNames {
  root?: string;
  header?: string;
  title?: string;
  countBadge?: string;
  composer?: string;
  commentItem?: string;
  commentHeader?: string;
  avatar?: string;
  authorName?: string;
  authorBadge?: string;
  commentBody?: string;
  attachments?: string;
  actions?: string;
  reactions?: string;
  threadLine?: string;
  replies?: string;
  footer?: string;
  emptyState?: string;
  loadMoreButton?: string;
  searchInput?: string;
  highlightedComment?: string;
}

export interface ComposerRenderProps {
  parentId?: string | null;
  placeholder?: string;
  isReply?: boolean;
  onSubmit: (content: string, attachments?: CommentAttachment[]) => Promise<boolean | void> | boolean | void;
  onCancel?: () => void;
  autoFocus?: boolean;
}

export interface CommentCustomRenderers<T = unknown> {
  avatar?: (author: CommentAuthor, comment: NormalizedComment<T>) => ReactNode;
  authorBadge?: (author: CommentAuthor, comment: NormalizedComment<T>) => ReactNode;
  header?: (comment: NormalizedComment<T>, defaultHeader: ReactNode) => ReactNode;
  body?: (comment: NormalizedComment<T>, defaultBody: ReactNode) => ReactNode;
  actions?: (comment: NormalizedComment<T>, defaultActions: ReactNode) => ReactNode;
  footer?: (comment: NormalizedComment<T>) => ReactNode;
  composer?: (props: ComposerRenderProps) => ReactNode;
  composerToolbarExtra?: (props: { parentId?: string | null; isEdit?: boolean }) => ReactNode;
  emptyState?: () => ReactNode;
}

export interface NestedCommentsConfig {
  enableNesting?: boolean;
  maxDepth?: number;
  maxDepthBehavior?: 'hide-reply' | 'flatten';
  indentMode?: 'capped' | 'flat-replies' | 'step';
  maxVisualDepth?: number;
  showReplyToContext?: 'deep' | 'always' | 'never';
  continueThreadDepth?: number;
  indentSize?: number;
  showAvatars?: boolean;
  avatarShape?: 'circle' | 'rounded' | 'square';
  showThreadLines?: boolean;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  initialVisibleReplies?: number;
  enableReactions?: boolean;
  quickReactions?: string[];
  enableEmojiPicker?: boolean;
  voteMode?: 'none' | 'upvote' | 'updown';
  enableAttachments?: boolean;
  maxAttachments?: number;
  acceptedFileTypes?: string;
  persistDrafts?: boolean;
  draftKey?: string;
  showCharacterCount?: boolean;
  softDeleteHandling?: 'placeholder' | 'hide';
  composerPosition?: 'top' | 'bottom' | 'both' | 'none';
  showSortControl?: boolean;
  sortBy?: CommentSortOption;
  minContentLength?: number;
  maxContentLength?: number;
  autoFocusOnReply?: boolean;
  enableMentions?: boolean;
  linkifyUrls?: boolean;
  enableBasicFormatting?: boolean;
  showSearchControl?: boolean;
  optimistic?: boolean;
}

export interface NestedCommentsProps<T = Record<string, unknown>> {
  comments: T[];
  schema?: CommentFieldMapping<T> | CommentSchemaPreset;
  currentUser?: CommentAuthor;
  config?: NestedCommentsConfig;
  permissions?: CommentPermissions<T>;
  labels?: Partial<CommentLabels>;
  styles?: CommentCustomStyles;
  classes?: CommentClassNames;
  renderers?: CommentCustomRenderers<T>;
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
    isPermanent?: boolean;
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
  onUploadAttachment?: (file: File) => Promise<CommentAttachment>;
  getCommentUrl?: (comment: NormalizedComment<T>) => string;
  onCopyLink?: (data: {
    id: string;
    url: string;
    comment: NormalizedComment<T>;
  }) => void;
  onSortChange?: (sort: CommentSortOption) => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => Promise<void> | void;
  onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;
  onContinueThread?: (comment: NormalizedComment<T>) => void;
  mentionUsers?: CommentMentionUser[];
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  highlightedCommentId?: string | null;
  formatDate?: (date: Date | string | number) => string;
  className?: string;
  style?: CSSProperties;
}
