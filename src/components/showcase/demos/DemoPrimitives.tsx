'use client';

import React from 'react';

export const Box: React.FC<{
  children?: React.ReactNode;
  sx?: Record<string, unknown>;
  className?: string;
}> = ({ children, className = '' }) => <div className={className}>{children}</div>;

export const Paper: React.FC<{
  children?: React.ReactNode;
  variant?: string;
  sx?: Record<string, unknown>;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 mb-5 ${className}`}
  >
    {children}
  </div>
);

export const Button: React.FC<{
  children?: React.ReactNode;
  size?: string;
  variant?: 'contained' | 'outlined' | 'text';
  color?: string;
  onClick?: () => void;
  sx?: Record<string, unknown>;
}> = ({ children, variant = 'outlined', onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
      variant === 'contained'
        ? 'bg-[var(--accent)] text-white border border-[var(--accent)]'
        : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
    }`}
  >
    {children}
  </button>
);

export const Switch: React.FC<{
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  size?: string;
}> = ({ checked, onChange }) => (
  <input
    type="checkbox"
    checked={checked}
    onChange={onChange}
    className="accent-[var(--accent)] w-4 h-4 cursor-pointer"
  />
);

export const FormControlLabel: React.FC<{
  control: React.ReactNode;
  label: string;
}> = ({ control, label }) => (
  <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-primary)] cursor-pointer select-none mr-4">
    {control}
    <span>{label}</span>
  </label>
);

export const Alert: React.FC<{
  children?: React.ReactNode;
  severity?: 'info' | 'error' | 'warning' | 'success';
  onClose?: () => void;
  sx?: Record<string, unknown>;
}> = ({ children, severity = 'info', onClose }) => (
  <div
    className={`mb-4 px-4 py-3 rounded-xl text-xs border flex items-center justify-between gap-3 ${
      severity === 'error'
        ? 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
        : 'bg-[var(--accent-soft)] border-[var(--accent)]/30 text-[var(--text-primary)]'
    }`}
  >
    <div>{children}</div>
    {onClose && (
      <button
        type="button"
        onClick={onClose}
        className="text-xs font-bold px-2 py-0.5 rounded hover:bg-black/10 cursor-pointer"
      >
        ✕
      </button>
    )}
  </div>
);

export const Slider: React.FC<{
  size?: string;
  min: number;
  max: number;
  value: number;
  onChange: (_: Event, value: number | number[]) => void;
}> = ({ min, max, value, onChange }) => (
  <input
    type="range"
    min={min}
    max={max}
    value={value}
    onChange={(e) => onChange(e.nativeEvent, Number(e.target.value))}
    className="accent-[var(--accent)] cursor-pointer w-full"
  />
);

export const Typography: React.FC<{
  children?: React.ReactNode;
  variant?: string;
  color?: string;
  sx?: Record<string, unknown>;
}> = ({ children, variant }) => {
  if (variant === 'subtitle1') {
    return <div className="text-base font-extrabold mb-1 text-[var(--text-primary)]">{children}</div>;
  }
  if (variant === 'subtitle2') {
    return <div className="text-sm font-bold mb-2 text-[var(--text-primary)]">{children}</div>;
  }
  if (variant === 'caption') {
    return <div className="text-xs font-semibold text-[var(--text-primary)]">{children}</div>;
  }
  return <p className="text-xs text-[var(--text-secondary)] mb-3">{children}</p>;
};
