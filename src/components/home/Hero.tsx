import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="bg-ink text-paper">
      <div className="container-content grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 items-center py-20 md:py-28">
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

        <div className="border border-paper/15 bg-ink-soft p-6 font-mono text-xs">
          <div className="flex items-center justify-between text-paper/50 uppercase tracking-widest2 pb-4 border-b border-paper/10">
            <span>Engagement Ledger</span>
            <span>Live sample</span>
          </div>
          <ul className="mt-4 space-y-4">
            <li className="flex items-center justify-between">
              <span className="text-paper/70">Meridian Freight — AP cycle time</span>
              <span className="text-teal-soft">14h</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-paper/70">Northbridge — Migration downtime</span>
              <span className="text-teal-soft">0h</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-paper/70">Harlow Retail — Dashboard adoption</span>
              <span className="text-teal-soft">87%</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-paper/70">Ferrow Health — First-contact resolution</span>
              <span className="text-teal-soft">76%</span>
            </li>
          </ul>
          <p className="mt-6 pt-4 border-t border-paper/10 text-paper/40 normal-case leading-relaxed">
            Figures pulled from published case studies, refreshed each quarter.
          </p>
        </div>
      </div>
    </section>
  );
}
