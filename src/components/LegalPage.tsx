import type { ReactNode } from 'react';

type Section = { heading: string; body: ReactNode };

export default function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">{eyebrow}</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight">{title}</h1>
          <p className="mt-4 font-mono text-xs text-paper/50">Last updated {updated}</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-28 space-y-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#s${i + 1}`} className="text-slate hover:text-teal">
                    <span className="font-mono text-xs text-teal mr-2">{String(i + 1).padStart(2, '0')}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-2xl">
            <p className="text-lg text-ink leading-relaxed">{intro}</p>
            {sections.map((s, i) => (
              <div key={s.heading} id={`s${i + 1}`} className="mt-10 scroll-mt-28">
                <h2 className="font-display text-xl md:text-2xl font-medium text-ink">{s.heading}</h2>
                <div className="mt-3 space-y-3 text-slate leading-relaxed">{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
