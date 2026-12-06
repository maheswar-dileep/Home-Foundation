# Component Rules

## Before Creating a Component

1. **Search existing components** in `src/components/ui/` and `src/components/layout/`.
2. Check if the needed functionality already exists.
3. If a similar component exists, extend it rather than duplicating.
4. If no suitable component exists, create it in the appropriate directory.

## Component Organization

- **UI Components** (`src/components/ui/`): Reusable primitives — Button, Card, Heading, SectionContainer, Badge, etc. These are design-system components with no business logic.
- **Layout Components** (`src/components/layout/`): Structural components — Navbar, Footer, Container, PageWrapper. Used for page-level layout.
- **Section Components** (`src/components/sections/`): Landing page sections — Hero, About, Mission, etc. Each represents a distinct content section. Each section should be a single file or a folder with an index.

## Component Guidelines

- Use semantic HTML elements (`<section>`, `<nav>`, `<article>`, `<header>`, `<footer>`, `<main>`).
- Every `<img>` must have a descriptive `alt` attribute.
- Interactive elements must be keyboard-accessible.
- Use `aria-label` and `aria-describedby` where semantic HTML is insufficient.
- Keep prop interfaces clean and well-typed.
- Use `children` for composition over configuration.
- Provide sensible defaults for optional props.

## Section Components

- Each section should accept `id` and `className` props via `SectionProps`.
- Sections should be independently renderable.
- Sections must not depend on or import other sections.
- Use the shared Container/SectionContainer for consistent horizontal padding and max-width.
- Each section is responsible for its own vertical spacing.

## Naming Conventions

- Component files: PascalCase (e.g., `HeroSection.tsx`, `Button.tsx`).
- Utility files: camelCase (e.g., `utils.ts`).
- Config files: camelCase (e.g., `site.ts`).
- One component per file (unless tightly coupled sub-components).
