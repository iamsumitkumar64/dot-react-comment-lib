'use client';

import React from 'react';
import { useCommentContext } from '../../../context/CommentContext';
import type { CommentAuthor, NormalizedComment } from '../../../types';
import { getInitials, stringToColor } from '../../../utils/avatarUtils';
import { useUIAdapter } from '../UIAdapterContext';

export interface DefaultCommentAvatarProps {
  author: CommentAuthor;
  comment?: NormalizedComment<unknown>;
  size?: number;
}

export const DefaultCommentAvatar: React.FC<DefaultCommentAvatarProps> = ({
  author,
  comment,
  size = 34,
}) => {
  const { config, renderers, styles, classes } = useCommentContext();
  const { Avatar } = useUIAdapter();

  if (!config.showAvatars) return null;

  if (renderers.avatar && comment) {
    return <>{renderers.avatar(author, comment)}</>;
  }

  return (
    <Avatar
      src={author.avatarUrl}
      name={author.name}
      initials={getInitials(author.name)}
      bgColor={stringToColor(author.name)}
      shape={config.avatarShape}
      size={size}
      className={classes.avatar}
      style={styles.avatar}
    />
  );
};
