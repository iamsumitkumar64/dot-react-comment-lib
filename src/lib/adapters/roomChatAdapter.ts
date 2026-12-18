import { CommentFieldMapping } from '../types';
import { TypeOrmCommentLike, typeOrmSchemaMapping } from './presets';

/**
 * @deprecated Use `TypeOrmCommentLike` instead. Kept for backward compatibility.
 */
export type RoomChatEntityLike = TypeOrmCommentLike;

/**
 * @deprecated Use `typeOrmSchemaMapping` (or `schema="typeorm"`) instead. Kept for backward compatibility.
 */
export const roomChatSchemaMapping: CommentFieldMapping<RoomChatEntityLike> = typeOrmSchemaMapping;
