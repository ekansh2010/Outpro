# Tech Stack Overview

## Front-end

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | Matches the brief's preferred stack; statically generates all marketing pages. |
| Language | TypeScript | Catches content/prop mismatches (e.g. a case study missing a KPI) at build time. |
| Styling | Tailwind CSS | Custom design tokens (colors, fonts) defined in `tailwind.config.ts`, not default Tailwind theme. |
| Fonts | Fraunces (display), Inter (body), IBM Plex Mono (data/labels) — via `next/font/google` | Self-hosted at build time by Next.js; no external font request at runtime. |

## Back-end / integrations (v1 scope)

The initial release ships as a static site with **no application back-end or
database** — see `docs/architecture.md` for the reasoning. The technical
brief's back-end options remain valid choices for the extensions below:

| Need | Recommended option | Where it plugs in |
|---|---|---|
| Contact form → CRM | Next.js Route Handler (`src/app/api/contact/route.ts`, to be added) calling HubSpot Forms API or Zoho CRM's REST API | `src/components/ContactForm.tsx` — replace the simulated `setTimeout` with a `fetch('/api/contact', ...)` call |
| Blog / Careers content | Node.js (Next.js API routes) + PostgreSQL, or a headless CMS | `src/app/blog`, `src/app/careers` |
| Newsletter signup | Mailchimp API (marketing automation) | Add a signup component using `MAILCHIMP_API_KEY` / `MAILCHIMP_AUDIENCE_ID` from `.env.example` |
| Live chat | Tawk.to or Crisp script | Add as a `next/script` component in `src/app/layout.tsx`, gated by an env var the same way `Analytics.tsx` is |

If a database becomes necessary (e.g. self-serve blog publishing), MySQL or
PostgreSQL are both suitable — see `docs/database-schema.md` for a proposed
schema if that path is taken.

## Hosting & deployment

- **Recommended**: Vercel (built by the Next.js team; zero-config static +
  edge deployment, automatic preview URLs per pull request).
- **Alternatives per the brief**: AWS Amplify / Google Cloud Run / Azure
  Static Web Apps, or Netlify — all can serve a static Next.js export.
- **CDN**: Vercel's edge network covers this by default. If a second CDN
  layer is required (e.g. company already standardized on Cloudflare or
  Akamai), place it in front of the Vercel deployment or the chosen Node
  host as a reverse proxy.
- **DNS/SSL**: standard A/CNAME record pointing at the hosting provider;
  SSL certificates are automatic on Vercel/Netlify, or via AWS Certificate
  Manager / Let's Encrypt on a self-managed host.

## Performance choices already in place

- Static generation for every marketing page (no server round-trip per
  request).
- `next/font` self-hosts and subsets fonts at build time — no third-party
  font request blocking render.
- No client-side JavaScript on non-interactive pages beyond the mobile-menu
  toggle and the contact form.
- Images: `public/images/README.md` documents the size budget and format
  guidance to hit the < 2.5s load target; wire real photography through
  `next/image` for automatic responsive sizing and lazy loading once
  assets are supplied.

## Analytics

- Google Analytics 4 is wired via `src/components/Analytics.tsx`, gated on
  `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in `.env`. It no-ops (renders nothing) if
  the variable is unset, so the build is safe to ship before the GA4
  property exists.
- Google Search Console verification is a DNS TXT record or a meta tag —
  no code change required; add the meta tag to `src/app/layout.tsx`
  `metadata.verification.google` field once you have the code from Search
  Console.

## Known upgrade path (read before your first deploy)

This project pins **Next.js 14.2.35**, the final security-patched release on
the 14.x line — Next.js 14 reached end-of-life in October 2025. It is safe to
ship, but plan a move to a maintained major version (Next.js 15.x or later)
during the first maintenance cycle. That upgrade mainly affects how dynamic
route `params` are read in `src/app/services/[slug]/page.tsx` and
`src/app/portfolio/[slug]/page.tsx` (they become `Promise`-based in Next 15),
so budget a small amount of engineering time for it rather than treating it
as a drop-in version bump.
