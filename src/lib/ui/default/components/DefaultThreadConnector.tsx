'use client';

import React from 'react';
import { useCommentContext } from '../../../context/CommentContext';

export interface DefaultThreadConnectorProps {
  onClick?: () => void;
  title?: string;
}

export const DefaultThreadConnector: React.FC<DefaultThreadConnectorProps> = ({
  onClick,
  title = 'Toggle thread',
}) => {
  const { config, styles, classes } = useCommentContext();

  if (!config.showThreadLines) return null;

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      title={title}
      aria-label={title}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`drc-thread-line${classes.threadLine ? ` ${classes.threadLine}` : ''}`}
      style={styles.threadLine}
    />
  );
};
