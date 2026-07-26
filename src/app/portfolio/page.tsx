import type { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import PortfolioCard from '@/components/PortfolioCard';
import CTASection from '@/components/CTASection';
import { caseStudies } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Portfolio & Case Studies | Outpro.India',
  description: 'Case studies with KPI highlights across logistics, insurance, retail and healthcare technology clients.',
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">Portfolio</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            Every case study is scored on the client's own metric.
          </h1>
          <p className="mt-5 text-paper/75 max-w-xl leading-relaxed">
            No engagement is published here until the client has reviewed and confirmed the
            numbers below.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content">
          <SectionHeading eyebrow="All case studies" title="Filter by the friction you recognize" />
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {caseStudies.map((caseStudy) => (
              <PortfolioCard key={caseStudy.slug} caseStudy={caseStudy} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want a case study from your industry?"
        description="If we haven't published one yet, we can walk you through a comparable engagement under NDA."
      />
    </>
  );
}
