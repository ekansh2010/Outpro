import Link from 'next/link';
import Button from '@/components/ui/Button';
import { caseStudies } from '@/lib/portfolio-data';

export default function Hero() {
  // The ledger reads straight from the case studies, so the numbers can't drift from them.
  const rows = caseStudies.map((c) => ({
    slug: c.slug,
    client: c.client.split(' ')[0],
    label: c.kpis[0].label,
    value: c.kpis[0].value,
  }));

  return (
    <section className="bg-ink text-paper">
      <div className="container-content grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center py-20 md:py-28">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-6">
            Operating partner · Est. 2014
          </p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] max-w-xl">
            We run the operations that would otherwise slow your company down.
          </h1>
          <p className="mt-6 text-base md:text-lg text-paper/75 max-w-lg leading-relaxed">
            Business process operations, technology engineering, data reporting and customer
            experience — staffed by named teams who stay accountable to your metrics, not ours.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">
              Start a process audit
            </Button>
            <Button href="/portfolio" variant="ghost">
              See client results
            </Button>
          </div>
        </div>

        <div className="border border-paper/15 bg-ink-soft font-mono text-xs">
          <div className="flex items-center justify-between px-6 py-4 text-paper/50 uppercase tracking-widest2 border-b border-paper/10">
            <span>Engagement ledger</span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber" aria-hidden="true" />
              {rows.length} accounts
            </span>
          </div>
          <ul>
            {rows.map((row) => (
              <li key={row.slug} className="border-b border-paper/10 last:border-0">
                <Link
                  href={`/portfolio/${row.slug}`}
                  className="group flex items-center justify-between gap-6 px-6 py-4 hover:bg-paper/[0.04] transition-colors"
                >
                  <span className="min-w-0">
                    <span className="block text-paper/90">{row.client}</span>
                    <span className="block mt-1 text-paper/45 truncate">{row.label}</span>
                  </span>
                  <span className="shrink-0 text-right text-sm text-teal-soft tabular-nums group-hover:text-paper transition-colors">
                    {row.value}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-6 py-4 border-t border-paper/10 text-paper/40 leading-relaxed">
            Headline KPI from each published case study. Select a row to read it.
          </p>
        </div>
      </div>
    </section>
  );
}
