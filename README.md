# Joseph Ananda Tristan — Personal Portfolio

> **Concept:** `DATA MEETS QUALITY.`  
> A production-ready, interactive personal portfolio bridging Big Data Analytics, Data Science, Quality Assurance, and Information Systems.

## Features
- **Interactive 3D Hero (`React Three Fiber`)**: Precision wireframe core, interconnected data/QA nodes, and ambient particles with lazy loading (`next/dynamic`) plus automatic SVG fallback for reduced motion or limited WebGL devices.
- **Bilingual Support (`EN` / `ID`)**: English primary experience with instant Indonesian toggle in the sticky navigation bar.
- **CV-Grounded Content**: Every role, project, skill, and contact channel is verified against Joseph's uploaded CVs—zero fabricated statistics, testimonials, or fake repository links.
- **Featured Project Showcase**: Category filtering (`Data Science`, `Data Analytics`, `IoT`, `UI/UX`, `Web Development`), bespoke discipline visuals, and an accessible native `<dialog>` detail modal.
- **Functional CV Download & Preview**: Direct download of `public/assets/Joseph_Ananda_Tristan_CV.pdf` from Navigation, Hero, and Resume sections plus an in-browser PDF preview toggle.
- **Resilient Contact System**: Zod + React Hook Form validation, WhatsApp integration, copy-to-clipboard email, and `POST /api/contact` with honeypot spam protection, rate limiting, optional Resend email delivery, and automatic `mailto:` fallback when no mail key is configured.
- **SEO & Security**: Metadata API, Open Graph image generation, `robots.txt`, `sitemap.xml`, `Person` JSON-LD structured data, and restrictive CSP/security headers.

## Tech Stack
- **Framework**: Next.js 16 (App Router), React 19, TypeScript (`strict: true`)
- **Styling & Motion**: Tailwind CSS v4, Motion for React (`motion/react`), Lucide React
- **3D**: Three.js, React Three Fiber, Drei
- **Validation & Forms**: Zod, React Hook Form
- **Testing & CI**: Vitest, ESLint, GitHub Actions
- **Deployment**: Vercel (`pnpm`)

## Folder Structure
```text
├── .github/workflows/ci.yml
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CONTENT_GUIDE.md
│   ├── DEPLOYMENT.md
│   └── SECURITY.md
├── public/assets/Joseph_Ananda_Tristan_CV.pdf
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── animations/
│   │   ├── contact/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── projects/
│   │   ├── providers/
│   │   ├── sections/
│   │   ├── three/
│   │   └── ui/
│   ├── config/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── types/
└── tests/
```

## Prerequisites & Commands
- **Node.js**: `>= 20.18.0` (tested on Node 26.15.0)
- **Package Manager**: `pnpm` (`>= 10` / tested on `12.29.0`)

```bash
pnpm install      # Install dependencies
pnpm dev          # Start local dev server
pnpm typecheck    # Run strict TypeScript compiler check
pnpm lint         # Run ESLint (Next.js core-web-vitals + typescript)
pnpm test         # Run Vitest unit and API route tests
pnpm build        # Build production bundle
pnpm start        # Serve production build locally
```

## Environment Variables
Copy `.env.example` to `.env.local` if customizing site URL or enabling Resend / Upstash Redis:
- `NEXT_PUBLIC_SITE_URL`: Canonical base URL for SEO metadata and sitemap.
- `RESEND_API_KEY`: Optional server-only API key for Resend email delivery. When omitted, the contact form gracefully uses a pre-filled `mailto:` fallback.
- `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`: Sender and recipient addresses.
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`: Optional distributed rate limiting for `/api/contact`.

## Updating Content & CV
- Replace `public/assets/Joseph_Ananda_Tristan_CV.pdf` to update the downloadable CV PDF.
- Edit `src/data/profile.ts`, `src/data/experience.ts`, `src/data/skills.ts`, and `src/data/projects.ts` — see [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for full details.

## Deployment to Vercel
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for GitHub integration, environment variables, preview deploys, and custom domain DNS setup.

## Troubleshooting
- **PowerShell `npx.ps1` ExecutionPolicy blocked**: Use `cmd /c "pnpm ..."` or `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **3D Scene shows fallback**: Verify hardware acceleration is enabled in the browser and `prefers-reduced-motion` is not active.