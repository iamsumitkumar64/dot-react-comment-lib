import React from 'react';
import type { CommentMentionUser } from '../types/comment.type';
import { parseCommentTokens } from './parse-tokens.helper';
import type { CommentToken, ParseCommentTokensOptions } from './parse-tokens.type';

export interface RenderTokensOptions extends ParseCommentTokensOptions {
  onMentionClick?: (user: CommentMentionUser | string) => void;
  linkClassName?: string;
  mentionClassName?: string;
  codeClassName?: string;
}

function renderToken(
  token: CommentToken,
  key: string | number,
  options: RenderTokensOptions
): React.ReactNode {
  switch (token.type) {
    case 'text':
      return token.value;
    case 'url':
      return (
        <a
          key={key}
          href={token.value}
          target="_blank"
          rel="noopener noreferrer"
          className={options.linkClassName}
        >
          {token.value}
        </a>
      );
    case 'bold':
      return (
        <strong key={key}>
          {token.children.map((child, idx) => renderToken(child, `${key}-b-${idx}`, options))}
        </strong>
      );
    case 'italic':
      return (
        <em key={key}>
          {token.children.map((child, idx) => renderToken(child, `${key}-i-${idx}`, options))}
        </em>
      );
    case 'code':
      return (
        <code key={key} className={options.codeClassName}>
          {token.value}
        </code>
      );
    case 'mention':
      return (
        <button
          key={key}
          type="button"
          onClick={() => options.onMentionClick?.(token.user || token.handle)}
          className={options.mentionClassName}
        >
          {token.raw}
        </button>
      );
    default:
      return null;
  }
}

/**
 * Parses a comment string and renders React nodes with XSS-safe external links,
 * `**bold**` / `*italic*` / `` `code` `` formatting, and clickable `@mention` buttons.
 *
 * @param text - Raw comment text to tokenize and render.
 * @param options - Formatting flags, `mentionUsers`, `onMentionClick`, and CSS class names.
 * @returns React nodes representing the formatted comment body.
 * @example
 * ```tsx
 * renderCommentTokens('Hi @priya, check https://react.dev and `code`', {
 *   enableMentions: true,
 *   enableBasicFormatting: true,
 *   linkifyUrls: true,
 *   onMentionClick: (user) => console.log(user),
 * });
 * ```
 */
export function renderCommentTokens(
  text: string,
  options: RenderTokensOptions = {}
): React.ReactNode {
  const tokens = parseCommentTokens(text, options);
  return tokens.map((token, idx) => renderToken(token, idx, options));
}
