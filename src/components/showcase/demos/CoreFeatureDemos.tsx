'use client';

import React, { useMemo, useState } from 'react';
import { getFeatureForVersion } from '../../../data/versions';
import { NestedComments, useCommentTree } from '../../../lib';
import { CodeBlock } from '../CodeBlock';
import { useDocsVersion } from '../DocsVersionProvider';
import { useFeatureSubOption } from './useFeatureSubOption';
import {
  Alert,
  Box,
  Button,
  FormControlLabel,
  Paper,
  Slider,
  Switch,
  Typography,
} from './DemoPrimitives';
import {
  DEMO_MENTION_USERS,
  DEMO_USERS,
  PRISMA_DEMO_ROWS,
  STANDARD_DEMO_COMMENTS,
  SUPABASE_DEMO_ROWS,
  TYPEORM_DEMO_ROWS,
} from './sampleData';

const SCHEMA_DATASETS: Record<'typeorm' | 'prisma' | 'supabase' | 'default', Record<string, unknown>[]> = {
  typeorm: TYPEORM_DEMO_ROWS,
  prisma: PRISMA_DEMO_ROWS,
  supabase: SUPABASE_DEMO_ROWS,
  default: STANDARD_DEMO_COMMENTS,
};

const PRISMA_SCHEMA_SNIPPET = `// prisma/schema.prisma
model User {
  id        String    @id @default(uuid())
  name      String
  email     String    @unique
  avatarUrl String?
  comments  Comment[]
}

model Comment {
  id        String    @id @default(uuid())
  content   String
  parentId  String?
  userId    String
  user      User      @relation(fields: [userId], references: [id])
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  deletedAt DateTime?
}`;

const SUPABASE_SQL_SNIPPET = `-- Supabase / PostgreSQL SQL
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  avatar_url text
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  parent_id uuid references public.comments(id),
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz,
  is_deleted boolean not null default false
);`;

const SCHEMA_FIELD_MAPPING: Record<
  'typeorm' | 'prisma' | 'supabase' | 'default',
  Array<{ dbField: string; commentProp: string; notes: string }>
> = {
  typeorm: [
    { dbField: 'uuid', commentProp: 'id', notes: 'Primary UUID from ChatEntity' },
    { dbField: 'message', commentProp: 'content', notes: 'Text body of the comment' },
    { dbField: 'message_parent_uuid', commentProp: 'parentId', notes: 'Null for root, parent uuid for replies' },
    { dbField: 'user.{uuid, name, image_url}', commentProp: 'author.{id, name, avatar}', notes: 'Joined UserEntity' },
    { dbField: 'created_at / updated_at', commentProp: 'createdAt / updatedAt', notes: 'ISO date or Date object' },
    { dbField: 'deleted_at', commentProp: 'isDeleted', notes: 'Soft-delete timestamp converted to boolean' },
  ],
  prisma: [
    { dbField: 'id', commentProp: 'id', notes: 'Primary key' },
    { dbField: 'content', commentProp: 'content', notes: 'Comment text' },
    { dbField: 'parentId', commentProp: 'parentId', notes: 'Self-relation parent comment id' },
    { dbField: 'user.{id, name, avatarUrl}', commentProp: 'author.{id, name, avatar}', notes: 'Included User relation' },
    { dbField: 'createdAt / updatedAt', commentProp: 'createdAt / updatedAt', notes: 'Prisma DateTime fields' },
    { dbField: 'deletedAt', commentProp: 'isDeleted', notes: 'Non-null timestamp renders deleted state' },
  ],
  supabase: [
    { dbField: 'id', commentProp: 'id', notes: 'UUID primary key' },
    { dbField: 'body', commentProp: 'content', notes: 'Comment text column' },
    { dbField: 'parent_id', commentProp: 'parentId', notes: 'Foreign key to comments.id' },
    { dbField: 'profiles.{id, full_name, avatar_url}', commentProp: 'author.{id, name, avatar}', notes: 'Joined profile row' },
    { dbField: 'created_at / updated_at', commentProp: 'createdAt / updatedAt', notes: 'timestamptz strings' },
    { dbField: 'is_deleted', commentProp: 'isDeleted', notes: 'Boolean soft-delete flag' },
  ],
  default: [
    { dbField: 'id', commentProp: 'id', notes: 'CommentData.id' },
    { dbField: 'content', commentProp: 'content', notes: 'CommentData.content' },
    { dbField: 'parentId', commentProp: 'parentId', notes: 'CommentData.parentId' },
    { dbField: 'author', commentProp: 'author', notes: 'CommentUser ({ id, name, avatar, role })' },
    { dbField: 'createdAt / updatedAt', commentProp: 'createdAt / updatedAt', notes: 'Timestamps' },
    { dbField: 'isDeleted', commentProp: 'isDeleted', notes: 'Boolean soft-delete flag' },
  ],
};

