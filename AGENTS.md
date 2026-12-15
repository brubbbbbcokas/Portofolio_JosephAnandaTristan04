# AGENTS.md — Coding & Architecture Instructions

Agents modifying this repository **must read this file first** before making changes.

## 1. Project Purpose
Personal portfolio website for **Joseph Ananda Tristan** (`DATA MEETS QUALITY.`) showcasing Information Systems, Big Data Analytics, Data Science, Quality Assurance, and Web Development capabilities.

## 2. Source-of-Truth & Authenticity Rules
- Primary content source: `CV JOSEPH ANANDA TRISTAN .pdf` (copied to `public/assets/Joseph_Ananda_Tristan_CV.pdf`).
- Secondary reference: `Curicullum Vitae JOSEPH ANANDA TRISTAN.pdf`.
- **Never** fabricate work experience, client logos, testimonials, percentages, test counts, certifications, or GitHub repository URLs.
- All personal, experience, skills, and project content must live in `src/data/*.ts`, never hardcoded across UI components.

## 3. Architecture & Technical Rules
- **Framework**: Next.js App Router (`src/app/`), React 19, TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`).
- **Package Manager**: `pnpm` only. Keep `pnpm-lock.yaml` and `pnpm-workspace.yaml` in sync.
- **Server vs Client Components**: Keep pages and data loaders as Server Components where possible; add `"use client"` only on interactive leaves.
- **Validation**: Use `zod` schemas in `src/lib/validation.ts` for both client (`react-hook-form`) and server (`src/app/api/contact/route.ts`).

## 4. Visual System & Styling Conventions
- Palette tokens (defined in `src/app/globals.css`):
  - Midnight Navy `#080B18` (`bg-midnight`)
  - Deep Navy `#10162B` (`bg-deep-navy`)
  - Electric Blue `#477BFF` (`text-electric`, `bg-electric`)
  - Neon Violet `#9875FF` (`text-violet`)
  - Soft White `#F4F6FF` (`text-soft-white`)
  - Muted Gray `#9299AE` (`text-muted-gray`)
- Typography: `Space Grotesk` (`font-display`), `Inter` (`font-sans`), `DM Sans` (`font-editorial`).
- Avoid excessive gradients, heavy glassmorphism, or dashboard/SaaS clutter.

## 5. Animation & 3D Guidelines
- Use `motion/react` wrapped in `<MotionConfig reducedMotion="user">`.
- Animate compositor properties (`opacity`, `transform`) only.
- Hero 3D scene (`src/components/three/hero-scene.tsx`) **must** remain dynamically imported (`ssr: false`) via `src/components/three/hero-canvas.tsx` with `HeroVisualFallback` for reduced motion or limited WebGL hardware.

## 6. Accessibility Requirements
- Use native semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) and a single `<h1>` in the main document.
- Use native `<dialog>` (`showModal()`) for modals; do not add redundant `role="dialog"` or `aria-modal`.
- Preserve visible `:focus-visible` indicators and `>= 44px` interactive targets on touch controls.
- Maintain bilingual `lang` updates (`en` / `id`) via `AppProviders`.

## 7. Security Requirements
- Never expose server secrets (`RESEND_API_KEY`, `UPSTASH_REDIS_REST_TOKEN`) to client bundles.
- Sanitize and validate all `/api/contact` inputs server-side, preserve the honeypot check and rate limiter, and keep security headers in `next.config.ts`.
- Never use `dangerouslySetInnerHTML` with user-controlled strings.

## 8. Verification Commands
Run before completing any task:
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test`
- `pnpm build`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
