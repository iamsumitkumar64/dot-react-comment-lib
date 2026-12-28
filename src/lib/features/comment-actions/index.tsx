'use client';

import React, { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  DeleteIcon,
  EditIcon,
  FlagIcon,
  LinkIcon,
  PinIcon,
  ReplyIcon,
} from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import styles from './comment-actions.module.css';
import type { CommentActionsProps } from './comment-actions.type';

export function CommentActions<T = unknown>({
  comment,
  canReply,
  canEdit,
  canDelete,
  canPin,
  canReport,
}: CommentActionsProps<T>) {
  const {
    config,
    labels,
    styles: customStyles,
    classes,
    activeReplyId,
    setActiveReplyId,
    activeEditId,
    setActiveEditId,
    hasCopyLink,
    handleDeleteComment,
    handlePinComment,
    handleReportComment,
    handleVoteComment,
    handleCopyLink,
  } = useCommentContext();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (comment.deletedAt) return null;

  const showVotes = config.voteMode !== 'none';
  if (!showVotes && !canReply && !canEdit && !canDelete && !canPin && !canReport && !hasCopyLink) {
    return null;
  }

  return (
    <div
      className={[styles.actions, classes.actions].filter(Boolean).join(' ')}
      style={customStyles.actionsContainer}
    >
      {showVotes && (
        <div className={styles.voteGroup} style={customStyles.voteContainer}>
          <button
            type="button"
            aria-label="Upvote"
            aria-pressed={comment.userVote === 'up'}
            onClick={() => handleVoteComment(comment.id, 'up')}
            style={customStyles.voteButton}
            className={[styles.voteBtn, comment.userVote === 'up' ? styles.voteBtnActive : '']
              .filter(Boolean)
              .join(' ')}
          >
            <ArrowUpIcon size={13} />
          </button>
          <span className={styles.voteScore}>{comment.voteScore ?? 0}</span>
          {config.voteMode === 'updown' && (
            <button
              type="button"
              aria-label="Downvote"
              aria-pressed={comment.userVote === 'down'}
              onClick={() => handleVoteComment(comment.id, 'down')}
              style={customStyles.voteButton}
              className={[styles.voteBtn, comment.userVote === 'down' ? styles.voteBtnActive : '']
                .filter(Boolean)
                .join(' ')}
            >
              <ArrowDownIcon size={13} />
            </button>
          )}
        </div>
      )}

      {canReply && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setActiveReplyId(activeReplyId === comment.id ? null : comment.id)}
          style={customStyles.replyButton}
        >
          <ReplyIcon size={14} />
          <span>{labels.replyAction}</span>
        </Button>
      )}

      {canEdit && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setActiveEditId(activeEditId === comment.id ? null : comment.id)}
          style={customStyles.editButton}
        >
          <EditIcon size={14} />
          <span>{labels.editAction}</span>
        </Button>
      )}

      {canPin && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handlePinComment(comment.id)}
          style={customStyles.pinButton}
        >
          <PinIcon size={14} />
          <span>{comment.isPinned ? labels.unpinAction : labels.pinAction}</span>
        </Button>
      )}

      {hasCopyLink && (
        <Button
          variant="ghost"
          size="sm"
          onClick={async () => {
            const url = await handleCopyLink(comment.id);
            if (url) {
              setCopiedLink(true);
              setTimeout(() => setCopiedLink(false), 1800);
            }
          }}
        >
          {copiedLink ? <CheckIcon size={14} /> : <LinkIcon size={14} />}
          <span>{copiedLink ? labels.copiedLinkTag : labels.copyLinkAction}</span>
        </Button>
      )}

      {canReport && (
        <Button variant="ghost" size="sm" onClick={() => handleReportComment(comment.id)}>
          <FlagIcon size={14} />
          <span>{labels.reportAction}</span>
        </Button>
      )}

      {canDelete && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setConfirmOpen(true)}
          style={customStyles.deleteButton}
        >
          <DeleteIcon size={14} />
          <span>{labels.deleteAction}</span>
        </Button>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title={labels.confirmDeleteTitle}
        description={labels.confirmDeleteBody}
        confirmLabel={labels.deleteAction}
        cancelLabel={labels.cancelButton}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          handleDeleteComment(comment.id);
        }}
      />
    </div>
  );
}
