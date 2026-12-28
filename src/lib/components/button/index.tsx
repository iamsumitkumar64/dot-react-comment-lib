'use client';

import React from 'react';
import styles from './button.module.css';
import type { ButtonProps } from './button.type';

export const Button: React.FC<ButtonProps> = ({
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
    className={[styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ')}
  >
    {children}
  </button>
);
