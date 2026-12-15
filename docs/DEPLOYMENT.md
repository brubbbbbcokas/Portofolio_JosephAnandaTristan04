# Vercel Deployment Guide

## 1. GitHub Integration (Recommended)
1. Push this repository to a GitHub repository (`main` as the production branch).
2. In the Vercel Dashboard, choose **Add New → Project** and import the repository.
3. Confirm build settings (auto-detected by Vercel for Next.js + `pnpm`):
   - **Framework Preset**: Next.js
   - **Install Command**: `pnpm install --frozen-lockfile`
   - **Build Command**: `pnpm build`
   - **Node.js Version**: `20.x` or `22.x`

## 2. Environment Variables
Add these in **Vercel Project Settings → Environment Variables** (Production & Preview):
- `NEXT_PUBLIC_SITE_URL` — e.g. `https://your-domain.vercel.app` (or custom domain)
- *(Optional)* `RESEND_API_KEY` — Mark as **Sensitive**
- *(Optional)* `CONTACT_FROM_EMAIL` — Verified Resend sender domain
- *(Optional)* `CONTACT_TO_EMAIL` — `josephtristan221@gmail.com`
- *(Optional)* `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` — Distributed rate limiting

> Note: Without `RESEND_API_KEY`, the core portfolio works completely free with zero paid infrastructure using the pre-filled `mailto:` contact fallback.

## 3. Preview & Production Workflows
- Pull requests and non-`main` branches automatically trigger **Preview Deployments**.
- Pushing to `main` runs `.github/workflows/ci.yml` (`typecheck`, `lint`, `test`, `build`) and deploys to **Production** on Vercel.
- For CLI-driven staged releases:
  ```bash
  vercel pull --yes --environment=production
  vercel build --prod
  vercel deploy --prebuilt --prod --skip-domain
  # Verify preview URL, then promote:
  vercel promote <deployment-url>
  ```

## 4. Custom Domain & DNS
1. Go to **Project Settings → Domains** and add your custom domain.
2. If using external DNS:
   - Subdomain (`www`): add a `CNAME` record pointing to `cname.vercel-dns.com`.
   - Apex (`example.com`): add an `A` record pointing to `76.76.21.21` (or use Vercel Nameservers / Cloudflare CNAME flattening).
3. SSL certificates provision automatically once DNS propagates.

## 5. Rollback
If a production release introduces an issue:
```bash
vercel rollback status
vercel rollback <previous-deployment-url-or-id>
```
Or revert the commit on `main` (`git revert HEAD && git push`) to trigger a clean rebuild.