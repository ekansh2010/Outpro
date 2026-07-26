import type { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/CTASection';
import { testimonials } from '@/lib/testimonials-data';

export const metadata: Metadata = {
  title: 'Client Testimonials | Outpro.India',
  description: 'Text and video testimonials from Outpro.India clients across logistics, insurance, retail and healthcare technology.',
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">Testimonials</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            We'll connect you directly with any client below.
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content">
          <SectionHeading eyebrow="Text & video" title="What clients say once the engagement is running" />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="border border-line bg-paper p-7 flex flex-col">
                {t.type === 'video' ? (
                  <div className="mb-5 aspect-video bg-ink-soft border border-line flex items-center justify-center">
                    <div className="flex items-center gap-3 text-paper/80">
                      <span className="flex items-center justify-center w-10 h-10 rounded-full border border-paper/40">
                        ▶
                      </span>
                      <span className="text-xs font-mono uppercase tracking-widest2">Play video</span>
                    </div>
                  </div>
                ) : null}
                <blockquote className="font-display text-lg md:text-xl text-ink leading-snug flex-1">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-ink">{t.name}</p>
                    <p className="text-xs text-slate mt-0.5">
                      {t.title}, {t.company}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest2 text-teal border border-teal px-2 py-1">
                    {t.type === 'video' ? 'Video' : 'Text'}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to speak with one of them directly?"
        description="We can set up a reference call with a client in a similar industry before you sign anything."
      />
    </>
  );
}
