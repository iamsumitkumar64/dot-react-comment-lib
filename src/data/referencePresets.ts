import type { CSSProperties } from 'react';
import type { CommentCustomStyles, CommentLabels, NestedCommentsConfig } from '../lib';

export type ReferenceGroup =
  | 'Modern & Minimal'
  | 'Professional & Editorial'
  | 'Community & Forum'
  | 'Developer & Code Review'
  | 'Social & Media'
  | 'Support & SaaS Helpdesk'
  | 'Robotic & Sci-Fi'
  | 'Unrealistic & Experimental'
  | 'Retro & Gaming';

export interface ReferencePreset {
  id: string;
  name: string;
  group: ReferenceGroup;
  description: string;
  swatches: [string, string, string];
  colorScheme: 'light' | 'dark';
  primaryColor: string;
  paperBg: string;
  textColor?: string;
  wrapperStyle: CSSProperties;
  config: Partial<NestedCommentsConfig>;
  styles: CommentCustomStyles;
  labels?: Partial<CommentLabels>;
  codeExample: string;
}

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  'Modern & Minimal',
  'Professional & Editorial',
  'Community & Forum',
  'Developer & Code Review',
  'Social & Media',
  'Support & SaaS Helpdesk',
  'Robotic & Sci-Fi',
  'Unrealistic & Experimental',
  'Retro & Gaming',
];

