import type { NestedCommentsConfig } from '../types/config.type';

/**
 * Default configuration values merged with user `config` inside `CommentProvider`.
 *
 * @example
 * ```ts
 * const myConfig = { ...defaultConfig, enableMentions: true, voteMode: 'updown' as const };
 * ```
 */
export const defaultConfig: Required<NestedCommentsConfig> = {
  enableNesting: true,
  maxDepth: Infinity,
  indentSize: 28,
  showAvatars: true,
  avatarShape: 'circle',
  showThreadLines: true,
  collapsible: true,
  defaultExpanded: true,
  enableReactions: true,
  quickReactions: ['👍', '❤️', '🔥', '🎉', '🚀', '👀'],
  enableEmojiPicker: true,
  softDeleteHandling: 'placeholder',
  composerPosition: 'top',
  showSortControl: true,
  sortBy: 'newest',
  minContentLength: 1,
  maxContentLength: 5000,
  autoFocusOnReply: true,
  enableMentions: false,
  linkifyUrls: true,
  enableBasicFormatting: false,
  showSearchControl: false,
  optimistic: false,
};
