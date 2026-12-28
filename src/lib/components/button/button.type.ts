import type { CSSProperties, MouseEvent, ReactNode } from 'react';

export interface ButtonProps {
  children?: ReactNode;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  title?: string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}
