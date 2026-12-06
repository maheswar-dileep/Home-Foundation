# Design Direction — `[Foundation Name]` Website

## Visual Direction

> **Warm, calm, minimal, human-centered, elegant, and accessible.**

The website should feel like a place of comfort and trust — not a corporate brochure. Every visual decision should reinforce the foundation's values of compassion, dignity, and community. The design should breathe, with generous space and gentle visual rhythm that puts human stories at the center.

---

## Visual Principles

### 1. Generous Whitespace

Allow content to breathe. Avoid cramped layouts. White (off-white) space is a design tool — use it deliberately to create calm and focus.

### 2. Soft, Natural Colors

The palette draws from nature — warm creams, sage greens, natural beiges. Colors should feel organic and comforting, never harsh or synthetic.

### 3. Carefully Structured Typography

Typography must be highly readable, warm, and hierarchical. Headings should feel elegant and grounding; body text should be clean and effortless to read.

### 4. Clear Content Hierarchy

Every section should have a clear visual order: heading → supporting text → details → call to action. The visitor should never feel lost or overwhelmed.

### 5. Elegant Section Transitions

Sections should flow naturally into one another. Use subtle background color shifts, gentle spacing, and understated dividers — not hard visual breaks.

### 6. Rounded Elements

Prefer rounded corners on cards, buttons, images, and containers. Sharp corners feel clinical; rounded elements feel approachable and friendly.

### 7. Subtle Borders & Shadows

Use borders and shadows sparingly. When used, they should be soft and muted — providing gentle depth without visual noise.

### 8. Authentic Photography

