import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { jobOpenings, getJobOpeningBySlug } from '@/lib/careers-data';
import CTASection from '@/components/CTASection';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return jobOpenings.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobOpeningBySlug(slug);
  if (!job) return {};
  return {
    title: `${job.title} | Outpro.India Careers`,
    description: job.summary,
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobOpeningBySlug(slug);
  if (!job) notFound();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <Link href="/careers" className="font-mono text-xs uppercase tracking-widest2 text-teal-soft">
            ← All careers
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-wider bg-teal text-teal-soft px-2.5 py-1 font-semibold">
              {job.practice}
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            {job.title}
          </h1>
          <div className="mt-8 pt-6 border-t border-paper/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-paper/60">
            <span>Location: {job.location}</span>
            <span>·</span>
            <span>Type: {job.employmentType}</span>
            <span>·</span>
            <span>Reports to: {job.reportingLead}</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-content grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16">
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Summary</h2>
              <p className="text-slate leading-relaxed text-base">{job.summary}</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Key Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 bg-teal rounded-full shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-medium text-ink mb-4">Qualifications & Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 bg-teal rounded-full shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border border-line p-7 bg-paper h-fit">
              <h3 className="font-display text-lg text-ink font-medium mb-3">Interested in this role?</h3>
              <p className="text-sm text-slate mb-6">
                Apply directly to the practice lead. Share your background, experience, and why this position aligns with your skills.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(job.practice)}&role=${encodeURIComponent(job.title)}`}
                className="inline-flex w-full items-center justify-center px-5 py-3 bg-ink text-paper hover:bg-teal transition-colors text-xs font-medium uppercase font-mono tracking-wider"
              >
                Apply for this position
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a custom engagement?"
        description="Our teams also partner with companies for custom process audits and long-term project planning."
      />
    </>
  );
}
