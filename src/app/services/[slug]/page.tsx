import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CTASection from '@/components/CTASection';
import { services, getServiceBySlug } from '@/lib/services-data';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} | Outpro.India`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <Link href="/services" className="font-mono text-xs uppercase tracking-widest2 text-teal-soft">
            ← All services
          </Link>
          <h1 className="mt-5 font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            {service.name}
          </h1>
          <p className="mt-4 text-lg text-paper/80 max-w-xl">{service.tagline}</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12">
          <div className="space-y-5">
            {service.description.map((p, i) => (
              <p key={i} className="text-slate leading-relaxed text-base">
                {p}
              </p>
            ))}
          </div>

          <div className="border border-line p-7 h-fit">
            <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-4">Deliverables</p>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-teal shrink-0" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-teal-soft/40">
        <div className="container-content">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">Engagement model</p>
          <h2 className="font-display text-2xl md:text-3xl font-medium text-ink max-w-xl">
            How ownership transfers, in order
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-0 border border-line">
            {service.engagementModel.map((stage, i) => (
              <div
                key={stage.step}
                className={`p-6 bg-paper ${i !== 0 ? 'md:border-l border-line' : ''}`}
              >
                <p className="font-mono text-xs text-teal">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-2 font-display text-lg text-ink font-medium">{stage.step}</p>
                <p className="mt-2 text-sm text-slate leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to talk through ${service.name.toLowerCase()}?`}
        description="We'll ask about your current process before we say anything about ours."
      />
    </>
  );
}
