# Design Research Workflow

## Purpose

Standard workflow for analyzing design references and establishing the visual direction.

## Steps

### 1. Collect References

1. Gather all provided website URLs and Dribbble links.
2. Read `docs/PROJECT_BRIEF.md` for context.
3. Read `docs/DESIGN_DIRECTION.md` for current direction.

### 2. Analyze Each Reference

For each reference, document:
- **Layout**: Grid system, section composition, visual rhythm
- **Typography**: Font families, sizes, weights, hierarchy
- **Colors**: Primary palette, accent colors, background treatment
- **Navigation**: Style, position, behavior (sticky, transparent, etc.)
- **Hero**: Approach (image, illustration, video), content layout, CTA style
- **Content Hierarchy**: How information is prioritized and structured
- **Cards/Blocks**: Component patterns for content presentation
- **Images**: Treatment (rounded, full-bleed, overlapping, etc.)
- **Spacing**: Vertical rhythm, section padding, element gaps
- **Animations**: Type, trigger, subtlety level
- **Responsive**: How the design adapts across breakpoints

### 3. Synthesize Patterns

1. Identify common patterns across references.
2. Note which patterns align with the brand personality.
3. Identify patterns to adopt and patterns to avoid.
4. Recommend specific approaches for each section type.

### 4. Typography Alignment

1. Apply the approved typography system (`Style Script` for section labels, `Fraunces` for headings, `Plus Jakarta Sans` for body/UI) — do not propose alternate font families.
2. Document responsive font sizes, weights, and spacing patterns derived from the references.
3. Confirm decorative script usage remains restricted to short section eyebrow labels.

### 5. Color Finalization

1. Evaluate the initial color direction against references.
2. Adjust token values if references suggest improvements.
3. Ensure contrast ratios meet WCAG 2.1 AA.
4. Document the final palette with usage guidelines.

### 6. Documentation

1. Update `docs/design-research/reference-analysis.md`.
2. Update `docs/design-research/pattern-library.md`.
3. Update `docs/DESIGN_DIRECTION.md` with final decisions.
4. Update `docs/DESIGN_TOKENS.md` with final values.
