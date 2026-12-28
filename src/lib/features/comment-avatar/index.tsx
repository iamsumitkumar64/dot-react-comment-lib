'use client';

import React from 'react';
import { useCommentContext } from '../../core/context/comment-context';
import { getInitials, stringToColor } from '../../core/formatting/avatar.helper';
import styles from './comment-avatar.module.css';
import type { CommentAvatarProps } from './comment-avatar.type';

export function CommentAvatar<T = unknown>({
  author,
  comment,
  size = 32,
}: CommentAvatarProps<T>) {
  const { config, renderers, styles: customStyles, classes } = useCommentContext<T>();

  if (!config.showAvatars) return null;

  if (renderers.avatar && comment) {
    return <>{renderers.avatar(author, comment)}</>;
  }

  const initials = getInitials(author.name);
  const bgColor = stringToColor(author.name || author.id);
  const shapeClass = styles[config.avatarShape] ?? styles.circle;

  return (
    <span
      className={[styles.avatar, shapeClass, classes.avatar].filter(Boolean).join(' ')}
      style={{
        width: size,
        height: size,
        backgroundColor: author.avatarUrl ? 'transparent' : bgColor,
        ...customStyles.avatar,
      }}
    >
      {author.avatarUrl ? (
        <img src={author.avatarUrl} alt={author.name} className={styles.avatarImage} />
      ) : (
        initials
      )}
    </span>
  );
}
