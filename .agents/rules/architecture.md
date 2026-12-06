# Architecture Rules

## Folder Structure

Follow the established project structure strictly:

- `src/app/` — Application routes, layouts, and global styles only
- `src/components/layout/` — Shared layout components (Navbar, Footer, Container)
- `src/components/sections/` — Independent landing page section components
- `src/components/ui/` — Reusable UI primitives (Button, Heading, Card, etc.)
- `src/config/` — Centralized site configuration and content data
- `src/lib/` — Shared utility functions
- `src/types/` — Shared TypeScript type definitions
- `public/images/` — Website images
- `public/icons/` — Icons and local visual assets
- `public/logos/` — Foundation branding assets

Do NOT create new top-level directories without architectural justification.

## Component Architecture

- Prefer Server Components by default. Only use `"use client"` when genuine interactivity requires it (event handlers, hooks, browser APIs).
- Keep components focused on a single responsibility.
- Avoid components larger than ~200 lines. Extract sub-components when complexity grows.
- Do not create wrapper components that add no value.
- Avoid unnecessary abstraction layers.

## TypeScript

- Use TypeScript strictly. Enable `strict: true`.
- Avoid `any` unless there is a justified, documented reason.
- Define shared types in `src/types/`. Component-specific types live with their component.
- Use `interface` for object shapes, `type` for unions and computed types.
- Export types that are used across module boundaries.

## Data Separation

- Keep content data separate from presentation components where practical.
- Use `src/config/site.ts` for site-wide content (navigation, footer, metadata).
- Section-specific content can live in the section's directory or in a config file.
- Do not hardcode repeated content strings directly in JSX.

## Dependencies

- Do not add new npm packages without justification.
- Current approved dependencies: next, react, react-dom, lucide-react, motion, clsx, lenis
- Utility libraries must be justified over a simple custom implementation.
- Always check if the framework already provides the needed functionality.
