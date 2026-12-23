'use client';

import React, { useState } from 'react';
import { NestedComments as UniversalComments, useCommentTree } from '../../../lib';
import { antdThemeVars } from '../../../lib/antd';
import { herouiThemeVars } from '../../../lib/heroui';
import { NestedComments as MuiComments } from '../../../lib/mui';
import { CodeBlock } from '../CodeBlock';
import { DEMO_MENTION_USERS, DEMO_USERS, STANDARD_DEMO_COMMENTS } from './sampleData';

type FrameworkKey = 'default' | 'mui' | 'heroui' | 'antd';

const FRAMEWORK_SNIPPETS: Record<FrameworkKey, string> = {
  default: `// Zero UI library dependencies (only React 18/19 required)
import { NestedComments } from 'dot-react-comment-lib';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  mentionUsers={mentionUsers}
  config={{ enableMentions: true, enableBasicFormatting: true, showSearchControl: true }}
/>`,
  mui: `// Full Material UI integration (100% backward compatible with v1.0.x SxProps)
import { NestedComments } from 'dot-react-comment-lib/mui';

<NestedComments
  comments={comments}
  currentUser={currentUser}
  styles={{ commentItem: { borderRadius: 2, border: '1px solid #e2e8f0' } }}
/>`,
  heroui: `// HeroUI (@heroui/react) integration
import { Button, Textarea, Input, Avatar, Chip } from '@heroui/react';
import { NestedComments } from 'dot-react-comment-lib';
import { createHeroUIAdapter, herouiThemeVars } from 'dot-react-comment-lib/heroui';

const herouiAdapter = createHeroUIAdapter({ Button, Textarea, Input, Avatar, Chip });

<NestedComments
  comments={comments}
  currentUser={currentUser}
  uiAdapter={herouiAdapter}
  style={herouiThemeVars}
/>`,
  antd: `// Ant Design (antd) integration
import { Button, Input, Select, Avatar, Tag, Modal } from 'antd';
import { NestedComments } from 'dot-react-comment-lib';
import { createAntdAdapter, antdThemeVars } from 'dot-react-comment-lib/antd';

const antdAdapter = createAntdAdapter({ Button, Input, Select, Avatar, Tag, Modal });

<NestedComments
  comments={comments}
  currentUser={currentUser}
  uiAdapter={antdAdapter}
  style={antdThemeVars}
/>`,
};

export const FrameworkAdapterDemo: React.FC = () => {
  const [framework, setFramework] = useState<FrameworkKey>('default');
  const { comments, addComment, editComment, deleteComment, reactToComment, pinComment } =
    useCommentTree({
      initialData: STANDARD_DEMO_COMMENTS.slice(0, 2),
      currentUser: DEMO_USERS.admin,
    });

  const sharedProps = {
    comments,
    currentUser: DEMO_USERS.admin,
    mentionUsers: DEMO_MENTION_USERS,
    config: {
      enableMentions: true,
      enableBasicFormatting: true,
      showSearchControl: true,
      linkifyUrls: true,
    },
    onSubmitComment: ({ content, parentId }: { content: string; parentId: string | null }) => {
      addComment(content, parentId);
    },
    onEditComment: ({ id, content }: { id: string; content: string }) => editComment(id, content),
    onDeleteComment: ({ id }: { id: string }) => deleteComment(id, true),
    onReactComment: ({ id, emoji }: { id: string; emoji: string }) => reactToComment(id, emoji),
    onPinComment: ({ id }: { id: string }) => pinComment(id),
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-[var(--text-secondary)] m-0">
        Pick your UI framework below — features and props stay the same:
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['default', 'Zero-Dep Default'],
            ['mui', 'Material UI (mui)'],
            ['heroui', 'HeroUI (heroui)'],
            ['antd', 'Ant Design (antd)'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFramework(key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              framework === key
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        {framework === 'mui' ? (
          <MuiComments {...sharedProps} />
        ) : (
          <UniversalComments
            {...sharedProps}
            style={
              framework === 'heroui'
                ? herouiThemeVars
                : framework === 'antd'
                  ? antdThemeVars
                  : undefined
            }
          />
        )}
      </div>

      <CodeBlock code={FRAMEWORK_SNIPPETS[framework]} title={`${framework}-integration.tsx`} />
    </div>
  );
};
