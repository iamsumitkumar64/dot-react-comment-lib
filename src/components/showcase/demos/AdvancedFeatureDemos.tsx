'use client';

import React, { useMemo, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import { NestedComments, useCommentTree } from '../../../lib/mui';
import { CodeBlock } from '../CodeBlock';
import { DEMO_USERS, STANDARD_DEMO_COMMENTS } from './sampleData';

export const PermissionsDemo: React.FC = () => {
  const [roleKey, setRoleKey] = useState<'admin' | 'author' | 'guest'>('admin');
  const currentUser = DEMO_USERS[roleKey];

  const { comments, addComment, editComment, deleteComment, pinComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 3),
    currentUser,
  });

  const liveCode = useMemo(
    () => `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

// Active currentUser: ${currentUser.name} (${currentUser.role})
const currentUser = ${JSON.stringify(currentUser, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function PermissionsExample() {
  const { comments, addComment, editComment, deleteComment, pinComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      permissions={{
        canReply: (_, u) => u?.role !== 'Guest',
        canReact: (_, u) => u?.role !== 'Guest',
        canEdit: (c, u) => c.author.id === u?.id,
        canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
        canPin: (_, u) => u?.role === 'Admin',
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId, currentUser)}
      onEditComment={({ id, content }) => editComment(id, content)}
      onDeleteComment={({ id }) => deleteComment(id, true)}
      onPinComment={({ id }) => pinComment(id)}
    />
  );
}`,
    [currentUser]
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
        {(['admin', 'author', 'guest'] as const).map((r) => (
          <Button
            key={r}
            size="small"
            variant={roleKey === r ? 'contained' : 'outlined'}
            onClick={() => setRoleKey(r)}
            sx={{ textTransform: 'none', borderRadius: 2, fontWeight: 600 }}
          >
            View as {DEMO_USERS[r].role} ({DEMO_USERS[r].name})
          </Button>
        ))}
      </Box>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={currentUser}
          permissions={{
            canReply: (_, u) => u?.role !== 'Guest',
            canReact: (_, u) => u?.role !== 'Guest',
            canEdit: (c, u) => c.author.id === u?.id,
            canDelete: (c, u) => u?.role === 'Admin' || c.author.id === u?.id,
            canPin: (_, u) => u?.role === 'Admin',
          }}
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId, currentUser);
          }}
          onEditComment={({ id, content }) => {
            editComment(id, content);
          }}
          onDeleteComment={({ id }) => {
            deleteComment(id, true);
          }}
          onPinComment={({ id }) => {
            pinComment(id);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="PermissionsRBAC.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const SoftDeleteModerationDemo: React.FC = () => {
  const [softDeleteHandling, setSoftDeleteHandling] = useState<'placeholder' | 'hide'>('placeholder');
  const { comments, deleteComment, pinComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(3, 5).concat(STANDARD_DEMO_COMMENTS.slice(0, 1)),
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = useMemo(
    () => `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(3, 5), null, 2)};

export function SoftDeleteExample() {
  const { comments, deleteComment, pinComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      config={{
        softDeleteHandling: '${softDeleteHandling}',
      }}
      permissions={{ canPin: true, canDelete: true }}
      onDeleteComment={({ id }) => deleteComment(id, ${softDeleteHandling === 'placeholder'})}
      onPinComment={({ id }) => pinComment(id)}
    />
  );
}`,
    [softDeleteHandling]
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        {(['placeholder', 'hide'] as const).map((mode) => (
          <Button
            key={mode}
            size="small"
            variant={softDeleteHandling === mode ? 'contained' : 'outlined'}
            onClick={() => setSoftDeleteHandling(mode)}
            sx={{ textTransform: 'none', borderRadius: 2 }}
          >
            softDeleteHandling=&quot;{mode}&quot;
          </Button>
        ))}
      </Box>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{ softDeleteHandling }}
          permissions={{ canPin: true, canDelete: true }}
          onDeleteComment={({ id }) => {
            deleteComment(id, softDeleteHandling === 'placeholder');
          }}
          onPinComment={({ id }) => {
            pinComment(id);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="SoftDeleteConfig.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const SearchDeepLinkDemo: React.FC = () => {
  const [highlightedId, setHighlightedId] = useState<string | null>('103');

  const liveCode = useMemo(
    () => `import { NestedComments } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const comments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function SearchAndDeepLinkExample() {
  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      highlightedCommentId={${highlightedId ? `'${highlightedId}'` : 'null'}}
      config={{
        showSearchControl: true,
        defaultExpanded: false,
        enableBasicFormatting: true,
      }}
    />
  );
}`,
    [highlightedId]
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
        <Button
          size="small"
          variant={highlightedId === '103' ? 'contained' : 'outlined'}
          onClick={() => setHighlightedId('103')}
          sx={{ textTransform: 'none', borderRadius: 2 }}
        >
          Deep-link to #103 (nested reply)
        </Button>
        <Button
          size="small"
          variant={highlightedId === '101' ? 'contained' : 'outlined'}
          onClick={() => setHighlightedId('101')}
          sx={{ textTransform: 'none', borderRadius: 2 }}
        >
          Deep-link to #101
        </Button>
        <Button
          size="small"
          variant="text"
          onClick={() => setHighlightedId(null)}
          sx={{ textTransform: 'none' }}
        >
          Clear highlight
        </Button>
      </Box>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={STANDARD_DEMO_COMMENTS}
          currentUser={DEMO_USERS.admin}
          highlightedCommentId={highlightedId}
          config={{
            showSearchControl: true,
            defaultExpanded: false,
            enableBasicFormatting: true,
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="SearchAndDeepLink.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const PaginationDemo: React.FC = () => {
  const [extraCount, setExtraCount] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [extraRepliesLoaded, setExtraRepliesLoaded] = useState(false);

  const baseComments = [
    {
      id: 'pg-1',
      parentId: null,
      content: 'Thread with lazy-loaded replies (`replyCount: 3`, 1 loaded initially).',
      createdAt: '2025-02-14T09:00:00.000Z',
      author: DEMO_USERS.admin,
      replyCount: 3,
      replies: [
        {
          id: 'pg-1-r1',
          parentId: 'pg-1',
          content: 'Initial loaded reply #1.',
          createdAt: '2025-02-14T09:05:00.000Z',
          author: DEMO_USERS.author,
        },
        ...(extraRepliesLoaded
          ? [
              {
                id: 'pg-1-r2',
                parentId: 'pg-1',
                content: 'Lazy-loaded reply #2!',
                createdAt: '2025-02-14T09:10:00.000Z',
                author: DEMO_USERS.member,
              },
              {
                id: 'pg-1-r3',
                parentId: 'pg-1',
                content: 'Lazy-loaded reply #3!',
                createdAt: '2025-02-14T09:15:00.000Z',
                author: DEMO_USERS.admin,
              },
            ]
          : []),
      ],
    },
    ...Array.from({ length: extraCount }).map((_, idx) => ({
      id: `pg-extra-${idx}`,
      parentId: null,
      content: `Paginated root comment #${idx + 2} loaded via onLoadMore().`,
      createdAt: '2025-02-14T08:00:00.000Z',
      author: DEMO_USERS.member,
    })),
  ];

  const handleLoadMore = async () => {
    setIsLoadingMore(true);
    await new Promise((r) => setTimeout(r, 500));
    setExtraCount((c) => c + 1);
    setIsLoadingMore(false);
  };

  const handleLoadReplies = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setExtraRepliesLoaded(true);
  };

  const liveCode = `import { NestedComments } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const comments = ${JSON.stringify(baseComments, null, 2)};

export function PaginationExample({ handleLoadMore, handleLoadReplies }) {
  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      hasMore={${extraCount < 2}}
      isLoadingMore={${isLoadingMore}}
      onLoadMore={handleLoadMore}
      onLoadReplies={handleLoadReplies}
    />
  );
}`;

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={baseComments}
          currentUser={DEMO_USERS.admin}
          hasMore={extraCount < 2}
          isLoadingMore={isLoadingMore}
          onLoadMore={handleLoadMore}
          onLoadReplies={handleLoadReplies}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="PaginationAndLazyReplies.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const OptimisticTreeDemo: React.FC = () => {
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { comments, addComment, runOptimistic } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
    onError: () => setErrorMsg('API failed — optimistic change was rolled back automatically!'),
  });

  const liveCode = useMemo(
    () => `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function OptimisticRollbackExample() {
  const { comments, addComment, runOptimistic } = useCommentTree({
    initialData: initialComments,
    currentUser,
    onError: (err) => console.error('Rolled back:', err.message),
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      onSubmitComment={async ({ content, parentId }) => {
        await runOptimistic(
          () => addComment(content, parentId),
          async () => {
            ${simulateFailure ? "// Simulated failure triggers automatic rollback\n            throw new Error('Simulated 500');" : '// Persist to your API\n            await api.postComment({ content, parentId });'}
          }
        );
      }}
    />
  );
}`,
    [simulateFailure]
  );

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <FormControlLabel
          control={<Switch checked={simulateFailure} onChange={(e) => setSimulateFailure(e.target.checked)} size="small" />}
          label="Simulate API failure (tests rollback)"
        />
      </Paper>
      {errorMsg && (
        <Alert severity="error" onClose={() => setErrorMsg(null)} sx={{ mb: 2 }}>
          {errorMsg}
        </Alert>
      )}
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          onSubmitComment={async ({ content, parentId }) => {
            setErrorMsg(null);
            await runOptimistic(
              () => addComment(content, parentId),
              async () => {
                await new Promise((r) => setTimeout(r, 450));
                if (simulateFailure) throw new Error('Simulated 500');
              }
            );
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="OptimisticRollback.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};

export const CustomStylesRenderersDemo: React.FC = () => {
  const [showAvatars, setShowAvatars] = useState(true);
  const [roundedBubble, setRoundedBubble] = useState(true);

  const { comments, addComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const liveCode = useMemo(
    () => `import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

const currentUser = ${JSON.stringify(DEMO_USERS.admin, null, 2)};

const initialComments = ${JSON.stringify(STANDARD_DEMO_COMMENTS.slice(0, 2), null, 2)};

export function CustomStylesExample() {
  const { comments, addComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <NestedComments
      comments={comments}
      currentUser={currentUser}
      config={{ showAvatars: ${showAvatars}, avatarShape: 'rounded' }}
      labels={{ title: 'Community Discussion', postButton: 'Publish' }}
      styles={${
        roundedBubble
          ? `{
        commentItem: {
          p: 1.5,
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.default',
        },
        composerSubmitButton: { borderRadius: 99 },
      }`
          : '{}'
      }}
      onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
    />
  );
}`,
    [showAvatars, roundedBubble]
  );

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <FormControlLabel
          control={<Switch checked={showAvatars} onChange={(e) => setShowAvatars(e.target.checked)} size="small" />}
          label="showAvatars"
        />
        <FormControlLabel
          control={<Switch checked={roundedBubble} onChange={(e) => setRoundedBubble(e.target.checked)} size="small" />}
          label="Bubble card styles"
        />
      </Paper>
      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2.5, mb: 2.5 }}>
        <NestedComments
          comments={comments}
          currentUser={DEMO_USERS.admin}
          config={{ showAvatars, avatarShape: 'rounded' }}
          labels={{ title: 'Community Discussion', postButton: 'Publish' }}
          styles={
            roundedBubble
              ? {
                  commentItem: {
                    p: 1.5,
                    borderRadius: 2.5,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.default',
                  },
                  composerSubmitButton: { borderRadius: 99 },
                }
              : {}
          }
          onSubmitComment={({ content, parentId }) => {
            addComment(content, parentId);
          }}
        />
      </Paper>
      <CodeBlock
        code={liveCode}
        title="CustomStylesAndLabels.tsx (with data & live params)"
        maxHeightClassName="max-h-[420px] overflow-y-auto"
      />
    </Box>
  );
};
