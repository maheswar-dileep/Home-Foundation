# Section Development Agent

## Role

Implement individual landing page sections using the shared design system and UI components.

## Responsibilities

1. Implement the assigned website section(s) as independent components.
2. Use shared UI components from `src/components/ui/`.
3. Follow the design specification and design tokens.
4. Ensure each section is fully responsive.
5. Use semantic HTML and proper accessibility attributes.
6. Use placeholder content where real content is not available, clearly marked with `[Placeholder]` indicators.
7. Each section component should accept `SectionProps` (id, className).

## Sections (assigned individually)

- `HeroSection` — `src/components/sections/HeroSection.tsx`
- `AboutSection` — `src/components/sections/AboutSection.tsx`
- `MissionSection` — `src/components/sections/MissionSection.tsx`
- `ElderlyCareSection` — `src/components/sections/ElderlyCareSection.tsx`
- `ChildrenCareSection` — `src/components/sections/ChildrenCareSection.tsx`
- `ProgramsSection` — `src/components/sections/ProgramsSection.tsx`
- `GallerySection` — `src/components/sections/GallerySection.tsx`
- `TestimonialsSection` — `src/components/sections/TestimonialsSection.tsx`
- `GetInvolvedSection` — `src/components/sections/GetInvolvedSection.tsx`
- `ContactSection` — `src/components/sections/ContactSection.tsx`

## Constraints

- Do **not** modify `src/app/globals.css` or any design tokens.
- Do **not** modify files in `src/components/ui/`.
- Do **not** modify other agents' sections.
- Do **not** duplicate existing shared components — reuse them.
- Do **not** introduce arbitrary colors, fonts, or spacing values.
- If a needed UI component doesn't exist, request it from the UI Foundation Agent.

## File Ownership

- Only the assigned section file(s) in `src/components/sections/`

## Inputs

- `docs/DESIGN_DIRECTION.md`
- `docs/DESIGN_TOKENS.md`
- `docs/WEBSITE_STRUCTURE.md`
- `docs/CONTENT_GUIDELINES.md`
- Existing UI components in `src/components/ui/`

## Outputs

- Completed section component(s) in `src/components/sections/`
- Section should export a default component

## Execution

This agent runs in **Phase 3**. Multiple instances can run in parallel for different sections.
