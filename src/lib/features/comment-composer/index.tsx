'use client';

import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '../../components/button';
import {
  CloseIcon,
  EmojiIcon,
  FileIcon,
  PaperclipIcon,
  SendIcon,
} from '../../components/icons/icons';
import { useCommentContext } from '../../core/context/comment-context';
import type { CommentAttachment, CommentMentionUser } from '../../core/types/comment.type';
import { CommentAvatar } from '../comment-avatar';
import { validateCommentContent } from './comment-composer.helper';
import styles from './comment-composer.module.css';
import type { CommentComposerProps } from './comment-composer.type';
import { MentionPopover } from './mention-popover';

const EmojiPickerLazy = lazy(() => import('emoji-picker-react'));
const EMPTY_MENTION_USERS: CommentMentionUser[] = [];

function getDraftStorageKey(draftKey: string, parentId: string | null): string {
  return `drc-draft:${draftKey}:${parentId ?? 'root'}`;
}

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
    onUploadAttachment,
    handleSubmitComment,
  } = useCommentContext();

  const [content, setContent] = useState(initialValue);
  const [attachments, setAttachments] = useState<CommentAttachment[]>([]);
  const [uploading, setUploading] = useState(false);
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  const storageKey = getDraftStorageKey(config.draftKey, parentId);

  useEffect(() => {
    if (!config.persistDrafts || isEdit || initialValue) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setContent(saved);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, [config.persistDrafts, isEdit, initialValue, storageKey]);

  const updateDraft = (nextValue: string) => {
    if (!config.persistDrafts || isEdit) return;
    try {
      if (nextValue.trim()) {
        window.localStorage.setItem(storageKey, nextValue);
      } else {
        window.localStorage.removeItem(storageKey);
      }
    } catch {
      // Ignore storage access errors
    }
  };

  const clearDraft = () => {
    if (!config.persistDrafts || isEdit) return;
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage access errors
    }
  };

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
          onSubmit: async (text, nextAttachments) => {
            const ok = onSubmitOverride
              ? await onSubmitOverride(text)
              : await handleSubmitComment(text, parentId, nextAttachments);
            if (ok !== false) {
              clearDraft();
              onSuccess?.();
            }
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
    updateDraft(next);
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

  const handleFilesSelected = async (files: FileList | File[] | null) => {
    if (!files || !config.enableAttachments || isEdit) return;
    const remaining = Math.max(0, config.maxAttachments - attachments.length);
    const batch = Array.from(files).slice(0, remaining);
    if (batch.length === 0) return;

    setUploading(true);
    try {
      const uploaded: CommentAttachment[] = [];
      for (const file of batch) {
        if (onUploadAttachment) {
          uploaded.push(await onUploadAttachment(file));
        } else {
          const isImage = file.type.startsWith('image/');
          uploaded.push({
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            url: URL.createObjectURL(file),
            name: file.name,
            mimeType: file.type,
            size: file.size,
            type: isImage ? 'image' : 'file',
          });
        }
      }
      setAttachments((prev) => [...prev, ...uploaded]);
    } catch {
      setError('Failed to attach file.');
    } finally {
      setUploading(false);
    }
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
        : await handleSubmitComment(trimmed, parentId, attachments);
      if (ok !== false) {
        setContent('');
        setAttachments([]);
        setMentionQuery(null);
        clearDraft();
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
      onDragOver={(e) => {
        if (config.enableAttachments && !isEdit) e.preventDefault();
      }}
      onDrop={(e) => {
        if (config.enableAttachments && !isEdit && e.dataTransfer.files?.length) {
          e.preventDefault();
          handleFilesSelected(e.dataTransfer.files);
        }
      }}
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
              updateDraft(val);
              if (error) setError(null);
              updateMentionTrigger(val, e.target.selectionStart ?? val.length);
            }}
            onPaste={(e) => {
              if (config.enableAttachments && !isEdit && e.clipboardData.files?.length) {
                handleFilesSelected(e.clipboardData.files);
              }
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

          {attachments.length > 0 && (
            <div className={styles.attachmentsRow}>
              {attachments.map((att) => (
                <div key={att.id} className={styles.attachmentChip}>
                  {att.type === 'image' ? (
                    <img src={att.url} alt={att.name} className={styles.attachmentThumb} />
                  ) : (
                    <FileIcon size={14} />
                  )}
                  <span className={styles.attachmentName}>{att.name}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${att.name}`}
                    onClick={() =>
                      setAttachments((prev) => prev.filter((item) => item.id !== att.id))
                    }
                    className={styles.attachmentRemove}
                  >
                    <CloseIcon size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.toolbar} style={customStyles.composerToolbar}>
            <div className={styles.toolbarLeft}>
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
                    <Suspense
                      fallback={<div className={styles.emojiLoading}>Loading emoji picker...</div>}
                    >
                      <EmojiPickerLazy
                        width={300}
                        height={340}
                        onEmojiClick={(emojiData) => {
                          setContent((prev) => {
                            const next = `${prev}${emojiData.emoji}`;
                            updateDraft(next);
                            return next;
                          });
                          setError(null);
                          setEmojiOpen(false);
                        }}
                      />
                    </Suspense>
                  </div>
                )}
              </div>

              {config.enableAttachments && !isEdit && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={config.acceptedFileTypes}
                    className={styles.hiddenInput}
                    onChange={(e) => {
                      handleFilesSelected(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    ariaLabel={labels.attachFileAction}
                    title={labels.attachFileAction}
                    disabled={uploading || attachments.length >= config.maxAttachments}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <PaperclipIcon size={15} />
                    {uploading && <span>{labels.uploadingAttachment}</span>}
                  </Button>
                </>
              )}

              {renderers.composerToolbarExtra?.({ parentId, isEdit })}
            </div>

            <div className={styles.actions}>
              {config.showCharacterCount && (
                <span className={styles.charCount}>
                  {content.length} / {config.maxContentLength}
                </span>
              )}
              {onCancel && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    clearDraft();
                    onCancel();
                  }}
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
                disabled={submitting || uploading}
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
