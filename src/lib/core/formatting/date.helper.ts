/**
 * Formats a timestamp into a human-friendly relative string (e.g. `'Just now'`,
 * `'5m ago'`, `'Yesterday'`, `'3d ago'`, or `'Dec 28'`).
 *
 * @param dateInput - Date instance, ISO string, or Unix timestamp in milliseconds.
 * @returns Relative time string, or `''` if `dateInput` is nullish.
 * @example
 * ```ts
 * formatRelativeTime('2026-12-31T08:00:00.000Z'); // e.g. '3h ago'
 * ```
 */
export function formatRelativeTime(dateInput: Date | string | number | undefined | null): string {
  if (!dateInput) return '';

  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (isNaN(date.getTime())) {
    return String(dateInput);
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 30) {
    return 'Just now';
  }
  if (diffInSeconds < 60) {
    return `${diffInSeconds}s ago`;
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) {
    return 'Yesterday';
  }
  if (diffInDays < 7) {
    return `${diffInDays}d ago`;
  }
  if (diffInDays < 30) {
    const weeks = Math.floor(diffInDays / 7);
    return `${weeks}w ago`;
  }

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
}
