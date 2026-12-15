# Architecture Overview

## 1. Rendering Strategy & Server/Client Boundaries
- `src/app/layout.tsx` and `src/app/page.tsx` are **Server Components** that assemble document metadata, Google Fonts (`next/font/google`), `Person` JSON-LD structured data, and page landmarks.
- Interactive sections (`Navbar`, `HeroSection`, `AboutSection`, `ExperienceSection`, `SkillsSection`, `ProjectsSection`, `ResumeSection`, `ContactSection`, `Footer`) are Client Components wrapped inside `AppProviders` (`LocaleContext` + `<MotionConfig reducedMotion="user">`).
- `HeroCanvas` dynamically imports `HeroScene` (`ssr: false`) after checking WebGL capability (`useWebGLSupport`) and `prefers-reduced-motion`, preventing 3D JavaScript from blocking SSR or hurting low-end devices.

## 2. Centralized Data Layer
All portfolio facts reside in typed modules under `src/data/`:
- `src/data/profile.ts` — summary, philosophy, education, availability toggle, career journey, and contact links.
- `src/data/experience.ts` — Telkomsigma QA Intern, UMN Lab Assistant, and organizational leadership roles.
- `src/data/skills.ts` — 5 domain categories with contextual explanations.
- `src/data/projects.ts` — 5 projects with problem statement, objectives, methodology, tools, outcomes, and optional `repoUrl` / `demoUrl` / `screenshotPath` slots.

Every localized string conforms to `LocalizedText` (`{ en: string; id: string }`) in `src/types/portfolio.ts` and is resolved via `pickText()` / `pickList()` in `src/lib/i18n.ts`.

## 3. Contact API Architecture (`POST /api/contact`)
```text
Visitor -> ContactForm (React Hook Form + Zod)
        -> POST /api/contact
           ├─ IP Rate Limit (Upstash Redis REST or in-memory fallback)
           ├─ Zod Server Validation + Sanitization
           ├─ Honeypot Bot Filter (`website` field)
           ├─ If RESEND_API_KEY set -> Resend Email API -> Delivered
           └─ If unset / fallback   -> Returns pre-filled safe mailto: URL
```

## 4. Accessibility & Native Platform Primitives
- Project details use the native `<dialog>` element (`showModal()`) with `overscroll-behavior: contain` and `closedby="any"` (+ pointer-outside fallback), providing browser-managed focus containment and `Esc` dismissal.
- Forms use explicit `<label for>`, `aria-invalid`, `aria-describedby`, `autocomplete`, and `role="status"` / `role="alert"` live feedback.