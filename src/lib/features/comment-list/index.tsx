'use client';

import React, { useMemo } from 'react';
import { Button } from '../../components/button';
import { ChatBubbleIcon, CloseIcon, SearchIcon } from '../../components/icons/icons';
import { Select } from '../../components/select';
import { useCommentContext } from '../../core/context/comment-context';
import { findCommentInTree } from '../../core/tree/tree-ops.helper';
import type { CommentSortOption } from '../../core/types/comment.type';
import { CommentComposer } from '../comment-composer';
import { CommentItem } from '../comment-item';
import { countAllComments, filterCommentsTree } from './comment-list.helper';
import styles from './comment-list.module.css';

export const CommentList: React.FC = () => {
  const {
    comments,
    config,
    labels,
    styles: customStyles,
    classes,
    renderers,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    focusedCommentId,
    setFocusedCommentId,
    hasMore,
    isLoadingMore,
    onLoadMore,
  } = useCommentContext();

  const totalCount = useMemo(
    () => countAllComments(comments, config.softDeleteHandling),
    [comments, config.softDeleteHandling]
  );
  const visibleComments = useMemo(
    () => filterCommentsTree(comments, searchQuery),
    [comments, searchQuery]
  );

  const focusedComment = useMemo(
    () => (focusedCommentId ? findCommentInTree(comments, focusedCommentId) : null),
    [comments, focusedCommentId]
  );

  const sortOptions = [
    { value: 'newest', label: labels.sortNewest },
    { value: 'oldest', label: labels.sortOldest },
    { value: 'mostUpvoted', label: labels.sortPopular },
  ];

  const showTopComposer =
    config.composerPosition === 'top' || config.composerPosition === 'both';
  const showBottomComposer =
    config.composerPosition === 'bottom' || config.composerPosition === 'both';

  return (
    <div>
      <header
        className={[styles.header, classes.header].filter(Boolean).join(' ')}
        style={customStyles.header}
      >
        <div className={styles.headerLeft}>
          <h2
            className={[styles.title, classes.title].filter(Boolean).join(' ')}
            style={customStyles.title}
          >
            {labels.title}
          </h2>
          <span
            className={[styles.countBadge, classes.countBadge].filter(Boolean).join(' ')}
            style={customStyles.countBadge}
          >
            {totalCount}
          </span>
        </div>

        <div className={styles.headerRight}>
          {config.showSearchControl && (
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}>
                <SearchIcon size={14} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={labels.searchPlaceholder}
                aria-label={labels.searchPlaceholder}
                className={[styles.searchInput, classes.searchInput].filter(Boolean).join(' ')}
                style={customStyles.searchInput}
              />
              {searchQuery && (
                <span className={styles.searchClear}>
                  <Button
                    variant="ghost"
                    size="sm"
                    ariaLabel="Clear search"
                    onClick={() => setSearchQuery('')}
                  >
                    <CloseIcon size={13} />
                  </Button>
                </span>
              )}
            </div>
          )}

          {config.showSortControl && (
            <Select
              value={sortBy}
              onChange={(val) => setSortBy(val as CommentSortOption)}
              options={sortOptions}
              ariaLabel="Sort comments"
              style={customStyles.sortSelect}
            />
          )}
        </div>
      </header>

      {showTopComposer && <CommentComposer />}

      {focusedComment ? (
        <div>
          <div className={styles.focusedBar}>
            <Button variant="ghost" size="sm" onClick={() => setFocusedCommentId(null)}>
              {labels.backToFullThread}
            </Button>
          </div>
          <CommentItem key={focusedComment.id} comment={focusedComment} depth={0} />
        </div>
      ) : visibleComments.length === 0 ? (
        renderers.emptyState ? (
          <>{renderers.emptyState()}</>
        ) : (
          <div
            className={[styles.empty, classes.emptyState].filter(Boolean).join(' ')}
            style={customStyles.emptyState}
          >
            <div className={styles.emptyIcon}>
              <ChatBubbleIcon size={24} />
            </div>
            <div className={styles.emptyText}>
              {searchQuery.trim() ? labels.noSearchResults : labels.noComments}
            </div>
          </div>
        )
      ) : (
        <div>
          {visibleComments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} depth={0} />
          ))}
        </div>
      )}

      {hasMore && onLoadMore && (
        <div className={styles.loadMoreWrap}>
          <Button
            variant="secondary"
            size="md"
            disabled={isLoadingMore}
            onClick={() => onLoadMore()}
            className={classes.loadMoreButton}
            style={customStyles.loadMoreButton}
          >
            {isLoadingMore ? labels.loadingMore : labels.loadMoreComments}
          </Button>
        </div>
      )}

      {showBottomComposer && (
        <div className={styles.bottomComposerWrap}>
          <CommentComposer />
        </div>
      )}
    </div>
  );
};
