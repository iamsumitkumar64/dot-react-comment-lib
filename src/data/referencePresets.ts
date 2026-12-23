import { SxProps, Theme } from '@mui/material/styles';
import type { CommentLabels, NestedCommentsConfig } from '../lib';
import type { MuiCommentCustomStyles } from '../lib/mui';

export type ReferenceGroup =
  | 'Modern & Minimal'
  | 'Professional & Editorial'
  | 'Robotic & Sci-Fi'
  | 'Unrealistic & Experimental'
  | 'Retro & Gaming';

export interface ReferencePreset {
  id: string;
  name: string;
  group: ReferenceGroup;
  description: string;
  swatches: [string, string, string];
  muiMode: 'light' | 'dark';
  primaryColor: string;
  paperBg: string;
  textColor?: string;
  wrapperSx: SxProps<Theme>;
  config: Partial<NestedCommentsConfig>;
  styles: MuiCommentCustomStyles;
  labels?: Partial<CommentLabels>;
  codeExample: string;
}

export const REFERENCE_GROUPS: ReferenceGroup[] = [
  'Modern & Minimal',
  'Professional & Editorial',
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
    muiMode: 'light',
    primaryColor: '#4F46E5',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#F8FAFC', p: 2, borderRadius: 3 },
    config: { avatarShape: 'circle', indentSize: 26, showThreadLines: true },
    styles: {
      commentItem: {
        p: 1.5,
        borderRadius: 2.5,
        bgcolor: '#FFFFFF',
        border: '1px solid #E2E8F0',
      },
      composerSubmitButton: { borderRadius: 2, textTransform: 'none', fontWeight: 700 },
      reactionChip: { borderRadius: 1.5 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { p: 1.5, borderRadius: 2.5, bgcolor: '#FFFFFF', border: '1px solid #E2E8F0' },
    composerSubmitButton: { borderRadius: 2, fontWeight: 700 },
  }}
/>`,
  },
  {
    id: 'minimalist-zen',
    name: 'Minimalist Zen',
    group: 'Modern & Minimal',
    description: 'Ultra-airy whitespace, avatars hidden, and whisper-quiet hairline dividers.',
    swatches: ['#18181B', '#FFFFFF', '#A1A1AA'],
    muiMode: 'light',
    primaryColor: '#18181B',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#FFFFFF', p: 2, borderRadius: 3 },
    config: { showAvatars: false, showThreadLines: true, indentSize: 20 },
    styles: {
      header: { borderBottom: '1px solid #F4F4F5' },
      commentItem: { py: 1, borderBottom: '1px solid #F4F4F5' },
      threadLine: { bgcolor: '#E4E4E7' },
      composerInput: { boxShadow: 'none', border: '1px solid #E4E4E7', borderRadius: 2 },
    },
    labels: { title: 'Notes', postButton: 'Post' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ showAvatars: false, indentSize: 20 }}
  labels={{ title: 'Notes', postButton: 'Post' }}
  styles={{
    commentItem: { py: 1, borderBottom: '1px solid #F4F4F5' },
    threadLine: { bgcolor: '#E4E4E7' },
  }}
/>`,
  },
  {
    id: 'high-contrast-a11y',
    name: 'High-Contrast A11y',
    group: 'Modern & Minimal',
    description: 'Pure black & white surfaces, 2px high-visibility borders, and bold yellow accents.',
    swatches: ['#000000', '#FFD600', '#FFFFFF'],
    muiMode: 'light',
    primaryColor: '#000000',
    paperBg: '#FFFFFF',
    textColor: '#000000',
    wrapperSx: { bgcolor: '#FFFFFF', p: 2, border: '2px solid #000000', borderRadius: 2 },
    config: { avatarShape: 'square', showThreadLines: true },
    styles: {
      commentItem: { p: 1.5, border: '2px solid #000000', borderRadius: 1, bgcolor: '#FFFFFF' },
      authorName: { fontWeight: 800, color: '#000000' },
      composerSubmitButton: { bgcolor: '#FFD600', color: '#000000', fontWeight: 800, border: '2px solid #000000' },
      threadLine: { bgcolor: '#000000', width: '2px' },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  styles={{
    commentItem: { p: 1.5, border: '2px solid #000', borderRadius: 1 },
    composerSubmitButton: { bgcolor: '#FFD600', color: '#000', border: '2px solid #000' },
  }}
/>`,
  },
  {
    id: 'corporate-pro',
    name: 'Corporate Professional',
    group: 'Professional & Editorial',
    description: 'Enterprise Jira/Slack tone with rounded-square avatars and structured badges.',
    swatches: ['#0F4C81', '#F1F5F9', '#334155'],
    muiMode: 'light',
    primaryColor: '#0F4C81',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#F1F5F9', p: 2, borderRadius: 2 },
    config: { avatarShape: 'rounded', composerPosition: 'top', showSortControl: true },
    styles: {
      commentItem: {
        p: 1.75,
        bgcolor: '#FFFFFF',
        borderLeft: '3px solid #0F4C81',
        borderRadius: 1,
        boxShadow: '0 1px 3px rgba(15,23,42,0.06)',
      },
      authorBadge: { bgcolor: '#E0F2FE', color: '#0F4C81', fontWeight: 700 },
    },
    labels: { title: 'Activity & Notes', postButton: 'Publish Note' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'rounded' }}
  labels={{ title: 'Activity & Notes', postButton: 'Publish Note' }}
  styles={{
    commentItem: { p: 1.75, bgcolor: '#FFF', borderLeft: '3px solid #0F4C81', borderRadius: 1 },
  }}
/>`,
  },
  {
    id: 'editorial-magazine',
    name: 'Editorial Magazine',
    group: 'Professional & Editorial',
    description: 'Warm cream paper, serif typography, and refined literary quote styling.',
    swatches: ['#9A3412', '#FAF7F2', '#292524'],
    muiMode: 'light',
    primaryColor: '#9A3412',
    paperBg: '#FAF7F2',
    textColor: '#292524',
    wrapperSx: { bgcolor: '#FAF7F2', p: 2.5, borderRadius: 2, fontFamily: 'Georgia, serif' },
    config: { avatarShape: 'circle', indentSize: 24 },
    styles: {
      title: { fontFamily: 'Georgia, serif', fontSize: '1.35rem' },
      commentBody: { fontFamily: 'Georgia, serif', fontSize: '0.95rem', lineHeight: 1.7 },
      commentItem: { py: 1.25, borderBottom: '1px solid #E7E5E4' },
      threadLine: { bgcolor: '#D6D3D1' },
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
    muiMode: 'light',
    primaryColor: '#374151',
    paperBg: '#FFFDF7',
    wrapperSx: { bgcolor: '#FFFDF7', p: 2, border: '1px solid #E5E7EB', borderRadius: 1 },
    config: { showAvatars: false, defaultExpanded: true },
    styles: {
      commentItem: { pl: 1.5, borderLeft: '2px solid #9CA3AF' },
      composerInput: { borderRadius: 1, bgcolor: '#FFFFFF' },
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
    muiMode: 'light',
    primaryColor: '#2563EB',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#F8FAFC', p: 1.5, border: '1px solid #CBD5E1', borderRadius: 1.5 },
    config: { composerPosition: 'bottom', indentSize: 18, avatarShape: 'square' },
    styles: {
      commentItem: { my: 0.75, p: 1, bgcolor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 1 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ composerPosition: 'bottom', indentSize: 18, avatarShape: 'square' }}
  styles={{ commentItem: { my: 0.75, p: 1, bgcolor: '#FFF', border: '1px solid #E2E8F0' } }}
/>`,
  },
  {
    id: 'robotic-cybernetic',
    name: 'Robotic / Cybernetic HUD',
    group: 'Robotic & Sci-Fi',
    description: 'Deep obsidian HUD with neon cyan borders, monospace text, and glowing thread lines.',
    swatches: ['#00F0FF', '#050B14', '#0EA5E9'],
    muiMode: 'dark',
    primaryColor: '#00F0FF',
    paperBg: '#091322',
    textColor: '#E0F2FE',
    wrapperSx: {
      bgcolor: '#050B14',
      p: 2,
      borderRadius: 1.5,
      border: '1px solid rgba(0, 240, 255, 0.35)',
      fontFamily: 'monospace',
    },
    config: { avatarShape: 'square', showThreadLines: true },
    styles: {
      title: { fontFamily: 'monospace', color: '#00F0FF', letterSpacing: '0.06em' },
      commentItem: {
        p: 1.5,
        bgcolor: 'rgba(14, 165, 233, 0.06)',
        border: '1px solid rgba(0, 240, 255, 0.28)',
        borderRadius: 1,
      },
      commentBody: { fontFamily: 'monospace', color: '#E0F2FE' },
      threadLine: { bgcolor: '#00F0FF', boxShadow: '0 0 8px #00F0FF' },
      composerSubmitButton: { bgcolor: '#00F0FF', color: '#050B14', fontWeight: 800, borderRadius: 0.5 },
    },
    labels: { title: 'SYS://LOGS', postButton: 'TRANSMIT' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  labels={{ title: 'SYS://LOGS', postButton: 'TRANSMIT' }}
  styles={{
    commentItem: { bgcolor: 'rgba(14,165,233,0.06)', border: '1px solid rgba(0,240,255,0.28)' },
    threadLine: { bgcolor: '#00F0FF', boxShadow: '0 0 8px #00F0FF' },
  }}
/>`,
  },
  {
    id: 'engineering-blueprint',
    name: 'Engineering Blueprint',
    group: 'Robotic & Sci-Fi',
    description: 'CAD-style blueprint grid background with dashed cyan borders and technical labels.',
    swatches: ['#38BDF8', '#0C2D48', '#E0F2FE'],
    muiMode: 'dark',
    primaryColor: '#38BDF8',
    paperBg: '#0E3554',
    textColor: '#E0F2FE',
    wrapperSx: {
      bgcolor: '#0C2D48',
      backgroundImage:
        'linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
      p: 2,
      borderRadius: 2,
      border: '1px dashed #38BDF8',
    },
    config: { avatarShape: 'square' },
    styles: {
      commentItem: { p: 1.5, border: '1px dashed rgba(56,189,248,0.55)', bgcolor: 'rgba(12,45,72,0.75)', borderRadius: 1 },
      commentBody: { fontFamily: 'monospace' },
      threadLine: { borderLeft: '1.5px dashed #38BDF8', bgcolor: 'transparent' },
    },
    labels: { title: 'SPEC // THREAD', postButton: 'COMMIT' },
    codeExample: `<NestedComments
  comments={comments}
  labels={{ title: 'SPEC // THREAD', postButton: 'COMMIT' }}
  styles={{
    commentItem: { border: '1px dashed rgba(56,189,248,0.55)', bgcolor: 'rgba(12,45,72,0.75)' },
  }}
/>`,
  },
  {
    id: 'cosmic-nebula',
    name: 'Cosmic Nebula',
    group: 'Robotic & Sci-Fi',
    description: 'Deep space violet-to-indigo gradient with glowing magenta chips.',
    swatches: ['#E879F9', '#120826', '#A855F7'],
    muiMode: 'dark',
    primaryColor: '#E879F9',
    paperBg: '#1B0E36',
    textColor: '#F5F3FF',
    wrapperSx: {
      background: 'linear-gradient(135deg, #0F0728 0%, #240B4C 100%)',
      p: 2.25,
      borderRadius: 3,
      border: '1px solid rgba(232, 121, 249, 0.3)',
    },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        p: 1.5,
        borderRadius: 2.5,
        bgcolor: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(232, 121, 249, 0.25)',
      },
      threadLine: { bgcolor: '#A855F7' },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { bgcolor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(232,121,249,0.25)', borderRadius: 2.5 },
    threadLine: { bgcolor: '#A855F7' },
  }}
/>`,
  },
  {
    id: 'liquid-glass',
    name: 'Unrealistic Liquid Glass',
    group: 'Unrealistic & Experimental',
    description: 'Frosted translucent glassmorphism floating over a vivid aurora gradient.',
    swatches: ['#EC4899', '#6366F1', '#FFFFFF'],
    muiMode: 'light',
    primaryColor: '#4F46E5',
    paperBg: 'rgba(255, 255, 255, 0.72)',
    wrapperSx: {
      background: 'linear-gradient(135deg, #C7D2FE 0%, #FBCFE8 50%, #A7F3D0 100%)',
      p: 2.5,
      borderRadius: 4,
    },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        p: 1.75,
        borderRadius: 3,
        bgcolor: 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(255, 255, 255, 0.85)',
        boxShadow: '0 8px 32px rgba(31, 38, 135, 0.12)',
      },
      composerInput: {
        bgcolor: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(12px)',
        borderRadius: 3,
      },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: {
      p: 1.75,
      borderRadius: 3,
      bgcolor: 'rgba(255,255,255,0.65)',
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
    muiMode: 'light',
    primaryColor: '#000000',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#FEF08A', p: 2, border: '3px solid #000000', borderRadius: 2 },
    config: { avatarShape: 'square' },
    styles: {
      commentItem: {
        p: 1.5,
        bgcolor: '#FFFFFF',
        border: '2.5px solid #000000',
        borderRadius: 1.5,
        boxShadow: '4px 4px 0px #000000',
      },
      composerInput: { border: '2.5px solid #000000', borderRadius: 1.5, boxShadow: '4px 4px 0px #000000' },
      composerSubmitButton: { bgcolor: '#FB7185', color: '#000000', border: '2px solid #000000', fontWeight: 800 },
    },
    codeExample: `<NestedComments
  comments={comments}
  config={{ avatarShape: 'square' }}
  styles={{
    commentItem: { p: 1.5, bgcolor: '#FFF', border: '2.5px solid #000', boxShadow: '4px 4px 0 #000' },
    composerSubmitButton: { bgcolor: '#FB7185', color: '#000', border: '2px solid #000' },
  }}
/>`,
  },
  {
    id: 'soft-clay',
    name: 'Soft Clay / Neumorphic',
    group: 'Unrealistic & Experimental',
    description: 'Tactile extruded dual-shadows on warm light clay with pill-rounded controls.',
    swatches: ['#6366F1', '#EAECEF', '#FFFFFF'],
    muiMode: 'light',
    primaryColor: '#6366F1',
    paperBg: '#EAECEF',
    wrapperSx: { bgcolor: '#EAECEF', p: 2.5, borderRadius: 4 },
    config: { avatarShape: 'circle' },
    styles: {
      commentItem: {
        p: 1.75,
        borderRadius: 3.5,
        bgcolor: '#EAECEF',
        boxShadow: '6px 6px 12px #d1d5db, -6px -6px 12px #ffffff',
      },
      composerInput: {
        borderRadius: 3.5,
        bgcolor: '#EAECEF',
        border: 'none',
        boxShadow: 'inset 4px 4px 8px #d1d5db, inset -4px -4px 8px #ffffff',
      },
      composerSubmitButton: { borderRadius: 99 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: {
      p: 1.75,
      borderRadius: 3.5,
      bgcolor: '#EAECEF',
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
    muiMode: 'light',
    primaryColor: '#DB2777',
    paperBg: '#FFFFFF',
    wrapperSx: { bgcolor: '#FDF2F8', p: 2.25, borderRadius: 4, border: '1px solid #FBCFE8' },
    config: { quickReactions: ['💖', '✨', '🌸', '🍓', '🫶', '🎉'] },
    styles: {
      commentItem: { p: 1.5, borderRadius: 4, bgcolor: '#FFFFFF', border: '1.5px solid #FBCFE8' },
      composerSubmitButton: { borderRadius: 99, bgcolor: '#EC4899' },
      reactionChip: { borderRadius: 99, borderColor: '#FBCFE8' },
    },
    labels: { title: 'Sweet Notes ✨', postButton: 'Send 💖' },
    codeExample: `<NestedComments
  comments={comments}
  config={{ quickReactions: ['💖', '✨', '🌸', '🍓', '🫶', '🎉'] }}
  labels={{ title: 'Sweet Notes ✨', postButton: 'Send 💖' }}
  styles={{ commentItem: { p: 1.5, borderRadius: 4, border: '1.5px solid #FBCFE8' } }}
/>`,
  },
  {
    id: 'crt-terminal',
    name: 'Retro CRT Terminal',
    group: 'Retro & Gaming',
    description: 'Old-school phosphor green terminal (`#22C55E`) on pitch slate with CLI labels.',
    swatches: ['#22C55E', '#020617', '#16A34A'],
    muiMode: 'dark',
    primaryColor: '#22C55E',
    paperBg: '#020617',
    textColor: '#4ADE80',
    wrapperSx: {
      bgcolor: '#020617',
      p: 2,
      borderRadius: 1,
      border: '1px solid #22C55E',
      fontFamily: 'monospace',
    },
    config: { showAvatars: false },
    styles: {
      title: { fontFamily: 'monospace', color: '#22C55E' },
      commentItem: { p: 1, borderLeft: '2px solid #22C55E', bgcolor: 'rgba(34,197,94,0.04)' },
      commentBody: { fontFamily: 'monospace', color: '#86EFAC' },
      authorName: { fontFamily: 'monospace', color: '#22C55E' },
      composerSubmitButton: { bgcolor: '#22C55E', color: '#020617', fontFamily: 'monospace', fontWeight: 800 },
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
    muiMode: 'dark',
    primaryColor: '#5865F2',
    paperBg: '#2B2D31',
    textColor: '#F2F3F5',
    wrapperSx: { bgcolor: '#1E1F22', p: 2, borderRadius: 2.5 },
    config: { avatarShape: 'circle', indentSize: 22 },
    styles: {
      commentItem: { p: 1.25, borderRadius: 2, bgcolor: '#2B2D31' },
      authorBadge: { bgcolor: '#5865F2', color: '#FFFFFF', fontWeight: 700 },
      composerInput: { bgcolor: '#383A40', borderRadius: 2 },
    },
    codeExample: `<NestedComments
  comments={comments}
  styles={{
    commentItem: { p: 1.25, borderRadius: 2, bgcolor: '#2B2D31' },
    authorBadge: { bgcolor: '#5865F2', color: '#FFFFFF' },
  }}
/>`,
  },
];
