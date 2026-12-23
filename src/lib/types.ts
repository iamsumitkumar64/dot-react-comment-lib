import type { ComponentType, CSSProperties, KeyboardEvent, ReactNode, RefObject } from 'react';

/**
 * Author / User metadata associated with a comment
 */
export interface CommentAuthor {
  id: string;
  name: string;
  avatarUrl?: string | null;
  role?: string | null;
  email?: string | null;
  badge?: string | null;
  customData?: Record<string, unknown>;
}

/**
 * Single emoji reaction object
 */
export interface CommentReaction {
  emoji: string;
  count: number;
  users?: (string | CommentAuthor)[];
  hasReacted?: boolean;
}

/**
 * Built-in database schema preset names.
 * Note: 'room-chat' is deprecated; use 'typeorm' instead.
 */
export type CommentSchemaPreset =
  | 'default'
  | 'typeorm'
  | 'prisma'
  | 'supabase'
  | 'snake-case'
  /** @deprecated Use 'typeorm' instead. Kept for backward compatibility. */
  | 'room-chat';

/**
 * User item displayed in `@mention` autocomplete suggestions
 */
export interface CommentMentionUser {
  id: string;
  name: string;
  avatarUrl?: string | null;
  handle?: string;
  role?: string | null;
}

/**
 * Unified internal comment representation after applying schema adapter
 */
export interface NormalizedComment<TRaw = unknown> {
  id: string;
  parentId: string | null;
  content: string;
  createdAt: Date | string | number;
  updatedAt?: Date | string | number | null;
  deletedAt?: Date | string | number | null;
  author: CommentAuthor;
  reactions?: CommentReaction[];
  isPinned?: boolean;
  depth: number;
  replyCount?: number;
  replies?: NormalizedComment<TRaw>[];
  raw?: TRaw;
}

/**
 * Flexible database schema mapping configuration.
 * Allows mapping any backend data structure (TypeORM, Prisma, REST API, Supabase, MongoDB)
 * to the nested comments component.
 */
export type KeyOrGetter<T, R> = keyof T | ((item: T) => R);

export interface CommentFieldMapping<T = Record<string, unknown>> {
  idKey?: KeyOrGetter<T, string>;
  parentIdKey?: KeyOrGetter<T, string | null | undefined>;
  contentKey?: KeyOrGetter<T, string>;
  createdAtKey?: KeyOrGetter<T, Date | string | number>;
  updatedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
  deletedAtKey?: KeyOrGetter<T, Date | string | number | null | undefined>;
  
  // Author mapping options
  authorKey?: KeyOrGetter<T, CommentAuthor>;
  authorIdKey?: KeyOrGetter<T, string>;
  authorNameKey?: KeyOrGetter<T, string>;
  authorAvatarKey?: KeyOrGetter<T, string | null | undefined>;
  authorRoleKey?: KeyOrGetter<T, string | null | undefined>;
  
  // Reactions & status
  reactionsKey?: KeyOrGetter<T, CommentReaction[] | undefined>;
  isPinnedKey?: KeyOrGetter<T, boolean | undefined>;
  replyCountKey?: KeyOrGetter<T, number | undefined>;
  repliesKey?: KeyOrGetter<T, T[] | undefined>;
}

/**
 * Sorting criteria
 */
export type CommentSortOption = 'newest' | 'oldest' | 'mostUpvoted' | 'mostReplies';

/**
 * Internationalization & custom text labels
 */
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
  editedTag: string;
  pinnedTag: string;
  deletedMessage: string;
  loadMoreReplies: string;
  loadMoreComments: string;
  loadingMore: string;
  hideReplies: string;
  viewReplies: (count: number) => string;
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

/**
 * Granular custom styling for every UI component and slot in the library
 */