Imagery is the emotional core of the design. All photos should feel genuine, warm, and dignified. See [Photography Guidelines](#photography-guidelines) below.

### 9. Minimal Animations

Animations should be purposeful — subtle fade-ins, gentle parallax, smooth scroll-triggered reveals. Never distracting, never gratuitous.

### 10. Consistent Spacing

Follow a defined spacing scale rigorously. Consistency in spacing creates visual rhythm and professionalism. Reference spacing tokens in [DESIGN_TOKENS.md](./DESIGN_TOKENS.md).

---

## Typography

> [!NOTE]
> **STATUS: APPROVED** — The three-font typography system below is approved and configured centrally in `src/lib/fonts.ts` and `src/app/globals.css`. Do not introduce additional font families without project approval.

### Approved Font Families

| Role | Font Family | CSS Token / Utility | Usage |
|---|---|---|---|
| **Section Labels** | **Style Script** | `--font-script` / `font-script` / `.typo-label` | Small decorative section eyebrow labels (*About us*, *Our services*, *Our mission*, *Our activities*, *Our gallery*, *Contact us*), typically paired with a subtle underline or decorative accent |
| **Main Headings** | **Fraunces** | `--font-heading` / `font-heading` / `.typo-hero`, `.typo-heading` | Hero headline, main section headings, important content headings, highlighted statements (editorial serif in dark forest green) |
| **Body & UI** | **Plus Jakarta Sans** | `--font-body` / `font-body` / `.typo-body` | Paragraphs, navigation, buttons, descriptions, cards, supporting information, footer content |

### Typography Hierarchy & Usage Rules

1. **Section label:** `Style Script` — subtle, expressive eyebrow accent only.
2. **Main section heading:** `Fraunces` — strong, editorial serif in dark forest green (`text-forest`), responsive sizing.
3. **Subheadings:** `Fraunces` or `Plus Jakarta Sans`, depending on context.
4. **Body paragraphs:** `Plus Jakarta Sans` — comfortable readability, relaxed line height (`1.7`).
5. **Buttons and navigation:** `Plus Jakarta Sans` — consistent weights and clear legibility.

> [!CAUTION]
> **Never** use **Style Script** for paragraphs, buttons, navigation links, cards, or long headings where readability is critical. Keep decorative script typography strictly to short section labels.

---

## Color Direction

> [!IMPORTANT]
> **STATUS: PENDING** — Exact values pending reference analysis. Do not independently introduce additional palettes.

### Initial Exploration Values

| Token | Hex | Swatch | Usage |
|---|---|---|---|
| Warm Off-White | `#faf8f5` | 🟤 | Primary background |
| Soft Beige | `#f0ebe3` | 🟤 | Secondary background, cards |
| Muted Sage Green | `#8faa8b` | 🟢 | Accent, highlights |
| Natural Forest Green | `#2d5a3d` | 🟢 | Primary action, headings |
| Warm Neutral Gray | `#6b6560` | ⚫ | Secondary text, borders |
| Accent Warm | `#c4956a` | 🟠 | Warm accent, callouts |

### Color Principles

- Backgrounds should feel warm and organic — never stark white
- Green conveys growth, life, and care — used for primary actions and emphasis
- Warm neutrals for text ensure readability without harshness
- Accent warm used sparingly to draw attention to key CTAs or highlights
- All color combinations must meet **WCAG 2.1 AA contrast requirements**

> [!CAUTION]
> These are directional values only. The Design Research Agent will finalize the palette after analyzing design references. Do not use arbitrary colors outside of these tokens.

---

## Photography Guidelines

Photography is the most important emotional element of this website. Every image must feel authentic and human.

### Do

- ✅ Capture authentic human moments — real care, real connection, real joy
- ✅ Show dignity — subjects should appear respected, comfortable, and valued
- ✅ Convey warmth — natural lighting, warm tones, gentle expressions
- ✅ Represent diversity — in age, ability, ethnicity, and family structure
- ✅ Prefer natural lighting and candid compositions
- ✅ Show genuine interactions between caregivers and those they serve
- ✅ Obtain explicit permission for every photograph used

### Do Not

- ❌ Use stock photos that look staged, overly polished, or corporate
- ❌ Show subjects in undignified or vulnerable positions
- ❌ Use images that could be perceived as exploitative or pitying
- ❌ Include photos of children without guardian consent
- ❌ Use overly filtered or artificially color-graded images

---

## Design Reference Analysis Process

The **Design Research Agent** will analyze design references provided by the project owner. This analysis covers:

| Analysis Area | What Is Extracted |
|---|---|
| **Layout patterns** | Grid systems, section structures, content flow |
| **Typography** | Font families, sizes, weights, hierarchies |
| **Color palettes** | Background, text, accent, and interactive colors |
| **Navigation** | Nav patterns, mobile behavior, sticky behavior |
| **Hero sections** | Layout, imagery approach, CTA placement |
| **Content hierarchy** | How information is prioritized and structured |
| **Card designs** | Card patterns for programs, activities, testimonials |
| **Image treatment** | Shapes, overlays, aspect ratios, placements |
| **Spacing & rhythm** | Section padding, element gaps, visual rhythm |
| **Animations** | Scroll effects, transitions, hover states |
| **Responsive behavior** | Mobile adaptation strategies, breakpoint decisions |

### Reference Sites

- **serenovas.webflow.io** — **Approved for Hero Section (+ Top Navbar framing) ONLY** (see [design-research/serenova-hero-analysis.md](./design-research/serenova-hero-analysis.md))
- **eldereelife.framer.website** — Pending analysis for remaining sections
- Additional references will be provided later by the project owner

> [!NOTE]
> Reference analysis outputs are stored in `docs/design-research/`. The Design Research Agent will update [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) and this document with finalized recommendations.

---

## Accessibility Expectations

Accessibility is a **requirement**, not an enhancement. The foundation serves elderly people and children with special needs — the website must reflect that commitment in its technical implementation.

### Minimum Standards

- **WCAG 2.1 Level AA** compliance across all pages
- **Semantic HTML** — correct use of headings, landmarks, lists, and ARIA roles
- **Keyboard navigation** — all interactive elements must be reachable and operable via keyboard
- **Color contrast** — minimum 4.5:1 for normal text, 3:1 for large text
- **Alt text** — descriptive alt text for all meaningful images; decorative images marked appropriately
- **Screen reader compatibility** — logical reading order, meaningful link text, proper form labels
- **Focus indicators** — visible focus styles for all interactive elements
- **Motion sensitivity** — respect `prefers-reduced-motion` for all animations

---

## What to Avoid

The design must **never** feel:

| ❌ Avoid | Why |
|---|---|
| **Overly corporate** | The foundation is about people, not business. Avoid cold, sterile layouts. |
| **Clinical** | This is not a medical institution website. Avoid white-and-blue clinical aesthetics. |
| **Childish** | While we serve children, the audience is adult families and partners. Keep it mature. |
| **Visually aggressive** | No loud colors, aggressive CTAs, or high-contrast attention-grabbing tactics. |
| **Cluttered** | Every element should earn its place. Remove what doesn't add value. |
| **Trendy for trend's sake** | Avoid design trends that don't serve the mission (e.g., glassmorphism, neon gradients). |
