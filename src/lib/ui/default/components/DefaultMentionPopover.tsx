'use client';

import React from 'react';
import type { CommentMentionUser } from '../../../types';
import { getInitials, stringToColor } from '../../../utils/avatarUtils';
import { useUIAdapter } from '../UIAdapterContext';

export interface DefaultMentionPopoverProps {
  users: CommentMentionUser[];
  activeIndex: number;
  loading?: boolean;
  onSelect: (user: CommentMentionUser) => void;
}

export const DefaultMentionPopover: React.FC<DefaultMentionPopoverProps> = ({
  users,
  activeIndex,
  loading = false,
  onSelect,
}) => {
  const { Avatar } = useUIAdapter();

  if (!loading && users.length === 0) return null;

  return (
    <div className="drc-popover" role="listbox" aria-label="Mention suggestions" style={{ minWidth: 230 }}>
      {loading ? (
        <div style={{ padding: '8px 10px', fontSize: '0.78rem', color: 'var(--drc-text-muted)' }}>
          Searching users...
        </div>
      ) : (
        users.map((user, idx) => {
          const handle = user.handle || user.name.toLowerCase().replace(/\s+/g, '');
          const isActive = idx === activeIndex;
          return (
            <button
              key={user.id}
              type="button"
              role="option"
              aria-selected={isActive}
              onMouseDown={(e) => {
                e.preventDefault();
                onSelect(user);
              }}
              className={`drc-mention-item${isActive ? ' drc-mention-item-active' : ''}`}
            >
              <Avatar
                src={user.avatarUrl}
                name={user.name}
                initials={getInitials(user.name)}
                bgColor={stringToColor(user.name)}
                size={24}
                shape="circle"
              />
              <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span style={{ fontWeight: 600, fontSize: '0.8125rem' }}>{user.name}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--drc-text-muted)' }}>
                  @{handle}
                  {user.role ? ` · ${user.role}` : ''}
                </span>
              </span>
            </button>
          );
        })
      )}
    </div>
  );
};