export interface CommentCustomStyles {
  /** Root container */
  root?: CommentStyleValue;
  /** Header bar with count & sort control */
  header?: CommentStyleValue;
  /** Title text */
  title?: CommentStyleValue;
  /** Comment count badge */
  countBadge?: CommentStyleValue;
  /** Sort select dropdown */
  sortSelect?: CommentStyleValue;
  /** Main comment composer container */
  composer?: CommentStyleValue;
  /** Textarea input inside composer */
  composerInput?: CommentStyleValue;
  /** Composer bottom toolbar */
  composerToolbar?: CommentStyleValue;
  /** Composer submit button */
  composerSubmitButton?: CommentStyleValue;
  /** Composer cancel button */
  composerCancelButton?: CommentStyleValue;
  /** Composer emoji trigger button */
  composerEmojiButton?: CommentStyleValue;
  /** Single comment item container */
  commentItem?: CommentStyleValue;
  /** Comment avatar */
  avatar?: CommentStyleValue;
  /** Comment header row */
  commentHeader?: CommentStyleValue;
  /** Author name text */
  authorName?: CommentStyleValue;
  /** Author role/badge chip */
  authorBadge?: CommentStyleValue;
  /** Timestamp text */
  timestamp?: CommentStyleValue;
  /** Pinned tag badge */
  pinnedBadge?: CommentStyleValue;
  /** Edited indicator text */
  editedTag?: CommentStyleValue;
  /** Comment body text / content */
  commentBody?: CommentStyleValue;
  /** Actions container */
  actionsContainer?: CommentStyleValue;
  /** Reply action button */
  replyButton?: CommentStyleValue;
  /** Edit action button */
  editButton?: CommentStyleValue;
  /** Delete action button */
  deleteButton?: CommentStyleValue;
  /** Pin action button */
  pinButton?: CommentStyleValue;
  /** More options menu button */
  moreMenuButton?: CommentStyleValue;
  /** Reactions bar container */
  reactionsContainer?: CommentStyleValue;
  /** Single reaction chip / pill */
  reactionChip?: CommentStyleValue;
  /** Active reaction chip (when current user has reacted) */
  activeReactionChip?: CommentStyleValue;
  /** Add reaction '+' button */
  addReactionButton?: CommentStyleValue;
  /** Vertical thread line connector */
  threadLine?: CommentStyleValue;
  /** Collapse / expand replies button */
  collapseButton?: CommentStyleValue;
  /** Nested replies container */
  repliesContainer?: CommentStyleValue;
  /** Empty state placeholder box */
  emptyState?: CommentStyleValue;
  /** Deleted comment text */
  deletedCommentText?: CommentStyleValue;
  /** Load more comments / replies button */
  loadMoreButton?: CommentStyleValue;
  /** Header search input */
  searchInput?: CommentStyleValue;
  /** Highlighted comment container (e.g. deep-linked comment) */
  highlightedComment?: CommentStyleValue;
}

/**
 * Custom CSS class names for every UI component
 */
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
  actions?: string;
  reactions?: string;
  threadLine?: string;
  replies?: string;
  emptyState?: string;
  loadMoreButton?: string;
  searchInput?: string;
  highlightedComment?: string;
}

/**
 * Custom render slots for full UI control
 */
export interface CommentCustomRenderers<T = unknown> {
  avatar?: (author: CommentAuthor, comment: NormalizedComment<T>) => ReactNode;
  header?: (comment: NormalizedComment<T>, defaultHeader: ReactNode) => ReactNode;
  body?: (comment: NormalizedComment<T>, defaultBody: ReactNode) => ReactNode;
  actions?: (comment: NormalizedComment<T>, defaultActions: ReactNode) => ReactNode;
  composer?: (props: ComposerRenderProps) => ReactNode;
  emptyState?: () => ReactNode;
}

/**
 * Props passed to custom composer renderer
 */
export interface ComposerRenderProps {
  parentId?: string | null;
  placeholder?: string;
  isReply?: boolean;
  onSubmit: (content: string) => Promise<boolean | void> | boolean | void;
  onCancel?: () => void;
  autoFocus?: boolean;
}

/**
 * Configuration for business rules & UI options
 */
export interface NestedCommentsConfig {
  /**
   * Whether nesting/threading is enabled.
   * If false, renders as a flat sequential linear list.
   * @default true
   */
  enableNesting?: boolean;

  /**
   * Maximum allowed nesting depth (0 = top-level only, 1 = 1 level of replies, Infinity = unlimited).
   * When max depth is reached, new replies can either be disabled or attached at the max depth level.
   * @default Infinity
   */
  maxDepth?: number;

