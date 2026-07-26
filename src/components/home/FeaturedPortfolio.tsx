import SectionHeading from '@/components/ui/SectionHeading';
import PortfolioCard from '@/components/PortfolioCard';
import Button from '@/components/ui/Button';
import { caseStudies } from '@/lib/portfolio-data';

export default function FeaturedPortfolio() {
  const featured = caseStudies.filter((c) => c.featured);

  return (
    <section className="py-20 md:py-24 bg-teal-soft/40">
      <div className="container-content">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Client results"
            title="Work measured by the client's own numbers"
            description="Each engagement is scored against the metric the client cared about before we arrived — not a satisfaction survey we designed ourselves."
          />
          <Button href="/portfolio" variant="secondary" className="shrink-0">
            View all case studies
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {featured.map((caseStudy) => (
            <PortfolioCard key={caseStudy.slug} caseStudy={caseStudy} />
          ))}
        </div>
      </div>
    </section>
  );
}
