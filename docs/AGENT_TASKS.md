# Agent Tasks — `[Foundation Name]` Website

## Overview

This project uses a **multi-agent development architecture** with five specialized agent roles. Each agent has clearly defined responsibilities, file ownership, constraints, and dependencies. This document serves as the authoritative reference for agent coordination.

---

## Available Agent Roles

### A. Design Research Agent

**Purpose:** Analyze design references and produce a finalized design specification that guides all subsequent implementation.

**Phase:** 1 (runs first)

#### Responsibilities

- Analyze design reference sites provided by the project owner
- Extract visual patterns: layout structures, grid systems, content flow
- Recommend typography pairings with rationale
- Recommend color palette with rationale and contrast verification
- Document layout decisions and reusable patterns
- Identify navigation patterns, hero approaches, card designs
- Analyze spacing, rhythm, animations, and responsive strategies
- Prepare a comprehensive design specification
- Update `DESIGN_DIRECTION.md` and `DESIGN_TOKENS.md` with finalized values

#### File Ownership

| File/Directory | Access |
|---|---|
| `docs/DESIGN_DIRECTION.md` | Read + Write |
| `docs/DESIGN_TOKENS.md` | Read + Write |
| `docs/design-research/` | Read + Write (analysis outputs) |

#### Constraints — Must NOT

- ❌ Implement any website code (components, pages, styles)
- ❌ Modify project architecture or file structure
- ❌ Independently introduce design systems or frameworks
- ❌ Make implementation decisions outside of design specification

#### Dependencies

- Receives design reference URLs from the project owner
- No upstream agent dependencies (runs first)

---

### B. UI Foundation Agent

**Purpose:** Translate the approved design specification into a working design system — tokens, typography, and reusable UI components.

**Phase:** 2

#### Responsibilities

- Implement design tokens as CSS custom properties in `globals.css` using `@theme inline`
- Establish typography system (font imports, heading/body styles, type scale)
- Create reusable UI components: buttons, headings, containers, cards, etc.
- Establish container and spacing system
- Implement responsive foundation (breakpoint-aware utilities)
- Ensure all components follow accessibility requirements

#### File Ownership

| File/Directory | Access |
|---|---|
| `src/app/globals.css` | Read + Write |
| `src/components/ui/*` | Read + Write |
| `src/lib/utils.ts` | Read + Write |

#### Constraints — Must Follow

- ✅ Must implement **only** the approved design specification from the Design Research Agent
- ✅ Must use CSS custom properties exposed via `@theme inline` for Tailwind integration
- ❌ Must NOT deviate from approved tokens (colors, typography, spacing)
- ❌ Must NOT create section-level components
- ❌ Must NOT modify page or layout files

#### Dependencies

- **Design Research Agent** must complete Phase 1 first
- Requires finalized `DESIGN_TOKENS.md` and `DESIGN_DIRECTION.md`

---

### C. Section Development Agent

**Purpose:** Implement individual website sections using the established design system and shared UI components.

**Phase:** 3 (can run multiple instances in parallel for different sections)

#### Responsibilities

- Implement assigned website section(s) as React components
- Reuse shared UI components from `src/components/ui/`
- Follow the design system — reference design tokens, not arbitrary values
- Ensure responsive behavior across all breakpoints
- Include placeholder content that reflects intended structure and tone
- Write semantic HTML with proper accessibility attributes
- Use Motion for React for subtle, purposeful animations

#### File Ownership

| File/Directory | Access |
|---|---|
| `src/components/sections/*` (assigned sections only) | Read + Write |

#### Constraints — Must NOT

- ❌ Modify `globals.css` or any design tokens
- ❌ Change or override design token values
- ❌ Duplicate shared UI components (use existing ones from `src/components/ui/`)
- ❌ Modify sections assigned to other Section Development Agent instances
- ❌ Modify page-level files (`page.tsx`, `layout.tsx`)
- ❌ Introduce new dependencies without orchestrator approval

#### Dependencies

- **UI Foundation Agent** must complete Phase 2 first
- Requires working UI components in `src/components/ui/`
- Requires design tokens implemented in `globals.css`

#### Parallel Execution

Multiple Section Development Agent instances can work simultaneously on different sections. Example assignment:

| Instance | Assigned Sections |
|---|---|
| Instance 1 | HeroSection, AboutSection |
| Instance 2 | MissionVisionSection, ElderlyCareSection, ChildrenCareSection |
| Instance 3 | ActivitiesSection, GallerySection |
| Instance 4 | TestimonialsSection, GetInvolvedSection, ContactSection |

*(Note: `Navbar` and `Footer` live in `src/components/layout/` and are owned by the Integration Agent.)*

> [!NOTE]
> Exact section assignments will be determined by the orchestrator at execution time.

---

### D. Integration Agent

