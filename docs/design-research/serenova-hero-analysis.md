# Hero Section Reference Analysis — Serenova

> [!NOTE]
> **Reference URL:** [https://serenovas.webflow.io/](https://serenovas.webflow.io/)
> **Scope Approved by User:** **Hero Section (and Top Navbar framing) ONLY.** Do not adopt the rest of Serenova's page layout or sections.

---

## 1. Visual & Structural Breakdown

### Top Navigation Bar (Transparent-to-White Overlay Header)
- **Surface:** Fixed at the top of the viewport (`fixed inset-x-0 top-0`), starting **transparent** with light text over the hero top scrim, then transitioning smoothly to a **crisp white surface** (`bg-white/95`, subtle `1px` bottom border, backdrop blur, shadow) once the visitor scrolls down.
- **Left Cluster:** Foundation logo + wordmark, separated from horizontal text navigation links by a subtle vertical divider line.
- **Right Cluster:** Secondary involvement link + rounded **pill CTA button** (`rounded-full`) in deep forest green with an `ArrowUpRight` (`↗`) icon.
- **Typography:** Clean sans-serif (**Plus Jakarta Sans** for HOME Foundation).

### Hero Section (`min-h-screen` Full-Bleed Visual)
- **Background Media:** Full-bleed human-centered care visual filling the full viewport from `y = 0` beneath the transparent navbar.
- **Readability Overlay:** Combined top + asymmetric dual-edge dark gradient scrim so the transparent navbar links and left/right text zones stay crisp and WCAG-compliant while keeping the central human subject clear and unobstructed.
- **Lower-Left & Bottom-Right Composition:**
  1. **Lower-Left Content Block (`max-width: ~440px`, seated in the darker left garden frame):**
     - **Main Headline:** Editorial serif headline (**Fraunces**), left-aligned on desktop, white/cream text (`--color-text-on-dark`).
     - **Primary CTA:** Single pill-shaped button (`rounded-full`) in deep forest green (`--color-forest`) with light text and an `ArrowUpRight` (`↗`) icon.
  2. **Bottom-Right Content Block (`margin-left: auto`, compact width):**
     - **Mission Summary:** Concise 2–3 line mission statement in **Plus Jakarta Sans** (`--color-text-on-dark`).
     - **Scroll Prompt:** Underlined `"Scroll To Discover"` link with downward arrow (`ArrowDown` `↓`) anchoring smoothly to `#about`.

### Responsive Behavior
- **Desktop (`lg+`):** Diagonal layout — headline + CTA in upper-left, mission blurb + scroll prompt anchored in bottom-right, center photo unobstructed.
- **Tablet / Mobile (`< lg`):** Left-aligned diagonal blocks collapse into a centered single-column stack; the mission summary moves directly below the headline for natural reading order, and button padding tightens slightly.

---

## 2. Adaptation Rules for HOME Foundation

- **Typography Mapping:**
  - Hero Headline → **Fraunces** (`font-heading`, white/cream on dark hero overlay)
  - Navbar, CTA Button, Mission Summary, Scroll Link → **Plus Jakarta Sans** (`font-body`)
  - *(Note: Style Script `.typo-label` is reserved for subsequent sections' eyebrow labels rather than forcing a script label into this clean diagonal hero.)*
- **Content Focus:** Adapt the headline and mission copy to reflect **HOME Foundation** (`Empowering Adaptive Thinkers. Enabling Inclusive Communities.` — supporting both senior citizens via **HOME Lifeplus** and children with diverse abilities via **HOME Young**).
- **Color Tokens:** Map Serenova's `#025747` deep green CTA to `--color-forest` (final hex value to be confirmed with the overall palette in `DESIGN_TOKENS.md`).
- **Assets:** Replace Serenova's video/photo with authentic, permission-granted HOME Foundation imagery once provided (or a clearly marked temporary placeholder during development).
