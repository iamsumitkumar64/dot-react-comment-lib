export const DEFAULT_COMMENTS_CSS = `
.drc-root {
  --drc-bg: #ffffff;
  --drc-bg-subtle: #f8fafc;
  --drc-bg-hover: #f1f5f9;
  --drc-border: #e2e8f0;
  --drc-text: #0f172a;
  --drc-text-muted: #64748b;
  --drc-accent: #4f46e5;
  --drc-accent-soft: rgba(79, 70, 229, 0.1);
  --drc-danger: #dc2626;
  --drc-radius: 10px;
  font-family: inherit;
  color: var(--drc-text);
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  box-sizing: border-box;
}
[data-theme="dark"] .drc-root, .dark .drc-root {
  --drc-bg: #0f172a;
  --drc-bg-subtle: #1e293b;
  --drc-bg-hover: #334155;
  --drc-border: #334155;
  --drc-text: #f8fafc;
  --drc-text-muted: #94a3b8;
  --drc-accent: #6366f1;
  --drc-accent-soft: rgba(99, 102, 241, 0.18);
}
.drc-root *, .drc-root *::before, .drc-root *::after { box-sizing: border-box; }
.drc-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px solid var(--drc-border); }
.drc-header-left { display: flex; align-items: center; gap: 8px; }
.drc-header-right { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.drc-title { font-size: 1.05rem; font-weight: 700; margin: 0; }
.drc-badge { display: inline-flex; align-items: center; justify-content: center; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; background: var(--drc-bg-subtle); border: 1px solid var(--drc-border); color: var(--drc-text-muted); }
.drc-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-family: inherit; font-size: 0.8125rem; font-weight: 600; border-radius: 8px; padding: 6px 12px; cursor: pointer; border: 1px solid transparent; transition: background-color 140ms, border-color 140ms, opacity 140ms; }
.drc-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.drc-btn-sm { padding: 4px 8px; font-size: 0.75rem; }
.drc-btn-primary { background: var(--drc-accent); color: #ffffff; }
.drc-btn-primary:hover:not(:disabled) { opacity: 0.92; }
.drc-btn-secondary { background: var(--drc-bg); color: var(--drc-text); border-color: var(--drc-border); }
.drc-btn-secondary:hover:not(:disabled) { background: var(--drc-bg-hover); }
.drc-btn-ghost { background: transparent; color: var(--drc-text-muted); }
.drc-btn-ghost:hover:not(:disabled) { background: var(--drc-bg-hover); color: var(--drc-text); }
.drc-btn-danger { background: var(--drc-danger); color: #ffffff; }
.drc-input, .drc-select, .drc-textarea { font-family: inherit; font-size: 0.875rem; color: var(--drc-text); background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: 8px; outline: none; transition: border-color 140ms, box-shadow 140ms; }
.drc-input:focus, .drc-select:focus, .drc-textarea:focus { border-color: var(--drc-accent); box-shadow: 0 0 0 2px var(--drc-accent-soft); }
.drc-input { padding: 6px 10px; }
.drc-select-wrap { position: relative; display: inline-block; }
.drc-select-trigger { display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; font-family: inherit; font-size: 0.8125rem; font-weight: 600; color: var(--drc-text); background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: 8px; cursor: pointer; outline: none; transition: border-color 140ms, box-shadow 140ms; }
.drc-select-trigger:hover { border-color: var(--drc-accent); }
.drc-select-trigger:focus { border-color: var(--drc-accent); box-shadow: 0 0 0 2px var(--drc-accent-soft); }
.drc-select-menu { position: absolute; right: 0; top: 100%; margin-top: 4px; z-index: 60; min-width: 165px; background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: var(--drc-radius); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14); padding: 4px; }
.drc-select-option { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; text-align: left; padding: 6px 8px; border: none; background: transparent; color: var(--drc-text); border-radius: 6px; cursor: pointer; font-family: inherit; font-size: 0.8125rem; }
.drc-select-option:hover { background: var(--drc-bg-hover); }
.drc-select-option-active { background: var(--drc-accent-soft); color: var(--drc-accent); font-weight: 600; }
.drc-textarea { width: 100%; padding: 10px 12px; resize: vertical; line-height: 1.5; min-height: 76px; }
.drc-composer { border: 1px solid var(--drc-border); border-radius: var(--drc-radius); background: var(--drc-bg); padding: 10px; margin-bottom: 14px; position: relative; }
.drc-composer-toolbar { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; gap: 8px; }
.drc-composer-error { color: var(--drc-danger); font-size: 0.75rem; margin-top: 4px; }
.drc-avatar { display: inline-flex; align-items: center; justify-content: center; font-weight: 700; color: #fff; overflow: hidden; flex-shrink: 0; font-size: 0.75rem; }
.drc-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.drc-comment-item { padding: 10px 12px; border-radius: var(--drc-radius); transition: background-color 150ms; }
.drc-comment-item-highlighted { background: var(--drc-accent-soft); outline: 1px solid var(--drc-accent); }
.drc-comment-row { display: flex; gap: 10px; align-items: flex-start; }
.drc-comment-main { flex: 1; min-width: 0; }
.drc-comment-header { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 4px; }
.drc-author-name { font-weight: 700; font-size: 0.875rem; }
.drc-timestamp { font-size: 0.75rem; color: var(--drc-text-muted); }
.drc-chip { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; border: 1px solid var(--drc-border); background: var(--drc-bg-subtle); color: var(--drc-text); cursor: pointer; }
.drc-chip-active { border-color: var(--drc-accent); background: var(--drc-accent-soft); color: var(--drc-accent); }
.drc-comment-body { font-size: 0.875rem; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }
.drc-deleted-text { font-style: italic; color: var(--drc-text-muted); font-size: 0.84rem; }
.drc-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.drc-reactions { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-top: 6px; position: relative; }
.drc-thread-wrap { position: relative; }
.drc-thread-line { position: absolute; left: 16px; top: 0; bottom: 0; width: 2px; background: var(--drc-border); cursor: pointer; border-radius: 2px; transition: background-color 140ms; }
.drc-thread-line:hover { background: var(--drc-accent); }
.drc-popover { position: absolute; z-index: 50; margin-top: 4px; background: var(--drc-bg); border: 1px solid var(--drc-border); border-radius: var(--drc-radius); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14); padding: 4px; min-width: 190px; }
.drc-mention-item { display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; padding: 6px 8px; border: none; background: transparent; color: var(--drc-text); border-radius: 6px; cursor: pointer; font-family: inherit; font-size: 0.8125rem; }
.drc-mention-item:hover, .drc-mention-item-active { background: var(--drc-accent-soft); }
.drc-dialog-backdrop { position: fixed; inset: 0; z-index: 999; background: rgba(0, 0, 0, 0.45); display: flex; align-items: center; justify-content: center; padding: 16px; }
.drc-dialog { background: var(--drc-bg); color: var(--drc-text); border: 1px solid var(--drc-border); border-radius: 12px; max-width: 400px; width: 100%; padding: 18px; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2); }
.drc-link { color: var(--drc-accent); text-decoration: underline; word-break: break-all; }
.drc-inline-code { padding: 1px 5px; border-radius: 4px; background: var(--drc-bg-subtle); border: 1px solid var(--drc-border); font-family: ui-monospace, SFMono-Regular, monospace; font-size: 0.85em; }
.drc-mention { color: var(--drc-accent); font-weight: 600; }
.drc-mention-clickable { cursor: pointer; }
.drc-mention-clickable:hover { text-decoration: underline; }
.drc-empty { text-align: center; padding: 28px 16px; border: 1px dashed var(--drc-border); border-radius: var(--drc-radius); color: var(--drc-text-muted); }
`;
