'use client';

import React from 'react';
import type { CommentMentionUser } from '../../types';
import {
  CommentToken,
  parseCommentTokens,
  ParseCommentTokensOptions,
} from '../../utils/parseCommentTokens';

export function renderUniversalTokens(
  text: string,
  options: ParseCommentTokensOptions & {
    onMentionClick?: (user: CommentMentionUser | string) => void;
  } = {}
): React.ReactNode {
  if (!text) return text;
  const tokens = parseCommentTokens(text, options);
  if (tokens.length === 0) return text;
  return renderNodeList(tokens, 'u', options.onMentionClick);
}

function renderNodeList(
  tokens: CommentToken[],
  keyPrefix: string,
  onMentionClick?: (user: CommentMentionUser | string) => void
): React.ReactNode {
  return tokens.map((token, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (token.type) {
      case 'text':
        return <React.Fragment key={key}>{token.value}</React.Fragment>;
      case 'url':
        return (
          <a
            key={key}
            href={token.value}
            target="_blank"
            rel="noopener noreferrer"
            className="drc-link"
          >
            {token.value}
          </a>
        );
      case 'bold':
        return <strong key={key}>{renderNodeList(token.children, key, onMentionClick)}</strong>;
      case 'italic':
        return <em key={key}>{renderNodeList(token.children, key, onMentionClick)}</em>;
      case 'code':
        return (
          <code key={key} className="drc-inline-code">
            {token.value}
          </code>
        );
      case 'mention':
        return (
          <span
            key={key}
            className={`drc-mention${onMentionClick ? ' drc-mention-clickable' : ''}`}
            onClick={
              onMentionClick
                ? (e) => {
                    e.stopPropagation();
                    onMentionClick(token.user || token.handle);
                  }
                : undefined
            }
          >
            {token.raw}
          </span>
        );
    }
  });
}
