'use client';

import { useState, FormEvent, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { contactDetails } from '@/lib/company-data';

const PRACTICES = [
  'Business Process Outsourcing',
  'Technology Consulting & Engineering',
  'Data & Analytics',
  'Customer Experience Operations',
  'Talent Augmentation',
  'Careers / job application',
  'Not sure yet',
];

function matchPractice(service: string, role: string) {
  if (role) return 'Careers / job application';
  const s = service.toLowerCase();
  if (/tech|engineer|consult/.test(s)) return PRACTICES[1];
  if (/data|analytic/.test(s)) return PRACTICES[2];
  if (/customer|experience|cx/.test(s)) return PRACTICES[3];
  if (/talent|augment/.test(s)) return PRACTICES[4];
  if (/business|process|finance|operations|bpo/.test(s)) return PRACTICES[0];
  return 'Not sure yet';
}

type Fields = { name: string; company: string; email: string; service: string; message: string };
type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'fallback'; fields: Fields };

const inputClass = (invalid: boolean) =>
  `w-full border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-teal ${
    invalid ? 'border-amber' : 'border-line'
  }`;

function mailtoFor(fields: Fields) {
  const subject = `${fields.service} — enquiry from ${fields.name} (${fields.company})`;
  const body = `${fields.message}\n\n—\n${fields.name}\n${fields.company}\n${fields.email}`;
  return `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function ContactFormFields() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || '';
  const defaultPractice = matchPractice(searchParams.get('service') || '', role);
  const defaultMessage = role ? `I'd like to apply for the ${role} role.\n\n` : '';

  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const fields: Fields = {
      name: String(form.get('name') || '').trim(),
      company: String(form.get('company') || '').trim(),
      email: String(form.get('email') || '').trim(),
      service: String(form.get('service') || ''),
      message: String(form.get('message') || '').trim(),
    };

    setStatus({ kind: 'submitting' });
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, website: form.get('website') }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.status === 422) {
        setFieldErrors(json.fieldErrors || {});
        setError(json.error || 'Please check the form.');
        setStatus({ kind: 'idle' });
        return;
      }
      if (json.delivered) {
        setStatus({ kind: 'sent' });
        return;
      }
      setStatus({ kind: 'fallback', fields });
    } catch {
      setStatus({ kind: 'fallback', fields });
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="border border-teal bg-teal-soft/40 p-7" role="status">
        <p className="font-display text-xl text-ink">Thanks. Your message has reached us.</p>
        <p className="mt-2 text-sm text-slate">
          A delivery lead will reply within one business day with next steps.
        </p>
      </div>
    );
  }

  if (status.kind === 'fallback') {
    return (
      <div className="border border-line bg-paper p-7" role="status">
        <p className="font-mono text-xs uppercase tracking-widest2 text-amber">One more step</p>
        <p className="mt-3 font-display text-xl text-ink">Send it from your email app</p>
        <p className="mt-2 text-sm text-slate leading-relaxed">
          Our form inbox isn&apos;t reachable right now, so we&apos;ve put your message into an email
          addressed to {contactDetails.email}. Nothing you typed is lost.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailtoFor(status.fields)}
            className="inline-flex items-center px-6 py-3 bg-ink text-paper text-sm font-medium hover:bg-teal transition-colors"
          >
            Open email draft
          </a>
          <button
            type="button"
            onClick={() => setStatus({ kind: 'idle' })}
            className="inline-flex items-center px-6 py-3 border border-line text-sm font-medium text-ink hover:border-ink transition-colors"
          >
            Back to form
          </button>
        </div>
      </div>
    );
  }

  const submitting = status.kind === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot for bots; hidden from people and screen readers. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="name" label="Full name" error={fieldErrors.name}>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClass(!!fieldErrors.name)} />
        </Field>
        <Field id="company" label="Company / organisation" error={fieldErrors.company}>
          <input id="company" name="company" type="text" required autoComplete="organization" className={inputClass(!!fieldErrors.company)} />
        </Field>
      </div>

      <Field id="email" label="Work email" error={fieldErrors.email}>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass(!!fieldErrors.email)} />
      </Field>

      <Field id="service" label="Which practice is this about?">
        <select id="service" name="service" defaultValue={defaultPractice} className={inputClass(false)}>
          {PRACTICES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </Field>

      <Field id="message" label={role ? 'Tell us about yourself' : "What's causing friction?"} error={fieldErrors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={defaultMessage}
          placeholder={role ? 'Relevant experience, notice period, a link to your CV…' : 'Which process, roughly how big, and what “fixed” would look like.'}
          className={`${inputClass(!!fieldErrors.message)} resize-y`}
        />
      </Field>

      {error && (
        <p className="text-sm text-ink bg-amber/10 border border-amber/40 p-3" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center px-6 py-3 bg-ink text-paper text-sm font-medium hover:bg-teal transition-colors disabled:opacity-60"
        >
          {submitting ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-xs text-slate">
          We use your details only to reply. See our{' '}
          <a href="/privacy-policy" className="underline underline-offset-2 hover:text-teal">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-amber">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="h-96" aria-hidden="true" />}>
      <ContactFormFields />
    </Suspense>
  );
}
