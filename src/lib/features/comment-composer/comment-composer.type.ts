export interface CommentComposerProps {
  parentId?: string | null;
  initialValue?: string;
  isEdit?: boolean;
  isReply?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  onCancel?: () => void;
  onSuccess?: () => void;
  onSubmitOverride?: (content: string) => Promise<boolean> | boolean;
}
