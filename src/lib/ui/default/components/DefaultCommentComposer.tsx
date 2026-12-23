'use client';

import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCommentContext } from '../../../context/CommentContext';
import type { CommentMentionUser } from '../../../types';
import { useUIAdapter } from '../UIAdapterContext';
import { CloseIcon, EmojiIcon, SendIcon } from '../icons';
import { DefaultCommentAvatar } from './DefaultCommentAvatar';
import { DefaultMentionPopover } from './DefaultMentionPopover';

const EmojiPickerLazy = lazy(() => import('emoji-picker-react'));
const EMPTY_MENTION_USERS: CommentMentionUser[] = [];

export interface DefaultCommentComposerProps {
  parentId?: string | null;
  initialValue?: string;
  isEdit?: boolean;
  isReply?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  onCancel?: () => void;
  onSuccess?: () => void;
  onSubmitOverride?: (content: string) => Promise<boolean> | boolean;
}

export const DefaultCommentComposer: React.FC<DefaultCommentComposerProps> = ({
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
    styles,
    classes,
    renderers,
    mentionUsers = EMPTY_MENTION_USERS,
    onSearchMentions,
    handleSubmitComment,
  } = useCommentContext();
  const { Button, Textarea } = useUIAdapter();

  const [submitting, setSubmitting] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState<string | null>(null);
  const [mentionStartIdx, setMentionStartIdx] = useState(-1);
  const [mentionResults, setMentionResults] = useState<CommentMentionUser[]>([]);
  const [mentionLoading, setMentionLoading] = useState(false);
  const [mentionActiveIdx, setMentionActiveIdx] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const emojiContainerRef = useRef<HTMLDivElement>(null);

  const schema = useMemo(
    () =>
      z.object({
        content: z
          .string()
          .trim()
          .min(
            config.minContentLength,
            config.minContentLength <= 1
              ? labels.validationRequired
              : labels.validationMinLength(config.minContentLength)
          )
          .max(config.maxContentLength, labels.validationMaxLength(config.maxContentLength)),
      }),
    [config.minContentLength, config.maxContentLength, labels]
  );

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<{ content: string }>({
    resolver: zodResolver(schema),
    defaultValues: { content: initialValue },
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const contentValue = watch('content') || '';

  useEffect(() => {
    if (!emojiOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (emojiContainerRef.current && !emojiContainerRef.current.contains(e.target as Node)) {
        setEmojiOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [emojiOpen]);

  useEffect(() => {
    if (!config.enableMentions || mentionQuery === null) {
      setMentionResults((prev) => (prev.length === 0 ? prev : EMPTY_MENTION_USERS));
      return;
    }

    let cancelled = false;
    const q = mentionQuery.toLowerCase();

    if (onSearchMentions) {
      setMentionLoading(true);
      Promise.resolve(onSearchMentions(mentionQuery))
        .then((res) => {
          if (!cancelled) {
            setMentionResults(res.slice(0, 6));
            setMentionActiveIdx(0);
          }
        })
        .catch(() => {
          if (!cancelled) setMentionResults([]);
        })
        .finally(() => {
          if (!cancelled) setMentionLoading(false);
        });
    } else {
      const filtered = mentionUsers
        .filter((u) => {
          const handle = (u.handle || u.name.replace(/\s+/g, '')).toLowerCase();
          return u.name.toLowerCase().includes(q) || handle.includes(q);
        })
        .slice(0, 6);
      setMentionResults(filtered);
      setMentionActiveIdx(0);
    }

    return () => {
      cancelled = true;
    };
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
    } else {
      setMentionQuery(null);
      setMentionStartIdx(-1);
    }
  };

  const insertMention = (user: CommentMentionUser) => {
    const handle = user.handle || user.name.toLowerCase().replace(/\s+/g, '');
    const before = contentValue.slice(0, Math.max(0, mentionStartIdx));
    const afterStart = mentionStartIdx + 1 + (mentionQuery?.length || 0);
    const after = contentValue.slice(afterStart);
    const next = `${before}@${handle} ${after}`;
    setValue('content', next, { shouldValidate: true, shouldDirty: true });
    setMentionQuery(null);
    setMentionStartIdx(-1);
    setTimeout(() => textareaRef.current?.focus(), 0);
  };

  const submitForm = handleSubmit(async ({ content }) => {
    setSubmitting(true);
    try {
      const ok = onSubmitOverride
        ? await onSubmitOverride(content)
        : await handleSubmitComment(content, parentId);
      if (ok !== false) {
        reset({ content: '' });
        setMentionQuery(null);
        onSuccess?.();
      }
    } finally {
      setSubmitting(false);
    }
  });

  const activeMentionUsers = config.enableMentions && mentionQuery !== null ? mentionResults : [];
  const showMentions =
    config.enableMentions && mentionQuery !== null && (mentionLoading || activeMentionUsers.length > 0);

  return (
    <form
      onSubmit={submitForm}
      className={`drc-composer${classes.composer ? ` ${classes.composer}` : ''}`}
      style={styles.composer}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        {!isEdit && currentUser && <DefaultCommentAvatar author={currentUser} size={32} />}
        <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <Textarea
                inputRef={textareaRef}
                value={field.value}
                onChange={(val) => {
                  field.onChange(val);
                  updateMentionTrigger(val, textareaRef.current?.selectionStart ?? val.length);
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
                maxLength={config.maxContentLength}
                ariaLabel={isReply ? 'Write a reply' : 'Write a comment'}
                style={styles.composerInput}
              />
            )}
          />

          {showMentions && (
            <DefaultMentionPopover
              users={activeMentionUsers}
              activeIndex={mentionActiveIdx}
              loading={mentionLoading}
              onSelect={insertMention}
            />
          )}

          {errors.content?.message && (
            <div className="drc-composer-error">{errors.content.message}</div>
          )}

          <div className="drc-composer-toolbar" style={styles.composerToolbar}>
            <div ref={emojiContainerRef} style={{ position: 'relative', display: 'inline-flex' }}>
              {config.enableEmojiPicker && (
                <Button
                  variant="ghost"
                  size="sm"
                  ariaLabel="Insert emoji"
                  title="Insert emoji"
                  onClick={() => setEmojiOpen((o) => !o)}
                  style={styles.composerEmojiButton}
                >
                  <EmojiIcon size={16} />
                </Button>
              )}
              {emojiOpen && (
                <div className="drc-popover" style={{ top: '100%', left: 0, padding: 6 }}>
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
                        setValue('content', `${contentValue}${emojiData.emoji}`, {
                          shouldValidate: true,
                        });
                        setEmojiOpen(false);
                      }}
                    />
                  </Suspense>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {onCancel && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onCancel}
                  disabled={submitting}
                  style={styles.composerCancelButton}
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
                style={styles.composerSubmitButton}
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