  /**
   * Indentation in pixels per nesting level.
   * @default 28
   */
  indentSize?: number;

  /**
   * Whether to display user avatars.
   * Useful when business rules dictate no user photos should be shown.
   * @default true
   */
  showAvatars?: boolean;

  /**
   * Shape of the avatar.
   * @default 'circle'
   */
  avatarShape?: 'circle' | 'rounded' | 'square';

  /**
   * Whether to render connecting thread lines for nested replies.
   * @default true
   */
  showThreadLines?: boolean;

  /**
   * Whether comment threads can be collapsed/expanded.
   * @default true
   */
  collapsible?: boolean;

  /**
   * Default collapse/expand state for comment replies.
   * @default true
   */
  defaultExpanded?: boolean;

  /**
   * Enable emoji reaction bar and picker.
   * @default true
   */
  enableReactions?: boolean;

  /**
   * List of quick emoji reactions to display on hover/click.
   * @default ['👍', '❤️', '🔥', '🎉', '🚀', '👀']
   */
  quickReactions?: string[];

  /**
   * Enable full emoji picker popup via emoji-picker-react.
   * @default true
   */
  enableEmojiPicker?: boolean;

  /**
   * How to handle soft-deleted comments (where deletedAt is set).
   * - 'placeholder': Renders "[This comment was deleted]" while keeping reply branch intact.
   * - 'hide': Completely removes the comment and its subtree.
   * @default 'placeholder'
   */
  softDeleteHandling?: 'placeholder' | 'hide';

  /**
   * Position of the main new-comment composer.
   * @default 'top'
   */
  composerPosition?: 'top' | 'bottom' | 'both' | 'none';

  /**
   * Show sort dropdown control.
   * @default true
   */
  showSortControl?: boolean;

  /**
   * Initial or controlled sort order.
   * @default 'newest'
   */
  sortBy?: CommentSortOption;

  /**
   * Minimum content character length for validation.
   * @default 1
   */
  minContentLength?: number;

  /**
   * Maximum content character length for validation.
   * @default 5000
   */
  maxContentLength?: number;

  /**
   * Auto focus input when replying.
   * @default true
   */
  autoFocusOnReply?: boolean;

  /**
   * Enable `@mention` autocomplete in the composer and mention highlighting in comment bodies.
   * @default false
   */
  enableMentions?: boolean;

  /**
   * Automatically convert http(s) URLs in comment text into clickable links.
   * @default true
   */
  linkifyUrls?: boolean;

  /**
   * Enable lightweight inline formatting (`**bold**`, `*italic*`, `` `code` ``).
   * @default false
   */
  enableBasicFormatting?: boolean;

  /**
   * Show search/filter input in the comments header bar.
   * @default false
   */
  showSearchControl?: boolean;

  /**
   * Enable optimistic UI updates for async callbacks when using `useCommentTree`.
   * @default false
   */
  optimistic?: boolean;
}

/**
 * Permission checks (boolean or functional predicate per comment)
 */
export interface CommentPermissions<T = unknown> {
  canReply?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canEdit?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canDelete?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canReact?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canPin?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
  canReport?: boolean | ((comment: NormalizedComment<T>, currentUser?: CommentAuthor) => boolean);
}

/**
 * Main Props for `<NestedComments />`
 */
export interface NestedCommentsProps<T = Record<string, unknown>> {
  /**
   * Array of comments. Can be flat list (with parent IDs) or nested tree.
   */
  comments: T[];

  /**
   * Database schema field mapping adapter or preset name.
   */
  schema?: CommentFieldMapping<T> | CommentSchemaPreset;

  /**
   * The currently logged-in user viewing/posting comments.
   */
  currentUser?: CommentAuthor;

  /**
   * Business rules & UI configuration options.
   */
  config?: NestedCommentsConfig;

  /**
   * Permissions and access control.
   */
  permissions?: CommentPermissions<T>;

  /**
   * Custom text labels & internationalization.
   */
  labels?: Partial<CommentLabels>;

  /**
   * Granular styling overrides for all elements in the component.
   */
  styles?: CommentCustomStyles;

  /**
   * Custom CSS classes for elements.
   */
  classes?: CommentClassNames;

