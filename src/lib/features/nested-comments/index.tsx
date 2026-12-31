'use client';

import React, { useMemo } from 'react';
import { CommentProvider } from '../../core/context/comment-context';
import { normalizeComment } from '../../core/schema/normalize.helper';
import { resolveSchemaMapping } from '../../core/schema/resolve-schema.helper';
import { sortCommentTree } from '../../core/tree/sort.helper';
import { buildCommentTree } from '../../core/tree/tree-ops.helper';
import type { NestedCommentsProps } from '../../core/types/config.type';
import '../../theme/tokens.css';
import { CommentList } from '../comment-list';
import styles from './nested-comments.module.css';

/**
 * Full-featured, zero-dependency nested threaded comments widget.
 * Normalizes raw database rows via `schema`, builds a cycle-safe comment tree,
 * wraps children in `CommentProvider`, and renders `CommentList`.
 *
 * @param props - Configuration, data, callbacks, permissions, labels, and slot overrides.
 * @returns The rendered threaded comments container.
 * @example
 * ```tsx
 * <NestedComments
 *   comments={rows}
 *   schema="prisma"
 *   currentUser={{ id: 'u1', name: 'Aarav', role: 'Admin' }}
 *   onSubmitComment={({ content, parentId }) => api.create({ content, parentId })}
 * />
 * ```
 */
export function NestedComments<T = Record<string, unknown>>({
  comments: rawComments = [],
  schema,
  currentUser,
  config,
  permissions,
  labels,
  styles: customStyles = {},
  classes = {},
  renderers,
  onSubmitComment,
  onEditComment,
  onDeleteComment,
  onReactComment,
  onPinComment,
  onReportComment,
  onSortChange,
  hasMore,
  isLoadingMore,
  onLoadMore,
  onLoadReplies,
  mentionUsers,
  onSearchMentions,
  onMentionClick,
  searchQuery,
  onSearchChange,
  highlightedCommentId,
  formatDate,
  className,
  style,
}: NestedCommentsProps<T>) {
  const fieldMapping = useMemo(() => resolveSchemaMapping<T>(schema), [schema]);

  const enableNesting = config?.enableNesting !== false;
  const maxDepth = config?.maxDepth ?? Infinity;
  const sortBy = config?.sortBy ?? 'newest';

  const normalizedTree = useMemo(() => {
    const normalizedList = rawComments.map((item) => normalizeComment(item, fieldMapping, 0));

    if (!enableNesting) {
      return sortCommentTree(normalizedList, sortBy);
    }

    const tree = buildCommentTree(normalizedList, maxDepth);
    return sortCommentTree(tree, sortBy);
  }, [rawComments, fieldMapping, enableNesting, maxDepth, sortBy]);

  const combinedClass = ['drcThemeRoot', styles.root, className, classes.root]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={combinedClass} style={{ ...customStyles.root, ...style }}>
      <CommentProvider
        comments={normalizedTree}
        currentUser={currentUser}
        config={config}
        permissions={permissions}
        labels={labels}
        styles={customStyles}
        classes={classes}
        renderers={renderers}
        formatDate={formatDate}
        sortBy={sortBy}
        onSortChange={onSortChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        highlightedCommentId={highlightedCommentId}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        onLoadMore={onLoadMore}
        onLoadReplies={onLoadReplies}
        mentionUsers={mentionUsers}
        onSearchMentions={onSearchMentions}
        onMentionClick={onMentionClick}
        onSubmitComment={onSubmitComment}
        onEditComment={onEditComment}
        onDeleteComment={onDeleteComment}
        onReactComment={onReactComment}
        onPinComment={onPinComment}
        onReportComment={onReportComment}
      >
        <CommentList />
      </CommentProvider>
    </div>
  );
}
