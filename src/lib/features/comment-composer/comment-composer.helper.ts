import type { CommentLabels, NestedCommentsConfig } from '../../core/types/config.type';
import type { CommentValidationResult } from '../../core/types/validation.type';

export function validateCommentContent(
  rawContent: string,
  config: Required<NestedCommentsConfig>,
  labels: CommentLabels
): CommentValidationResult {
  const trimmed = rawContent.trim();
  if (trimmed.length < config.minContentLength) {
    return {
      valid: false,
      error:
        config.minContentLength <= 1
          ? labels.validationRequired
          : labels.validationMinLength(config.minContentLength),
    };
  }
  if (trimmed.length > config.maxContentLength) {
    return {
      valid: false,
      error: labels.validationMaxLength(config.maxContentLength),
    };
  }
  return { valid: true };
}
