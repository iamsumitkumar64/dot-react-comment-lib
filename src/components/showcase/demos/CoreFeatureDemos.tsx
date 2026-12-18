'use client';

import React, { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { NestedComments, useCommentTree } from '../../../lib';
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

export const SchemaAdaptersDemo: React.FC = () => {
  const [preset, setPreset] = useState<'typeorm' | 'prisma' | 'supabase' | 'default'>('typeorm');
  const data = SCHEMA_DATASETS[preset];

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        {(['typeorm', 'prisma', 'supabase', 'default'] as const).map((p) => (
          <Button
            key={p}
            size="small"
            variant={preset === p ? 'contained' : 'outlined'}
            onClick={() => setPreset(p)}
            sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
          >
            schema=&quot;{p}&quot;
          </Button>
        ))}
      </Box>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <NestedComments
          key={preset}
          comments={data}
          schema={preset}
          currentUser={DEMO_USERS.admin}
          config={{ linkifyUrls: true, enableBasicFormatting: true }}
        />
      </Paper>
    </Box>
  );
};

export const ThreadingNestingDemo: React.FC = () => {
  const [enableNesting, setEnableNesting] = useState(true);
  const [maxDepth, setMaxDepth] = useState(2);
  const [showThreadLines, setShowThreadLines] = useState(true);
  const [defaultExpanded, setDefaultExpanded] = useState(true);

  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS,
    currentUser: DEMO_USERS.admin,
  });

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', flexWrap: 'wrap', gap: 2.5, alignItems: 'center' }}>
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
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <NestedComments
          key={`exp-${defaultExpanded}`}
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{
            enableNesting,
            maxDepth,
            showThreadLines,
            defaultExpanded,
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
    </Box>
  );
};

export const MentionsDemo: React.FC = () => {
  const [clickedMention, setClickedMention] = useState<string | null>(null);
  const { comments, addComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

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
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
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

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', gap: 2 }}>
        <FormControlLabel
          control={<Switch checked={linkifyUrls} onChange={(e) => setLinkifyUrls(e.target.checked)} size="small" />}
          label="linkifyUrls"
        />
        <FormControlLabel
          control={<Switch checked={enableBasicFormatting} onChange={(e) => setEnableBasicFormatting(e.target.checked)} size="small" />}
          label="enableBasicFormatting"
        />
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{ linkifyUrls, enableBasicFormatting }}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
        />
      </Paper>
    </Box>
  );
};

export const ReactionsDemo: React.FC = () => {
  const [enableReactions, setEnableReactions] = useState(true);
  const [enableEmojiPicker, setEnableEmojiPicker] = useState(true);

  const { comments, reactToComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', gap: 2 }}>
        <FormControlLabel
          control={<Switch checked={enableReactions} onChange={(e) => setEnableReactions(e.target.checked)} size="small" />}
          label="enableReactions"
        />
        <FormControlLabel
          control={<Switch checked={enableEmojiPicker} onChange={(e) => setEnableEmojiPicker(e.target.checked)} size="small" />}
          label="enableEmojiPicker"
        />
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{ enableReactions, enableEmojiPicker }}
          onReactComment={({ id, emoji }) => {
            reactToComment(id, emoji);
          }}
        />
      </Paper>
    </Box>
  );
};
