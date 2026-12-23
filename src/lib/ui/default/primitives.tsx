'use client';

import React, { useEffect, useRef, useState } from 'react';
import type {
  AdapterAvatarProps,
  AdapterButtonProps,
  AdapterChipProps,
  AdapterDialogProps,
  AdapterInputProps,
  AdapterSelectProps,
  AdapterTextareaProps,
  CommentUIAdapter,
} from '../../types';

export const DefaultButton: React.FC<AdapterButtonProps> = ({
  children,
  onClick,
  disabled,
  type = 'button',
  variant = 'ghost',
  size = 'sm',
  title,
  ariaLabel,
  className,
  style,
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    title={title}
    aria-label={ariaLabel}
    style={style}
    className={`drc-btn drc-btn-${variant} drc-btn-${size}${className ? ` ${className}` : ''}`}
  >
    {children}
  </button>
);

export const DefaultTextarea: React.FC<AdapterTextareaProps> = ({
  value,
  onChange,
  onKeyDown,
  placeholder,
  disabled,
  autoFocus,
  rows = 3,
  maxLength,
  ariaLabel,
  className,
  style,
  inputRef,
}) => (
  <textarea
    ref={inputRef}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    onKeyDown={onKeyDown}
    placeholder={placeholder}
    disabled={disabled}
    autoFocus={autoFocus}
    rows={rows}
    maxLength={maxLength}
    aria-label={ariaLabel}
    style={style}
    className={`drc-textarea${className ? ` ${className}` : ''}`}
  />
);

export const DefaultInput: React.FC<AdapterInputProps> = ({
  value,
  onChange,
  placeholder,
  ariaLabel,
  className,
  style,
  startIcon,
  endAdornment,
}) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', position: 'relative', ...style }}>
    {startIcon && (
      <span
        style={{
          position: 'absolute',
          left: 9,
          display: 'inline-flex',
          color: 'var(--drc-text-muted)',
          pointerEvents: 'none',
        }}
      >
        {startIcon}
      </span>
    )}
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      style={{
        paddingLeft: startIcon ? 30 : 10,
        paddingRight: endAdornment ? 28 : 10,
        width: '100%',
      }}
      className={`drc-input${className ? ` ${className}` : ''}`}
    />
    {endAdornment && (
      <span style={{ position: 'absolute', right: 6, display: 'inline-flex' }}>{endAdornment}</span>
    )}
  </div>
);

export const DefaultSelect: React.FC<AdapterSelectProps> = ({
  value,
  onChange,
  options,
  ariaLabel,
  className,
  style,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={`drc-select-wrap${className ? ` ${className}` : ''}`} style={style}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="drc-select-trigger"
      >
        <span>{selected?.label}</span>
        <svg
          width={13}
          height={13}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined, transition: 'transform 150ms' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="drc-select-menu" role="listbox" aria-label={ariaLabel}>
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`drc-select-option${isSelected ? ' drc-select-option-active' : ''}`}
              >
                <span>{opt.label}</span>
                {isSelected && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const DefaultAvatar: React.FC<AdapterAvatarProps> = ({
  src,
  name,
  initials,
  bgColor,
  shape = 'circle',
  size = 32,
  className,
  style,
}) => {
  const radius = shape === 'circle' ? '9999px' : shape === 'rounded' ? '8px' : '2px';
  return (
    <span
      className={`drc-avatar${className ? ` ${className}` : ''}`}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: src ? 'transparent' : bgColor,
        ...style,
      }}
    >
      {src ? <img src={src} alt={name} /> : initials}
    </span>
  );
};

export const DefaultChip: React.FC<AdapterChipProps> = ({
  label,
  onClick,
  active,
  className,
  style,
  title,
}) => {
  const Tag = onClick ? 'button' : 'span';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      title={title}
      style={style}
      className={`drc-chip${active ? ' drc-chip-active' : ''}${className ? ` ${className}` : ''}`}
    >
      {label}
    </Tag>
  );
};

export const DefaultDialog: React.FC<AdapterDialogProps> = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;
  return (
    <div className="drc-dialog-backdrop" role="dialog" aria-modal="true" onClick={onCancel}>
      <div className="drc-dialog" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700 }}>{title}</h3>
        <p style={{ margin: '0 0 16px', fontSize: '0.875rem', color: 'var(--drc-text-muted)' }}>
          {description}
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <DefaultButton variant="secondary" size="sm" onClick={onCancel}>
            {cancelLabel}
          </DefaultButton>
          <DefaultButton variant="danger" size="sm" onClick={onConfirm}>
            {confirmLabel}
          </DefaultButton>
        </div>
      </div>
    </div>
  );
};

export const defaultUIAdapter: Required<CommentUIAdapter> = {
  name: 'default',
  Button: DefaultButton,
  Textarea: DefaultTextarea,
  Input: DefaultInput,
  Select: DefaultSelect,
  Avatar: DefaultAvatar,
  Chip: DefaultChip,
  Dialog: DefaultDialog,
};

export function resolveUIAdapter(adapter?: CommentUIAdapter): Required<CommentUIAdapter> {
  if (!adapter) return defaultUIAdapter;
  return {
    name: adapter.name,
    Button: adapter.Button ?? DefaultButton,
    Textarea: adapter.Textarea ?? DefaultTextarea,
    Input: adapter.Input ?? DefaultInput,
    Select: adapter.Select ?? DefaultSelect,
    Avatar: adapter.Avatar ?? DefaultAvatar,
    Chip: adapter.Chip ?? DefaultChip,
    Dialog: adapter.Dialog ?? DefaultDialog,
  };
}
