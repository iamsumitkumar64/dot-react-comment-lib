'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { defaultConfig } from '../../config/default-config.constants';
import { defaultLabels } from '../../config/default-labels.constants';
import { formatRelativeTime } from '../../formatting/date.helper';
import { findCommentInTree } from '../../tree/tree-ops.helper';
import type { CommentSortOption } from '../../types/comment.type';
import { findCommentAncestors } from './comment-context.helper';
import type { CommentContextValue, CommentProviderProps } from './comment-context.type';

const CommentContext = createContext<CommentContextValue<any> | null>(null);

/**
 * React context provider powering both `<NestedComments />` and headless comment UIs.
 * Manages UI state (active reply/edit, collapsed branches, search, sort, focus) and
 * wraps action callbacks (`handleSubmitComment`, `handleEditComment`, etc.).
 *
 * @param props - Normalized comment tree, current user, config, labels, permissions, and handlers.
 * @returns The context provider wrapping `children`.
 * @example
 * ```tsx
 * <CommentProvider comments={tree} currentUser={user} onSubmitComment={handleCreate}>
 *   <MyCustomCommentList />
 * </CommentProvider>
 * ```
 */
export function CommentProvider<T = unknown>({
  children,
  comments,
  currentUser,
  config: userConfig,
  permissions = {},
  labels: userLabels,
  styles = {},
  classes = {},
  renderers = {},
  formatDate = formatRelativeTime,
  sortBy: controlledSortBy,
  onSortChange,
  searchQuery: controlledSearchQuery,
  onSearchChange,
  highlightedCommentId,
  hasMore,
  isLoadingMore,
  onLoadMore,
  onLoadReplies,
  mentionUsers,
  onSearchMentions,
  onMentionClick,
  onSubmitComment,
  onEditComment,
  onDeleteComment,
  onReactComment,
  onPinComment,
  onReportComment,
}: CommentProviderProps<T>) {
  const mergedConfig = useMemo(() => ({ ...defaultConfig, ...userConfig }), [userConfig]);
  const mergedLabels = useMemo(() => ({ ...defaultLabels, ...userLabels }), [userLabels]);

  const [internalSortBy, setInternalSortBy] = useState<CommentSortOption>(
    controlledSortBy || mergedConfig.sortBy
  );
  const currentSort = controlledSortBy || internalSortBy;

  const handleSortChange = useCallback(
    (newSort: CommentSortOption) => {
      setInternalSortBy(newSort);
      onSortChange?.(newSort);
    },
    [onSortChange]
  );

  const [internalSearchQuery, setInternalSearchQuery] = useState<string>('');
  const currentSearchQuery =
    controlledSearchQuery !== undefined ? controlledSearchQuery : internalSearchQuery;

  const handleSearchChange = useCallback(
    (query: string) => {
      setInternalSearchQuery(query);
      onSearchChange?.(query);
    },
    [onSearchChange]
  );

  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [activeEditId, setActiveEditId] = useState<string | null>(null);
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(new Set());

  const highlightedAncestorIds = useMemo(() => {
    const result = new Set<string>();
    if (!highlightedCommentId) return result;
    const found = findCommentAncestors(comments, highlightedCommentId);
    if (found) {
      found.forEach((id) => result.add(id));
    }
    return result;
  }, [highlightedCommentId, comments]);

  const toggleCollapse = useCallback((id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isCollapsed = useCallback(
    (id: string) => {
      if (!mergedConfig.collapsible) return false;
      if (highlightedAncestorIds.has(id) && !collapsedIds.has(id)) {
        return false;
      }
      const explicitlyCollapsed = collapsedIds.has(id);
      return mergedConfig.defaultExpanded ? explicitlyCollapsed : !explicitlyCollapsed;
    },
    [mergedConfig.collapsible, mergedConfig.defaultExpanded, collapsedIds, highlightedAncestorIds]
  );

  const handleSubmitComment = useCallback(
    async (content: string, parentId: string | null = null): Promise<boolean> => {
      try {
        const parentComment = parentId
          ? findCommentInTree(comments, parentId) ?? undefined
          : undefined;
        await onSubmitComment?.({ content, parentId, parentComment });
        setActiveReplyId(null);
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error submitting comment:', err);
        return false;
      }
    },
    [comments, onSubmitComment]
  );

  const handleEditComment = useCallback(
    async (id: string, content: string): Promise<boolean> => {
      try {
        const comment = findCommentInTree(comments, id);
        if (!comment) return false;
        await onEditComment?.({ id, content, comment });
        setActiveEditId(null);
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error editing comment:', err);
        return false;
      }
    },
    [comments, onEditComment]
  );

  const handleDeleteComment = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        const comment = findCommentInTree(comments, id);
        if (!comment) return false;
        await onDeleteComment?.({ id, comment });
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error deleting comment:', err);
        return false;
      }
    },
    [comments, onDeleteComment]
  );

  const handleReactComment = useCallback(
    async (id: string, emoji: string): Promise<boolean> => {
      try {
        const comment = findCommentInTree(comments, id);
        if (!comment) return false;
        const currentReaction = comment.reactions?.find((r) => r.emoji === emoji);
        const action = currentReaction?.hasReacted ? 'remove' : 'add';
        await onReactComment?.({ id, emoji, comment, action });
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error reacting to comment:', err);
        return false;
      }
    },
    [comments, onReactComment]
  );

  const handlePinComment = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        const comment = findCommentInTree(comments, id);
        if (!comment) return false;
        await onPinComment?.({ id, isPinned: !comment.isPinned, comment });
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error pinning comment:', err);
        return false;
      }
    },
    [comments, onPinComment]
  );

  const handleReportComment = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        const comment = findCommentInTree(comments, id);
        if (!comment) return false;
        await onReportComment?.({ id, comment });
        return true;
      } catch (err) {
        console.error('[dot-react-comment-lib] Error reporting comment:', err);
        return false;
      }
    },
    [comments, onReportComment]
  );

  const contextValue: CommentContextValue<T> = useMemo(
    () => ({
      comments,
      currentUser,
      config: mergedConfig,
      permissions,
      labels: mergedLabels,
      styles,
      classes,
      renderers,
      sortBy: currentSort,
      setSortBy: handleSortChange,
      searchQuery: currentSearchQuery,
      setSearchQuery: handleSearchChange,
      highlightedCommentId,
      activeReplyId,
      setActiveReplyId,
      activeEditId,
      setActiveEditId,
      collapsedIds,
      toggleCollapse,
      isCollapsed,
      hasMore,
      isLoadingMore,
      onLoadMore,
      onLoadReplies,
      mentionUsers,
      onSearchMentions,
      onMentionClick,
      handleSubmitComment,
      handleEditComment,
      handleDeleteComment,
      handleReactComment,
      handlePinComment,
      handleReportComment,
      formatDate,
    }),
    [
      comments,
      currentUser,
      mergedConfig,
      permissions,
      mergedLabels,
      styles,
      classes,
      renderers,
      currentSort,
      handleSortChange,
      currentSearchQuery,
      handleSearchChange,
      highlightedCommentId,
      activeReplyId,
      activeEditId,
      collapsedIds,
      toggleCollapse,
      isCollapsed,
      hasMore,
      isLoadingMore,
      onLoadMore,
      onLoadReplies,
      mentionUsers,
      onSearchMentions,
      onMentionClick,
      handleSubmitComment,
      handleEditComment,
      handleDeleteComment,
      handleReactComment,
      handlePinComment,
      handleReportComment,
      formatDate,
    ]
  );

  return <CommentContext.Provider value={contextValue}>{children}</CommentContext.Provider>;
}

/**
 * Accesses the nearest `CommentProvider` context value (comments, config, labels,
 * UI state setters, and action handlers). Throws if called outside `<CommentProvider>`.
 *
 * @returns The typed `CommentContextValue<T>` object.
 * @example
 * ```tsx
 * const { comments, handleSubmitComment, sortBy, setSortBy } = useCommentContext();
 * ```
 */
export function useCommentContext<T = unknown>(): CommentContextValue<T> {
  const context = useContext(CommentContext);
  if (!context) {
    throw new Error('useCommentContext must be used within a <CommentProvider>');
  }
  return context as CommentContextValue<T>;
}
