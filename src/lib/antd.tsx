'use client';

import React, { CSSProperties } from 'react';
import type { CommentUIAdapter } from './types';

export interface AntdComponentsInput {
  Button?: React.ComponentType<any>;
  Input?: React.ComponentType<any> & { TextArea?: React.ComponentType<any> };
  Select?: React.ComponentType<any>;
  Avatar?: React.ComponentType<any>;
  Tag?: React.ComponentType<any>;
  Modal?: React.ComponentType<any>;
}

/**
 * CSS custom properties matching Ant Design 5 tokens for the zero-dep fallback/wrapper.
 */
export const antdThemeVars: CSSProperties = {
  '--drc-accent': '#1677ff',
  '--drc-accent-soft': 'rgba(22, 119, 255, 0.1)',
  '--drc-border': '#d9d9d9',
  '--drc-radius': '6px',
} as CSSProperties;

/**
 * Creates a CommentUIAdapter backed by Ant Design components (`import { Button, Input, Select, Avatar, Tag, Modal } from 'antd'`).
 */
export function createAntdAdapter(antd: AntdComponentsInput): CommentUIAdapter {
  const AntButton = antd.Button;
  const AntInput = antd.Input;
  const AntTextArea = antd.Input?.TextArea;
  const AntSelect = antd.Select;
  const AntAvatar = antd.Avatar;
  const AntTag = antd.Tag;
  const AntModal = antd.Modal;

  return {
    name: 'antd',
    Button: AntButton
      ? ({ children, onClick, disabled, type = 'button', variant = 'ghost', size = 'sm', title, ariaLabel, className, style }) => (
          <AntButton
            htmlType={type}
            onClick={onClick}
            disabled={disabled}
            title={title}
            aria-label={ariaLabel}
            className={className}
            style={style}
            size={size === 'sm' ? 'small' : 'middle'}
            type={variant === 'primary' || variant === 'danger' ? 'primary' : variant === 'secondary' ? 'default' : 'text'}
            danger={variant === 'danger'}
          >
            {children}
          </AntButton>
        )
      : undefined,
    Textarea: AntTextArea
      ? ({ value, onChange, onKeyDown, placeholder, disabled, autoFocus, rows = 3, maxLength, ariaLabel, className, style }) => (
          <AntTextArea
            value={value}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            autoFocus={autoFocus}
            rows={rows}
            maxLength={maxLength}
            aria-label={ariaLabel}
            className={className}
            style={style}
          />
        )
      : undefined,
    Input: AntInput
      ? ({ value, onChange, placeholder, ariaLabel, className, style, startIcon }) => (
          <AntInput
            value={value}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
            placeholder={placeholder}
            aria-label={ariaLabel}
            className={className}
            style={style}
            prefix={startIcon}
            allowClear
          />
        )
      : undefined,
    Select: AntSelect
      ? ({ value, onChange, options, ariaLabel, className, style }) => (
          <AntSelect
            value={value}
            onChange={(val: string) => onChange(val)}
            options={options}
            aria-label={ariaLabel}
            className={className}
            style={{ minWidth: 140, ...style }}
            size="small"
          />
        )
      : undefined,
    Avatar: AntAvatar
      ? ({ src, name, initials, bgColor, shape = 'circle', size = 32, className, style }) => (
          <AntAvatar
            src={src || undefined}
            alt={name}
            shape={shape === 'circle' ? 'circle' : 'square'}
            size={size}
            className={className}
            style={{ backgroundColor: src ? undefined : bgColor, ...style }}
          >
            {initials}
          </AntAvatar>
        )
      : undefined,
    Chip: AntTag
      ? ({ label, onClick, active, className, style, title }) => (
          <AntTag
            color={active ? 'processing' : undefined}
            onClick={onClick}
            title={title}
            className={className}
            style={{ cursor: onClick ? 'pointer' : 'default', marginInlineEnd: 0, ...style }}
          >
            {label}
          </AntTag>
        )
      : undefined,
    Dialog: AntModal
      ? ({ open, title, description, confirmLabel, cancelLabel, onConfirm, onCancel }) => (
          <AntModal
            open={open}
            title={title}
            okText={confirmLabel}
            cancelText={cancelLabel}
            okButtonProps={{ danger: true }}
            onOk={onConfirm}
            onCancel={onCancel}
          >
            <p>{description}</p>
          </AntModal>
        )
      : undefined,
  };
}

export * from './headless';
