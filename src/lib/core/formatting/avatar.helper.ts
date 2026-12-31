/**
 * Extracts 1–2 uppercase initials from a user's display name for avatar fallbacks.
 *
 * @param name - Full name or username string.
 * @returns Up to two uppercase characters, or `'?'` if `name` is empty.
 * @example
 * ```ts
 * getInitials('Aarav Sharma'); // 'AS'
 * ```
 */
export function getInitials(name?: string | null): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Deterministically hashes a string (such as a user's name or ID) into an HSL color
 * for consistent avatar backgrounds.
 *
 * @param str - Input string to hash.
 * @returns CSS `hsl(...)` color string, or `'#64748b'` when empty.
 * @example
 * ```ts
 * stringToColor('Aarav Sharma'); // e.g. 'hsl(214, 65%, 45%)'
 * ```
 */
export function stringToColor(str?: string | null): string {
  if (!str) return '#64748b';
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 45%)`;
}
