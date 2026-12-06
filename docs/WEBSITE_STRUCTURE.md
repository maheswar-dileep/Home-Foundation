# Website Structure — `[Foundation Name]`

> [!IMPORTANT]
> **STATUS: PROVISIONAL** — This structure can be adjusted after content is finalized and design reference analysis is completed. Section order, naming, and content may change based on the Design Research Agent's recommendations.

## Landing Page Sections

The website is a single-page landing site composed of the following sections, rendered sequentially. Each section is implemented as an independent React component in `src/components/sections/`.

---

### 1. Navbar

**Component:** `src/components/layout/Navbar.tsx`

Sticky/fixed navigation bar providing persistent access to all page sections and the primary call to action.

| Element | Description |
|---|---|
| **Logo** | Foundation logo (left-aligned) |
| **Nav Links** | Anchor links to page sections (About, Mission, Services, Programs, Gallery, Contact) |
| **CTA Button** | Primary action — "Donate" or "Get Involved" (right-aligned) |
| **Mobile Menu** | Hamburger menu for mobile viewports with slide-out or dropdown navigation |

**Behavior:**
- Fixed to top on scroll with subtle background blur/opacity
- Active section highlighting as the user scrolls
- Smooth scroll to section on link click
- Mobile hamburger menu at `md` breakpoint and below

---

### 2. Hero Section

**Component:** `src/components/sections/HeroSection.tsx`

The first impression — full-width, visually impactful, and emotionally resonant.

| Element | Description |
|---|---|
| **Foundation Name** | Displayed prominently |
| **Tagline** | Short, memorable phrase capturing the foundation's essence |
| **Mission Statement** | 1–2 sentences summarizing purpose *(placeholder)* |
| **Primary CTA** | Button directing visitors to get involved or learn more |
| **Background** | Full-width image or subtle visual conveying warmth and care |

