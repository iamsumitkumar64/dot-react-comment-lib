'use client';

import React from 'react';
import { CommentAvatar } from '../../comment-avatar';
import styles from './mention-popover.module.css';
import type { MentionPopoverProps } from './mention-popover.type';

export const MentionPopover: React.FC<MentionPopoverProps> = ({
  users,
  activeIndex,
  loading,
  onSelect,
}) => {
  return (
    <div className={styles.popover} role="listbox" aria-label="Mention suggestions">
      {loading && users.length === 0 ? (
        <div className={styles.empty}>Searching...</div>
      ) : users.length === 0 ? (
        <div className={styles.empty}>No matching users</div>
      ) : (
        users.map((user, idx) => {
          const handle = user.handle || user.name.toLowerCase().replace(/\s+/g, '');
          return (
            <button
              key={user.id}
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              onClick={() => onSelect(user)}
              className={[styles.item, idx === activeIndex ? styles.itemActive : '']
                .filter(Boolean)
                .join(' ')}
            >
              <CommentAvatar author={{ id: user.id, name: user.name, avatarUrl: user.avatarUrl }} size={24} />
              <div className={styles.meta}>
                <div className={styles.name}>{user.name}</div>
                <div className={styles.handle}>@{handle}</div>
              </div>
            </button>
          );
        })
      )}
    </div>
  );
};
