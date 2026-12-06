# Project Brief — HOME Foundation Website

## Project Overview

This project is a modern, single-page landing website for **HOME Foundation** (**H**ope • **O**pportunity • **M**indfulness • **E**mpowerment), based in Kerala, India (`https://homefoundation.in/`). The website serves as the foundation's primary digital presence — establishing trust, communicating its mission, and encouraging community involvement.

The site is built as a performant, accessible, and visually warm landing page using a modern front-end stack and developed through a coordinated multi-agent architecture.

---

## Foundation Purpose

**HOME Foundation** empowers adaptive thinkers and individuals in need through person-centred support, counselling, wellbeing initiatives, and community engagement, with two core focus areas for this website:

### 1. Elderly Care & Support (`HOME Lifeplus`)

*"Creating meaningful and fulfilling lives for senior citizens."* — Healthy ageing programmes, retirement enrichment, elder care & caregiver guidance, memory enhancement activities, recreational gatherings, wellness workshops, and home-based support.

### 2. Children with Special Needs (`HOME Young`)

*"A nurturing space for adaptive thinkers and children with diverse abilities."* — Individual counselling & psychotherapy, psychological assessment, behaviour support, parent guidance & early intervention, life skills & social skills training, and school readiness.

*(See [FOUNDATION_PROFILE.md](./FOUNDATION_PROFILE.md) for the complete review of the existing website, broader service pillars, and verified contact details.)*

---

## Target Audience

The website is designed to serve and resonate with the following audience segments:

| Segment | Primary Need |
|---|---|
| **Families seeking elderly care** | Information about services, trust signals, contact pathways |
| **Families with special-needs children** | Program details, developmental support, reassurance |
| **Volunteers** | Opportunities to contribute, sign-up pathways |
| **Donors** | Mission clarity, transparency, easy donation flow |
| **Community partners** | Partnership opportunities, foundation credibility |
| **General visitors** | Understanding the foundation's work, emotional connection |

---

## Brand Personality

The foundation's brand is defined by eight core traits that must be reflected consistently across all visual and written elements of the website:

1. **Compassion** — Genuine care for the people we serve
2. **Trust** — Reliability, transparency, and credibility
3. **Warmth** — Welcoming, approachable, human
4. **Dignity** — Respectful treatment of all individuals
5. **Inclusivity** — Open to everyone, representative of diversity
6. **Community** — Togetherness, shared purpose, belonging
7. **Peacefulness** — Calm, reassuring, unhurried
8. **Professionalism** — Competent, organized, dependable

---

## Main Website Objectives

1. **Establish Trust** — Present the foundation as credible, transparent, and competent through professional design, authentic imagery, and clear communication.
2. **Communicate Mission** — Clearly articulate the foundation's purpose, values, services, and impact across both focus areas.
3. **Encourage Involvement** — Provide clear, warm pathways for visitors to donate, volunteer, partner, or seek services.

---

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.4.6 | React framework (App Router) |
| **React** | 19.3.0 | UI library |
| **TypeScript** | 5 | Type-safe development |
| **Tailwind CSS** | 4.3.3 | Utility-first styling |
| **pnpm** | (latest) | Package manager |
| **Lucide React** | (latest) | Icon library |
| **Motion for React** | (latest) | Animation library |

### Key Technical Notes

- The project uses the **Next.js App Router** (not Pages Router).
- Tailwind CSS 4 uses `@theme inline` for custom token exposure (not `tailwind.config.js`).
- All components are written in TypeScript with strict typing.
- Motion for React is used for subtle, purposeful animations — not decorative excess.

---

## Multi-Agent Development Approach

This project follows a **multi-agent development architecture** where specialized agents handle distinct phases of the build process. This ensures separation of concerns, reduces conflicts, and maintains quality through structured handoffs.

### Agent Roles

| Agent | Responsibility |
|---|---|
| **Design Research Agent** | Analyzes references, extracts visual patterns, recommends design direction |
| **UI Foundation Agent** | Implements design tokens, typography, reusable UI components |
| **Section Development Agent** | Builds individual website sections using the established design system |
| **Integration Agent** | Composes sections into the final page, ensures consistency |
| **Quality Assurance Agent** | Reviews accessibility, responsiveness, code quality, visual consistency |

### Execution Phases

```
Phase 1: Design Research
    ↓
Phase 2: UI Foundation
    ↓
Phase 3: Section Development (parallel instances)
    ↓
Phase 4: Integration
    ↓
Phase 5: Quality Assurance (iterative)
```

Each agent operates within defined boundaries, owns specific files, and must complete verification before claiming completion. Detailed agent responsibilities and rules are documented in [AGENT_TASKS.md](./AGENT_TASKS.md).
