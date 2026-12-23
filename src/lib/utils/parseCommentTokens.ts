import type { CommentMentionUser } from '../types';

export type CommentToken =
  | { type: 'text'; value: string }
  | { type: 'url'; value: string }
  | { type: 'bold'; children: CommentToken[] }
  | { type: 'italic'; children: CommentToken[] }
  | { type: 'code'; value: string }
  | { type: 'mention'; raw: string; handle: string; user?: CommentMentionUser };

export interface ParseCommentTokensOptions {
  linkifyUrls?: boolean;
  enableBasicFormatting?: boolean;
  enableMentions?: boolean;
  mentionUsers?: CommentMentionUser[];
}

const URL_REGEX = /(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;
const MENTION_REGEX = /(^|\s)(@[a-zA-Z0-9_.-]+)/g;
const INLINE_FORMAT_REGEX = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;

/**
 * Pure framework-agnostic tokenizer for comment content.
 * Splits text into URLs, inline formatting (**bold**, *italic*, `code`), and @mentions.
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
      tokens.push({ type: 'url', value: segment });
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
