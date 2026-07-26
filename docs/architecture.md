# Architecture Overview

## System summary

Outpro.India's corporate site is a statically-generated marketing site with one
dynamic feature (the contact form). There is no database in the initial
release — all content (services, case studies, testimonials, leadership) lives
in typed TypeScript data files under `src/lib/`. This keeps the site fast,
cheap to host, and simple to hand over, while leaving a clear upgrade path to
a CMS or database once content needs to change more often than the codebase.

```
┌─────────────────────────────┐
│         Browser              │
│  (visitor / lead)             │
└──────────────┬───────────────┘
               │ HTTPS
               ▼
┌─────────────────────────────┐        ┌──────────────────────┐
│   CDN / Edge (Vercel or      │◄──────►│  Cloudflare / Akamai   │
│   Cloudflare in front of a    │        │  (optional extra CDN   │
│   Node host)                  │        │  layer, caching, WAF)  │
└──────────────┬───────────────┘        └──────────────────────┘
               │
               ▼
┌─────────────────────────────┐
│  Next.js application          │
│  ─ App Router (src/app)       │
│  ─ Statically generated pages │
│    for Home/About/Services/   │
│    Portfolio/Testimonials     │
│  ─ Contact page renders        │
│    client-side form            │
└──────────────┬───────────────┘
               │ form submit (fetch/POST)
               ▼
┌─────────────────────────────┐
│  Lead-capture endpoint         │
│  (Next.js API route or a       │
│  serverless function calling   │
│  HubSpot/Zoho CRM API)         │
└──────────────┬───────────────┘
               │
               ▼
┌─────────────────────────────┐
│  CRM (HubSpot / Zoho) — optional│
└─────────────────────────────┘

  Side channel:
  ┌─────────────────────────────┐
  │ GA4 + Search Console          │◄── page views, events (client-side)
  └─────────────────────────────┘
```

## Rendering strategy

- Every marketing page (Home, About, Services index + detail, Portfolio index
  + detail, Testimonials) is pre-rendered at build time using Next.js static
  generation (`generateStaticParams` for the two dynamic routes:
  `services/[slug]` and `portfolio/[slug]`).
- Static output means these pages can be served entirely from a CDN edge —
  this is what makes the < 2.5s load time and 90+/95+ PageSpeed targets
  realistic without extra infrastructure.
- The Contact page is the one page with client-side interactivity
  (`src/components/ContactForm.tsx`, marked `'use client'`). It currently
  simulates a submission; wiring it to a real CRM or lead-storage endpoint is
  a single, isolated change (see `docs/user-manual.md`).

## Folder structure

```
outpro-website/
├── src/
│   ├── app/                     # Next.js App Router — one folder per route
│   │   ├── layout.tsx           # Root layout: fonts, header, footer, analytics
│   │   ├── page.tsx             # Home
│   │   ├── about/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx         # Services index
│   │   │   └── [slug]/page.tsx  # Service detail (dynamic)
│   │   ├── portfolio/
│   │   │   ├── page.tsx         # Portfolio index
│   │   │   └── [slug]/page.tsx  # Case study detail (dynamic)
│   │   ├── testimonials/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── blog/page.tsx        # Scalability stub — ready for real posts
│   │   ├── careers/page.tsx     # Scalability stub — ready for real listings
│   │   ├── sitemap.ts / robots.ts
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/              # Header, Footer
│   │   ├── home/                # Homepage-only sections
│   │   ├── ui/                  # Button, SectionHeading (shared primitives)
│   │   ├── ServiceCard.tsx
│   │   ├── PortfolioCard.tsx
│   │   ├── CTASection.tsx
│   │   ├── ContactForm.tsx
│   │   └── Analytics.tsx
│   └── lib/                     # Content as typed data (no database yet)
│       ├── services-data.ts
│       ├── portfolio-data.ts
│       ├── testimonials-data.ts
│       └── company-data.ts
├── public/images/                # Static image assets
└── docs/                         # This documentation set
```

## Why no database in v1

The brief allows for a database "if dynamic content is required." At launch,
content changes at the pace of a sales/marketing team editing copy — not at
the pace of end users generating data — so a typed content file reviewed via
Git pull request is faster to ship and easier to audit than a CMS admin
panel. The moment a non-technical team member needs to publish without a
developer (e.g. a real blog, or self-serve case study uploads), migrate to the
approach in the **Scaling beyond v1** section below.

## Scaling beyond v1

- **Blog**: add a `posts` table or a headless CMS (Sanity, Contentful, or a
  simple MDX-in-Git setup) behind the existing `/blog` route. The route is
  already wired up in the router; only the data source needs to change.
- **Careers**: same pattern — connect an ATS (Greenhouse, Lever) or a
  `roles` table behind `/careers`.
- **Partner Program**: add a new top-level route (`src/app/partners/`)
  following the same component patterns used for Services.
- **CRM/Newsletter integrations**: see `docs/tech-stack.md` for the specific
  integration points already stubbed in `.env.example` and
  `src/components/ContactForm.tsx`.
