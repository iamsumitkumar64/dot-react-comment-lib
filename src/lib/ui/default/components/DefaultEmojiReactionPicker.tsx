'use client';

import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useCommentContext } from '../../../context/CommentContext';
import type { CommentReaction, NormalizedComment } from '../../../types';
import { EmojiIcon } from '../icons';
import { useUIAdapter } from '../UIAdapterContext';

const EmojiPickerLazy = lazy(() => import('emoji-picker-react'));

export interface DefaultEmojiReactionPickerProps<T = unknown> {
  comment: NormalizedComment<T>;
  canReact: boolean;
}

export function DefaultEmojiReactionPicker<T = unknown>({
  comment,
  canReact,
}: DefaultEmojiReactionPickerProps<T>) {
  const { config, styles, classes, handleReactComment } = useCommentContext();
  const { Button, Chip } = useUIAdapter();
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
      className={`drc-reactions${classes.reactions ? ` ${classes.reactions}` : ''}`}
      style={styles.reactionsContainer}
    >
      {reactions.map((reaction) => (
        <Chip
          key={reaction.emoji}
          active={Boolean(reaction.hasReacted)}
          onClick={canReact ? () => handleReactComment(comment.id, reaction.emoji) : undefined}
          style={reaction.hasReacted ? styles.activeReactionChip : styles.reactionChip}
          label={
            <span>
              {reaction.emoji} <span style={{ marginLeft: 3 }}>{reaction.count}</span>
            </span>
          }
        />
      ))}

      {canReact && (
        <div style={{ position: 'relative', display: 'inline-flex' }}>
          <Button
            variant="ghost"
            size="sm"
            ariaLabel="Add reaction"
            title="Add reaction"
            onClick={() => setOpen((prev) => !prev)}
            style={styles.addReactionButton}
          >
            <EmojiIcon size={15} />
          </Button>

          {open && (
            <div className="drc-popover" style={{ top: '100%', left: 0, padding: 8 }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: config.enableEmojiPicker ? 6 : 0 }}>
                {config.quickReactions.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => {
                      handleReactComment(comment.id, emoji);
                      setOpen(false);
                    }}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      fontSize: '1.1rem',
                      padding: '4px 6px',
                      borderRadius: 6,
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {config.enableEmojiPicker && (
                <Suspense
                  fallback={
                    <div style={{ padding: 12, fontSize: '0.78rem', color: 'var(--drc-text-muted)' }}>
                      Loading emoji picker...
                    </div>
                  }
                >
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
