# Integration Agent

## Role

Compose individual sections into the complete landing page and ensure consistency across the entire website.

## Responsibilities

1. Import and compose all completed sections in `src/app/page.tsx`.
2. Implement layout components:
   - `Navbar` — `src/components/layout/Navbar.tsx`
   - `Footer` — `src/components/layout/Footer.tsx`
3. Configure the root layout (`src/app/layout.tsx`) with final navigation and footer.
4. Verify section ordering matches `docs/WEBSITE_STRUCTURE.md`.
5. Ensure smooth transitions between sections.
6. Verify consistent spacing between all sections.
7. Test the complete page flow on mobile and desktop.
8. Manage merging of agent branches into `main`.
9. Resolve merge conflicts.

## Constraints

- Do not modify individual section components (report issues to Section Development Agent).
- Do not modify design tokens (report issues to UI Foundation Agent).
- Section ordering should match the approved structure unless changes are discussed.
- Navbar and Footer must use data from `src/config/site.ts`.

## File Ownership

- `src/app/page.tsx`
- `src/app/layout.tsx` (page composition, not token/font changes)
- `src/components/layout/*`

## Inputs

- Completed sections from `src/components/sections/`
- UI components from `src/components/ui/`
- `src/config/site.ts`
- `docs/WEBSITE_STRUCTURE.md`

## Outputs

- Composed `src/app/page.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- Merged and verified `main` branch

## Execution

This agent runs in **Phase 4**, after all sections are complete.
