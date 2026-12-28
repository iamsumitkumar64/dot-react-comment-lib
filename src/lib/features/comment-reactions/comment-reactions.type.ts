import type { NormalizedComment } from '../../core/types/comment.type';

export interface EmojiReactionPickerProps<T = unknown> {
  comment: NormalizedComment<T>;
  canReact: boolean;
}
