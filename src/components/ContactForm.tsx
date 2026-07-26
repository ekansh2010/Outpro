'use client';

import { useState, FormEvent, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function ContactFormFields() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialRole = searchParams.get('role') || '';

  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Match the service query parameter to a select option
  let matchedOption = 'Business Process Outsourcing';
  const serviceLower = initialService.toLowerCase();
  if (serviceLower.includes('tech') || serviceLower.includes('engineering') || serviceLower.includes('consulting')) {
    matchedOption = 'Technology Consulting & Engineering';
  } else if (serviceLower.includes('data') || serviceLower.includes('analytic')) {
    matchedOption = 'Data & Analytics';
  } else if (serviceLower.includes('customer') || serviceLower.includes('experience') || serviceLower.includes('cx')) {
    matchedOption = 'Customer Experience Operations';
  } else if (serviceLower.includes('talent') || serviceLower.includes('augmentation')) {
    matchedOption = 'Talent Augmentation';
  } else if (serviceLower.includes('not sure')) {
    matchedOption = 'Not sure yet';
  }

  // Pre-fill message box if applying for a role
  const defaultMessage = initialRole 
    ? `Applying for the role: ${initialRole}.\n\nHello Outpro team,\nI would like to apply for this role...` 
    : '';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name'),
      company: formData.get('company'),
      email: formData.get('email'),
      service: formData.get('service'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus('sent');
      } else {
        const errJson = await response.json().catch(() => ({}));
        setErrorMsg(errJson.error || 'Failed to submit form. Please try again.');
        setStatus('idle');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('idle');
    }
  }

  if (status === 'sent') {
    return (
      <div className="border border-teal bg-teal-soft/40 p-7">
        <p className="font-display text-xl text-ink">Thanks — that's on its way to us.</p>
        <p className="mt-2 text-sm text-slate">
          A team lead will reply within one business day with the next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-teal outline-none"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-teal outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
          Work email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-teal outline-none"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
          Which practice is this about?
        </label>
        <select
          id="service"
          name="service"
          defaultValue={matchedOption}
          className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-teal outline-none"
        >
          <option>Business Process Outsourcing</option>
          <option>Technology Consulting & Engineering</option>
          <option>Data & Analytics</option>
          <option>Customer Experience Operations</option>
          <option>Talent Augmentation</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest2 text-slate mb-2">
          What is causing friction / Job application message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          defaultValue={defaultMessage}
          className="w-full border border-line bg-paper px-4 py-3 text-sm text-ink focus:border-teal outline-none"
        />
      </div>

      {errorMsg && (
        <p className="text-sm font-medium text-amber bg-amber/10 border border-amber/20 p-3" role="alert">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center px-6 py-3 bg-ink text-paper text-sm font-medium hover:bg-teal transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Submit message'}
      </button>
    </form>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="text-sm text-slate">Loading form...</div>}>
      <ContactFormFields />
    </Suspense>
  );
}
