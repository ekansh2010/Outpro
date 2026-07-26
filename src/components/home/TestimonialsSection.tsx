import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { testimonials } from '@/lib/testimonials-data';

export default function TestimonialsSection() {
  const highlighted = testimonials.slice(0, 2);

  return (
    <section className="py-20 md:py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="In their words"
          title="Ask any client for a reference — we do"
          description="Full transcripts and video testimonials are available on request during a proposal, not just the quotes below."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlighted.map((t) => (
            <figure key={t.name} className="border border-line p-7 bg-paper">
              <blockquote className="font-display text-lg md:text-xl text-ink leading-snug">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-xs text-slate mt-0.5">
                    {t.title}, {t.company}
                  </p>
                </div>
                {t.type === 'video' && (
                  <span className="font-mono text-[11px] uppercase tracking-widest2 text-teal border border-teal px-2 py-1">
                    Video
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Button href="/testimonials" variant="secondary">
            Read all testimonials
          </Button>
        </div>
      </div>
    </section>
  );
}
