# Agent Instructions

Before doing any task, read [`docs/AGENTS.md`](./docs/AGENTS.md) and all documentation files in [`docs/`](./docs/) listed there:

- `docs/rules/must-keep-in-mind.md`
- `docs/rules/ui-rules.md`
- `docs/rules/folder-structure.md`
- `docs/api-contracts.md`
- `docs/feature-gap-analysis.md`
- `docs/design/stitch-design.md`
- `docs/design/stitch-replication-plan.md`
- `docs/design/single-source-theme-plan.md`
- `docs/releases/phase-1-core.md` through `docs/releases/phase-8-growth-scale.md`

## Feature Design Rules
- **Clarify Before Implementing**: Before implementing any new feature, ask all necessary clarifying questions covering **who** (roles/permissions), **when** (triggers/lifecycle/constraints), and **how** (business logic, integrations, edge cases).
- **Separate BFF Route & Thunk Per Status Change**: Always create a dedicated Next.js BFF route (e.g. `approve/route.ts`, `reject/route.ts`, `cancel/route.ts`) for each status-change action rather than a single generic status-change endpoint.