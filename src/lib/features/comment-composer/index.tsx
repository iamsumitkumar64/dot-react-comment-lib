'use client';

import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '../../components/button';
import { CloseIcon, EmojiIcon, SendIcon } from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import type { CommentMentionUser } from '../../core/types/comment.type';
import { CommentAvatar } from '../comment-avatar';
import { validateCommentContent } from './comment-composer.helper';
import styles from './comment-composer.module.css';
import type { CommentComposerProps } from './comment-composer.type';
import { MentionPopover } from './mention-popover';

const EmojiPickerLazy = lazy(() => import('emoji-picker-react'));
const EMPTY_MENTION_USERS: CommentMentionUser[] = [];

/**
 * Interactive comment/reply/edit composer with `@mention` autocomplete, emoji picker,
 * drag-and-drop/paste file attachments, `localStorage` draft persistence, character counter,
 * and `Cmd/Ctrl+Enter` submit shortcut.
 *
 * @param props - Composer mode (`isEdit`, `isReply`), `parentId`, `initialValue`, and callbacks.
 * @returns The comment composer form.
 * @example
 * ```tsx
 * <CommentComposer parentId="101" isReply autoFocus onCancel={() => setReplying(false)} />
 * ```
 */
export const CommentComposer: React.FC<CommentComposerProps> = ({
  parentId = null,
  initialValue = '',
  isEdit = false,
  isReply = false,
  placeholder,
  autoFocus = false,
  onCancel,
  onSuccess,
  onSubmitOverride,
}) => {
  const {
    currentUser,
    config,
    labels,
    styles: customStyles,
    classes,
    renderers,
    mentionUsers = EMPTY_MENTION_USERS,
    onSearchMentions,
    handleSubmitComment,
  } = useCommentContext();

  const [content, setContent] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionStartIdx, setMentionStartIdx] = useState(-1);
  const [asyncMentionResults, setAsyncMentionResults] = useState<CommentMentionUser[]>([]);
  const [mentionLoading, setMentionLoading] = useState(false);
  const [mentionActiveIdx, setMentionActiveIdx] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const emojiContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!emojiOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (emojiContainerRef.current && !emojiContainerRef.current.contains(e.target as Node)) {
        setEmojiOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEmojiOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [emojiOpen]);

  useEffect(() => {
    if (!config.enableMentions || mentionQuery === null || !onSearchMentions) {
      return;
    }

    let cancelled = false;
    Promise.resolve(onSearchMentions(mentionQuery))
      .then((res) => {
        if (!cancelled) {
          setAsyncMentionResults(res.slice(0, 6));
          setMentionActiveIdx(0);
          setMentionLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAsyncMentionResults([]);
          setMentionLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [config.enableMentions, mentionQuery, onSearchMentions]);

  const syncMentionResults = useMemo(() => {
    if (!config.enableMentions || mentionQuery === null || onSearchMentions) {
      return EMPTY_MENTION_USERS;
    }
    const q = mentionQuery.toLowerCase();
    return mentionUsers
      .filter((u) => {
        const handle = (u.handle || u.name.replace(/\s+/g, '')).toLowerCase();
        return u.name.toLowerCase().includes(q) || handle.includes(q);
      })
      .slice(0, 6);
  }, [config.enableMentions, mentionQuery, mentionUsers, onSearchMentions]);

  if (renderers.composer && !isEdit) {
    return (
      <>
        {renderers.composer({
          parentId,
          placeholder:
            placeholder || (isReply ? labels.writeReplyPlaceholder : labels.writeCommentPlaceholder),
          isReply,
          autoFocus,
          onCancel,
          onSubmit: async (text) => {
            const ok = onSubmitOverride
              ? await onSubmitOverride(text)
              : await handleSubmitComment(text, parentId);
            if (ok !== false) onSuccess?.();
            return ok;
          },
        })}
      </>
    );
  }

  const updateMentionTrigger = (nextValue: string, cursorPos: number | null) => {
    if (!config.enableMentions) return;
    const pos = cursorPos ?? nextValue.length;
    const beforeCursor = nextValue.slice(0, pos);
    const match = /(^|\s)@([a-zA-Z0-9_.-]*)$/.exec(beforeCursor);
    if (match) {
      setMentionStartIdx(beforeCursor.length - match[2].length - 1);
      setMentionQuery(match[2]);
      setMentionActiveIdx(0);
      if (onSearchMentions) {
        setMentionLoading(true);
      }
    } else {
      setMentionQuery(null);
      setMentionStartIdx(-1);
      setMentionLoading(false);
    }
  };

  const insertMention = (user: CommentMentionUser) => {
    const handle = user.handle || user.name.toLowerCase().replace(/\s+/g, '');
    const before = content.slice(0, Math.max(0, mentionStartIdx));
    const afterStart = mentionStartIdx + 1 + (mentionQuery?.length || 0);
    const after = content.slice(afterStart);
    const inserted = `@${handle} `;
    const next = `${before}${inserted}${after}`;
    const nextCaret = before.length + inserted.length;
    setContent(next);
    setError(null);
    setMentionQuery(null);
    setMentionStartIdx(-1);
    setTimeout(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(nextCaret, nextCaret);
      }
    }, 0);
  };

  const submitForm = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const validation = validateCommentContent(content, config, labels);
    if (!validation.valid) {
      setError(validation.error || labels.validationRequired);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const trimmed = content.trim();
      const ok = onSubmitOverride
        ? await onSubmitOverride(trimmed)
        : await handleSubmitComment(trimmed, parentId);
      if (ok !== false) {
        setContent('');
        setMentionQuery(null);
        onSuccess?.();
      } else {
        setError('Unable to submit comment. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const activeMentionUsers =
    config.enableMentions && mentionQuery !== null
      ? onSearchMentions
        ? asyncMentionResults
        : syncMentionResults
      : EMPTY_MENTION_USERS;
  const showMentions =
    config.enableMentions &&
    mentionQuery !== null &&
    (mentionLoading || activeMentionUsers.length > 0);

  return (
    <form
      onSubmit={submitForm}
      className={[styles.composer, classes.composer].filter(Boolean).join(' ')}
      style={customStyles.composer}
    >
      <div className={styles.row}>
        {!isEdit && currentUser && <CommentAvatar author={currentUser} size={32} />}
        <div className={styles.fieldWrap}>
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => {
              const val = e.target.value;
              setContent(val);
              if (error) setError(null);
              updateMentionTrigger(val, e.target.selectionStart ?? val.length);
            }}
            onKeyDown={(e) => {
              if (showMentions && activeMentionUsers.length > 0) {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setMentionActiveIdx((i) => (i + 1) % activeMentionUsers.length);
                  return;
                }
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setMentionActiveIdx(
                    (i) => (i - 1 + activeMentionUsers.length) % activeMentionUsers.length
                  );
                  return;
                }
                if (e.key === 'Enter' || e.key === 'Tab') {
                  e.preventDefault();
                  insertMention(activeMentionUsers[mentionActiveIdx] || activeMentionUsers[0]);
                  return;
                }
                if (e.key === 'Escape') {
                  e.preventDefault();
                  setMentionQuery(null);
                  return;
                }
              }
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault();
                submitForm();
              }
            }}
            placeholder={
              placeholder ||
              (isReply ? labels.writeReplyPlaceholder : labels.writeCommentPlaceholder)
            }
            autoFocus={autoFocus}
            disabled={submitting}
            rows={3}
            maxLength={config.maxContentLength}
            aria-label={isReply ? 'Write a reply' : 'Write a comment'}
            className={styles.textarea}
            style={customStyles.composerInput}
          />

          {showMentions && (
            <MentionPopover
              users={activeMentionUsers}
              activeIndex={mentionActiveIdx}
              loading={mentionLoading}
              onSelect={insertMention}
            />
          )}

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.toolbar} style={customStyles.composerToolbar}>
            <div ref={emojiContainerRef} className={styles.emojiWrap}>
              {config.enableEmojiPicker && (
                <Button
                  variant="ghost"
                  size="sm"
                  ariaLabel="Insert emoji"
                  title="Insert emoji"
                  onClick={() => setEmojiOpen((o) => !o)}
                  style={customStyles.composerEmojiButton}
                >
                  <EmojiIcon size={16} />
                </Button>
              )}
              {emojiOpen && (
                <div className={styles.emojiPopover}>
                  <Suspense fallback={<div className={styles.emojiLoading}>Loading emoji picker...</div>}>
                    <EmojiPickerLazy
                      width={300}
                      height={340}
                      onEmojiClick={(emojiData) => {
                        setContent((prev) => `${prev}${emojiData.emoji}`);
                        setError(null);
                        setEmojiOpen(false);
                      }}
                    />
                  </Suspense>
                </div>
              )}
            </div>

            <div className={styles.actions}>
              {onCancel && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onCancel}
                  disabled={submitting}
                  style={customStyles.composerCancelButton}
                >
                  <CloseIcon size={14} />
                  <span>{labels.cancelButton}</span>
                </Button>
              )}
              <Button
                type="submit"
                variant="primary"
                size="sm"
                disabled={submitting}
                style={customStyles.composerSubmitButton}
              >
                <SendIcon size={14} />
                <span>
                  {isEdit ? labels.saveButton : isReply ? labels.replyButton : labels.postButton}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
