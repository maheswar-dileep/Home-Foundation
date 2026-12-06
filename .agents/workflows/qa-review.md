# Quality Assurance Review Workflow

## Purpose

Standard workflow for reviewing the website quality.

## Steps

### 1. Environment Check

1. Run `pnpm install` to ensure dependencies are up to date.
2. Run `pnpm lint` and document all errors/warnings.
3. Run `pnpm build` and document any build failures.

### 2. Code Review

1. Check all files in `src/components/` for:
   - Unused imports
   - `any` types
   - Unnecessary `"use client"` directives
   - Hardcoded content
   - Arbitrary Tailwind values (should use tokens)
   - Components exceeding ~200 lines
   - Missing TypeScript types

### 3. Visual Review

1. For each section, verify:
   - Uses design tokens consistently
   - Typography matches specification
   - Spacing is consistent with other sections
   - Colors are from the approved palette
   - Images use `next/image` with proper alt text

### 4. Responsive Review

1. Check each section at:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1024px
   - Wide: 1280px+
2. Verify: no overflow, readable text, functional navigation, adequate touch targets.

### 5. Accessibility Review

1. Check semantic HTML structure.
2. Verify heading hierarchy (h1 → h2 → h3, no skipping).
3. Check all images for alt text.
4. Verify keyboard navigation flow.
5. Check color contrast ratios.
6. Verify focus states.
7. Check ARIA attributes where needed.

### 6. Report

1. Create report at `docs/qa-reports/qa-report-YYYY-MM-DD-<scope>.md`.
2. Categorize issues by severity and type.
3. Provide specific file paths and line numbers.
4. Include recommendations for each issue.
