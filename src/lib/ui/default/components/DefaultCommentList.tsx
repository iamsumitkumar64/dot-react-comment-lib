'use client';

import React, { useMemo } from 'react';
import { useCommentContext } from '../../../context/CommentContext';
import type { CommentSortOption, NormalizedComment } from '../../../types';
import { useUIAdapter } from '../UIAdapterContext';
import { ChatBubbleIcon, CloseIcon, SearchIcon } from '../icons';
import { DefaultCommentComposer } from './DefaultCommentComposer';
import { DefaultCommentItem } from './DefaultCommentItem';

function filterCommentsTree<T>(
  nodes: NormalizedComment<T>[],
  query: string
): NormalizedComment<T>[] {
  const q = query.trim().toLowerCase();
  if (!q) return nodes;

  const result: NormalizedComment<T>[] = [];
  for (const node of nodes) {
    const selfMatch =
      node.content.toLowerCase().includes(q) || node.author.name.toLowerCase().includes(q);
    const filteredReplies = node.replies ? filterCommentsTree(node.replies, q) : [];
    if (selfMatch || filteredReplies.length > 0) {
      result.push({
        ...node,
        replies: selfMatch ? node.replies : filteredReplies,
      });
    }
  }
  return result;
}

function countAllComments<T>(nodes: NormalizedComment<T>[]): number {
  let count = 0;
  for (const n of nodes) {
    if (!n.deletedAt) count += 1;
    if (n.replies) count += countAllComments(n.replies);
  }
  return count;
}

export const DefaultCommentList: React.FC = () => {
  const {
    comments,
    config,
    labels,
    styles,
    classes,
    renderers,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    hasMore,
    isLoadingMore,
    onLoadMore,
  } = useCommentContext();
  const { Button, Input, Select } = useUIAdapter();

  const totalCount = useMemo(() => countAllComments(comments), [comments]);
  const visibleComments = useMemo(
    () => filterCommentsTree(comments, searchQuery),
    [comments, searchQuery]
  );

  const sortOptions = [
    { value: 'newest', label: labels.sortNewest },
    { value: 'oldest', label: labels.sortOldest },
    { value: 'mostUpvoted', label: labels.sortPopular },
  ];

  const composerEl = <DefaultCommentComposer />;

  return (
    <div>
      <header
        className={`drc-header${classes.header ? ` ${classes.header}` : ''}`}
        style={styles.header}
      >
        <div className="drc-header-left">
          <h2 className={`drc-title${classes.title ? ` ${classes.title}` : ''}`} style={styles.title}>
            {labels.title}
          </h2>
          <span
            className={`drc-badge${classes.countBadge ? ` ${classes.countBadge}` : ''}`}
            style={styles.countBadge}
          >
            {totalCount}
          </span>
        </div>

        <div className="drc-header-right">
          {config.showSearchControl && (
            <Input
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={labels.searchPlaceholder}
              ariaLabel={labels.searchPlaceholder}
              className={classes.searchInput}
              style={styles.searchInput}
              startIcon={<SearchIcon size={14} />}
              endAdornment={
                searchQuery ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    ariaLabel="Clear search"
                    onClick={() => setSearchQuery('')}
                    style={{ padding: 2 }}
                  >
                    <CloseIcon size={13} />
                  </Button>
                ) : undefined
              }
            />
          )}

          {config.showSortControl && (
            <Select
              value={sortBy}
              onChange={(val) => setSortBy(val as CommentSortOption)}
              options={sortOptions}
              ariaLabel="Sort comments"
              style={styles.sortSelect}
            />
          )}
        </div>
      </header>

      {config.composerPosition === 'top' && composerEl}

      {visibleComments.length === 0 ? (
        renderers.emptyState ? (
          <>{renderers.emptyState()}</>
        ) : (
          <div
            className={`drc-empty${classes.emptyState ? ` ${classes.emptyState}` : ''}`}
            style={styles.emptyState}
          >
            <div style={{ marginBottom: 6 }}>
              <ChatBubbleIcon size={24} />
            </div>
            <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>
              {searchQuery.trim() ? labels.noSearchResults : labels.noComments}
            </div>
          </div>
        )
      ) : (
        <div>
          {visibleComments.map((comment) => (
            <DefaultCommentItem key={comment.id} comment={comment} depth={0} />
          ))}
        </div>
      )}

      {hasMore && onLoadMore && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 14 }}>
          <Button
            variant="secondary"
            size="md"
            disabled={isLoadingMore}
            onClick={() => onLoadMore()}
            className={classes.loadMoreButton}
            style={styles.loadMoreButton}
          >
            {isLoadingMore ? labels.loadingMore : labels.loadMoreComments}
          </Button>
        </div>
      )}

      {config.composerPosition === 'bottom' && (
        <div style={{ marginTop: 14 }}>{composerEl}</div>
      )}
    </div>
  );
};