**Notes:**
- Background imagery should follow [Photography Guidelines](./DESIGN_DIRECTION.md#photography-guidelines)
- Text must be readable over the background (overlay or text-safe region)
- Subtle entrance animation (fade-in, gentle slide) — not aggressive

---

### 3. About Foundation

**Component:** `src/components/sections/AboutSection.tsx`

Tells the foundation's story — who we are, what drives us, and why we exist.

| Element | Description |
|---|---|
| **Section Heading** | "About Us" or similar |
| **Foundation Story** | Narrative about the foundation's origin and purpose *(placeholder)* |
| **Values** | Core values or principles *(placeholder)* |
| **Image** | Authentic photo representing the foundation |

**Layout suggestion:** Split layout — text on one side, image on the other. Stacks vertically on mobile.

---

### 4. Mission & Vision

**Component:** `src/components/sections/MissionVisionSection.tsx`

Clear, concise articulation of the foundation's mission and vision statements.

| Element | Description |
|---|---|
| **Mission Statement** | What the foundation does and for whom *(placeholder)* |
| **Vision Statement** | The future the foundation works toward *(placeholder)* |
| **Foundational Pillars** | Optional — 3–4 key values or pillars with icons |

**Layout suggestion:** Centered text layout, or two-column mission/vision side by side. Pillars displayed as an icon grid below.

---

### 5. Elderly Care

**Component:** `src/components/sections/ElderlyCareSection.tsx`

Dedicated section highlighting services and support for elderly people.

| Element | Description |
|---|---|
| **Section Heading** | "Elderly Care & Support" or similar |
| **Description** | Overview of care philosophy and approach *(placeholder)* |
| **Key Highlights** | 3–4 service highlights with icons or small images |
| **Image(s)** | Authentic photos showing dignity and care |
| **CTA** | "Learn More" or "Get in Touch" |

---

### 6. Special-Needs Children's Care

**Component:** `src/components/sections/ChildrenCareSection.tsx`

Dedicated section highlighting services and developmental programs for children with special needs.

| Element | Description |
|---|---|
| **Section Heading** | "Children's Development & Support" or similar |
| **Description** | Overview of developmental programs and support approach *(placeholder)* |
| **Key Highlights** | 3–4 program highlights with icons or small images |
| **Image(s)** | Authentic photos showing inclusion and growth |
| **CTA** | "Learn More" or "Get in Touch" |

**Content note:** Use person-first language throughout — "children with special needs" not "special-needs children." See [CONTENT_GUIDELINES.md](./CONTENT_GUIDELINES.md).

---

### 7. Activities & Programs

**Component:** `src/components/sections/ActivitiesSection.tsx`

Overview of ongoing activities, workshops, events, and programs across both focus areas.

| Element | Description |
|---|---|
| **Section Heading** | "Our Programs & Activities" or similar |
| **Program Cards** | Card-based layout — each card has title, brief description, and optional image *(placeholder)* |
| **Categories** | Optional filter or visual grouping (Elderly / Children / Community) |

**Layout suggestion:** Grid of cards (2–3 columns on desktop, single column on mobile). Cards should use the shared card component from `src/components/ui/`.

---

### 8. Gallery

**Component:** `src/components/sections/GallerySection.tsx`

Visual showcase of the foundation's activities, facilities, events, and people.

| Element | Description |
|---|---|
| **Section Heading** | "Gallery" or "Moments of Care" |
| **Image Grid** | Grid or masonry layout of photographs *(placeholder images)* |
| **Lightbox** | Optional — click to enlarge images |
| **Captions** | Brief descriptive captions for accessibility |

**Content note:** All gallery images must have explicit permission for use. Alt text is required for every image.

---

### 9. Testimonials

**Component:** `src/components/sections/TestimonialsSection.tsx`

Quotes and stories from families, volunteers, and partners who have experienced the foundation's work.

| Element | Description |
|---|---|
| **Section Heading** | "What People Say" or "Stories from Our Community" |
| **Testimonial Cards** | Quote, name, relationship to foundation *(placeholder)* |
| **Layout** | Carousel, grid, or staggered cards |

> [!WARNING]
> Only include genuine, permission-granted testimonials. Never fabricate, embellish, or paraphrase without consent. If real testimonials are not yet available, use clearly marked placeholder content.

---

### 10. Donation & Volunteering

**Component:** `src/components/sections/GetInvolvedSection.tsx`

Clear pathways for visitors to contribute — through donations, volunteering, or partnerships.

| Element | Description |
|---|---|
| **Section Heading** | "Get Involved" or "Make a Difference" |
| **Donate Subsection** | How to donate, what donations support, CTA button |
| **Volunteer Subsection** | How to volunteer, what volunteers do, CTA button |
| **Partner Subsection** | Optional — partnership opportunities |

**Layout suggestion:** Two or three-column layout (Donate / Volunteer / Partner), stacking on mobile. Warm, inviting CTAs — not aggressive or guilt-inducing.

---

### 11. Contact Section

**Component:** `src/components/sections/ContactSection.tsx`

Contact information and form for visitors to reach the foundation.

| Element | Description |
|---|---|
| **Section Heading** | "Contact Us" or "Get in Touch" |
| **Contact Form** | Name, email, subject, message fields |
| **Foundation Address** | Physical address *(placeholder)* |
| **Phone** | Phone number *(placeholder)* |
| **Email** | Contact email address *(placeholder)* |
| **Map** | Embedded map showing foundation location *(placeholder)* |
| **Working Hours** | If applicable *(placeholder)* |

---

### 12. Footer

**Component:** `src/components/layout/Footer.tsx`

Persistent footer with foundation information, navigation, and legal links.

| Element | Description |
|---|---|
| **Foundation Info** | Logo, brief description |
| **Quick Links** | Navigation links to page sections |
| **Social Media** | Links to social media profiles (icons) |
| **Legal Links** | Privacy Policy, Terms of Use |
| **Copyright** | © year Foundation Name |

---

## Implementation Notes

### Component Organization

Each section is an independent, self-contained component:

```
src/components/layout/
├── Navbar.tsx
└── Footer.tsx

src/components/sections/
├── HeroSection.tsx
├── AboutSection.tsx
├── MissionVisionSection.tsx
├── ElderlyCareSection.tsx
├── ChildrenCareSection.tsx
├── ActivitiesSection.tsx
├── GallerySection.tsx
├── TestimonialsSection.tsx
├── GetInvolvedSection.tsx
└── ContactSection.tsx
```

### Section Independence

- Each section must be **independently renderable** — no hard dependencies between sections.
- Shared UI elements (buttons, headings, cards, containers) live in `src/components/ui/`.
- Section-specific styles use Tailwind utility classes referencing design tokens.

### Content Status

Sections marked with *(placeholder)* require real content from the foundation. During development, use realistic placeholder content that demonstrates the intended structure and tone.

### Section Order

The order listed above is the **initial proposed order**. It may be adjusted after:

1. Design Research Agent completes reference analysis
2. Real content and priorities are confirmed by the project owner
3. User testing or feedback suggests a different flow

### Responsive Behavior

All sections must be fully responsive:

- **Desktop** (≥1024px): Full layouts as described
- **Tablet** (768px–1023px): Adapted layouts, reduced columns
- **Mobile** (<768px): Single-column stacked layouts, touch-friendly interactions
