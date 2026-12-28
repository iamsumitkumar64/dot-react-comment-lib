'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '../../components/button';
import { ChevronDownIcon, ChevronUpIcon, FileIcon, PinIcon } from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import { renderCommentTokens } from '../../core/formatting/render-tokens.helper';
import { findCommentInTree } from '../../core/tree/tree-ops.helper';
import { CommentActions } from '../comment-actions';
import { CommentAvatar } from '../comment-avatar';
import { CommentComposer } from '../comment-composer';
import { EmojiReactionPicker } from '../comment-reactions';
import { ThreadConnector } from '../thread-connector';
import { resolvePermission } from './comment-item.helper';
import styles from './comment-item.module.css';
import type { CommentItemProps } from './comment-item.type';

export function CommentItem<T = unknown>({
  comment,
  depth = 0,
  parentAuthorName,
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
    setFocusedCommentId,
    isCollapsed,
    toggleCollapse,
    highlightedCommentId,
    mentionUsers,
    onMentionClick,
    onLoadReplies,
    onContinueThread,
    handleEditComment,
    formatDate,
  } = useCommentContext<T>();

  const [loadingReplies, setLoadingReplies] = useState(false);
  const [showAllReplies, setShowAllReplies] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  const isHighlighted = Boolean(highlightedCommentId && highlightedCommentId === comment.id);
  const isDeleted = Boolean(comment.deletedAt);
  const collapsed = isCollapsed(comment.id);
  const replies = useMemo(() => comment.replies || [], [comment.replies]);
  const hasReplies = replies.length > 0;
  const canNestMore =
    config.enableNesting &&
    (depth < config.maxDepth || config.maxDepthBehavior === 'flatten');

  const shouldIndentChildren =
    config.indentMode === 'step'
      ? true
      : config.indentMode === 'flat-replies'
        ? depth === 0
        : depth < config.maxVisualDepth;

  const isContinuedAtThisDepth =
    hasReplies &&
    Number.isFinite(config.continueThreadDepth) &&
    depth >= config.continueThreadDepth;

  const showReplyTo =
    Boolean(parentAuthorName) &&
    depth > 0 &&
    (config.showReplyToContext === 'always' ||
      (config.showReplyToContext === 'deep' &&
        ((config.indentMode === 'flat-replies' && depth > 1) ||
          (config.indentMode === 'capped' && depth >= config.maxVisualDepth))));

  const hasHighlightedInHiddenReplies = useMemo(() => {
    if (!highlightedCommentId || !Number.isFinite(config.initialVisibleReplies)) return false;
    const hidden = replies.slice(config.initialVisibleReplies);
    return hidden.length > 0 && Boolean(findCommentInTree(hidden, highlightedCommentId));
  }, [highlightedCommentId, replies, config.initialVisibleReplies]);

  const replyLimit =
    showAllReplies || hasHighlightedInHiddenReplies
      ? replies.length
      : config.initialVisibleReplies;
  const visibleReplies = replies.slice(0, replyLimit);
  const hiddenRepliesCount = Math.max(0, replies.length - visibleReplies.length);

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

  const fullTimestamp = (() => {
    const d = comment.createdAt instanceof Date ? comment.createdAt : new Date(comment.createdAt);
    return isNaN(d.getTime()) ? undefined : d.toLocaleString();
  })();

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
      {renderers.authorBadge
        ? renderers.authorBadge(comment.author, comment)
        : (comment.author.badge || comment.author.role) && (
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
      <span
        className={styles.timestamp}
        style={customStyles.timestamp}
        title={fullTimestamp}
        suppressHydrationWarning
      >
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
    <>
      {showReplyTo && parentAuthorName && (
        <div className={styles.replyingToTag}>↳ {labels.replyingTo(parentAuthorName)}</div>
      )}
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
      {comment.attachments && comment.attachments.length > 0 && (
        <div
          className={[styles.attachments, classes.attachments].filter(Boolean).join(' ')}
          style={customStyles.attachmentsContainer}
        >
          {comment.attachments.map((att) =>
            att.type === 'image' ? (
              <a
                key={att.id}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.attachmentImageLink}
              >
                <img src={att.url} alt={att.name} className={styles.attachmentImage} />
              </a>
            ) : (
              <a
                key={att.id}
                href={att.url}
                target="_blank"
                rel="noopener noreferrer"
                download={att.name}
                className={styles.attachmentFile}
              >
                <FileIcon size={14} />
                <span>{att.name}</span>
              </a>
            )
          )}
        </div>
      )}
    </>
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

          {renderers.footer && (
            <div
              className={[styles.footer, classes.footer].filter(Boolean).join(' ')}
              style={customStyles.footer}
            >
              {renderers.footer(comment)}
            </div>
          )}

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

          {hasReplies && isContinuedAtThisDepth ? (
            <div className={styles.continueThreadWrap}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  if (onContinueThread) {
                    onContinueThread(comment);
                  } else {
                    setFocusedCommentId(comment.id);
                  }
                }}
              >
                {labels.continueThread}
              </Button>
            </div>
          ) : (
            <>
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
                  className={[
                    styles.threadWrap,
                    !shouldIndentChildren ? styles.threadWrapFlat : '',
                    classes.replies,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={{
                    paddingLeft: shouldIndentChildren
                      ? `var(--drc-indent-responsive, ${config.indentSize}px)`
                      : 0,
                    ...customStyles.repliesContainer,
                  }}
                >
                  {shouldIndentChildren && (
                    <ThreadConnector
                      onClick={config.collapsible ? () => toggleCollapse(comment.id) : undefined}
                    />
                  )}
                  {visibleReplies.map((reply) => (
                    <CommentItem
                      key={reply.id}
                      comment={reply}
                      depth={depth + 1}
                      parentAuthorName={comment.author.name}
                    />
                  ))}
                  {hiddenRepliesCount > 0 && (
                    <div className={styles.loadMoreWrap}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAllReplies(true)}
                        style={customStyles.loadMoreButton}
                      >
                        {labels.showMoreReplies(hiddenRepliesCount)}
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </>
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
