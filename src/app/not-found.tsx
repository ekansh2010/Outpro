import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-content text-center">
        <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-4">404</p>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-ink">
          This page hasn't been built yet.
        </h1>
        <p className="mt-4 text-slate max-w-md mx-auto leading-relaxed">
          Double-check the link, or head back to the homepage to find what you're looking for.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center px-6 py-3 bg-ink text-paper text-sm font-medium hover:bg-teal transition-colors"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
