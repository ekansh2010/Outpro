# Maintenance Plan

## Cadence

| Activity | Frequency | Owner |
|---|---|---|
| Dependency security patches (`npm audit`, Next.js/React point releases) | Monthly, or immediately on a critical CVE advisory | Vendor / assigned developer |
| Content review (pricing, team changes, case study accuracy) | Quarterly | Outpro.India marketing team |
| Performance check (PageSpeed Insights, Core Web Vitals) | Quarterly, and after any major content or image addition | Vendor |
| Backup verification | Monthly | Hosting provider (see below) / vendor |
| Full accessibility pass (keyboard nav, color contrast, screen reader) | Twice yearly | Vendor |
| SSL certificate check | Automatic on Vercel/Netlify; manual quarterly check if self-managed | Vendor |

## Backups

- **Source code**: the Git repository is the primary backup — every commit
  is a restorable snapshot. Ensure the repository has at least one mirror
  (e.g. GitHub + an internal GitLab mirror, or scheduled `git bundle`
  exports) so history isn't dependent on a single provider account.
- **Content**: since content lives in the repository (`src/lib/*.ts`), it is
  backed up automatically with every commit — no separate database backup
  is needed for the v1 static site.
- **If a database is introduced** (see `docs/database-schema.md`): enable
  automated daily snapshots through the hosting provider (e.g. AWS RDS
  automated backups, or Neon/Supabase's built-in point-in-time recovery),
  retained for at least 30 days.

## Security updates

- Next.js and React should be checked for security advisories monthly —
  subscribe to https://nextjs.org/blog (or its RSS/security tag) for
  disclosure notices.
- Run `npm audit` as part of the deployment pipeline; block deploys on
  high/critical findings until patched.
- Rotate any API keys or CRM credentials stored in environment variables at
  least annually, or immediately if a team member with access leaves.

## Bug fixes & change requests

1. Issues are logged in the project's issue tracker (GitHub Issues or
   equivalent) with a screenshot and steps to reproduce.
2. Content-only fixes (typos, KPI updates) follow the pull-request flow in
   `docs/user-manual.md` and can usually be reviewed same-day.
3. Structural changes (new pages, new integrations) are scoped and estimated
   before work begins, consistent with the audit-first approach described
   in `src/lib/company-data.ts`'s values.

## Monitoring

- Set up uptime monitoring (e.g. UptimeRobot, Better Uptime, or the hosting
  provider's built-in monitoring) pointed at the production domain, alerting
  the vendor's on-call contact on downtime.
- Use GA4's real-time view and Search Console's Coverage report to catch
  indexing or traffic anomalies after each deploy.

## Ownership handover

At project close, the vendor should confirm the client has:

- Admin access to the Git repository (see `docs/architecture.md` for repo
  structure)
- Admin access to the hosting provider account (Vercel/AWS/etc.)
- Admin access to the domain registrar and DNS provider
- Admin access to the GA4 property and Search Console
- Copies of all environment variables currently in use (excluding secrets
  that should be rotated post-handover as a security best practice)
