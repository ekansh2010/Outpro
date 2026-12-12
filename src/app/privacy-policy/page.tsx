import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { contactDetails } from '@/lib/company-data';

export const metadata: Metadata = {
  title: 'Privacy Policy | Outpro.India',
  description: 'What Outpro.India collects through this website, why, and how to have it removed.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy policy"
      updated="November 2026"
      intro="This site collects very little. This page lists exactly what that is, what we do with it, and how to have it deleted."
      sections={[
        {
          heading: 'What we collect',
          body: (
            <>
              <p>
                When you use the contact form we receive the name, company, email address, practice and message you
                enter. Nothing is collected until you press send.
              </p>
              <p>
                If analytics is enabled on this deployment, Google Analytics 4 records anonymised page views, device
                type and approximate region. It does not receive anything you type into a form.
              </p>
            </>
          ),
        },
        {
          heading: 'How we use it',
          body: (
            <p>
              Form submissions are used only to reply to you and, if we start working together, to set up the
              engagement. We do not sell, rent or share them for marketing.
            </p>
          ),
        },
        {
          heading: 'Where it is stored',
          body: (
            <p>
              Enquiries are delivered to our CRM and team inbox. Access is limited to the delivery leads and the
              operations team that handle new enquiries.
            </p>
          ),
        },
        {
          heading: 'How long we keep it',
          body: (
            <p>
              Enquiries that don&apos;t lead to an engagement are deleted after 24 months. Job applications are kept
              for 12 months unless you ask us to keep them on file for longer.
            </p>
          ),
        },
        {
          heading: 'Your rights',
          body: (
            <p>
              You can ask to see, correct or delete anything we hold about you, in line with India&apos;s Digital
              Personal Data Protection Act, 2023. Write to{' '}
              <a className="text-teal underline underline-offset-2" href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>{' '}
              and we will respond within 30 days.
            </p>
          ),
        },
      ]}
    />
  );
}
