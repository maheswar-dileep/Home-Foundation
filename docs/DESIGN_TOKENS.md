# Design Tokens — `[Foundation Name]` Website

> [!IMPORTANT]
> This is a **LIVING DOCUMENT**. Values will be finalized by the Design Research Agent after reference analysis. Do not use arbitrary values — reference these tokens in all implementation work.

> [!NOTE]
> **Implementation location:** Tokens are implemented as CSS custom properties in `src/app/globals.css`, exposed to Tailwind CSS via `@theme inline`. All components should reference Tailwind utility classes that map to these tokens.

---

## Colors

> **STATUS: PENDING** — Initial direction established. Exact values subject to change after Design Research Agent completes reference analysis.

### Primary Backgrounds

| Token | Value | Usage |
|---|---|---|
| `--color-cream` | `#faf8f5` | Primary page background |
| `--color-white` | `#ffffff` | Card backgrounds, overlays |

### Greens

| Token | Value | Usage |
|---|---|---|
| `--color-sage-light` | `#e3ede5` | Soft light botanical green surface (footer, subtle green washes) |
| `--color-sage` | `#8faa8b` | Secondary accent, highlights, tags |
| `--color-forest` | `#2d5a3d` | Primary action buttons, headings, links |
| `--color-forest-dark` | `#1e3d2a` | Hover states, dark accents |

### Neutrals

| Token | Value | Usage |
|---|---|---|
| `--color-beige` | `#f0ebe3` | Secondary backgrounds, card fills, section alternation |
| `--color-beige-dark` | `#d9d0c4` | Subtle borders, dividers |
| `--color-warm-gray` | `#6b6560` | Secondary text, icons |
| `--color-warm-gray-light` | `#9b9590` | Muted text, placeholders |

### Text Colors

| Token | Value | Usage |
|---|---|---|
| `--color-text-primary` | `#2c2825` | Main body text, headings |
| `--color-text-secondary` | `#5a5550` | Supporting text, descriptions |
| `--color-text-muted` | `#8a8580` | Captions, helper text, metadata |
| `--color-text-on-dark` | `#faf8f5` | Text on dark backgrounds (forest green, etc.) |

### Accent Colors

| Token | Value | Usage |
|---|---|---|
| `--color-accent` | `#c4956a` | Warm accent — CTAs, highlights, callouts |
| `--color-accent-soft` | `#e8d5c0` | Soft warm — backgrounds, subtle highlights |

### Border Colors

| Token | Value | Usage |
|---|---|---|
| `--color-border` | `#e8e3dc` | Standard borders (cards, inputs, dividers) |
| `--color-border-light` | `#f0ebe3` | Subtle borders, section separators |

---

## Typography

> **STATUS: APPROVED** — Font families are configured centrally via `next/font/google` in `src/lib/fonts.ts` and exposed as CSS custom properties and Tailwind tokens in `src/app/globals.css`. Do not introduce additional font families without approval.

### Font Families

| Token | Value | Tailwind Class | Usage |
|---|---|---|---|
| `--font-script` | `Style Script` (`--font-script-var`) | `font-script` | Small decorative section eyebrow labels only |
| `--font-heading` | `Fraunces` (`--font-heading-var`) | `font-heading` | Hero headline, main section headings, highlighted statements |
| `--font-body` | `Plus Jakarta Sans` (`--font-body-var`) | `font-body` | Body copy, navigation, buttons, cards, footer |

### Reusable Typography Utility Classes (`src/app/globals.css`)

| Class | Font | Responsive Scale | Purpose |
|---|---|---|---|
| `.typo-label` | Style Script | `1.5rem` → `1.75rem` | Section eyebrow label with subtle bottom accent border |
| `.typo-hero` | Fraunces | `2.25rem` → `3rem` → `3.75rem` | Primary hero headline (`text-forest`) |
| `.typo-heading` | Fraunces | `1.875rem` → `2.25rem` → `2.75rem` | Main section headings (`text-forest`) |
| `.typo-subheading` | Fraunces | `1.25rem` → `1.5rem` | Secondary headings |
| `.typo-body` | Plus Jakarta Sans | `1rem` → `1.125rem` | Body paragraphs (`leading-relaxed`) |

### Font Size Scale

| Token | Value | Typical Usage |
|---|---|---|
| `--text-xs` | `0.75rem` (12px) | Fine print, legal text |
| `--text-sm` | `0.875rem` (14px) | Captions, helper text, labels |
| `--text-base` | `1rem` (16px) | Body text |
| `--text-lg` | `1.125rem` (18px) | Lead paragraphs, featured body text |
| `--text-xl` | `1.25rem` (20px) | Subheadings, card titles |
| `--text-2xl` | `1.5rem` (24px) | Section subtitles |
| `--text-3xl` | `1.875rem` (30px) | Section headings |
| `--text-4xl` | `2.25rem` (36px) | Major section headings |
| `--text-5xl` | `3rem` (48px) | Hero heading, page title |

