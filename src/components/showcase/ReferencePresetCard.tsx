'use client';

import React, { useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { NestedComments, useCommentTree } from '../../lib/mui';
import { ReferencePreset } from '../../data/referencePresets';
import { DEMO_USERS, STANDARD_DEMO_COMMENTS } from './demos/sampleData';
import { CodeBlock } from './CodeBlock';

export interface ReferencePresetCardProps {
  preset: ReferencePreset;
  globalEnableNesting: boolean;
  globalShowAvatars: boolean | null;
  globalEnableReactions: boolean;
}

function toPascalCase(id: string): string {
  return id
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function indentBlock(json: string, spaces: number): string {
  const pad = ' '.repeat(spaces);
  return json
    .split('\n')
    .map((line, i) => (i === 0 ? line : `${pad}${line}`))
    .join('\n');
}

function buildFullPresetCode(
  preset: ReferencePreset,
  mergedConfig: Record<string, unknown>,
  hasOverride: boolean
): string {
  const componentName = `${toPascalCase(preset.id)}Comments`;
  const paletteObj: Record<string, unknown> = {
    mode: preset.muiMode,
    primary: { main: preset.primaryColor },
    background: {
      paper: preset.paperBg,
      default: preset.paperBg,
    },
  };
  if (preset.textColor) {
    paletteObj.text = { primary: preset.textColor };
  }

  const labelsProp = preset.labels
    ? `\n          labels={${indentBlock(JSON.stringify(preset.labels, null, 2), 10)}}`
    : '';

  const overrideNote = hasOverride
    ? ' // Includes active gallery overrides'
    : '';

  return `// ${preset.name} (${preset.group})
// ${preset.description}
import React from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { NestedComments, useCommentTree } from 'dot-react-comment-lib';

// 1. Scoped MUI theme controlling mode, primary accent, and surface colors
const scopedTheme = createTheme({
  palette: ${indentBlock(JSON.stringify(paletteObj, null, 2), 2)},
  typography: {
    fontFamily: 'inherit',
  },
});

// 2. Sample current user & initial threaded comments
const currentUser = {
  id: 'u1',
  name: 'Aarav Sharma',
  role: 'Admin',
  avatar: 'https://i.pravatar.cc/150?img=11',
};

const initialComments = [
  {
    id: '101',
    parentId: null,
    content: 'Check **${preset.name}** styling with @mentions and https://dot-react-comment-lib.vercel.app',
    createdAt: '2025-02-14T10:30:00.000Z',
    author: currentUser,
    isPinned: true,
    reactions: [{ emoji: '👍', count: 4, userIds: ['u2', 'u3'] }],
  },
];

export function ${componentName}() {
  // 3. Optimistic comment tree state (add, reply, react)
  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: initialComments,
    currentUser,
  });

  return (
    <ThemeProvider theme={scopedTheme}>
      {/* 4. Outer container styling */}
      <Box sx={${indentBlock(JSON.stringify(preset.wrapperSx, null, 2), 6)}}>
        <NestedComments
          comments={comments}
          currentUser={currentUser}
          // 5. Feature & layout configuration${overrideNote}
          config={${indentBlock(JSON.stringify(mergedConfig, null, 2), 10)}}
          // 6. Slot-level sx overrides for this preset
          styles={${indentBlock(JSON.stringify(preset.styles, null, 2), 10)}}${labelsProp}
          onSubmitComment={({ content, parentId }) => addComment(content, parentId)}
          onReactComment={({ id, emoji }) => reactToComment(id, emoji)}
        />
      </Box>
    </ThemeProvider>
  );
}`;
}

export const ReferencePresetCard: React.FC<ReferencePresetCardProps> = ({
  preset,
  globalEnableNesting,
  globalShowAvatars,
  globalEnableReactions,
}) => {
  const [view, setView] = useState<'preview' | 'code'>('preview');

  const { comments, addComment, reactToComment } = useCommentTree({
    initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
    currentUser: DEMO_USERS.admin,
  });

  const scopedTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: preset.muiMode,
          primary: { main: preset.primaryColor },
          background: {
            paper: preset.paperBg,
            default: preset.paperBg,
          },
          ...(preset.textColor
            ? {
                text: {
                  primary: preset.textColor,
                },
              }
            : {}),
        },
        typography: {
          fontFamily: 'inherit',
        },
      }),
    [preset]
  );

  const mergedConfig = useMemo(
    () => ({
      ...preset.config,
      enableNesting: globalEnableNesting,
      enableReactions: globalEnableReactions,
      showAvatars: globalShowAvatars !== null ? globalShowAvatars : preset.config.showAvatars ?? true,
      showSortControl: false,
      linkifyUrls: true,
      enableBasicFormatting: true,
    }),
    [preset.config, globalEnableNesting, globalEnableReactions, globalShowAvatars]
  );

  const liveCodeExample = useMemo(() => {
    const hasOverride =
      !globalEnableNesting || !globalEnableReactions || globalShowAvatars !== null;
    return buildFullPresetCode(preset, mergedConfig, hasOverride);
  }, [preset, mergedConfig, globalEnableNesting, globalEnableReactions, globalShowAvatars]);

  return (
    <Paper
      variant="outlined"
      sx={{
        minWidth: 0,
        borderRadius: 3,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
      }}
    >
      {/* Card Header */}
      <Box
        sx={{
          p: 2.25,
          borderBottom: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 1.5,
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ flex: 1, minWidth: 220 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {preset.name}
            </Typography>
            <Chip
              label={preset.group}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ height: 21, fontSize: '0.7rem', fontWeight: 600 }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
            {preset.description}
          </Typography>
        </Box>

        {/* Swatches + View Toggle */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {preset.swatches.map((hex, i) => (
              <Tooltip key={i} title={hex} arrow>
                <Box
                  sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    bgcolor: hex,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                />
              </Tooltip>
            ))}
          </Box>

          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Button
              size="small"
              variant={view === 'preview' ? 'contained' : 'outlined'}
              startIcon={<VisibilityOutlinedIcon fontSize="small" />}
              onClick={() => setView('preview')}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 1.5, boxShadow: 'none' }}
            >
              Live
            </Button>
            <Button
              size="small"
              variant={view === 'code' ? 'contained' : 'outlined'}
              startIcon={<CodeRoundedIcon fontSize="small" />}
              onClick={() => setView('code')}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 1.5, boxShadow: 'none' }}
            >
              Code
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Card Body: Live Scoped Preview OR Code */}
      <Box sx={{ p: 2, flex: 1, minWidth: 0 }}>
        {view === 'preview' ? (
          <ThemeProvider theme={scopedTheme}>
            <Box sx={preset.wrapperSx}>
              <NestedComments
                comments={comments}
                currentUser={DEMO_USERS.admin}
                config={mergedConfig}
                styles={preset.styles}
                labels={preset.labels}
                onSubmitComment={({ content, parentId }) => {
                  addComment(content, parentId);
                }}
                onReactComment={({ id, emoji }) => {
                  reactToComment(id, emoji);
                }}
              />
            </Box>
          </ThemeProvider>
        ) : (
          <CodeBlock
            code={liveCodeExample}
            title={`${preset.id}.tsx (full explanatory recipe)`}
            maxHeightClassName="max-h-[440px] overflow-y-auto"
          />
        )}
      </Box>
    </Paper>
  );
};
