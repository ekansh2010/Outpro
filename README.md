# Outpro.India — Corporate Website

A custom-designed, statically-generated corporate site built with Next.js,
TypeScript and Tailwind CSS, covering Home, About, Services, Portfolio,
Testimonials and Contact — with Blog and Careers routes stubbed in for future
scalability.

See `docs/` for the full technical documentation, database schema, user
manual, and maintenance plan requested in the project brief.

## Design direction

The visual identity is built around Outpro's actual proof points — operating
metrics and case-study KPIs — rather than a generic corporate template:

- **Palette**: ink navy, signal teal, paper white, slate and amber, defined
  as design tokens in `tailwind.config.ts` (not default Tailwind colors).
- **Type**: Fraunces (display) + Inter (body) + IBM Plex Mono (data/labels),
  loaded via `next/font/google` and self-hosted at build time.
- **Signature element**: the "Engagement Ledger" / "Capability Index" panels
  on the homepage — an instrument-panel treatment of real client metrics,
  reinforcing that Outpro is measured on numbers, not adjectives.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To build for production:

```bash
npm run build
npm start
```

> **Note on fonts in restricted networks**: `next/font/google` fetches font
> files from Google Fonts at build time. If you're building in an environment
> with restricted internet access, that step will fail — it works normally in
> any standard dev machine or CI/deploy environment (Vercel, GitHub Actions,
> etc.) with normal internet access.

## Project structure

```
outpro-website/
├── src/
│   ├── app/            # Pages (Next.js App Router)
│   ├── components/     # Header, Footer, cards, sections, form
│   └── lib/            # Content: services, case studies, testimonials, team
├── public/images/       # Static image assets (add production photography here)
├── docs/                # Architecture, tech stack, DB schema, user manual, maintenance plan
├── .env.example         # Analytics / CRM / newsletter integration keys
└── package.json
```

## Content editing

You do not need to touch any page file to update copy. See
`docs/user-manual.md` — most edits are a one-line change in a file under
`src/lib/`.

## Known items before production launch

1. **Next.js version**: pinned to `14.2.35` (the final security-patched
   release on the 14.x line, which reached end-of-life in Oct 2025). Plan an
   upgrade to Next.js 15.x in the first maintenance cycle — see
   `docs/tech-stack.md` for what that upgrade touches.
2. **Contact form**: currently simulates a submission client-side. Wire it to
   HubSpot/Zoho/email per `docs/user-manual.md` §6 before launch.
3. **Real photography**: `public/images/` currently only has a placeholder
   README — swap in team photos, office photography, and client logos
   (with permission) before launch.
4. **GA4 / Search Console**: add your real Measurement ID and verification
   code — see `docs/tech-stack.md` §Analytics.
5. **Domain content**: leadership names, team sizes and case-study details
   in `src/lib/` are illustrative placeholders written to match the brief's
   structure — replace with Outpro.India's actual details before publishing.
