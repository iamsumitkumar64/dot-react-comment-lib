'use client';

import React, { useState } from 'react';
import { useCommentContext } from '../../../context/CommentContext';
import type { NormalizedComment } from '../../../types';
import { useUIAdapter } from '../UIAdapterContext';
import { DeleteIcon, EditIcon, FlagIcon, PinIcon, ReplyIcon } from '../icons';

export interface DefaultCommentActionsProps<T = unknown> {
  comment: NormalizedComment<T>;
  canReply: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canPin: boolean;
  canReport: boolean;
}

export function DefaultCommentActions<T = unknown>({
  comment,
  canReply,
  canEdit,
  canDelete,
  canPin,
  canReport,
}: DefaultCommentActionsProps<T>) {
  const {
    labels,
    styles,
    classes,
    activeReplyId,
    setActiveReplyId,
    activeEditId,
    setActiveEditId,
    handleDeleteComment,
    handlePinComment,
    handleReportComment,
  } = useCommentContext();
  const { Button, Dialog } = useUIAdapter();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (comment.deletedAt) return null;
  if (!canReply && !canEdit && !canDelete && !canPin && !canReport) return null;

  return (
    <div
      className={`drc-actions${classes.actions ? ` ${classes.actions}` : ''}`}
      style={styles.actionsContainer}
    >
      {canReply && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setActiveReplyId(activeReplyId === comment.id ? null : comment.id)}
          style={styles.replyButton}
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
          style={styles.editButton}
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
          style={styles.pinButton}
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
          style={styles.deleteButton}
        >
          <DeleteIcon size={14} />
          <span>{labels.deleteAction}</span>
        </Button>
      )}

      <Dialog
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
