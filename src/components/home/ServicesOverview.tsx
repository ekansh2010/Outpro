import SectionHeading from '@/components/ui/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import { services } from '@/lib/services-data';

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-24">
      <div className="container-content">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="What we run"
            title="Five practices, one delivery model"
            description="Every practice follows the same shadow, co-run, own handover — so the model you can already see in one service is the model behind all of them."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <div key={service.slug} className={i === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
