import type { CommentFieldMapping, CommentSchemaPreset, KeyOrGetter } from '../types/schema.type';
import {
  prismaSchemaMapping,
  snakeCaseSchemaMapping,
  supabaseSchemaMapping,
  typeOrmSchemaMapping,
} from './presets.constants';

let warnedRoomChat = false;

/**
 * Resolves a schema preset name (`'chat'`, `'typeorm'`, `'prisma'`, `'supabase'`,
 * `'snake-case'`, `'default'`) or custom `CommentFieldMapping<T>` into a field mapping.
 *
 * @param schema - Preset string or custom field mapping object.
 * @returns The resolved `CommentFieldMapping<T>`, or `undefined` for `'default'`.
 * @example
 * ```ts
 * const mapping = resolveSchemaMapping('supabase');
 * ```
 */
export function resolveSchemaMapping<T = Record<string, unknown>>(
  schema?: CommentFieldMapping<T> | CommentSchemaPreset
): CommentFieldMapping<T> | undefined {
  if (!schema || schema === 'default') {
    return undefined;
  }
  if (typeof schema === 'string') {
    switch (schema) {
      case 'room-chat':
        if (!warnedRoomChat && typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production') {
          warnedRoomChat = true;
          console.warn(
            '[dot-react-comment-lib] schema="room-chat" is deprecated. Use schema="chat" or schema="typeorm" instead.'
          );
        }
        return typeOrmSchemaMapping as unknown as CommentFieldMapping<T>;
      case 'chat':
      case 'typeorm':
        return typeOrmSchemaMapping as unknown as CommentFieldMapping<T>;
      case 'prisma':
        return prismaSchemaMapping as unknown as CommentFieldMapping<T>;
      case 'supabase':
        return supabaseSchemaMapping as unknown as CommentFieldMapping<T>;
      case 'snake-case':
        return snakeCaseSchemaMapping as unknown as CommentFieldMapping<T>;
      default:
        return undefined;
    }
  }
  return schema;
}

/**
 * Extracts a property value from a raw item using either a property key or a getter function,
 * falling back to `defaultValue` when the resolved value is `null` or `undefined`.
 *
 * @param item - Source object to read from.
 * @param keyOrGetter - Property key on `item` or selector function `(item) => value`.
 * @param defaultValue - Fallback value if key is missing or nullish.
 * @returns The resolved value or `defaultValue`.
 * @example
 * ```ts
 * const body = resolveValue(row, (r) => r.body_text, '');
 * ```
 */
export function resolveValue<T, R>(
  item: T,
  keyOrGetter?: KeyOrGetter<T, R>,
  defaultValue?: R
): R | undefined {
  if (keyOrGetter === undefined || keyOrGetter === null) {
    return defaultValue;
  }
  if (typeof keyOrGetter === 'function') {
    return (keyOrGetter as (item: T) => R)(item);
  }
  if (typeof keyOrGetter === 'string' && typeof item === 'object' && item !== null) {
    const val = (item as Record<string, unknown>)[keyOrGetter];
    return val !== undefined && val !== null ? (val as R) : defaultValue;
  }
  return defaultValue;
}