  /**
   * Custom render slots for advanced customizations.
   */
  renderers?: CommentCustomRenderers<T>;

  /**
   * Callback fired when submitting a new top-level or reply comment.
   */
  onSubmitComment?: (data: {
    content: string;
    parentId: string | null;
    parentComment?: NormalizedComment<T>;
  }) => Promise<void> | void;

  /**
   * Callback fired when editing a comment.
   */
  onEditComment?: (data: {
    id: string;
    content: string;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;

  /**
   * Callback fired when deleting a comment.
   */
  onDeleteComment?: (data: {
    id: string;
    comment: NormalizedComment<T>;
    isPermanent?: boolean;
  }) => Promise<void> | void;

  /**
   * Callback fired when reacting with an emoji.
   */
  onReactComment?: (data: {
    id: string;
    emoji: string;
    comment: NormalizedComment<T>;
    action: 'add' | 'remove';
  }) => Promise<void> | void;

  /**
   * Callback fired when pinning or unpinning a comment.
   */
  onPinComment?: (data: {
    id: string;
    isPinned: boolean;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;

  /**
   * Callback fired when user reports a comment.
   */
  onReportComment?: (data: {
    id: string;
    comment: NormalizedComment<T>;
  }) => Promise<void> | void;

  /**
   * Controlled sort change handler.
   */
  onSortChange?: (sort: CommentSortOption) => void;

  /**
   * Whether more top-level comments are available to load.
   */
  hasMore?: boolean;

  /**
   * Loading state for top-level pagination.
   */
  isLoadingMore?: boolean;

  /**
   * Callback fired when the user clicks "Load more comments".
   */
  onLoadMore?: () => Promise<void> | void;

  /**
   * Callback fired when the user clicks "Load more replies" on a thread with unloaded replies.
   */
  onLoadReplies?: (parentComment: NormalizedComment<T>) => Promise<void> | void;

  /**
   * Static list of users for `@mention` autocomplete.
   */
  mentionUsers?: CommentMentionUser[];

  /**
   * Async or sync search callback for `@mention` autocomplete.
   */
  onSearchMentions?: (query: string) => Promise<CommentMentionUser[]> | CommentMentionUser[];

  /**
   * Callback fired when a highlighted `@mention` is clicked.
   */
  onMentionClick?: (user: CommentMentionUser | string) => void;

  /**
   * Controlled search query string.
   */
  searchQuery?: string;

  /**
   * Controlled search query change handler.
   */
  onSearchChange?: (query: string) => void;

  /**
   * Comment ID to highlight and scroll into view (auto-expands ancestor threads).
   */
  highlightedCommentId?: string | null;

  /**
   * Custom date formatter function. Defaults to relative time (e.g. "2h ago").
   */
  formatDate?: (date: Date | string | number) => string;

  /**
   * Optional UI framework adapter (e.g. Ant Design, HeroUI, MUI, or custom).
   * When omitted, renders the built-in zero-dependency UI.
   */
  uiAdapter?: CommentUIAdapter;

  /**
   * Root CSS class name.
   */
  className?: string;

  /**
   * Inline styles for root container.
   */
  style?: CSSProperties;
}

export interface AdapterButtonProps {
  children?: ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  title?: string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export interface AdapterTextareaProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  rows?: number;
  maxLength?: number;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

export interface AdapterInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  startIcon?: ReactNode;
  endAdornment?: ReactNode;
}

export interface AdapterSelectOption {
  value: string;
  label: string;
}

export interface AdapterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: AdapterSelectOption[];
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export interface AdapterAvatarProps {
  src?: string | null;
  name: string;
  initials: string;
  bgColor: string;
  shape?: 'circle' | 'rounded' | 'square';
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export interface AdapterChipProps {
  label: ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export interface AdapterDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export interface CommentUIAdapter {
  name: string;
  Button?: ComponentType<AdapterButtonProps>;
  Textarea?: ComponentType<AdapterTextareaProps>;
  Input?: ComponentType<AdapterInputProps>;
  Select?: ComponentType<AdapterSelectProps>;
  Avatar?: ComponentType<AdapterAvatarProps>;
  Chip?: ComponentType<AdapterChipProps>;
  Dialog?: ComponentType<AdapterDialogProps>;
}
