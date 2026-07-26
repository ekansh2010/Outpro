import type { Metadata } from 'next';
import Link from 'next/link';
import { teamGroups } from '@/lib/company-data';
import { jobOpenings } from '@/lib/careers-data';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Careers | Outpro.India',
  description: 'Open roles across business operations, engineering, data and customer experience at Outpro.India.',
};

export default function CareersPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-20 md:py-28">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">Careers</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            Build operating systems for growing companies.
          </h1>
          <p className="mt-5 text-paper/75 max-w-xl leading-relaxed">
            Outpro.India is a 375+ person operations and engineering team. We are always looking for operators, engineers, and analysts who care about measurable accuracy and detail.
          </p>
        </div>
      </section>

      {/* Practice Count Section */}
      <section className="py-16 md:py-20 border-b border-line bg-teal-soft/20">
        <div className="container-content">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-10">Our Practices</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamGroups.map((group) => (
              <div key={group.name} className="border border-line p-6 bg-paper">
                <p className="font-mono text-3xl text-teal">{group.count}</p>
                <p className="mt-2 font-medium text-ink">{group.name}</p>
                <p className="mt-1 text-sm text-slate leading-relaxed">{group.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Active Listings Section */}
      <section className="py-16 md:py-24">
        <div className="container-content">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl font-medium text-ink mb-2">Active Openings</h2>
            <p className="text-sm text-slate mb-12">Every position has a named reporting lead. We do not use automatic resume filtering.</p>

            <div className="space-y-6">
              {jobOpenings.map((job) => (
                <div key={job.slug} className="border border-line p-6 md:p-8 hover:border-teal transition-colors bg-paper flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider bg-teal-soft text-teal px-2.5 py-1 font-semibold">
                      {job.practice}
                    </span>
                    <h3 className="font-display text-xl text-ink font-medium">
                      <Link href={`/careers/${job.slug}`} className="hover:text-teal transition-colors outline-none">
                        {job.title}
                      </Link>
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate font-mono">
                      <span>{job.location}</span>
                      <span>·</span>
                      <span>{job.employmentType}</span>
                    </div>
                  </div>
                  <Link 
                    href={`/careers/${job.slug}`} 
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-ink text-paper hover:bg-teal transition-colors text-xs font-medium uppercase font-mono tracking-wider"
                  >
                    View Role
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Don't see your practice listed?"
        description="Send your resume anyway and we'll route it to the relevant lead directly."
        primaryLabel="Send custom application"
        primaryHref="/contact?service=Not%20sure%20yet"
      />
    </>
  );
}
