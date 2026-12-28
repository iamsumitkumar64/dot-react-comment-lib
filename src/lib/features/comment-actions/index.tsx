'use client';

import React, { useState } from 'react';
import { Button } from '../../components/button';
import { ConfirmDialog } from '../../components/confirm-dialog';
import {
  DeleteIcon,
  EditIcon,
  FlagIcon,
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
    labels,
    styles: customStyles,
    classes,
    activeReplyId,
    setActiveReplyId,
    activeEditId,
    setActiveEditId,
    handleDeleteComment,
    handlePinComment,
    handleReportComment,
  } = useCommentContext();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (comment.deletedAt) return null;
  if (!canReply && !canEdit && !canDelete && !canPin && !canReport) return null;

  return (
    <div
      className={[styles.actions, classes.actions].filter(Boolean).join(' ')}
      style={customStyles.actionsContainer}
    >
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
