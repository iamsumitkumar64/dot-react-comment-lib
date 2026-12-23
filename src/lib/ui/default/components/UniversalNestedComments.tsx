'use client';

import React, { useMemo } from 'react';
import {
  buildCommentTree,
  normalizeComment,
  resolveSchemaMapping,
  sortCommentTree,
} from '../../../adapters/schemaAdapter';
import { CommentProvider } from '../../../context/CommentContext';
import type { NestedCommentsProps } from '../../../types';
import { DEFAULT_COMMENTS_CSS } from '../defaultStyles';
import { UIAdapterProvider } from '../UIAdapterContext';
import { DefaultCommentList } from './DefaultCommentList';

export function UniversalNestedComments<T = Record<string, unknown>>({
  comments: rawComments = [],
  schema,
  currentUser,
  config,
  permissions,
  labels,
  styles = {},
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
  uiAdapter,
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

  const combinedClass = ['drc-root', className, classes.root].filter(Boolean).join(' ');

  return (
    <UIAdapterProvider adapter={uiAdapter}>
      <div className={combinedClass} style={{ ...styles.root, ...style }}>
        <style dangerouslySetInnerHTML={{ __html: DEFAULT_COMMENTS_CSS }} />
        <CommentProvider
          comments={normalizedTree}
          currentUser={currentUser}
          config={config}
          permissions={permissions}
          labels={labels}
          styles={styles}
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
          <DefaultCommentList />
        </CommentProvider>
      </div>
    </UIAdapterProvider>
  );
}
