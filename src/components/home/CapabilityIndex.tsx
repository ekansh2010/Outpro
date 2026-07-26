import { companyMetrics } from '@/lib/company-data';

export default function CapabilityIndex() {
  return (
    <section className="bg-paper border-b border-line">
      <div className="container-content py-10">
        <div className="tick-divider mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {companyMetrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-3xl md:text-4xl text-ink tabular-nums">{metric.value}</p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-slate">{metric.label}</p>
            </div>
          ))}
        </div>
        <div className="tick-divider mt-6" />
      </div>
    </section>
  );
}
