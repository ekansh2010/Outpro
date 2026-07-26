import type { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import { services } from '@/lib/services-data';

export const metadata: Metadata = {
  title: 'Services | Outpro.India',
  description:
    'Business process outsourcing, technology consulting, data analytics, customer experience and talent augmentation.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">Services</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            Five practices. One handover model, every time.
          </h1>
          <p className="mt-5 text-paper/75 max-w-xl leading-relaxed">
            Whichever practice you start with, the engagement moves through the same four stages:
            audit, shadow, co-run, own. You always know exactly which stage your engagement is in.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content">
          <SectionHeading eyebrow="All services" title="Choose where the operational strain is" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which practice fits?"
        description="Describe the process that's causing the most friction and we'll tell you which practice — or combination — actually applies."
      />
    </>
  );
}
