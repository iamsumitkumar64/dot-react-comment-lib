'use client';

import React from 'react';
import { useCommentContext } from '../../core/context/comment-context';
import styles from './thread-connector.module.css';
import type { ThreadConnectorProps } from './thread-connector.type';

export const ThreadConnector: React.FC<ThreadConnectorProps> = ({ onClick }) => {
  const { config, styles: customStyles, classes } = useCommentContext();

  if (!config.showThreadLines) return null;

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? 'Toggle thread' : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      className={[styles.line, onClick ? styles.lineInteractive : '', classes.threadLine]
        .filter(Boolean)
        .join(' ')}
      style={customStyles.threadLine}
    />
  );
};
