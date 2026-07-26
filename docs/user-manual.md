# User Manual: Editing Content, Adding Pages & Managing Forms

This site's content lives in plain TypeScript files, not a visual CMS admin
panel. That's a deliberate v1 choice (see `docs/architecture.md`) — it means
every content edit goes through Git, gets reviewed, and can be rolled back.
This guide covers the edits a marketing or operations team member will make
most often. A developer should still review and deploy each change until a
CMS is introduced.

## 1. Editing existing text (fastest, most common edit)

Almost all copy lives in `src/lib/*.ts` as plain objects — no JSX or HTML to
worry about.

| To change... | Edit this file |
|---|---|
| Company story, mission/vision/values, leadership bios, team counts | `src/lib/company-data.ts` |
| Any service's name, summary, or engagement steps | `src/lib/services-data.ts` |
| Case study copy or KPI numbers | `src/lib/portfolio-data.ts` |
| Testimonial quotes | `src/lib/testimonials-data.ts` |

Example — updating a KPI in `src/lib/portfolio-data.ts`:

```ts
kpis: [
  { label: 'Invoice cycle time', value: '9d → 14h' }, // ← change the value here
  ...
],
```

Save, commit, and open a pull request. No other file needs to change.

## 2. Adding a new service

1. Open `src/lib/services-data.ts`.
2. Copy an existing object in the `services` array and change every field —
   `slug` must be unique and URL-safe (lowercase, hyphens, no spaces).
3. That's it — `src/app/services/page.tsx` and
   `src/app/services/[slug]/page.tsx` automatically pick up the new entry;
   no page needs to be created by hand.

## 3. Adding a new case study

Same pattern as above, in `src/lib/portfolio-data.ts`. Set `featured: true`
only on the case studies you want to appear on the homepage — keep that to
two or three at a time so the homepage doesn't get crowded.

## 4. Adding a new page (e.g. Partner Program, once scoped)

1. Create a folder under `src/app/`, e.g. `src/app/partners/`.
2. Add a `page.tsx` inside it, following the structure of
   `src/app/about/page.tsx` as a template (hero band, a couple of content
   sections, a closing `<CTASection />`).
3. Add a link to it in `src/components/layout/Footer.tsx` and, if it belongs
   in primary navigation, in `src/components/layout/Header.tsx`.

## 5. Replacing placeholder images

1. Add the image file to `public/images/` (see
   `public/images/README.md` for size/format guidance).
2. Reference it with a leading slash, e.g. `/images/team/rajeev-kulkarni.jpg`.
3. Prefer Next's `<Image>` component (`import Image from 'next/image'`) over
   a plain `<img>` tag so images are automatically resized and lazy-loaded.

## 6. Managing the contact form

The form at `/contact` (`src/components/ContactForm.tsx`) currently
simulates a submission — it does not yet send data anywhere. To connect it:

1. Decide on a destination: HubSpot Forms API, Zoho CRM API, or a simple
   email notification via a transactional email provider.
2. Add the corresponding credentials to `.env` (see `.env.example` for the
   variable names already stubbed in).
3. Create `src/app/api/contact/route.ts` as a Next.js Route Handler that
   receives the form POST and forwards it to the chosen destination.
4. In `ContactForm.tsx`, replace the `await new Promise(...)` placeholder
   with `await fetch('/api/contact', { method: 'POST', body: ... })`.

A developer should do this step — it's the one piece of the site that isn't
a plain content edit.

## 7. Enabling analytics

Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID` in your hosting provider's environment
variables (e.g. Vercel project settings → Environment Variables) using the
Measurement ID from your GA4 property. No code change is required — the
`Analytics` component in `src/components/Analytics.tsx` picks it up
automatically and does nothing if the variable is missing.

For Google Search Console, either add the DNS TXT record Search Console
gives you, or add the HTML meta-tag verification code to the `verification`
field in `src/app/layout.tsx`'s `metadata` export.

## 8. Previewing changes before they go live

Run locally:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. If deployed on Vercel, every pull request
automatically gets its own preview URL — share that link internally before
merging to production.
