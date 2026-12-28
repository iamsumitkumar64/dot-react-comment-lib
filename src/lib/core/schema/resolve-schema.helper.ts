import type { CommentFieldMapping, CommentSchemaPreset, KeyOrGetter } from '../types/schema.type';
import {
  prismaSchemaMapping,
  snakeCaseSchemaMapping,
  supabaseSchemaMapping,
  typeOrmSchemaMapping,
} from './presets.constants';

let warnedRoomChat = false;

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
