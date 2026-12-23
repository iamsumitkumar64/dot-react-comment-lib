'use client';

import React, { CSSProperties } from 'react';
import type { CommentUIAdapter } from './types';

export interface HeroUIComponentsInput {
  Button?: React.ComponentType<any>;
  Textarea?: React.ComponentType<any>;
  Input?: React.ComponentType<any>;
  Avatar?: React.ComponentType<any>;
  Chip?: React.ComponentType<any>;
}

/**
 * CSS custom properties matching HeroUI tokens for the zero-dep fallback/wrapper.
 */
export const herouiThemeVars: CSSProperties = {
  '--drc-accent': '#006fee',
  '--drc-accent-soft': 'rgba(0, 111, 238, 0.12)',
  '--drc-border': '#e4e4e7',
  '--drc-radius': '14px',
} as CSSProperties;

/**
 * Creates a CommentUIAdapter backed by HeroUI (`@heroui/react`) components.
 */
export function createHeroUIAdapter(heroui: HeroUIComponentsInput): CommentUIAdapter {
  const HeroButton = heroui.Button;
  const HeroTextarea = heroui.Textarea;
  const HeroInput = heroui.Input;
  const HeroAvatar = heroui.Avatar;
  const HeroChip = heroui.Chip;

  return {
    name: 'heroui',
    Button: HeroButton
      ? ({ children, onClick, disabled, type = 'button', variant = 'ghost', size = 'sm', title, ariaLabel, className, style }) => (
          <HeroButton
            type={type}
            onPress={onClick}
            onClick={onClick}
            isDisabled={disabled}
            title={title}
            aria-label={ariaLabel}
            className={className}
            style={style}
            size={size === 'sm' ? 'sm' : 'md'}
            color={variant === 'danger' ? 'danger' : variant === 'primary' ? 'primary' : 'default'}
            variant={variant === 'primary' || variant === 'danger' ? 'solid' : variant === 'secondary' ? 'bordered' : 'light'}
          >
            {children}
          </HeroButton>
        )
      : undefined,
    Textarea: HeroTextarea
      ? ({ value, onChange, onKeyDown, placeholder, disabled, autoFocus, rows = 3, ariaLabel, className, style }) => (
          <HeroTextarea
            value={value}
            onValueChange={onChange}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            isDisabled={disabled}
            autoFocus={autoFocus}
            minRows={rows}
            aria-label={ariaLabel}
            className={className}
            style={style}
            variant="bordered"
          />
        )
      : undefined,
    Input: HeroInput
      ? ({ value, onChange, placeholder, ariaLabel, className, style, startIcon }) => (
          <HeroInput
            size="sm"
            value={value}
            onValueChange={onChange}
            placeholder={placeholder}
            aria-label={ariaLabel}
            className={className}
            style={style}
            startContent={startIcon}
            variant="bordered"
          />
        )
      : undefined,
    Avatar: HeroAvatar
      ? ({ src, name, initials, shape = 'circle', size = 32, className, style }) => (
          <HeroAvatar
            src={src || undefined}
            name={initials || name}
            radius={shape === 'circle' ? 'full' : shape === 'rounded' ? 'md' : 'none'}
            className={className}
            style={{ width: size, height: size, ...style }}
          />
        )
      : undefined,
    Chip: HeroChip
      ? ({ label, onClick, active, className, style }) => (
          <HeroChip
            size="sm"
            color={active ? 'primary' : 'default'}
            variant={active ? 'flat' : 'bordered'}
            onClick={onClick}
            className={className}
            style={{ cursor: onClick ? 'pointer' : 'default', ...style }}
          >
            {label}
          </HeroChip>
        )
      : undefined,
  };
}

export * from './headless';
