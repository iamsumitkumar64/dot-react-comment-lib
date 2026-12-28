import type { Metadata } from 'next';
import { FeaturePageLayout } from '../../../components/showcase/FeaturePageLayout';
import { SchemaAdaptersDemo } from '../../../components/showcase/demos/CoreFeatureDemos';
import { buildFeatureMetadata } from '../featureMetadata';

export const metadata: Metadata = buildFeatureMetadata('schema-adapters');

const CHAT_ENTITY_SAMPLE = `import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';

@Entity('chat_messages')
export class ChatMessageEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid!: string;

  @Column({ type: 'uuid', nullable: true })
  message_parent_uuid!: string | null;

  @Column({ type: 'text' })
  message!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @DeleteDateColumn()
  deleted_at!: Date | null;
}`;

const USER_ENTITY_SAMPLE = `import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  uuid!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  avatar?: string;

  @Column({ nullable: true })
  role?: string;
}`;

export default function SchemaAdaptersPage() {
  return (
    <FeaturePageLayout slug="schema-adapters">
      <SchemaAdaptersDemo chatEntityCode={CHAT_ENTITY_SAMPLE} userEntityCode={USER_ENTITY_SAMPLE} />
    </FeaturePageLayout>
  );
}
