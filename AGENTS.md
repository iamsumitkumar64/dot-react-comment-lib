# Agent Instructions (`dot-react-comment-lib`)

## Project Overview
`dot-react-comment-lib` is a zero-UI-dependency, responsive nested threaded comments library for React 18/19 and Next.js, bundled alongside a Next.js App Router showcase & documentation site.

## Repository Structure
- `src/lib/` — Publishable npm library (`tsup.config.ts`, `tsconfig.build.json`)
  - `src/lib/index.ts` — Full UI + headless exports (`NestedComments`, `CommentList`, `CommentItem`, `CommentComposer`, etc.)
  - `src/lib/headless.ts` — Pure React hooks & core (`CommentProvider`, `useCommentContext`, `useCommentTree`, schema normalizers, token parser)
  - `src/lib/core/` — `types/`, `config/`, `schema/`, `tree/`, `formatting/`, `context/`
  - `src/lib/features/` — Vertical-slice UI modules with scoped `*.module.css`
  - `src/lib/components/` — Internal primitives (`button`, `confirm-dialog`, `icons`, `select`)
  - `src/lib/theme/tokens.css` — `--drc-*` CSS custom properties
- `src/app/` — Next.js showcase site (`/`, `/references`, `/playground`, `/features/<slug>`)
- `src/components/showcase/` — Showcase UI, interactive demos, and live code generators
- `src/data/` — Feature catalog (`features.ts`), theme presets (`referencePresets.ts`), and version bundles (`versions/index.ts`)

## Engineering Rules
1. **Zero UI Dependencies in `src/lib/`**: Never add external UI frameworks or icon libraries to `src/lib/`. Keep styles in scoped `*.module.css` using `--drc-*` tokens (injected at runtime by `tsup.config.ts`).
2. **Headless Compatibility**: Keep `src/lib/headless.ts` free of UI component imports so consumers can use hooks, context, schema adapters, and token parsing independently.
3. **TSDoc / IntelliSense Hover Docs**: Every exported function, hook, component, and preset constant in `src/lib/` MUST include `/** ... */` JSDoc with a concise summary, `@param` / `@returns` tags, and a copy-ready `@example` block so consumers get IDE hover documentation in generated `.d.ts` files.
4. **Keep Docs & Showcase Synced**: When adding or changing props, `NestedCommentsConfig` options, schema presets, or versions in `src/lib/`, update `README.md`, `src/data/features.ts`, `src/data/versions/index.ts`, and `PlaygroundClient.tsx` to match.
5. **Clarify Before Major Changes**: For new features or breaking API changes, confirm requirements (props/config, backwards compatibility, and headless impact) before editing.
6. **Verification**: Run `npm run lint`, `npm run build:lib`, and `npm run build` before publishing or merging.
