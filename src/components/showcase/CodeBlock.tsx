'use client';

import React, { useState } from 'react';

export interface CodeBlockProps {
  code: string;
  title?: string;
  maxHeightClassName?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  title = 'TSX',
  maxHeightClassName = '',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="w-full min-w-0 rounded-xl overflow-hidden border border-[var(--code-border)] bg-[var(--code-bg)] text-[var(--code-text)] shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--code-header-bg)] border-b border-[var(--code-border)] gap-2">
        <span className="text-xs font-mono font-semibold text-[var(--code-muted)] truncate">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--code-btn-bg)] hover:bg-[var(--code-btn-hover)] hover:border-[var(--accent)] text-[var(--code-text)] border border-[var(--code-border)] cursor-pointer transition-colors"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre
        className={`m-0 p-4 overflow-x-auto text-[13px] leading-relaxed font-mono ${maxHeightClassName}`}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
};