export const REFERENCE_PRESETS: ReferencePreset[] = [
  {
    id: 'modern-saas',
    name: 'Modern SaaS (Linear)',
    group: 'Modern & Minimal',
    description: 'Crisp 1px slate borders, indigo accents, rounded pills, and clean elevation.',
    swatches: ['#4F46E5', '#F8FAFC', '#0F172A'],
    colorScheme: 'light',
    primaryColor: '#4F46E5',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F8FAFC', padding: 16, borderRadius: 12 },
    config: { avatarShape: 'circle', indentSize: 26, showThreadLines: true },
    styles: {
      commentItem: {
        padding: 12,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
      },
      composerSubmitButton: { borderRadius: 8, textTransform: 'none', fontWeight: 700 },
      reactionChip: { borderRadius: 6 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' },
    composerSubmitButton: { borderRadius: 8, fontWeight: 700 },
  }}
/>`,
  },
  {
    id: 'minimalist-zen',
    name: 'Minimalist Zen',
    group: 'Modern & Minimal',
    description: 'Ultra-airy whitespace, avatars hidden, and whisper-quiet hairline dividers.',
    swatches: ['#18181B', '#FFFFFF', '#A1A1AA'],
    colorScheme: 'light',
    primaryColor: '#18181B',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12 },
    config: { showAvatars: false, showThreadLines: true, indentSize: 20 },
    styles: {
      header: { borderBottom: '1px solid #F4F4F5' },
      commentItem: { paddingBlock: 8, borderBottom: '1px solid #F4F4F5' },
      threadLine: { backgroundColor: '#E4E4E7' },
      composerInput: { boxShadow: 'none', border: '1px solid #E4E4E7', borderRadius: 8 },
    },
    labels: { title: 'Notes', postButton: 'Post' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ showAvatars: false, indentSize: 20 }}
  labels={{ title: 'Notes', postButton: 'Post' }}
  styles={{
    commentItem: { paddingBlock: 8, borderBottom: '1px solid #F4F4F5' },
    threadLine: { backgroundColor: '#E4E4E7' },
  }}
/>`,
  },
  {
    id: 'high-contrast-a11y',
    name: 'High-Contrast A11y',
    group: 'Modern & Minimal',
    description: 'Pure black & white surfaces, 2px high-visibility borders, and bold yellow accents.',
    swatches: ['#000000', '#FFD600', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#000000',
    paperBg: '#FFFFFF',
    textColor: '#000000',
    wrapperStyle: { backgroundColor: '#FFFFFF', padding: 16, border: '2px solid #000000', borderRadius: 8 },
    config: { avatarShape: 'square', showThreadLines: true },
    styles: {
      commentItem: { padding: 12, border: '2px solid #000000', borderRadius: 4, backgroundColor: '#FFFFFF' },
      authorName: { fontWeight: 800, color: '#000000' },
      composerSubmitButton: { backgroundColor: '#FFD600', color: '#000000', fontWeight: 800, border: '2px solid #000000' },
      threadLine: { backgroundColor: '#000000', width: '2px' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  styles={{
    commentItem: { padding: 12, border: '2px solid #000', borderRadius: 4 },
    composerSubmitButton: { backgroundColor: '#FFD600', color: '#000', border: '2px solid #000' },
  }}
/>`,
  },
  {
    id: 'corporate-pro',
    name: 'Corporate Professional',
    group: 'Professional & Editorial',
    description: 'Enterprise Jira/Slack tone with rounded-square avatars and structured badges.',
    swatches: ['#0F4C81', '#F1F5F9', '#334155'],
    colorScheme: 'light',
    primaryColor: '#0F4C81',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F1F5F9', padding: 16, borderRadius: 8 },
    config: { avatarShape: 'rounded', composerPosition: 'top', showSortControl: true },
    styles: {
      commentItem: {
        padding: 14,
        backgroundColor: '#FFFFFF',
        borderLeft: '3px solid #0F4C81',
        borderRadius: 4,
        boxShadow: '0 1px 3px rgba(15,23,42,0.06)',
      },
      authorBadge: { backgroundColor: '#E0F2FE', color: '#0F4C81', fontWeight: 700 },
    },
    labels: { title: 'Activity & Notes', postButton: 'Publish Note' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'rounded' }}
  labels={{ title: 'Activity & Notes', postButton: 'Publish Note' }}
  styles={{
    commentItem: { padding: 14, backgroundColor: '#FFF', borderLeft: '3px solid #0F4C81', borderRadius: 4 },
  }}
/>`,
  },
  {
    id: 'editorial-magazine',
    name: 'Editorial Magazine',
    group: 'Professional & Editorial',
    description: 'Warm cream paper, serif typography, and refined literary quote styling.',
    swatches: ['#9A3412', '#FAF7F2', '#292524'],
    colorScheme: 'light',
    primaryColor: '#9A3412',
    paperBg: '#FAF7F2',
    textColor: '#292524',
    wrapperStyle: { backgroundColor: '#FAF7F2', padding: 20, borderRadius: 8, fontFamily: 'Georgia, serif' },
    config: { avatarShape: 'circle', indentSize: 24 },
    styles: {
      title: { fontFamily: 'Georgia, serif', fontSize: '1.35rem' },
      commentBody: { fontFamily: 'Georgia, serif', fontSize: '0.95rem', lineHeight: 1.7 },
      commentItem: { paddingBlock: 10, borderBottom: '1px solid #E7E5E4' },
      threadLine: { backgroundColor: '#D6D3D1' },
    },
    labels: { title: 'Reader Letters', postButton: 'Submit Letter' },
    codeExample: `<NestedComments
  comments={comments}
  labels={{ title: 'Reader Letters', postButton: 'Submit Letter' }}
  styles={{
    title: { fontFamily: 'Georgia, serif' },
    commentBody: { fontFamily: 'Georgia, serif', lineHeight: 1.7 },
  }}
/>`,
  },
  {
    id: 'academic-paper',
    name: 'Academic / Peer Review',
    group: 'Professional & Editorial',
    description: 'Ivory parchment surface with formal peer-review labels and crisp indented citations.',
    swatches: ['#374151', '#FFFBEB', '#1F2937'],
    colorScheme: 'light',
    primaryColor: '#374151',
    paperBg: '#FFFDF7',
    wrapperStyle: { backgroundColor: '#FFFDF7', padding: 16, border: '1px solid #E5E7EB', borderRadius: 4 },
    config: { showAvatars: false, defaultExpanded: true },
    styles: {
      commentItem: { paddingLeft: 12, borderLeft: '2px solid #9CA3AF' },
      composerInput: { borderRadius: 4, backgroundColor: '#FFFFFF' },
    },
    labels: { title: 'Peer Annotations', postButton: 'Add Annotation', replyAction: 'Cite / Reply' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ showAvatars: false }}
  labels={{ title: 'Peer Annotations', postButton: 'Add Annotation', replyAction: 'Cite / Reply' }}
  styles={{ commentItem: { pl: 1.5, borderLeft: '2px solid #9CA3AF' } }}
/>`,
  },
  {
    id: 'classic-forum',
    name: 'Classic Dense Forum',
    group: 'Professional & Editorial',
    description: 'Compact, high-density threaded forum layout with bottom composer.',
    swatches: ['#2563EB', '#F8FAFC', '#64748B'],
    colorScheme: 'light',
    primaryColor: '#2563EB',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F8FAFC', padding: 12, border: '1px solid #CBD5E1', borderRadius: 6 },
    config: { composerPosition: 'bottom', indentSize: 18, avatarShape: 'square' },
    styles: {
      commentItem: { marginBlock: 6, padding: 8, backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 4 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ composerPosition: 'bottom', indentSize: 18, avatarShape: 'square' }}
  styles={{ commentItem: { my: 0.75, padding: 8, backgroundColor: '#FFF', border: '1px solid #E2E8F0' } }}
/>`,
  },
  {
    id: 'robotic-cybernetic',
    name: 'Robotic / Cybernetic HUD',
    group: 'Robotic & Sci-Fi',
    description: 'Deep obsidian HUD with neon cyan borders, monospace text, and glowing thread lines.',
    swatches: ['#00F0FF', '#050B14', '#0EA5E9'],
    colorScheme: 'dark',
    primaryColor: '#00F0FF',
    paperBg: '#091322',
    textColor: '#E0F2FE',
    wrapperStyle: {
      backgroundColor: '#050B14',
      padding: 16,
      borderRadius: 6,
      border: '1px solid rgba(0, 240, 255, 0.35)',
      fontFamily: 'monospace',
    },
    config: { avatarShape: 'square', showThreadLines: true },
    styles: {
      title: { fontFamily: 'monospace', color: '#00F0FF', letterSpacing: '0.06em' },
      commentItem: {
        padding: 12,
        backgroundColor: 'rgba(14, 165, 233, 0.06)',
        border: '1px solid rgba(0, 240, 255, 0.28)',
        borderRadius: 4,
      },
      commentBody: { fontFamily: 'monospace', color: '#E0F2FE' },
      threadLine: { backgroundColor: '#00F0FF', boxShadow: '0 0 8px #00F0FF' },
      composerSubmitButton: { backgroundColor: '#00F0FF', color: '#050B14', fontWeight: 800, borderRadius: 2 },
    },
    labels: { title: 'SYS://LOGS', postButton: 'TRANSMIT' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  labels={{ title: 'SYS://LOGS', postButton: 'TRANSMIT' }}
  styles={{
    commentItem: { backgroundColor: 'rgba(14,165,233,0.06)', border: '1px solid rgba(0,240,255,0.28)' },
    threadLine: { backgroundColor: '#00F0FF', boxShadow: '0 0 8px #00F0FF' },
  }}
/>`,
  },
  {
    id: 'engineering-blueprint',
    name: 'Engineering Blueprint',
    group: 'Robotic & Sci-Fi',
    description: 'CAD-style blueprint grid background with dashed cyan borders and technical labels.',
    swatches: ['#38BDF8', '#0C2D48', '#E0F2FE'],
    colorScheme: 'dark',
    primaryColor: '#38BDF8',
    paperBg: '#0E3554',
    textColor: '#E0F2FE',
    wrapperStyle: {
      backgroundColor: '#0C2D48',
      backgroundImage:
        'linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
      padding: 16,
      borderRadius: 8,
      border: '1px dashed #38BDF8',
    },
    config: { avatarShape: 'square' },
    styles: {
      commentItem: { padding: 12, border: '1px dashed rgba(56,189,248,0.55)', backgroundColor: 'rgba(12,45,72,0.75)', borderRadius: 4 },
      commentBody: { fontFamily: 'monospace' },
      threadLine: { borderLeft: '1.5px dashed #38BDF8', backgroundColor: 'transparent' },
    },
    labels: { title: 'SPEC // THREAD', postButton: 'COMMIT' },
    codeExample: `<NestedComments
  comments={comments}
  labels={{ title: 'SPEC // THREAD', postButton: 'COMMIT' }}
  styles={{
    commentItem: { border: '1px dashed rgba(56,189,248,0.55)', backgroundColor: 'rgba(12,45,72,0.75)' },
  }}
/>`,
  },
  {
    id: 'cosmic-nebula',
    name: 'Cosmic Nebula',
    group: 'Robotic & Sci-Fi',
    description: 'Deep space violet-to-indigo gradient with glowing magenta chips.',
    swatches: ['#E879F9', '#120826', '#A855F7'],
    colorScheme: 'dark',
    primaryColor: '#E879F9',
    paperBg: '#1B0E36',
    textColor: '#F5F3FF',
    wrapperStyle: {
      background: 'linear-gradient(135deg, #0F0728 0%, #240B4C 100%)',
      padding: 18,
      borderRadius: 12,
      border: '1px solid rgba(232, 121, 249, 0.3)',
    },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        padding: 12,
        borderRadius: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(232, 121, 249, 0.25)',
      },
      threadLine: { backgroundColor: '#A855F7' },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(232,121,249,0.25)', borderRadius: 10 },
    threadLine: { backgroundColor: '#A855F7' },
  }}
/>`,
  },
  {
    id: 'liquid-glass',
    name: 'Unrealistic Liquid Glass',
    group: 'Unrealistic & Experimental',
    description: 'Frosted translucent glassmorphism floating over a vivid aurora gradient.',
    swatches: ['#EC4899', '#6366F1', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#4F46E5',
    paperBg: 'rgba(255, 255, 255, 0.72)',
    wrapperStyle: {
      background: 'linear-gradient(135deg, #C7D2FE 0%, #FBCFE8 50%, #A7F3D0 100%)',
      padding: 20,
      borderRadius: 16,
    },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        padding: 14,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(255, 255, 255, 0.85)',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.12)',
      },
      composerInput: {
        backgroundColor: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(12px)',
        borderRadius: 12,
      },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: {
      padding: 14,
      borderRadius: 12,
      backgroundColor: 'rgba(255,255,255,0.65)',
      backdropFilter: 'blur(14px)',
      border: '1px solid rgba(255,255,255,0.85)',
    },
  }}
/>`,
  },
  {
    id: 'neo-brutalist',
    name: 'Neo-Brutalist Pop',
    group: 'Unrealistic & Experimental',
    description: 'Thick 2.5px black outlines, hard offset shadows, and bold acid yellow buttons.',
    swatches: ['#FACC15', '#000000', '#FB7185'],
    colorScheme: 'light',
    primaryColor: '#000000',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#FEF08A', padding: 16, border: '3px solid #000000', borderRadius: 8 },
    config: { avatarShape: 'square' },
    styles: {
      commentItem: {
        padding: 12,
        backgroundColor: '#FFFFFF',
        border: '2.5px solid #000000',
        borderRadius: 6,
        boxShadow: '4px 4px 0px #000000',
      },
      composerInput: { border: '2.5px solid #000000', borderRadius: 6, boxShadow: '4px 4px 0px #000000' },
      composerSubmitButton: { backgroundColor: '#FB7185', color: '#000000', border: '2px solid #000000', fontWeight: 800 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  styles={{
    commentItem: { padding: 12, backgroundColor: '#FFF', border: '2.5px solid #000', boxShadow: '4px 4px 0 #000' },
    composerSubmitButton: { backgroundColor: '#FB7185', color: '#000', border: '2px solid #000' },
  }}
/>`,
  },
  {
    id: 'soft-clay',
    name: 'Soft Clay / Neumorphic',
    group: 'Unrealistic & Experimental',
    description: 'Tactile extruded dual-shadows on warm light clay with pill-rounded controls.',
    swatches: ['#6366F1', '#EAECEF', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#6366F1',
    paperBg: '#EAECEF',
    wrapperStyle: { backgroundColor: '#EAECEF', padding: 20, borderRadius: 16 },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        padding: 14,
        borderRadius: 14,
        backgroundColor: '#EAECEF',
        boxShadow: '6px 6px 12px #d1d5db, -6px -6px 12px #ffffff',
      },
      composerInput: {
        borderRadius: 14,
        backgroundColor: '#EAECEF',
        border: 'none',
        boxShadow: 'inset 4px 4px 8px #d1d5db, inset -4px -4px 8px #ffffff',
      },
      composerSubmitButton: { borderRadius: 99 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: {
      padding: 14,
      borderRadius: 14,
      backgroundColor: '#EAECEF',
      boxShadow: '6px 6px 12px #d1d5db, -6px -6px 12px #ffffff',
    },
  }}
/>`,
  },
  {
    id: 'pastel-kawaii',
    name: 'Pastel Bubble',
    group: 'Unrealistic & Experimental',
    description: 'Playful rose-lavender pastel cards, 20px pill bubbles, and custom cute quick reactions.',
    swatches: ['#EC4899', '#FDF2F8', '#A855F7'],
    colorScheme: 'light',
    primaryColor: '#DB2777',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#FDF2F8', padding: 18, borderRadius: 16, border: '1px solid #FBCFE8' },
    config: { quickReactions: ['💖', '✨', '🌸', '🍓', '🫶', '🎉'] },
    styles: {
      commentItem: { padding: 12, borderRadius: 16, backgroundColor: '#FFFFFF', border: '1.5px solid #FBCFE8' },
      composerSubmitButton: { borderRadius: 99, backgroundColor: '#EC4899' },
      reactionChip: { borderRadius: 99, borderColor: '#FBCFE8' },
    },
    labels: { title: 'Sweet Notes ✨', postButton: 'Send 💖' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ quickReactions: ['💖', '✨', '🌸', '🍓', '🫶', '🎉'] }}
  labels={{ title: 'Sweet Notes ✨', postButton: 'Send 💖' }}
  styles={{ commentItem: { padding: 12, borderRadius: 16, border: '1.5px solid #FBCFE8' } }}
/>`,
  },
  {
    id: 'crt-terminal',
    name: 'Retro CRT Terminal',
    group: 'Retro & Gaming',
    description: 'Old-school phosphor green terminal (`#22C55E`) on pitch slate with CLI labels.',
    swatches: ['#22C55E', '#020617', '#16A34A'],
    colorScheme: 'dark',
    primaryColor: '#22C55E',
    paperBg: '#020617',
    textColor: '#4ADE80',
    wrapperStyle: {
      backgroundColor: '#020617',
      padding: 16,
      borderRadius: 4,
      border: '1px solid #22C55E',
      fontFamily: 'monospace',
    },
    config: { showAvatars: false },
    styles: {
      title: { fontFamily: 'monospace', color: '#22C55E' },
      commentItem: { padding: 8, borderLeft: '2px solid #22C55E', backgroundColor: 'rgba(34,197,94,0.04)' },
      commentBody: { fontFamily: 'monospace', color: '#86EFAC' },
      authorName: { fontFamily: 'monospace', color: '#22C55E' },
      composerSubmitButton: { backgroundColor: '#22C55E', color: '#020617', fontFamily: 'monospace', fontWeight: 800 },
    },
    labels: { title: '$ cat comments.log', postButton: 'ECHO >>' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ showAvatars: false }}
  labels={{ title: '$ cat comments.log', postButton: 'ECHO >>' }}
  styles={{
    commentBody: { fontFamily: 'monospace', color: '#86EFAC' },
    commentItem: { borderLeft: '2px solid #22C55E' },
  }}
/>`,
  },
  {
    id: 'gaming-discord',
    name: 'Gaming / Discord Dark',
    group: 'Retro & Gaming',
    description: 'Charcoal `#1E1F22` gaming dark mode with blurple `#5865F2` chips and compact rows.',
    swatches: ['#5865F2', '#1E1F22', '#2B2D31'],
    colorScheme: 'dark',
    primaryColor: '#5865F2',
    paperBg: '#2B2D31',
    textColor: '#F2F3F5',
    wrapperStyle: { backgroundColor: '#1E1F22', padding: 16, borderRadius: 10 },
    config: { avatarShape: 'circle', indentSize: 22 },
    styles: {
      commentItem: { padding: 10, borderRadius: 8, backgroundColor: '#2B2D31' },
      authorBadge: { backgroundColor: '#5865F2', color: '#FFFFFF', fontWeight: 700 },
      composerInput: { backgroundColor: '#383A40', borderRadius: 8 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { padding: 10, borderRadius: 8, backgroundColor: '#2B2D31' },
    authorBadge: { backgroundColor: '#5865F2', color: '#FFFFFF' },
  }}
/>`,
  },
  {
    id: 'forum-reddit-upvote',
    name: 'Forum Upvote Thread',
    group: 'Community & Forum',
    description: 'Reddit-style `updown` voting pills, reply truncation (`initialVisibleReplies: 2`), and permalink Copy Link.',
    swatches: ['#FF4500', '#FFFFFF', '#F8FAFC'],
    colorScheme: 'light',
    primaryColor: '#FF4500',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F8FAFC', padding: 16, borderRadius: 12 },
    config: { voteMode: 'updown', initialVisibleReplies: 2, indentMode: 'capped', maxVisualDepth: 3, continueThreadDepth: 4, indentSize: 22 },
    styles: {
      commentItem: { padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', marginBottom: 8 },
      threadLine: { backgroundColor: '#CBD5E1' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ voteMode: 'updown', initialVisibleReplies: 2 }}
  getCommentUrl={(c) => \`#comment-\${c.id}\`}
  onVoteComment={({ id, direction }) => voteComment(id, direction)}
/>`,
  },
  {
    id: 'product-launch-feedback',
    name: 'Product Launch Feedback',
    group: 'Community & Forum',
    description: 'Warm coral upvote-only board with rounded avatars and clean feedback cards.',
    swatches: ['#E11D48', '#FFF1F2', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#E11D48',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#FFF1F2', padding: 16, borderRadius: 14 },
    config: { voteMode: 'upvote', avatarShape: 'rounded', showCharacterCount: true },
    styles: {
      commentItem: { padding: 12, borderRadius: 12, backgroundColor: '#FFFFFF', border: '1px solid #FECDD3' },
      composerSubmitButton: { borderRadius: 999 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ voteMode: 'upvote', avatarShape: 'rounded', showCharacterCount: true }}
/>`,
  },
  {
    id: 'github-pr-review',
    name: 'GitHub PR Review Thread',
    group: 'Developer & Code Review',
    description: 'Monospace-friendly review boxes with inline formatting, character counter, and draft recovery.',
    swatches: ['#0969DA', '#F6F8FA', '#D0D7DE'],
    colorScheme: 'light',
    primaryColor: '#0969DA',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F6F8FA', padding: 16, borderRadius: 8, border: '1px solid #D0D7DE' },
    config: { enableBasicFormatting: true, showCharacterCount: true, persistDrafts: true, draftKey: 'pr-review' },
    styles: {
      commentItem: { padding: 12, borderRadius: 6, backgroundColor: '#FFFFFF', border: '1px solid #D0D7DE' },
      authorBadge: { backgroundColor: '#DDF4FF', color: '#0969DA', borderColor: '#54AEFF' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ enableBasicFormatting: true, showCharacterCount: true, persistDrafts: true }}
/>`,
  },
  {
    id: 'api-docs-feedback',
    name: 'API Docs Feedback Widget',
    group: 'Developer & Code Review',
    description: 'Dark slate documentation widget with crisp cyan accents and permalink sharing.',
    swatches: ['#06B6D4', '#0F172A', '#1E293B'],
    colorScheme: 'dark',
    primaryColor: '#06B6D4',
    paperBg: '#1E293B',
    textColor: '#F8FAFC',
    wrapperStyle: { backgroundColor: '#0F172A', padding: 16, borderRadius: 10 },
    config: { enableBasicFormatting: true, voteMode: 'upvote', showSortControl: false },
    styles: {
      commentItem: { padding: 10, borderRadius: 8, backgroundColor: '#1E293B', border: '1px solid #334155' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ enableBasicFormatting: true, voteMode: 'upvote', showSortControl: false }}
/>`,
  },
  {
    id: 'creator-video-thread',
    name: 'Creator Video Thread',
    group: 'Social & Media',
    description: 'High-contrast social discussion with `upvote` pills, pinned creator highlights, and compact replies.',
    swatches: ['#EF4444', '#FFFFFF', '#F3F4F6'],
    colorScheme: 'light',
    primaryColor: '#EF4444',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F9FAFB', padding: 16, borderRadius: 12 },
    config: { voteMode: 'upvote', enableReactions: true, initialVisibleReplies: 2, indentMode: 'flat-replies', showReplyToContext: 'always' },
    styles: {
      commentItem: { paddingBlock: 10, borderBottom: '1px solid #E5E7EB' },
      composerSubmitButton: { borderRadius: 999 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ voteMode: 'upvote', initialVisibleReplies: 2 }}
/>`,
  },
  {
    id: 'media-attachment-feed',
    name: 'Media & Attachment Feed',
    group: 'Social & Media',
    description: 'Attachment-ready social feed with image/file dropzone and character counter.',
    swatches: ['#8B5CF6', '#FAF5FF', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#8B5CF6',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#FAF5FF', padding: 16, borderRadius: 14 },
    config: { enableAttachments: true, showCharacterCount: true, avatarShape: 'circle' },
    styles: {
      commentItem: { padding: 12, borderRadius: 12, backgroundColor: '#FFFFFF', border: '1px solid #E9D5FF' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ enableAttachments: true, showCharacterCount: true }}
/>`,
  },
  {
    id: 'helpdesk-ticket-notes',
    name: 'Helpdesk Ticket Notes',
    group: 'Support & SaaS Helpdesk',
    description: 'Clean support workspace with `persistDrafts`, `enableAttachments`, and ticket permalink copy.',
    swatches: ['#0A544E', '#F4F1EA', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#0A544E',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#F4F1EA', padding: 16, borderRadius: 10, border: '1px solid #DDD8CE' },
    config: { enableAttachments: true, persistDrafts: true, draftKey: 'ticket-notes', avatarShape: 'rounded' },
    styles: {
      commentItem: { padding: 12, borderRadius: 8, backgroundColor: '#FFFFFF', border: '1px solid #DDD8CE' },
    },
    labels: { title: 'Ticket Activity', postButton: 'Add Note' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ enableAttachments: true, persistDrafts: true }}
  labels={{ title: 'Ticket Activity', postButton: 'Add Note' }}
/>`,
  },
  {
    id: 'customer-success-thread',
    name: 'Customer Success Thread',
    group: 'Support & SaaS Helpdesk',
    description: 'Emerald SaaS customer portal with `showCharacterCount` and structured reply threads.',
    swatches: ['#059669', '#ECFDF5', '#FFFFFF'],
    colorScheme: 'light',
    primaryColor: '#059669',
    paperBg: '#FFFFFF',
    wrapperStyle: { backgroundColor: '#ECFDF5', padding: 16, borderRadius: 12 },
    config: { showCharacterCount: true, voteMode: 'upvote', indentSize: 24 },
    styles: {
      commentItem: { padding: 12, borderRadius: 10, backgroundColor: '#FFFFFF', border: '1px solid #A7F3D0' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ showCharacterCount: true, voteMode: 'upvote' }}
/>`,
  },
];
