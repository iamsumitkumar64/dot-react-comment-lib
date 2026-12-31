'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../../components/button';
import { ChevronDownIcon, ChevronUpIcon, PinIcon } from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import { renderCommentTokens } from '../../core/formatting/render-tokens.helper';
import { CommentActions } from '../comment-actions';
import { CommentAvatar } from '../comment-avatar';
import { CommentComposer } from '../comment-composer';
import { EmojiReactionPicker } from '../comment-reactions';
import { ThreadConnector } from '../thread-connector';
import { resolvePermission } from './comment-item.helper';
import styles from './comment-item.module.css';
import type { CommentItemProps } from './comment-item.type';

/**
 * Renders a single comment node including avatar, author header, tokenized body,
 * attachments, reactions, action bar, inline edit/reply composers, collapsible
 * `ThreadConnector`, and recursive nested replies.
 *
 * @param props.comment - Normalized comment node to render.
 * @param props.depth - Current nesting depth (defaults to `0`).
 * @param props.parentAuthorName - Parent author's name for "Replying to @Name" context pills.
 * @returns The rendered comment item and its visible replies.
 * @example
 * ```tsx
 * <CommentItem comment={normalizedComment} depth={0} />
 * ```
 */
export function CommentItem<T = unknown>({
  comment,
  depth = 0,
}: CommentItemProps<T>) {
  const {
    currentUser,
    config,
    permissions,
    labels,
    styles: customStyles,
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
  } = useCommentContext<T>();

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
      className={[styles.header, classes.commentHeader].filter(Boolean).join(' ')}
      style={customStyles.commentHeader}
    >
      <span
        className={[styles.authorName, classes.authorName].filter(Boolean).join(' ')}
        style={customStyles.authorName}
      >
        {comment.author.name}
      </span>
      {(comment.author.badge || comment.author.role) && (
        <span
          className={[styles.chip, classes.authorBadge].filter(Boolean).join(' ')}
          style={customStyles.authorBadge}
        >
          {comment.author.badge || comment.author.role}
        </span>
      )}
      {comment.isPinned && (
        <span
          className={[styles.chip, styles.chipActive].join(' ')}
          style={customStyles.pinnedBadge}
        >
          <span className={styles.pinnedLabel}>
            <PinIcon size={12} /> {labels.pinnedTag}
          </span>
        </span>
      )}
      <span className={styles.timestamp} style={customStyles.timestamp} suppressHydrationWarning>
        {formatDate(comment.createdAt)}
      </span>
      {comment.updatedAt && comment.updatedAt !== comment.createdAt && !isDeleted && (
        <span className={styles.timestamp} style={customStyles.editedTag}>
          {labels.editedTag}
        </span>
      )}
    </div>
  );

  const defaultBody = isDeleted ? (
    <div className={styles.deletedText} style={customStyles.deletedCommentText}>
      {labels.deletedMessage}
    </div>
  ) : (
    <div
      className={[styles.body, classes.commentBody].filter(Boolean).join(' ')}
      style={customStyles.commentBody}
    >
      {renderCommentTokens(comment.content, {
        linkifyUrls: config.linkifyUrls,
        enableBasicFormatting: config.enableBasicFormatting,
        enableMentions: config.enableMentions,
        mentionUsers,
        onMentionClick,
        linkClassName: styles.link,
        mentionClassName: styles.mention,
        codeClassName: styles.code,
      })}
    </div>
  );

  const defaultActions = (
    <CommentActions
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
      className={[
        styles.item,
        isHighlighted ? styles.itemHighlighted : '',
        classes.commentItem,
        isHighlighted ? classes.highlightedComment : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        ...customStyles.commentItem,
        ...(isHighlighted ? customStyles.highlightedComment : undefined),
      }}
    >
      <div className={styles.row}>
        <CommentAvatar author={comment.author} comment={comment} size={34} />
        <div className={styles.main}>
          {renderers.header ? renderers.header(comment, defaultHeader) : defaultHeader}

          {activeEditId === comment.id ? (
            <CommentComposer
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

          {!isDeleted && <EmojiReactionPicker comment={comment} canReact={canReact} />}

          {renderers.actions ? renderers.actions(comment, defaultActions) : defaultActions}

          {activeReplyId === comment.id && (
            <div className={styles.replyComposerWrap}>
              <CommentComposer
                parentId={comment.id}
                isReply
                autoFocus={config.autoFocusOnReply}
                onCancel={() => setActiveReplyId(null)}
                onSuccess={() => setActiveReplyId(null)}
              />
            </div>
          )}

          {hasReplies && config.collapsible && (
            <div className={styles.collapseWrap}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleCollapse(comment.id)}
                style={customStyles.collapseButton}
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
              className={[styles.threadWrap, classes.replies].filter(Boolean).join(' ')}
              style={{
                paddingLeft: `var(--drc-indent-responsive, ${config.indentSize}px)`,
                ...customStyles.repliesContainer,
              }}
            >
              <ThreadConnector
                onClick={config.collapsible ? () => toggleCollapse(comment.id) : undefined}
              />
              {replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
              ))}
            </div>
          )}

          {unloadedReplyCount > 0 && onLoadReplies && (
            <div className={styles.loadMoreWrap}>
              <Button
                variant="secondary"
                size="sm"
                disabled={loadingReplies}
                style={customStyles.loadMoreButton}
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
