# [Foundation Name] — Website

A modern, accessible, and compassionate website for a charitable foundation dedicated to supporting elderly people and children with special needs.

> **Status:** Repository initialized — awaiting design reference analysis.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **UI Library:** React 19
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Motion for React](https://motion.dev/)
- **Package Manager:** pnpm

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 11+

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with Turbopack |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint with auto-fix |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check formatting without changes |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm check` | Run lint + typecheck + build (full verification) |

## Project Structure

```
home-foundation/
├── src/
│   ├── app/                    # Next.js App Router (routes, layouts, global styles)
│   │   ├── globals.css         # Design tokens and global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page (section composition)
│   ├── components/
│   │   ├── layout/             # Shared layout (Navbar, Footer, Container)
│   │   ├── sections/           # Landing page sections (Hero, About, etc.)
│   │   └── ui/                 # Reusable UI primitives (Button, Card, etc.)
│   ├── config/                 # Site configuration and content data
│   │   └── site.ts             # Centralized site config
│   ├── lib/                    # Shared utilities
│   │   └── utils.ts            # Utility functions (cn, etc.)
│   └── types/                  # Shared TypeScript types
│       └── index.ts            # Type definitions
├── public/
│   ├── images/                 # Website images
│   ├── icons/                  # Icons and visual assets
│   └── logos/                  # Foundation branding
├── docs/                       # Project documentation
│   ├── PROJECT_BRIEF.md
│   ├── DESIGN_DIRECTION.md
│   ├── DESIGN_TOKENS.md
│   ├── WEBSITE_STRUCTURE.md
│   ├── AGENT_TASKS.md
│   └── CONTENT_GUIDELINES.md
└── .agents/                    # Multi-agent development
    ├── rules/                  # Persistent development rules
    ├── agents/                 # Agent role definitions
    └── workflows/              # Reusable development workflows
```

## Multi-Agent Development

This project is designed for collaborative development by multiple AI agents. Each agent has a defined role, file ownership, and execution phase.

### Agent Roles

| Agent | Phase | Responsibility |
|-------|-------|---------------|
| Design Research | 1 | Analyze references, establish visual direction |
| UI Foundation | 2 | Implement design tokens and shared components |
| Section Development | 3 | Build individual landing page sections |
| Integration | 4 | Compose sections, build navigation/footer |
| Quality Assurance | 5 | Review consistency, accessibility, code quality |

See [docs/AGENT_TASKS.md](docs/AGENT_TASKS.md) for detailed responsibilities and file ownership.

### For Agents: Getting Started

1. Read `.agents/rules/` for development rules.
2. Read your role definition in `.agents/agents/`.
3. Read the relevant workflow in `.agents/workflows/`.
4. Read `docs/` for project context and specifications.
5. Inspect the existing codebase before making changes.
6. Run `pnpm check` before claiming any task is complete.

### Branch Naming Convention

```
agent/<role>/<task-description>
```

Examples:
- `agent/design-research/reference-analysis`
- `agent/ui-foundation/design-tokens`
- `agent/section-dev/hero-section`
- `agent/integration/page-composition`
- `agent/qa/initial-review`

### Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

Types: feat, fix, docs, style, refactor, chore
Scopes: design, ui, section, layout, config, docs, qa
```

Examples:
- `feat(ui): add Button component with primary and secondary variants`
- `docs(design): complete reference analysis for serenovas.webflow.io`
- `fix(section): resolve responsive overflow in HeroSection`
- `chore(config): update site navigation links`

## Parallel Development

> ⚠️ Multiple agents should **not** edit the same working directory simultaneously.

**Recommended approach:**

1. Use separate Git worktrees for parallel agent work:
   ```bash
   git worktree add ../home-foundation-<agent-role> -b agent/<role>/<task>
   ```

2. Each agent works in its own worktree on its own branch.

3. The Integration Agent merges completed branches into `main`:
   ```bash
   git checkout main
   git merge agent/<role>/<task>
   ```

4. Remove worktrees after merging:
   ```bash
   git worktree remove ../home-foundation-<agent-role>
   ```

## Documentation

| Document | Purpose |
|----------|---------|
| [PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md) | Project overview and objectives |
| [DESIGN_DIRECTION.md](docs/DESIGN_DIRECTION.md) | Visual direction and design decisions |
| [DESIGN_TOKENS.md](docs/DESIGN_TOKENS.md) | Design token specification |
| [WEBSITE_STRUCTURE.md](docs/WEBSITE_STRUCTURE.md) | Proposed page structure |
| [AGENT_TASKS.md](docs/AGENT_TASKS.md) | Agent roles and task assignments |
| [CONTENT_GUIDELINES.md](docs/CONTENT_GUIDELINES.md) | Content and language guidelines |

## License

Private — All rights reserved.
