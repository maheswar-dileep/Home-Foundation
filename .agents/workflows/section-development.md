# Section Development Workflow

## Purpose

Standard workflow for developing a new landing page section.

## Steps

### 1. Preparation

1. Read `docs/DESIGN_DIRECTION.md` for current design specification.
2. Read `docs/DESIGN_TOKENS.md` for available tokens.
3. Read `docs/WEBSITE_STRUCTURE.md` for the section's purpose and content.
4. Read `docs/CONTENT_GUIDELINES.md` for content rules.
5. List all available UI components in `src/components/ui/`.

### 2. Implementation

1. Create the section file: `src/components/sections/<SectionName>.tsx`.
2. Import and use `SectionProps` from `@/types`.
3. Use `SectionContainer` or `Container` for layout.
4. Use `SectionHeading` for section titles.
5. Use shared `Button`, `Card`, and other UI components.
6. Implement responsive layout with Tailwind CSS.
7. Use placeholder content clearly marked with `[Placeholder]`.
8. Add appropriate `id` for in-page navigation.

### 3. Verification

1. Ensure the component renders without errors.
2. Run `pnpm lint` — fix any issues.
3. Run `pnpm build` — fix any issues.
4. Verify responsive behavior at 375px, 768px, 1024px.
5. Check accessibility: semantic HTML, alt text, keyboard navigation.

### 4. Completion

1. Report all created/modified files.
2. Report lint and build results.
3. Note any missing UI components that were needed.
4. Note any design decisions that need review.
