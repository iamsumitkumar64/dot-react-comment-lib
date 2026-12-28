'use client';

import React, { useState } from 'react';
import styles from './CodeBlock.module.css';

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
    <div className={styles.root}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <button type="button" onClick={handleCopy} className={styles.copyBtn}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <pre className={`${styles.pre} ${maxHeightClassName}`}>
        <code>{code}</code>
      </pre>
    </div>
  );
};
