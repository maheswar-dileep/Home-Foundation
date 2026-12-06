# Styling Rules

## Tailwind CSS

- Tailwind CSS is the **primary and preferred** styling solution.
- Use Tailwind utility classes in JSX. Avoid creating custom CSS unless absolutely necessary.
- Use the `cn()` utility from `src/lib/utils.ts` for conditional class merging.

## Design Tokens

- All visual design decisions are centralized in `src/app/globals.css` as CSS custom properties.
- Tokens are exposed to Tailwind via `@theme inline` in `globals.css`.
- **Never introduce arbitrary color values** (e.g., `text-[#abc123]`) when an existing token applies.
- If a new color or value is genuinely needed, propose it as a token addition — do not use arbitrary values.

## Spacing

- Use consistent spacing from the Tailwind scale.
- Section vertical padding: use `py-16 md:py-24` (or the section-spacing token) consistently.
- Do not introduce inconsistent spacing values between sections.
- Use the Container component for horizontal containment.

## Typography

- Use the approved font tokens and utility classes configured in `src/lib/fonts.ts` and `src/app/globals.css`:
  - `font-script` / `.typo-label` (**Style Script**): short section eyebrow labels only (e.g., *About us*, *Our services*, *Our mission*). **Never** use for paragraphs, buttons, navigation, cards, or long headings.
  - `font-heading` / `.typo-hero` / `.typo-heading` (**Fraunces**): hero headline, main section headings, highlighted statements (typically `text-forest`).
  - `font-body` / `.typo-body` (**Plus Jakarta Sans**): body copy, navigation, buttons, descriptions, cards, footer content.
- Maintain responsive typography scaling across mobile, tablet, and desktop.
- Body text should use `text-base` or `text-lg` with `leading-relaxed`.
- Do not introduce additional font families without approval.

## Responsive Design

- Design mobile-first.
- Test all components at: mobile (375px), tablet (768px), desktop (1024px+).
- Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- Ensure no horizontal overflow at any breakpoint.
- Navigation must be fully functional on mobile.

## Colors

Available token colors (use these, not arbitrary values):
- Backgrounds: `bg-cream`, `bg-white`, `bg-beige`, `bg-forest`, `bg-forest-dark`
- Text: `text-text-primary`, `text-text-secondary`, `text-text-muted`, `text-text-on-dark`
- Accents: `text-accent`, `bg-accent`, `text-sage`, `bg-sage`
- Borders: `border-border`, `border-border-light`

## What NOT to Do

- Do not use inline `style` attributes.
- Do not create separate CSS module files.
- Do not use `!important`.
- Do not override Tailwind's reset/base styles.
- Do not introduce dark mode styles (not in scope for initial launch).
