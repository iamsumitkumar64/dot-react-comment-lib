'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { CommentMentionUser } from '../types';
import { CommentToken, parseCommentTokens } from './parseCommentTokens';

export interface FormatCommentContentOptions {
  linkifyUrls?: boolean;
  enableBasicFormatting?: boolean;
  enableMentions?: boolean;
  mentionUsers?: CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
}

/**
 * Safely renders comment text with optional URL linkification, `@mention` highlighting,
 * and lightweight inline formatting (`**bold**`, `*italic*`, `` `code` ``) for MUI.
 */
export function formatCommentContent(
  text: string,
  options: FormatCommentContentOptions = {}
): React.ReactNode {
  if (!text) return text;
  const tokens = parseCommentTokens(text, options);
  if (tokens.length === 0) return text;
  return renderMuiTokens(tokens, 'root', options.onMentionClick);
}

function renderMuiTokens(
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
          <Link
            key={key}
            href={token.value}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ wordBreak: 'break-all' }}
          >
            {token.value}
          </Link>
        );
      case 'bold':
        return <strong key={key}>{renderMuiTokens(token.children, key, onMentionClick)}</strong>;
      case 'italic':
        return <em key={key}>{renderMuiTokens(token.children, key, onMentionClick)}</em>;
      case 'code':
        return (
          <Box
            key={key}
            component="code"
            sx={{
              px: 0.6,
              py: 0.15,
              borderRadius: 1,
              bgcolor: 'action.hover',
              fontFamily: 'monospace',
              fontSize: '0.85em',
            }}
          >
            {token.value}
          </Box>
        );
      case 'mention':
        return (
          <Box
            key={key}
            component="span"
            onClick={
              onMentionClick
                ? (e: React.MouseEvent) => {
                    e.stopPropagation();
                    onMentionClick(token.user || token.handle);
                  }
                : undefined
            }
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              cursor: onMentionClick ? 'pointer' : 'default',
              '&:hover': onMentionClick ? { textDecoration: 'underline' } : undefined,
            }}
          >
            {token.raw}
          </Box>
        );
    }
  });
}
