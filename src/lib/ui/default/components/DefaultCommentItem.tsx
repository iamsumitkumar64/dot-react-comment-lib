'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useCommentContext } from '../../../context/CommentContext';
import type { NormalizedComment } from '../../../types';
import { useUIAdapter } from '../UIAdapterContext';
import { renderUniversalTokens } from '../formatTokens';
import { ChevronDownIcon, ChevronUpIcon, PinIcon } from '../icons';
import { DefaultCommentActions } from './DefaultCommentActions';
import { DefaultCommentAvatar } from './DefaultCommentAvatar';
import { DefaultCommentComposer } from './DefaultCommentComposer';
import { DefaultEmojiReactionPicker } from './DefaultEmojiReactionPicker';
import { DefaultThreadConnector } from './DefaultThreadConnector';

function resolvePermission<T>(
  rule: boolean | ((comment: NormalizedComment<T>, user: any) => boolean) | undefined,
  comment: NormalizedComment<T>,
  user: any,
  fallback: boolean
): boolean {
  if (typeof rule === 'function') return rule(comment, user);
  if (typeof rule === 'boolean') return rule;
  return fallback;
}

export interface DefaultCommentItemProps<T = unknown> {
  comment: NormalizedComment<T>;
  depth?: number;
}

export function DefaultCommentItem<T = unknown>({
  comment,
  depth = 0,
}: DefaultCommentItemProps<T>) {
  const {
    currentUser,
    config,
    permissions,
    labels,
    styles,
    classes,
    renderers,
    activeReplyId,
    setActiveReplyId,
    activeEditId,
    setActiveEditId,
    isCollapsed,
    toggleCollapse,
    highlightedCommentId,
    mentionUsers,
    onMentionClick,
    onLoadReplies,
    handleEditComment,
    formatDate,
  } = useCommentContext();
  const { Button, Chip } = useUIAdapter();

  const [loadingReplies, setLoadingReplies] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  const isHighlighted = Boolean(highlightedCommentId && highlightedCommentId === comment.id);
  const isDeleted = Boolean(comment.deletedAt);
  const collapsed = isCollapsed(comment.id);
  const replies = comment.replies || [];
  const hasReplies = replies.length > 0;
  const canNestMore = config.enableNesting && depth < config.maxDepth;

  useEffect(() => {
    if (isHighlighted && itemRef.current) {
      itemRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isHighlighted]);

  if (isDeleted && config.softDeleteHandling === 'hide') {
    return null;
  }

  const canReply = canNestMore && resolvePermission(permissions.canReply, comment, currentUser, true);
  const canEdit = resolvePermission(
    permissions.canEdit,
    comment,
    currentUser,
    Boolean(currentUser && currentUser.id === comment.author.id)
  );
  const canDelete = resolvePermission(
    permissions.canDelete,
    comment,
    currentUser,
    Boolean(currentUser && currentUser.id === comment.author.id)
  );
  const canReact = resolvePermission(permissions.canReact, comment, currentUser, true);
  const canPin = resolvePermission(permissions.canPin, comment, currentUser, false);
  const canReport = resolvePermission(permissions.canReport, comment, currentUser, false);

  const defaultHeader = (
    <div
      className={`drc-comment-header${classes.commentHeader ? ` ${classes.commentHeader}` : ''}`}
      style={styles.commentHeader}
    >
      <span
        className={`drc-author-name${classes.authorName ? ` ${classes.authorName}` : ''}`}
        style={styles.authorName}
      >
        {comment.author.name}
      </span>
      {(comment.author.badge || comment.author.role) && (
        <Chip
          label={comment.author.badge || comment.author.role}
          className={classes.authorBadge}
          style={styles.authorBadge}
        />
      )}
      {comment.isPinned && (
        <Chip
          label={
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <PinIcon size={12} /> {labels.pinnedTag}
            </span>
          }
          active
          style={styles.pinnedBadge}
        />
      )}
      <span className="drc-timestamp" style={styles.timestamp}>
        {formatDate(comment.createdAt)}
      </span>
      {comment.updatedAt && comment.updatedAt !== comment.createdAt && !isDeleted && (
        <span className="drc-timestamp" style={styles.editedTag}>
          {labels.editedTag}
        </span>
      )}
    </div>
  );

  const defaultBody = isDeleted ? (
    <div className="drc-deleted-text" style={styles.deletedCommentText}>
      {labels.deletedMessage}
    </div>
  ) : (
    <div
      className={`drc-comment-body${classes.commentBody ? ` ${classes.commentBody}` : ''}`}
      style={styles.commentBody}
    >
      {renderUniversalTokens(comment.content, {
        linkifyUrls: config.linkifyUrls,
        enableBasicFormatting: config.enableBasicFormatting,
        enableMentions: config.enableMentions,
        mentionUsers,
        onMentionClick,
      })}
    </div>
  );

  const defaultActions = (
    <DefaultCommentActions
      comment={comment}
      canReply={canReply}
      canEdit={canEdit}
      canDelete={canDelete}
      canPin={canPin}
      canReport={canReport}
    />
  );

  const unloadedReplyCount = Math.max(0, (comment.replyCount || 0) - replies.length);

  return (
    <div
      ref={itemRef}
      className={`drc-comment-item${isHighlighted ? ' drc-comment-item-highlighted' : ''}${
        classes.commentItem ? ` ${classes.commentItem}` : ''
      }${isHighlighted && classes.highlightedComment ? ` ${classes.highlightedComment}` : ''}`}
      style={{
        ...styles.commentItem,
        ...(isHighlighted ? styles.highlightedComment : undefined),
      }}
    >
      <div className="drc-comment-row">
        <DefaultCommentAvatar author={comment.author} comment={comment} size={34} />
        <div className="drc-comment-main">
          {renderers.header ? renderers.header(comment, defaultHeader) : defaultHeader}

          {activeEditId === comment.id ? (
            <DefaultCommentComposer
              isEdit
              initialValue={comment.content}
              autoFocus
              onCancel={() => setActiveEditId(null)}
              onSubmitOverride={(text) => handleEditComment(comment.id, text)}
              onSuccess={() => setActiveEditId(null)}
            />
          ) : renderers.body ? (
            renderers.body(comment, defaultBody)
          ) : (
            defaultBody
          )}

          {!isDeleted && <DefaultEmojiReactionPicker comment={comment} canReact={canReact} />}

          {renderers.actions ? renderers.actions(comment, defaultActions) : defaultActions}

          {activeReplyId === comment.id && (
            <div style={{ marginTop: 10 }}>
              <DefaultCommentComposer
                parentId={comment.id}
                isReply
                autoFocus={config.autoFocusOnReply}
                onCancel={() => setActiveReplyId(null)}
                onSuccess={() => setActiveReplyId(null)}
              />
            </div>
          )}

          {hasReplies && config.collapsible && (
            <div style={{ marginTop: 6 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleCollapse(comment.id)}
                style={styles.collapseButton}
              >
                {collapsed ? <ChevronDownIcon size={14} /> : <ChevronUpIcon size={14} />}
                <span>
                  {collapsed ? labels.viewReplies(replies.length) : labels.hideReplies}
                </span>
              </Button>
            </div>
          )}

          {hasReplies && !collapsed && (
            <div
              className={`drc-thread-wrap${classes.replies ? ` ${classes.replies}` : ''}`}
              style={{
                marginTop: 8,
                paddingLeft: config.indentSize,
                ...styles.repliesContainer,
              }}
            >
              <DefaultThreadConnector
                onClick={config.collapsible ? () => toggleCollapse(comment.id) : undefined}
              />
              {replies.map((reply) => (
                <DefaultCommentItem key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}

          {unloadedReplyCount > 0 && onLoadReplies && (
            <div style={{ marginTop: 6 }}>
              <Button
                variant="secondary"
                size="sm"
                disabled={loadingReplies}
                style={styles.loadMoreButton}
                onClick={async () => {
                  setLoadingReplies(true);
                  try {
                    await onLoadReplies(comment);
                  } finally {
                    setLoadingReplies(false);
                  }
                }}
              >
                {loadingReplies ? labels.loadingMore : labels.loadMoreReplies}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
