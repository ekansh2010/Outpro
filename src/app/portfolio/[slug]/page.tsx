import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CTASection from '@/components/CTASection';
import { caseStudies, getCaseStudyBySlug } from '@/lib/portfolio-data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) return {};
  return {
    title: `${caseStudy.client} | Outpro.India Case Studies`,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);
  if (!caseStudy) notFound();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <Link href="/portfolio" className="font-mono text-xs uppercase tracking-widest2 text-teal-soft">
            ← All case studies
          </Link>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-paper/50">
            {caseStudy.industry} · {caseStudy.client}
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            {caseStudy.title}
          </h1>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl border-t border-paper/15 pt-8">
            {caseStudy.kpis.map((kpi) => (
              <div key={kpi.label}>
                <p className="font-mono text-2xl md:text-3xl text-teal-soft">{kpi.value}</p>
                <p className="mt-1 text-xs text-paper/60 leading-snug">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">The challenge</p>
            <p className="text-slate leading-relaxed">{caseStudy.challenge}</p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">Our approach</p>
            <ul className="space-y-3">
              {caseStudy.approach.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-teal shrink-0" aria-hidden="true" />
                  {step}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">The result</p>
            <p className="text-slate leading-relaxed">{caseStudy.result}</p>

            <p className="mt-6 font-mono text-xs uppercase tracking-widest2 text-slate">Services involved</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {caseStudy.services.map((s) => (
                <span key={s} className="text-xs border border-line px-3 py-1.5 text-ink">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Want results like this for your team?`}
        description="We'll start with the same kind of audit that opened this engagement, at no cost."
      />
    </>
  );
}
