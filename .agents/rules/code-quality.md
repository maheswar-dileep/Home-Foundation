# Code Quality Rules

## TypeScript

- No `any` types without documented justification.
- No TypeScript errors (`pnpm build` must pass).
- No unused variables or imports.
- Use explicit return types for exported functions when the type is not obvious.

## Imports

- No unused imports.
- Use path aliases (`@/components/...`, `@/lib/...`, `@/config/...`).
- Group imports: React/Next → external packages → internal modules → types.
- Remove commented-out imports.

## Console & Debug

- No `console.log`, `console.warn`, or `console.error` in production code.
- Use `console.error` only in error boundaries or error handling utilities.
- No `debugger` statements.
- No `TODO` or `FIXME` comments without an associated tracking reference.

## Content

- No hardcoded repeated content strings in JSX.
- Use `src/config/site.ts` for site-wide content.
- Use placeholder markers like `[Foundation Name]` for unknown real content — do not invent fictional content.

## Rendering

- Prefer Server Components. Use `"use client"` only when necessary.
- Do not wrap entire pages or large sections in `"use client"`.
- If only a small interactive part needs client rendering, extract it into a separate client component.

## Images

- Use `next/image` for all images.
- Provide `width`, `height`, and descriptive `alt` text.
- No broken image references.
- Optimize images before adding to `public/`.

## Dependencies

- No unnecessary dependencies.
- Justify every new package addition.
- Prefer built-in Next.js / React features over third-party libraries.
- Check bundle size impact before adding a dependency.

## Linting & Formatting

- All code must pass `pnpm lint` without errors.
- All code must be formatted with Prettier (`pnpm format`).
- Run `pnpm build` before claiming any task is complete.
- Fix all warnings, not just errors.

## Accessibility

- Semantic HTML elements (`section`, `nav`, `main`, `article`, `header`, `footer`).
- All images have descriptive `alt` text.
- Interactive elements are keyboard-accessible.
- Color contrast meets WCAG 2.1 AA standards.
- Form inputs have associated labels.
- Focus states are visible.
