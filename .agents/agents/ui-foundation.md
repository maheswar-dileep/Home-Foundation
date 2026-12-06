# UI Foundation Agent

## Role

Implement the shared design system and reusable UI components based on the approved design specification.

## Responsibilities

1. Finalize design tokens in `src/app/globals.css` based on Design Research Agent's output.
2. Preserve and refine typography utilities in `src/lib/fonts.ts` and `src/app/globals.css` using the approved font families (`Style Script`, `Fraunces`, `Plus Jakarta Sans`).
3. Create reusable UI components:
   - `Button` — Primary, secondary, outline, and ghost variants
   - `SectionContainer` — Consistent section wrapper with spacing and max-width
   - `SectionHeading` — Section title with optional subtitle, consistent styling
   - `Card` — Content card with image, title, description variants
   - `Container` — Max-width wrapper with horizontal padding
   - `Badge` — Small label/tag component
4. Establish the spacing and container system.
5. Ensure all components are accessible and responsive.
6. Document component usage with JSDoc comments.

## Constraints

- Must follow the approved design specification from the Design Research Agent.
- Do not introduce new colors or fonts without approval.
- Keep components simple and composable.
- Use Tailwind CSS utilities — avoid custom CSS.
- All components must be Server Components unless interactivity requires otherwise.

## File Ownership

- `src/app/globals.css`
- `src/components/ui/*`
- `src/lib/fonts.ts`
- `src/lib/utils.ts`
- `src/app/layout.tsx` (typography configuration only)

## Inputs

- `docs/DESIGN_TOKENS.md` (finalized by Design Research Agent)
- `docs/DESIGN_DIRECTION.md` (finalized by Design Research Agent)

## Outputs

- Updated `src/app/globals.css` with finalized tokens
- Updated `src/app/layout.tsx` with font configuration
- Reusable UI components in `src/components/ui/`
- Updated `src/lib/utils.ts` with any needed utilities

## Execution

This agent runs in **Phase 2**, after the Design Research Agent completes.