### Line Heights

| Token | Value | Usage |
|---|---|---|
| `--leading-tight` | `1.1` | Headings (h1–h3) |
| `--leading-snug` | `1.3` | Subheadings, card titles |
| `--leading-normal` | `1.5` | General content |
| `--leading-relaxed` | `1.7` | Body text, paragraphs |

### Letter Spacing

| Token | Value | Usage |
|---|---|---|
| `--tracking-tight` | `-0.02em` | Headings |
| `--tracking-normal` | `0em` | Body text |
| `--tracking-wide` | `0.05em` | Labels, overlines, uppercase text |

### Font Weights

| Token | Value | Usage |
|---|---|---|
| `--font-normal` | `400` | Body text |
| `--font-medium` | `500` | Emphasized body, navigation |
| `--font-semibold` | `600` | Subheadings, card titles |
| `--font-bold` | `700` | Headings |

---

## Spacing

### Section Spacing

| Token | Value | Usage |
|---|---|---|
| `--section-padding-y` | `6rem` (96px) | Vertical padding for sections (desktop) |
| `--section-padding-y-mobile` | `4rem` (64px) | Vertical padding for sections (mobile) |
| `--section-gap` | `0` | Gap between sections (use background color shifts) |

### Container

| Token | Value | Usage |
|---|---|---|
| `--container-max` | `1200px` | Maximum content width |
| `--container-narrow` | `800px` | Narrow content (text-heavy sections) |
| `--container-padding` | `1.5rem` (24px) | Horizontal padding inside container |

### Element Spacing

| Token | Value | Usage |
|---|---|---|
| `--space-xs` | `0.25rem` (4px) | Tight gaps |
| `--space-sm` | `0.5rem` (8px) | Small gaps |
| `--space-md` | `1rem` (16px) | Default gap |
| `--space-lg` | `1.5rem` (24px) | Medium gap |
| `--space-xl` | `2rem` (32px) | Large gap |
| `--space-2xl` | `3rem` (48px) | Section internal spacing |
| `--space-3xl` | `4rem` (64px) | Major spacing |

---

## Border Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | `0.375rem` (6px) | Small elements (tags, badges) |
| `--radius-md` | `0.75rem` (12px) | Cards, inputs, buttons |
| `--radius-lg` | `1rem` (16px) | Large cards, image containers |
| `--radius-xl` | `1.5rem` (24px) | Hero elements, featured cards |
| `--radius-full` | `9999px` | Circles, pills |

---

## Shadows

> **STATUS: PENDING** — Values will be finalized after Design Research Agent completes reference analysis.

| Token | Value | Usage |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0, 0, 0, 0.05)` | Subtle lift (buttons, small cards) |
| `--shadow-md` | `0 4px 12px rgba(0, 0, 0, 0.08)` | Cards, dropdowns |
| `--shadow-lg` | `0 8px 24px rgba(0, 0, 0, 0.1)` | Modals, elevated elements |

---

## Container Widths

| Token | Value | Usage |
|---|---|---|
| `--container-max` | `1200px` | Standard content width |
| `--container-narrow` | `800px` | Text-focused sections (About, Mission) |

---

## Breakpoints

Using Tailwind CSS default breakpoints:

| Breakpoint | Value | Usage |
|---|---|---|
| `sm` | `640px` | Small tablets, large phones |
| `md` | `768px` | Tablets |
| `lg` | `1024px` | Small desktops, landscape tablets |
| `xl` | `1280px` | Standard desktops |
| `2xl` | `1536px` | Large desktops |

---

## Transitions

| Token | Value | Usage |
|---|---|---|
| `--transition-fast` | `150ms ease` | Hover states, button feedback |
| `--transition-normal` | `300ms ease` | General transitions |
| `--transition-slow` | `500ms ease` | Section reveals, modals |

---

## Implementation Reference

### CSS Custom Properties (`globals.css`)

```css
@import "tailwindcss";

@theme inline {
  /* Colors */
  --color-cream: #faf8f5;
  --color-forest: #2d5a3d;
  --color-sage: #8faa8b;
  /* ... all tokens above ... */

  /* Approved Typography */
  --font-script: var(--font-script);
  --font-heading: var(--font-heading);
  --font-body: var(--font-body);

  /* Spacing, radius, shadows — as defined above */
}
```

### Usage in Components

```tsx
// Use Tailwind utilities or typography helper classes that reference tokens
<div className="bg-cream text-text-primary rounded-md shadow-sm">
  <span className="typo-label">About us</span>
  <h2 className="typo-heading">Section Heading</h2>
  <p className="typo-body">Body text content.</p>
</div>
```

> [!CAUTION]
> Do not use arbitrary color values, font sizes, or spacing in components. Always reference design tokens through Tailwind utility classes. Arbitrary values (`bg-[#random]`) are prohibited unless explicitly approved.