**Purpose:** Compose all completed sections into the final page, manage layout, and ensure visual and functional consistency.

**Phase:** 4

#### Responsibilities

- Integrate all completed sections into `src/app/page.tsx`
- Configure `src/app/layout.tsx` with metadata, fonts, and global providers
- Create layout wrapper components if needed (`src/components/layout/`)
- Manage section ordering on the page
- Integrate navbar and footer as persistent layout elements
- Verify consistent spacing between sections
- Ensure smooth scroll behavior and anchor link functionality
- Resolve any visual inconsistencies between adjacent sections

#### File Ownership

| File/Directory | Access |
|---|---|
| `src/app/page.tsx` | Read + Write |
| `src/app/layout.tsx` | Read + Write |
| `src/components/layout/*` | Read + Write |

#### Constraints

- ❌ Must NOT modify individual section components
- ❌ Must NOT modify design tokens or global CSS
- ❌ Must NOT modify UI components
- ✅ May add layout wrappers that compose sections without altering them

#### Dependencies

- **Section Development Agent(s)** must complete Phase 3
- All section components must be available in `src/components/sections/`

---

### E. Quality Assurance Agent

**Purpose:** Review the integrated website for visual consistency, responsiveness, accessibility, and code quality. Report issues with specific file paths and severity levels.

**Phase:** 5 (and iteratively after any phase)

#### Responsibilities

- Review visual consistency across all sections
- Test responsive behavior at all breakpoints (mobile, tablet, desktop)
- Audit accessibility compliance (WCAG 2.1 AA)
- Review code quality: TypeScript types, component structure, naming conventions
- Test navigation and interactive elements (scroll, links, buttons, forms)
- Run build checks (`pnpm build`) and lint (`pnpm lint`)
- Produce structured QA reports with:
  - Issue description
  - File path and line number
  - Severity (Critical / Major / Minor / Suggestion)
  - Recommended fix

#### File Ownership

| File/Directory | Access |
|---|---|
| `docs/qa-reports/` | Read + Write |
| All other project files | **Read-only** |

#### Operating Mode

- **Initially:** Review-only mode — reports issues but does **not** fix them
- Issues are reported to the orchestrator for assignment to the appropriate agent
- May be granted fix permissions for specific files on a case-by-case basis

#### Dependencies

- Can run after **any phase** for iterative review
- Primary run after Phase 4 (Integration)
- May be invoked earlier for incremental checks

---

## Execution Order

```mermaid
flowchart LR
    P1["Phase 1\nDesign Research"]
    P2["Phase 2\nUI Foundation"]
    P3a["Phase 3a\nSection Dev\n(Instance 1)"]
    P3b["Phase 3b\nSection Dev\n(Instance 2)"]
    P3c["Phase 3c\nSection Dev\n(Instance N)"]
    P4["Phase 4\nIntegration"]
    P5["Phase 5\nQA"]

    P1 --> P2
    P2 --> P3a
    P2 --> P3b
    P2 --> P3c
    P3a --> P4
    P3b --> P4
    P3c --> P4
    P4 --> P5
    P5 -->|"Issues found"| P3a
    P5 -->|"Issues found"| P4
```

| Phase | Agent | Parallelism | Blocking? |
|---|---|---|---|
| **Phase 1** | Design Research | Single | Blocks Phase 2 |
| **Phase 2** | UI Foundation | Single | Blocks Phase 3 |
| **Phase 3** | Section Development | Multiple parallel instances | Blocks Phase 4 (all must complete) |
| **Phase 4** | Integration | Single | Blocks Phase 5 |
| **Phase 5** | Quality Assurance | Single | Triggers fix iterations |

---

## Integration Process

### Branch Strategy

- Each agent works on its own branch (or set of files)
- The Integration Agent merges section components and resolves any conflicts
- The QA Agent reviews after integration

### Shared File Coordination

- **Shared files** (e.g., `globals.css`, `utils.ts`) are owned by specific agents
- Changes to shared files must be coordinated through the orchestrator
- No agent may modify files outside its ownership without explicit permission

### Handoff Protocol

1. Agent completes work on assigned files
2. Agent runs `pnpm lint` and `pnpm build` to verify no errors
3. Agent reports list of changed files
4. Orchestrator reviews and approves handoff
5. Next-phase agent begins work

---

## Review Requirements

> [!CAUTION]
> Every agent must satisfy ALL of the following before claiming completion:

1. **Lint check passes:** `pnpm lint` returns no errors
2. **Build succeeds:** `pnpm build` completes without errors
3. **Changed files reported:** Complete list of all created/modified files
4. **Scope verified:** No files outside of ownership were modified
5. **Design compliance:** Implementation matches approved design specification (Phases 2+)
6. **Accessibility check:** Semantic HTML, alt text, keyboard navigation, contrast (Phases 2+)

No agent may claim completion without verification of these requirements.
