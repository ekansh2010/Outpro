import Link from 'next/link';
import type { CaseStudy } from '@/lib/portfolio-data';

export default function PortfolioCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/portfolio/${caseStudy.slug}`}
      className="group block border border-line hover:border-teal transition-colors bg-paper"
    >
      <div className="p-7">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest2 text-slate">
          <span>{caseStudy.industry}</span>
          <span>{caseStudy.client}</span>
        </div>
        <h3 className="mt-4 font-display text-xl md:text-2xl font-medium text-ink leading-snug">
          {caseStudy.title}
        </h3>
        <p className="mt-3 text-sm text-slate leading-relaxed">{caseStudy.summary}</p>

        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
          {caseStudy.kpis.slice(0, 3).map((kpi) => (
            <div key={kpi.label}>
              <p className="font-mono text-lg text-ink">{kpi.value}</p>
              <p className="text-[11px] text-slate mt-1 leading-tight">{kpi.label}</p>
            </div>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal group-hover:gap-2.5 transition-all">
          Read case study <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
