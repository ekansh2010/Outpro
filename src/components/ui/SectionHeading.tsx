type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p
        className={`font-mono text-xs uppercase tracking-widest2 mb-3 ${
          light ? 'text-teal-soft' : 'text-teal'
        }`}
      >
        {eyebrow}
      </p>
      <h2 className={`font-display text-3xl md:text-4xl font-medium leading-tight ${light ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-paper/80' : 'text-slate'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
