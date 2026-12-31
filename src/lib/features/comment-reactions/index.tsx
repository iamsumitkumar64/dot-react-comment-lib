'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Button } from '../../components/button';
import { EmojiIcon } from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import type { CommentReaction } from '../../core/types/comment.type';
import styles from './comment-reactions.module.css';
import type { EmojiReactionPickerProps } from './comment-reactions.type';

const EmojiPickerLazy = lazy(() => import('emoji-picker-react'));

/**
 * Displays reaction count chips for a comment and an interactive popover
 * with quick-reaction emojis and a lazy-loaded full emoji picker.
 *
 * @param props.comment - Normalized comment containing `reactions`.
 * @param props.canReact - Whether the current user can add/toggle reactions.
 * @returns The reaction chips and picker trigger, or `null` if disabled.
 * @example
 * ```tsx
 * <EmojiReactionPicker comment={comment} canReact />
 * ```
 */
export function EmojiReactionPicker<T = unknown>({
  comment,
  canReact,
}: EmojiReactionPickerProps<T>) {
  const { config, styles: customStyles, classes, handleReactComment } = useCommentContext();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!config.enableReactions) return null;

  const reactions: CommentReaction[] = comment.reactions || [];
  if (reactions.length === 0 && !canReact) return null;

  return (
    <div
      ref={containerRef}
      className={[styles.container, classes.reactions].filter(Boolean).join(' ')}
      style={customStyles.reactionsContainer}
    >
      {reactions.map((reaction) => {
        const chipClass = [
          styles.chip,
          canReact ? styles.chipInteractive : '',
          reaction.hasReacted ? styles.chipActive : '',
        ]
          .filter(Boolean)
          .join(' ');
        const chipStyle = reaction.hasReacted
          ? customStyles.activeReactionChip
          : customStyles.reactionChip;

        return canReact ? (
          <button
            key={reaction.emoji}
            type="button"
            onClick={() => handleReactComment(comment.id, reaction.emoji)}
            className={chipClass}
            style={chipStyle}
          >
            <span>{reaction.emoji}</span>
            <span>{reaction.count}</span>
          </button>
        ) : (
          <span key={reaction.emoji} className={chipClass} style={chipStyle}>
            <span>{reaction.emoji}</span>
            <span>{reaction.count}</span>
          </span>
        );
      })}

      {canReact && (
        <div className={styles.triggerWrap}>
          <Button
            variant="ghost"
            size="sm"
            ariaLabel="Add reaction"
            title="Add reaction"
            onClick={() => setOpen((prev) => !prev)}
            style={customStyles.addReactionButton}
          >
            <EmojiIcon size={15} />
          </Button>

          {open && (
            <div className={styles.popover}>
              <div
                className={[
                  styles.quickRow,
                  config.enableEmojiPicker ? styles.quickRowWithPicker : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {config.quickReactions.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      handleReactComment(comment.id, emoji);
                      setOpen(false);
                    }}
                    className={styles.quickBtn}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {config.enableEmojiPicker && (
                <Suspense fallback={<div className={styles.pickerLoading}>Loading emoji picker...</div>}>
                  <EmojiPickerLazy
                    width={300}
                    height={340}
                    onEmojiClick={(emojiData) => {
                      handleReactComment(comment.id, emojiData.emoji);
                      setOpen(false);
                    }}
                  />
                </Suspense>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
