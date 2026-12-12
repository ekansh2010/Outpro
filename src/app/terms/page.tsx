import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { contactDetails } from '@/lib/company-data';

export const metadata: Metadata = {
  title: 'Terms of Service | Outpro.India',
  description: 'Terms that apply to using the Outpro.India website.',
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of service"
      updated="November 2026"
      intro="These terms cover use of this website only. Client engagements are governed by the master services agreement signed for each engagement."
      sections={[
        {
          heading: 'Using this site',
          body: (
            <p>
              You may read, link to and share pages from this site. Please don&apos;t copy substantial parts of it,
              scrape it in bulk, or attempt to disrupt it.
            </p>
          ),
        },
        {
          heading: 'Case studies and figures',
          body: (
            <p>
              Case-study figures are reported as measured at the end of each engagement period. They describe past
              results and are not a guarantee of results for a new engagement.
            </p>
          ),
        },
        {
          heading: 'Articles',
          body: (
            <p>
              Articles in <Link href="/blog" className="text-teal underline underline-offset-2">Insights</Link> are
              general information, not professional advice for your specific situation.
            </p>
          ),
        },
        {
          heading: 'Third-party links',
          body: <p>Where we link to other sites, we aren&apos;t responsible for their content or availability.</p>,
        },
        {
          heading: 'Governing law',
          body: <p>These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction.</p>,
        },
        {
          heading: 'Contact',
          body: (
            <p>
              Questions about these terms:{' '}
              <a className="text-teal underline underline-offset-2" href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