export interface SchemaAdaptersDemoProps {
  chatEntityCode?: string;
  userEntityCode?: string;
}

export const SchemaAdaptersDemo: React.FC<SchemaAdaptersDemoProps> = ({
  chatEntityCode = '',
  userEntityCode = '',
}) => {
  const [preset, setPreset] = useState<'typeorm' | 'prisma' | 'supabase' | 'default'>('typeorm');
  const [schemaTab, setSchemaTab] = useState<'typeorm-entities' | 'prisma' | 'supabase' | 'raw-row'>(
    'typeorm-entities'
  );
  const data = SCHEMA_DATASETS[preset];

  const liveUsageCode = useMemo(
    () => `import { NestedComments } from 'dot-react-comment-lib';

// 1. User object passed to currentUser
const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

// 2. Raw ${preset.toUpperCase()} rows passed directly to comments={dbRows}
const dbRows = ${JSON.stringify(data, null, 2)};

export function CommentsFromDB() {
  return (
    <NestedComments
      comments={dbRows}
      schema="${preset}"
      currentUser={currentUser}
      config={{
        linkifyUrls: true,
        enableBasicFormatting: true,
      }}
    />
  );
}`,
    [preset, data]
  );

  const sampleRawJson = useMemo(() => JSON.stringify(data[0] ?? {}, null, 2), [data]);

  return (
    <Box sx={{ spaceY: 3 }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        {(['typeorm', 'prisma', 'supabase', 'default'] as const).map((p) => (
          <Button
            key={p}
            size="small"
            variant={preset === p ? 'contained' : 'outlined'}
            onClick={() => {
              setPreset(p);
              if (p === 'typeorm') setSchemaTab('typeorm-entities');
              if (p === 'prisma') setSchemaTab('prisma');
              if (p === 'supabase') setSchemaTab('supabase');
              if (p === 'default') setSchemaTab('raw-row');
            }}
            sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
          >
            schema=&quot;{p}&quot;
          </Button>
        ))}
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 3 }}>
        <NestedComments
          key={preset}
          comments={data}
          schema={preset}
          currentUser={DEMO_USERS.admin}
          config={{ linkifyUrls: true, enableBasicFormatting: true }}
        />
      </Paper>

      {/* Live JSX Code for the selected schema preset */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Exact Code with DB Rows &amp; Params (schema=&quot;{preset}&quot;)
        </Typography>
        <CodeBlock
          code={liveUsageCode}
          title={`NestedComments-${preset}.tsx`}
          maxHeightClassName="max-h-[420px] overflow-y-auto"
        />
      </Box>

      {/* Transparent DB Schema & Field Mapping Explorer */}
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 2.5 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.5 }}>
          Database Schema Code &amp; Field Mapping
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Inspect the exact database entity definitions, SQL tables, raw query row shape, and how{' '}
          <code>SchemaAdapter</code> maps each column to <code>CommentData</code>.
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          {[
            { id: 'typeorm-entities', label: 'TypeORM Entities (db-schema/*.ts)' },
            { id: 'prisma', label: 'Prisma (schema.prisma)' },
            { id: 'supabase', label: 'Supabase / PostgreSQL SQL' },
            { id: 'raw-row', label: `Raw Row (${preset})` },
          ].map((tab) => (
            <Button
              key={tab.id}
              size="small"
              variant={schemaTab === tab.id ? 'contained' : 'outlined'}
              onClick={() =>
                setSchemaTab(tab.id as 'typeorm-entities' | 'prisma' | 'supabase' | 'raw-row')
              }
              sx={{ textTransform: 'none', borderRadius: 1.5, fontWeight: 600 }}
            >
              {tab.label}
            </Button>
          ))}
        </Box>

        {schemaTab === 'typeorm-entities' && (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 2, mb: 2.5 }}>
            <CodeBlock
              code={chatEntityCode || '// See db-schema/chat-db.entity.ts'}
              title="db-schema/chat-db.entity.ts"
            />
            <CodeBlock
              code={userEntityCode || '// See db-schema/user.entity.ts'}
              title="db-schema/user.entity.ts"
            />
          </Box>
        )}

        {schemaTab === 'prisma' && (
          <Box sx={{ mb: 2.5 }}>
            <CodeBlock code={PRISMA_SCHEMA_SNIPPET} title="prisma/schema.prisma" />
          </Box>
        )}

        {schemaTab === 'supabase' && (
          <Box sx={{ mb: 2.5 }}>
            <CodeBlock code={SUPABASE_SQL_SNIPPET} title="supabase-comments.sql" />
          </Box>
        )}

        {schemaTab === 'raw-row' && (
          <Box sx={{ mb: 2.5 }}>
            <CodeBlock code={sampleRawJson} title={`sample-${preset}-row.json`} />
          </Box>
        )}

        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Column Mapping for <code>schema=&quot;{preset}&quot;</code>
        </Typography>
        <Box sx={{ overflowX: 'auto' }}>
          <table className="w-full text-left border-collapse text-[11px] sm:text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-secondary)]">
                <th className="py-2 pr-2 sm:pr-3 font-semibold">DB Column / Raw Field</th>
                <th className="py-2 pr-2 sm:pr-3 font-semibold">Normalized CommentData Prop</th>
                <th className="py-2 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody>
              {SCHEMA_FIELD_MAPPING[preset].map((row) => (
                <tr key={row.dbField} className="border-b border-[var(--border-subtle)] last:border-b-0">
                  <td className="py-2 pr-2 sm:pr-3 font-mono font-semibold text-[var(--accent)]">{row.dbField}</td>
                  <td className="py-2 pr-2 sm:pr-3 font-mono">{row.commentProp}</td>
                  <td className="py-2 text-[var(--text-secondary)]">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Paper>
    </Box>
  );
};

const THREADING_OPTIONS = ['depth-collapse', 'anti-squish', 'reply-truncation'] as const;
type ThreadingOption = (typeof THREADING_OPTIONS)[number];

const THREADING_OPTION_META: Record<ThreadingOption, { label: string; summary: string }> = {
  'depth-collapse': {
    label: 'Depth & Collapse',
    summary: 'Control nesting depth limits, thread guide lines, and initial expand/collapse state.',
  },
  'anti-squish': {
    label: 'Anti-Squish Deep Replies',
    summary: 'Prevent deep reply chains from squishing horizontally with indentMode and maxVisualDepth.',
  },
  'reply-truncation': {
    label: 'Reply Truncation',
    summary: 'Cap initially visible replies per thread and reveal remaining replies with "View X more replies".',
  },
};

export const ThreadingNestingDemo: React.FC = () => {
  const { version } = useDocsVersion();
  const versionFeature = getFeatureForVersion(version, 'threading-nesting');
  const availableOptions = useMemo(() => {
    const ids = versionFeature?.subOptions?.map((o) => o.id as ThreadingOption) ?? [];
    return ids.length > 0 ? ids : (['depth-collapse'] as ThreadingOption[]);
  }, [versionFeature]);

  const [rawActiveOption, selectOption] = useFeatureSubOption<ThreadingOption>(
    'threading-nesting',
    THREADING_OPTIONS,
    'depth-collapse'
  );
  const activeOption = availableOptions.includes(rawActiveOption)
    ? rawActiveOption
    : availableOptions[0];

  const [enableNesting, setEnableNesting] = useState(true);
  const [maxDepth, setMaxDepth] = useState(2);
  const [showThreadLines, setShowThreadLines] = useState(true);
  const [defaultExpanded, setDefaultExpanded] = useState(true);
  const [initialVisibleReplies, setInitialVisibleReplies] = useState<number>(1);
  const [indentMode, setIndentMode] = useState<'capped' | 'flat-replies' | 'step'>('capped');
  const [maxVisualDepth, setMaxVisualDepth] = useState(2);

  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS,
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = useMemo(() => {
    const configLines =
      activeOption === 'depth-collapse'
        ? `        enableNesting: ${enableNesting},
        maxDepth: ${maxDepth},
        showThreadLines: ${showThreadLines},
        defaultExpanded: ${defaultExpanded},`
        : activeOption === 'anti-squish'
          ? `        enableNesting: true,
        indentMode: '${indentMode}',
        maxVisualDepth: ${maxVisualDepth},
        showThreadLines: ${showThreadLines},`
          : `        enableNesting: true,
        initialVisibleReplies: ${initialVisibleReplies === 99 ? 'Infinity' : initialVisibleReplies},
        defaultExpanded: true,`;

    return `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function ThreadingExample() {
  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      config={{
${configLines}
        linkifyUrls: true,
        enableBasicFormatting: true,
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
      onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
    />
  );
}`;
  }, [activeOption, enableNesting, maxDepth, indentMode, maxVisualDepth, showThreadLines, defaultExpanded, initialVisibleReplies]);

  return (
    <Box>
      <div className="mb-3">
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {availableOptions.map((opt) => (
            <Button
              key={opt}
              size="small"
              variant={activeOption === opt ? 'contained' : 'outlined'}
              onClick={() => selectOption(opt)}
            >
              {THREADING_OPTION_META[opt].label}
            </Button>
          ))}
        </div>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
          {THREADING_OPTION_META[activeOption].summary}
        </Typography>
      </div>

      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
        {activeOption === 'depth-collapse' && (
          <>
            <FormControlLabel
              control={<Switch checked={enableNesting} onChange={(e) => setEnableNesting(e.target.checked)} size="small" />}
              label="enableNesting"
            />
            <FormControlLabel
              control={<Switch checked={showThreadLines} onChange={(e) => setShowThreadLines(e.target.checked)} size="small" />}
              label="showThreadLines"
            />
            <FormControlLabel
              control={<Switch checked={defaultExpanded} onChange={(e) => setDefaultExpanded(e.target.checked)} size="small" />}
              label="defaultExpanded"
            />
            <Box sx={{ width: 160 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                maxDepth: {maxDepth}
              </Typography>
              <Slider size="small" min={0} max={5} value={maxDepth} onChange={(_, v) => setMaxDepth(v as number)} />
            </Box>
          </>
        )}

        {activeOption === 'anti-squish' && (
          <>
            <FormControlLabel
              control={<Switch checked={showThreadLines} onChange={(e) => setShowThreadLines(e.target.checked)} size="small" />}
              label="showThreadLines"
            />
            <Box sx={{ width: 160 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>
                maxVisualDepth: {maxVisualDepth}
              </Typography>
              <Slider size="small" min={1} max={5} value={maxVisualDepth} onChange={(_, v) => setMaxVisualDepth(v as number)} />
            </Box>
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['capped', 'flat-replies', 'step'] as const).map((m) => (
                <Button
                  key={m}
                  size="small"
                  variant={indentMode === m ? 'contained' : 'outlined'}
                  onClick={() => setIndentMode(m)}
                >
                  indentMode: {m}
                </Button>
              ))}
            </div>
          </>
        )}

        {activeOption === 'reply-truncation' && (
          <Box sx={{ width: 220 }}>
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              initialVisibleReplies: {initialVisibleReplies === 99 ? 'All' : initialVisibleReplies}
            </Typography>
            <Slider
              size="small"
              min={1}
              max={4}
              value={initialVisibleReplies === 99 ? 4 : initialVisibleReplies}
              onChange={(_, v) => setInitialVisibleReplies((v as number) >= 4 ? 99 : (v as number))}
            />
          </Box>
        )}
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          key={`exp-${activeOption}-${defaultExpanded}-${initialVisibleReplies}-${indentMode}`}
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{
            enableNesting: activeOption === 'depth-collapse' ? enableNesting : true,
            maxDepth: activeOption === 'depth-collapse' ? maxDepth : 4,
            indentMode: activeOption === 'anti-squish' ? indentMode : 'capped',
            maxVisualDepth: activeOption === 'anti-squish' ? maxVisualDepth : 2,
            showThreadLines,
            defaultExpanded: activeOption === 'depth-collapse' ? defaultExpanded : true,
            initialVisibleReplies:
              activeOption === 'reply-truncation'
                ? initialVisibleReplies === 99
                  ? Infinity
                  : initialVisibleReplies
                : Infinity,
            linkifyUrls: true,
            enableBasicFormatting: true,
          }}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
          onReactComment={({ id, emoji }) => {
            reactToComment(id, emoji);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title={`${THREADING_OPTION_META[activeOption].label} (${activeOption})`}
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const MentionsDemo: React.FC = () => {
  const [clickedMention, setClickedMention] = useState<string | null>(null);
  const { comments, addComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const mentionUsers = ${JSON.stringify(DEMO_MENTION_USERS, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function MentionsExample() {
  const { comments, addComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      mentionUsers={mentionUsers}
      onMentionClick={(user) => console.log('Clicked mention:', user)}
      config={{
        enableMentions: true,
        linkifyUrls: true,
        enableBasicFormatting: true,
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
    />
  );
}`;

  return (
    <Box>
      <Alert severity="info" sx={{ mb: 2 }}>
        Type <strong>@</strong> in the composer (e.g. <code>@priya</code> or <code>@aarav</code>) and use Arrow keys + Enter.
        {clickedMention && (
          <span>
            {' '}· Last clicked mention: <strong>{clickedMention}</strong>
          </span>
        )}
      </Alert>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          mentionUsers={DEMO_MENTION_USERS}
          onMentionClick={(u) => setClickedMention(typeof u === 'string' ? `@${u}` : `${u.name} (@${u.handle})`)}
          config={{
            enableMentions: true,
            linkifyUrls: true,
            enableBasicFormatting: true,
          }}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="MentionsConfig.tsx (with data & params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const LinkifyFormattingDemo: React.FC = () => {
  const [linkifyUrls, setLinkifyUrls] = useState(true);
  const [enableBasicFormatting, setEnableBasicFormatting] = useState(true);

  const { comments, addComment } = useCommentTree({
    initialData: [
      {
        id: 'fmt-1',
        parentId: null,
        content: 'Try **bold text**, *italic emphasis*, `inline code`, and URLs like https://dot-react-comment-lib.vercel.app/.',
        createdAt: '2025-02-14T08:00:00.000Z',
        author: DEMO_USERS.admin,
      },
    ],
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = useMemo(
    () => `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = [
  {
    id: 'fmt-1',
    parentId: null,
    content: 'Try **bold text**, *italic emphasis*, \`inline code\`, and URLs like https://dot-react-comment-lib.vercel.app/.',
    createdAt: '2025-02-14T08:00:00.000Z',
    author: currentUser,
  },
];

export function FormattingExample() {
  const { comments, addComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      config={{
        linkifyUrls: ${linkifyUrls},
        enableBasicFormatting: ${enableBasicFormatting},
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
    />
  );
}`,
    [linkifyUrls, enableBasicFormatting]
  );

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <FormControlLabel
          control={<Switch checked={linkifyUrls} onChange={(e) => setLinkifyUrls(e.target.checked)} size="small" />}
          label="linkifyUrls"
        />
        <FormControlLabel
          control={<Switch checked={enableBasicFormatting} onChange={(e) => setEnableBasicFormatting(e.target.checked)} size="small" />}
          label="enableBasicFormatting"
        />
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{ linkifyUrls, enableBasicFormatting }}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="FormattingConfig.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

const REACTION_OPTIONS = ['emoji-reactions', 'voting'] as const;
type ReactionOption = (typeof REACTION_OPTIONS)[number];

const REACTION_OPTION_META: Record<ReactionOption, { label: string; summary: string }> = {
  'emoji-reactions': {
    label: 'Emoji Reactions & Picker',
    summary: 'Toggle reaction chips and the categorized emoji picker popover.',
  },
  voting: {
    label: 'Upvotes / Downvotes',
    summary: 'Configure Reddit/HN-style voting via voteMode: "none" | "upvote" | "updown".',
  },
};

export const ReactionsDemo: React.FC = () => {
  const { version } = useDocsVersion();
  const versionFeature = getFeatureForVersion(version, 'reactions-emoji-picker');
  const availableOptions = useMemo(() => {
    const ids = versionFeature?.subOptions?.map((o) => o.id as ReactionOption) ?? [];
    return ids.length > 0 ? ids : (['emoji-reactions'] as ReactionOption[]);
  }, [versionFeature]);

  const [rawActiveOption, selectOption] = useFeatureSubOption<ReactionOption>(
    'reactions-emoji-picker',
    REACTION_OPTIONS,
    'emoji-reactions'
  );
  const activeOption = availableOptions.includes(rawActiveOption)
    ? rawActiveOption
    : availableOptions[0];

  const [enableReactions, setEnableReactions] = useState(true);
  const [enableEmojiPicker, setEnableEmojiPicker] = useState(true);
  const [voteMode, setVoteMode] = useState<'none' | 'upvote' | 'updown'>('updown');

  const { comments, reactToComment, voteComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = useMemo(() => {
    const configLines =
      activeOption === 'emoji-reactions'
        ? `        enableReactions: ${enableReactions},
        enableEmojiPicker: ${enableEmojiPicker},`
        : `        voteMode: '${voteMode}',`;

    return `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function ReactionsExample() {
  const { comments, reactToComment, voteComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      config={{
${configLines}
      }}
      onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
      onVoteComment={({ id, direction }) => voteComment(id, direction)}
    />
  );
}`;
  }, [activeOption, enableReactions, enableEmojiPicker, voteMode]);

  return (
    <Box>
      <div className="mb-3">
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {availableOptions.map((opt) => (
            <Button
              key={opt}
              size="small"
              variant={activeOption === opt ? 'contained' : 'outlined'}
              onClick={() => selectOption(opt)}
            >
              {REACTION_OPTION_META[opt].label}
            </Button>
          ))}
        </div>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
          {REACTION_OPTION_META[activeOption].summary}
        </Typography>
      </div>

      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {activeOption === 'emoji-reactions' && (
          <>
            <FormControlLabel
              control={<Switch checked={enableReactions} onChange={(e) => setEnableReactions(e.target.checked)} size="small" />}
              label="enableReactions"
            />
            <FormControlLabel
              control={<Switch checked={enableEmojiPicker} onChange={(e) => setEnableEmojiPicker(e.target.checked)} size="small" />}
              label="enableEmojiPicker"
            />
          </>
        )}
        {activeOption === 'voting' && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['none', 'upvote', 'updown'] as const).map((mode) => (
              <Button
                key={mode}
                size="small"
                variant={voteMode === mode ? 'contained' : 'outlined'}
                onClick={() => setVoteMode(mode)}
              >
                voteMode: {mode}
              </Button>
            ))}
          </div>
        )}
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{
            enableReactions: activeOption === 'emoji-reactions' ? enableReactions : false,
            enableEmojiPicker: activeOption === 'emoji-reactions' ? enableEmojiPicker : false,
            voteMode: activeOption === 'voting' ? voteMode : 'none',
          }}
          onReactComment={({ id, emoji }) => {
            reactToComment(id, emoji);
          }}
          onVoteComment={({ id, direction }) => {
            voteComment(id, direction);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title={`${REACTION_OPTION_META[activeOption].label} (${activeOption})`}
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};
