import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import {
  CustomStylesRenderersDemo,
  OptimisticTreeDemo,
  PaginationDemo,
  PermissionsDemo,
  SearchDeepLinkDemo,
  SoftDeleteModerationDemo,
} from '../../components/showcase/demos/AdvancedFeatureDemos';
import {
  LinkifyFormattingDemo,
  MentionsDemo,
  ReactionsDemo,
  SchemaAdaptersDemo,
  ThreadingNestingDemo,
} from '../../components/showcase/demos/CoreFeatureDemos';
import { FrameworkAdapterDemo } from '../../components/showcase/demos/FrameworkAdapterDemo';
import { FeaturePageLayout } from '../../components/showcase/FeaturePageLayout';
import { LATEST_VERSION } from '../../data/versions';

const FALLBACK_CHAT_ENTITY = `// TypeORM Entity Example (chat-db.entity.ts)
@Entity('chat_messages')
export class ChatMessageEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column({ type: 'uuid', nullable: true })
  message_parent_uuid?: string | null;

  @Column({ type: 'text' })
  message: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at?: Date;

  @DeleteDateColumn()
  deleted_at?: Date | null;

  @ManyToOne(() => UserEntity)
  user: UserEntity;
}`;

const FALLBACK_USER_ENTITY = `// TypeORM User Entity Example (user.entity.ts)
@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  avatarUrl?: string;

  @Column({ nullable: true })
  role?: string;
}`;

async function readSchemaFileOrFallback(filePath: string, fallback: string): Promise<string> {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch {
    return fallback;
  }
}

async function renderDemoBySlug(slug: string): Promise<React.ReactNode> {
  switch (slug) {
    case 'schema-adapters': {
      const schemaDir = path.join(process.cwd(), 'db-schema');
      const [chatEntityCode, userEntityCode] = await Promise.all([
        readSchemaFileOrFallback(path.join(schemaDir, 'chat-db.entity.ts'), FALLBACK_CHAT_ENTITY),
        readSchemaFileOrFallback(path.join(schemaDir, 'user.entity.ts'), FALLBACK_USER_ENTITY),
      ]);
      return <SchemaAdaptersDemo chatEntityCode={chatEntityCode} userEntityCode={userEntityCode} />;
    }
    case 'threading-nesting':
      return <ThreadingNestingDemo />;
    case 'mentions-autocomplete':
      return <MentionsDemo />;
    case 'reactions-emoji-picker':
      return <ReactionsDemo />;
    case 'permissions-rbac':
      return <PermissionsDemo />;
    case 'soft-delete-moderation':
      return <SoftDeleteModerationDemo />;
    case 'linkify-formatting':
      return <LinkifyFormattingDemo />;
    case 'search-deep-linking':
      return <SearchDeepLinkDemo />;
    case 'pagination-lazy-replies':
      return <PaginationDemo />;
    case 'optimistic-tree-hook':
      return <OptimisticTreeDemo />;
    case 'framework-adapters':
      return <FrameworkAdapterDemo />;
    case 'custom-styles-renderers':
      return <CustomStylesRenderersDemo />;
    default:
      return null;
  }
}

export async function renderFeaturePage(slug: string, version: string = LATEST_VERSION) {
  const demo = await renderDemoBySlug(slug);
  if (!demo) {
    return null;
  }

  return (
    <FeaturePageLayout slug={slug} version={version}>
      {demo}
    </FeaturePageLayout>
  );
}
