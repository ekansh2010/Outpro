import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, company: 160, email: 200, service: 80, message: 4000 } as const;

type Payload = Record<keyof typeof LIMITS, string> & { website?: string };

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/**
 * Contact form endpoint.
 *
 * Forwards each submission to HubSpot and/or a webhook (Slack, Discord, Zapier…) when those
 * are configured. The response says whether the message actually reached a destination
 * (`delivered`), so the form can fall back to email instead of pretending it was sent.
 */
export async function POST(request: Request) {
  let body: Partial<Payload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be JSON.' }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ delivered: true });
  }

  const data = {
    name: clean(body.name, LIMITS.name),
    company: clean(body.company, LIMITS.company),
    email: clean(body.email, LIMITS.email),
    service: clean(body.service, LIMITS.service) || 'General enquiry',
    message: clean(body.message, LIMITS.message),
  };

  const fieldErrors: Record<string, string> = {};
  if (data.name.length < 2) fieldErrors.name = 'Please enter your name.';
  if (!data.company) fieldErrors.company = 'Please enter your company or organisation.';
  if (!EMAIL_RE.test(data.email)) fieldErrors.email = 'Please enter a valid email address.';
  if (data.message.length < 10) fieldErrors.message = 'Please write at least a sentence (10+ characters).';
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ error: 'Please fix the highlighted fields.', fieldErrors }, { status: 422 });
  }

  const hubspotPortalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;
  const hubspotFormId = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID;
  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
  const destinations: Promise<boolean>[] = [];

  if (hubspotPortalId && hubspotFormId) {
    destinations.push(
      fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${hubspotPortalId}/${hubspotFormId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: [
            { name: 'firstname', value: data.name },
            { name: 'email', value: data.email },
            { name: 'company', value: data.company },
            { name: 'message', value: data.message },
            { name: 'service_of_interest', value: data.service },
          ],
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  if (webhookUrl) {
    destinations.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `New enquiry from ${data.name} (${data.company})\nEmail: ${data.email}\nPractice: ${data.service}\n\n${data.message}`,
          ...data,
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }

  if (destinations.length === 0) {
    // Nothing configured on this deployment: tell the client to fall back to email.
    return NextResponse.json({ delivered: false, reason: 'not_configured' });
  }

  const results = await Promise.all(destinations);
  if (results.some(Boolean)) {
    return NextResponse.json({ delivered: true });
  }

  console.error('Contact form: every configured destination failed.');
  return NextResponse.json({ delivered: false, reason: 'upstream_failed' }, { status: 502 });
}
