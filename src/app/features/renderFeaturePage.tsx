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

async function renderDemoBySlug(slug: string): Promise<React.ReactNode> {
  switch (slug) {
    case 'schema-adapters': {
      const schemaDir = path.join(process.cwd(), 'db-schema');
      const [chatEntityCode, userEntityCode] = await Promise.all([
        fs.readFile(path.join(schemaDir, 'chat-db.entity.ts'), 'utf8'),
        fs.readFile(path.join(schemaDir, 'user.entity.ts'), 'utf8'),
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
