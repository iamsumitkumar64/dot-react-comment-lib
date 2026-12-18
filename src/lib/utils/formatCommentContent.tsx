'use client';

import React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import { CommentMentionUser } from '../types';

export interface FormatCommentContentOptions {
  linkifyUrls?: boolean;
  enableBasicFormatting?: boolean;
  enableMentions?: boolean;
  mentionUsers?: CommentMentionUser[];
  onMentionClick?: (user: CommentMentionUser | string) => void;
}

const URL_REGEX = /(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;
const MENTION_REGEX = /(^|\s)(@[a-zA-Z0-9_.-]+)/g;
const INLINE_FORMAT_REGEX = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;

/**
 * Safely renders comment text with optional URL linkification, `@mention` highlighting,
 * and lightweight inline formatting (`**bold**`, `*italic*`, `` `code` ``).
 */
export function formatCommentContent(
  text: string,
  options: FormatCommentContentOptions = {}
): React.ReactNode {
  const {
    linkifyUrls = true,
    enableBasicFormatting = false,
    enableMentions = false,
    mentionUsers = [],
    onMentionClick,
  } = options;

  if (!text) return text;
  if (!linkifyUrls && !enableBasicFormatting && !enableMentions) {
    return text;
  }

  // Split by URLs first so URLs are never mangled by formatting/mention regexes
  const urlSegments = linkifyUrls ? text.split(URL_REGEX) : [text];

  return urlSegments.map((segment, urlIdx) => {
    if (linkifyUrls && /^https?:\/\//.test(segment)) {
      return (
        <Link
          key={`url-${urlIdx}`}
          href={segment}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{ wordBreak: 'break-all' }}
        >
          {segment}
        </Link>
      );
    }

    return renderMentionsAndFormatting(segment, `seg-${urlIdx}`, {
      enableBasicFormatting,
      enableMentions,
      mentionUsers,
      onMentionClick,
    });
  });
}

function renderMentionsAndFormatting(
  text: string,
  keyPrefix: string,
  options: Omit<FormatCommentContentOptions, 'linkifyUrls'>
): React.ReactNode {
  const { enableBasicFormatting, enableMentions, mentionUsers = [], onMentionClick } = options;

  if (enableBasicFormatting) {
    const parts = text.split(INLINE_FORMAT_REGEX);
    return parts.map((part, idx) => {
      const k = `${keyPrefix}-fmt-${idx}`;
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={k}>
            {renderMentionsOnly(part.slice(2, -2), k, enableMentions, mentionUsers, onMentionClick)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={k}>
            {renderMentionsOnly(part.slice(1, -1), k, enableMentions, mentionUsers, onMentionClick)}
          </em>
        );
      }
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <Box
            key={k}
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
            {part.slice(1, -1)}
          </Box>
        );
      }
      return renderMentionsOnly(part, k, enableMentions, mentionUsers, onMentionClick);
    });
  }

  return renderMentionsOnly(text, keyPrefix, enableMentions, mentionUsers, onMentionClick);
}

function renderMentionsOnly(
  text: string,
  keyPrefix: string,
  enableMentions: boolean | undefined,
  mentionUsers: CommentMentionUser[],
  onMentionClick?: (user: CommentMentionUser | string) => void
): React.ReactNode {
  if (!enableMentions || !text) {
    return text;
  }

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  const regex = new RegExp(MENTION_REGEX.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const leadingSpace = match[1];
    const mentionToken = match[2];
    const matchStart = match.index + leadingSpace.length;

    if (matchStart > lastIndex) {
      nodes.push(text.slice(lastIndex, matchStart));
    }

    const handleOrName = mentionToken.slice(1).toLowerCase();
    const matchedUser = mentionUsers.find(
      (u) =>
        u.handle?.toLowerCase() === handleOrName ||
        u.name.toLowerCase().replace(/\s+/g, '') === handleOrName
    );

    nodes.push(
      <Box
        key={`${keyPrefix}-m-${matchStart}`}
        component="span"
        onClick={
          onMentionClick
            ? (e: React.MouseEvent) => {
                e.stopPropagation();
                onMentionClick(matchedUser || mentionToken.slice(1));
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
        {mentionToken}
      </Box>
    );

    lastIndex = matchStart + mentionToken.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : text;
}
