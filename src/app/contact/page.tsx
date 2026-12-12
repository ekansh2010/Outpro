import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { contactDetails } from '@/lib/company-data';

export const metadata: Metadata = {
  title: 'Contact | Outpro.India',
  description: 'Start a conversation with Outpro.India about a process audit for your team.',
};

export default function ContactPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-content grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-5">Contact</p>
          <h1 className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight">
            Tell us what's slow. We'll tell you if we can fix it.
          </h1>
          <p className="mt-5 text-slate leading-relaxed max-w-md">
            Every enquiry is answered by a delivery lead, not a sales rep. If it isn't a fit, we'll
            say so directly.
          </p>

          <div className="mt-10 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest2 text-slate">Offices</p>
              <p className="mt-2 text-ink">Bengaluru · Pune · Remote-first delivery</p>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest2 text-slate">Email</p>
              <a href={`mailto:${contactDetails.email}`} className="mt-2 inline-block text-ink underline-offset-4 hover:text-teal hover:underline">{contactDetails.email}</a>
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest2 text-slate">Response time</p>
              <p className="mt-2 text-ink">Within one business day</p>
            </div>
          </div>
        </div>

        <div className="border border-line p-7 md:p-9 bg-paper">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
