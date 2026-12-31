import type { CommentMentionUser } from '../types/comment.type';
import type { CommentToken, ParseCommentTokensOptions } from './parse-tokens.type';

const URL_REGEX = /(https?:\/\/[^\s<]+)/g;
const MENTION_REGEX = /(^|\s)(@[a-zA-Z0-9_.-]+)/g;
const INLINE_FORMAT_REGEX = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;

function trimUrlTrailingPunctuation(rawUrl: string): { url: string; trailing: string } {
  let url = rawUrl;
  let trailing = '';
  while (url.length > 0) {
    const last = url[url.length - 1];
    if (/[.,:;"'!?\]>]/.test(last)) {
      trailing = last + trailing;
      url = url.slice(0, -1);
    } else if (last === ')') {
      const openCount = (url.match(/\(/g) || []).length;
      const closeCount = (url.match(/\)/g) || []).length;
      if (closeCount > openCount) {
        trailing = last + trailing;
        url = url.slice(0, -1);
      } else {
        break;
      }
    } else {
      break;
    }
  }
  return { url, trailing };
}

function parseMentionTokens(
  text: string,
  enableMentions: boolean | undefined,
  mentionUsers: CommentMentionUser[]
): CommentToken[] {
  if (!enableMentions || !text) {
    return text ? [{ type: 'text', value: text }] : [];
  }

  const tokens: CommentToken[] = [];
  let lastIndex = 0;
  const regex = new RegExp(MENTION_REGEX.source, 'g');
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const leadingSpace = match[1];
    const mentionToken = match[2];
    const matchStart = match.index + leadingSpace.length;

    if (matchStart > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, matchStart) });
    }

    const handleOrName = mentionToken.slice(1).toLowerCase();
    const matchedUser = mentionUsers.find(
      (u) =>
        u.handle?.toLowerCase() === handleOrName ||
        u.name.toLowerCase().replace(/\s+/g, '') === handleOrName
    );

    tokens.push({
      type: 'mention',
      raw: mentionToken,
      handle: mentionToken.slice(1),
      user: matchedUser,
    });

    lastIndex = matchStart + mentionToken.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}

function parseFormattingTokens(
  text: string,
  options: Omit<ParseCommentTokensOptions, 'linkifyUrls'>
): CommentToken[] {
  const { enableBasicFormatting, enableMentions, mentionUsers = [] } = options;

  if (!enableBasicFormatting) {
    return parseMentionTokens(text, enableMentions, mentionUsers);
  }

  const tokens: CommentToken[] = [];
  const parts = text.split(INLINE_FORMAT_REGEX);

  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      tokens.push({
        type: 'bold',
        children: parseMentionTokens(part.slice(2, -2), enableMentions, mentionUsers),
      });
    } else if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      tokens.push({
        type: 'italic',
        children: parseMentionTokens(part.slice(1, -1), enableMentions, mentionUsers),
      });
    } else if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      tokens.push({ type: 'code', value: part.slice(1, -1) });
    } else {
      tokens.push(...parseMentionTokens(part, enableMentions, mentionUsers));
    }
  }

  return tokens;
}

/**
 * Tokenizes comment text into structured segments (`text`, `url`, `bold`, `italic`,
 * `code`, `mention`) for custom or headless rendering.
 *
 * @param text - Raw comment content string.
 * @param options - Options controlling URL linkification, inline formatting, and `@mentions`.
 * @returns Array of `CommentToken` objects.
 * @example
 * ```ts
 * const tokens = parseCommentTokens('Hello @priya! Check https://react.dev', {
 *   enableMentions: true,
 *   linkifyUrls: true,
 *   mentionUsers: [{ id: 'u2', name: 'Priya', handle: 'priya' }],
 * });
 * ```
 */
export function parseCommentTokens(
  text: string,
  options: ParseCommentTokensOptions = {}
): CommentToken[] {
  const {
    linkifyUrls = true,
    enableBasicFormatting = false,
    enableMentions = false,
    mentionUsers = [],
  } = options;

  if (!text) return [];
  if (!linkifyUrls && !enableBasicFormatting && !enableMentions) {
    return [{ type: 'text', value: text }];
  }

  const tokens: CommentToken[] = [];
  const urlSegments = linkifyUrls ? text.split(URL_REGEX) : [text];

  for (const segment of urlSegments) {
    if (!segment) continue;
    if (linkifyUrls && /^https?:\/\//.test(segment)) {
      const { url, trailing } = trimUrlTrailingPunctuation(segment);
      if (url) {
        tokens.push({ type: 'url', value: url });
      }
      if (trailing) {
        tokens.push(
          ...parseFormattingTokens(trailing, {
            enableBasicFormatting,
            enableMentions,
            mentionUsers,
          })
        );
      }
    } else {
      tokens.push(
        ...parseFormattingTokens(segment, {
          enableBasicFormatting,
          enableMentions,
          mentionUsers,
        })
      );
    }
  }

  return tokens;
}
