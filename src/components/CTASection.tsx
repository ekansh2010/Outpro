import Button from '@/components/ui/Button';

type CTASectionProps = {
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CTASection({
  title,
  description,
  primaryLabel = 'Start a process audit',
  primaryHref = '/contact',
  secondaryLabel = 'View our services',
  secondaryHref = '/services',
}: CTASectionProps) {
  return (
    <section className="bg-ink text-paper">
      <div className="container-content py-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight">{title}</h2>
          <p className="mt-4 text-paper/75 leading-relaxed">{description}</p>
        </div>
        <div className="flex flex-wrap gap-4 shrink-0">
          <Button href={primaryHref} variant="primary">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="ghost">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
