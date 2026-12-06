# Multi-Agent Collaboration Rules

## General Rules

1. **Inspect before modifying.** Every agent must read the current state of any file before modifying it. Never assume a file is unchanged since your last interaction.
2. **Respect file ownership.** Each agent role has designated file ownership. Do not modify files outside your ownership without explicit coordination.
3. **Do not overwrite in-progress work.** If a file appears to have been modified by another agent, stop and report the conflict.
4. **Coordinate shared-file changes.** Changes to shared files (`globals.css`, `layout.tsx`, `package.json`, `site.ts`) must be coordinated through the orchestrator.
5. **Do not modify design tokens without approval.** The design token system in `globals.css` is owned by the UI Foundation Agent after initial setup. Changes require Design Research Agent approval.
6. **Do not add dependencies without justification.** Any new `npm install` must be justified in the commit message and reported to the orchestrator.

## File Ownership Map

| Agent | Owns | May Read |
|-------|------|----------|
| Design Research | `docs/DESIGN_DIRECTION.md`, `docs/DESIGN_TOKENS.md`, `docs/design-research/*` | Everything |
| UI Foundation | `src/app/globals.css`, `src/components/ui/*`, `src/lib/utils.ts` | Everything |
| Section Development | `src/components/sections/*` (assigned sections only) | Everything |
| Integration | `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/layout/*` | Everything |
| Quality Assurance | `docs/qa-reports/*` | Everything (read-only) |

## Workflow

1. Before starting work: pull latest changes, read relevant docs.
2. During work: only modify owned files.
3. Before completing: run `pnpm lint` and `pnpm build`.
4. Report: list all changed files and verification results.
5. Never claim completion without successful lint and build.

## Branch Strategy

- Each agent works on a dedicated branch: `agent/<role>/<task-description>`
- Examples: `agent/design-research/reference-analysis`, `agent/ui-foundation/design-tokens`
- The Integration Agent merges branches into `main`.
- Do not merge your own branch into `main`.

## Conflict Resolution

- If two agents need to modify the same file, the orchestrator decides priority.
- The Integration Agent is responsible for resolving merge conflicts.
- When in doubt, stop and ask — do not force changes.

## Communication

- Report all changed files in your completion message.
- If you encounter an issue outside your ownership, document it and report it.
- If you need a component that doesn't exist yet, request it — do not create it outside your ownership area.
