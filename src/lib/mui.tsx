'use client';

import React from 'react';
import MuiAvatar from '@mui/material/Avatar';
import MuiButton from '@mui/material/Button';
import MuiChip from '@mui/material/Chip';
import MuiDialog from '@mui/material/Dialog';
import MuiDialogActions from '@mui/material/DialogActions';
import MuiDialogContent from '@mui/material/DialogContent';
import MuiDialogContentText from '@mui/material/DialogContentText';
import MuiDialogTitle from '@mui/material/DialogTitle';
import MuiMenuItem from '@mui/material/MenuItem';
import MuiSelect from '@mui/material/Select';
import MuiTextField from '@mui/material/TextField';
import type { SxProps, Theme } from '@mui/material/styles';
import type {
  CommentCustomStyles,
  CommentUIAdapter,
  NestedCommentsProps,
} from './types';

export type MuiCommentCustomStyles = {
  [K in keyof CommentCustomStyles]?: SxProps<Theme>;
};

export interface MuiNestedCommentsProps<T = Record<string, unknown>>
  extends Omit<NestedCommentsProps<T>, 'styles'> {
  styles?: MuiCommentCustomStyles;
  sx?: SxProps<Theme>;
}

// Re-export MUI-native NestedComments and subcomponents for 100% backward compatibility
export { NestedComments, NestedComments as MuiNestedComments } from './components/NestedComments';
export { CommentList } from './components/CommentList';
export { CommentItem } from './components/CommentItem';
export type { CommentItemProps } from './components/CommentItem';
export { CommentComposer } from './components/CommentComposer';
export type { CommentComposerProps } from './components/CommentComposer';
export { CommentAvatar } from './components/CommentAvatar';
export type { CommentAvatarProps } from './components/CommentAvatar';
export { CommentActions } from './components/CommentActions';
export type { CommentActionsProps } from './components/CommentActions';
export { EmojiReactionPicker } from './components/EmojiReactionPicker';
export type { EmojiReactionPickerProps } from './components/EmojiReactionPicker';
export { ThreadConnector } from './components/ThreadConnector';
export type { ThreadConnectorProps } from './components/ThreadConnector';
export { MentionPopover } from './components/MentionPopover';
export type { MentionPopoverProps } from './components/MentionPopover';
export { formatCommentContent } from './utils/formatCommentContent';
export type { FormatCommentContentOptions } from './utils/formatCommentContent';

export * from './headless';

/**
 * Creates a CommentUIAdapter backed by Material UI primitives so you can also
 * pass `uiAdapter={createMuiAdapter()}` to the universal `<NestedComments />`.
 */
export function createMuiAdapter(): CommentUIAdapter {
  return {
    name: 'mui',
    Button: ({ children, onClick, disabled, type = 'button', variant = 'ghost', size = 'sm', title, ariaLabel, className, style }) => (
      <MuiButton
        type={type}
        onClick={onClick}
        disabled={disabled}
        title={title}
        aria-label={ariaLabel}
        className={className}
        style={style}
        size={size === 'sm' ? 'small' : 'medium'}
        variant={variant === 'primary' || variant === 'danger' ? 'contained' : variant === 'secondary' ? 'outlined' : 'text'}
        color={variant === 'danger' ? 'error' : 'primary'}
        sx={{ textTransform: 'none', minWidth: 'auto' }}
      >
        {children}
      </MuiButton>
    ),
    Textarea: ({ value, onChange, onKeyDown, placeholder, disabled, autoFocus, rows = 3, ariaLabel, className, style, inputRef }) => (
      <MuiTextField
        multiline
        fullWidth
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown as any}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        inputRef={inputRef}
        className={className}
        style={style}
        slotProps={{ htmlInput: { 'aria-label': ariaLabel } }}
        size="small"
      />
    ),
    Input: ({ value, onChange, placeholder, ariaLabel, className, style }) => (
      <MuiTextField
        size="small"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={className}
        style={style}
        slotProps={{ htmlInput: { 'aria-label': ariaLabel } }}
      />
    ),
    Select: ({ value, onChange, options, ariaLabel, className, style }) => (
      <MuiSelect
        size="small"
        value={value}
        onChange={(e) => onChange(String(e.target.value))}
        className={className}
        style={style}
        inputProps={{ 'aria-label': ariaLabel }}
      >
        {options.map((opt) => (
          <MuiMenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MuiMenuItem>
        ))}
      </MuiSelect>
    ),
    Avatar: ({ src, name, initials, bgColor, shape = 'circle', size = 32, className, style }) => (
      <MuiAvatar
        src={src || undefined}
        alt={name}
        variant={shape === 'circle' ? 'circular' : shape === 'rounded' ? 'rounded' : 'square'}
        className={className}
        style={style}
        sx={{ width: size, height: size, bgcolor: src ? 'transparent' : bgColor, fontSize: size * 0.4 }}
      >
        {initials}
      </MuiAvatar>
    ),
    Chip: ({ label, onClick, active, className, style, title }) => (
      <MuiChip
        size="small"
        label={label}
        onClick={onClick}
        title={title}
        className={className}
        style={style}
        color={active ? 'primary' : 'default'}
        variant={active ? 'filled' : 'outlined'}
      />
    ),
    Dialog: ({ open, title, description, confirmLabel, cancelLabel, onConfirm, onCancel }) => (
      <MuiDialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
        <MuiDialogTitle>{title}</MuiDialogTitle>
        <MuiDialogContent>
          <MuiDialogContentText>{description}</MuiDialogContentText>
        </MuiDialogContent>
        <MuiDialogActions>
          <MuiButton onClick={onCancel}>{cancelLabel}</MuiButton>
          <MuiButton onClick={onConfirm} color="error" variant="contained">
            {confirmLabel}
          </MuiButton>
        </MuiDialogActions>
      </MuiDialog>
    ),
  };
}
