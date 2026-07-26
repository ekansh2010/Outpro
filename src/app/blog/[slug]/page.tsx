import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { blogPosts, getBlogPostBySlug } from '@/lib/blog-data';
import CTASection from '@/components/CTASection';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Outpro.India Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <Link href="/blog" className="font-mono text-xs uppercase tracking-widest2 text-teal-soft">
            ← Back to blog
          </Link>
          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-paper/60">
            <span>{post.date}</span>
            <span>·</span>
            <span className="text-teal-soft font-medium uppercase tracking-wider">{post.category}</span>
          </div>
          <h1 className="mt-5 font-display text-3xl md:text-5xl font-medium leading-tight max-w-3xl">
            {post.title}
          </h1>
          <div className="mt-8 pt-6 border-t border-paper/15 flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-sm text-paper font-medium">{post.author}</span>
              <span className="text-xs text-paper/65 font-mono uppercase tracking-wider">{post.authorRole}</span>
            </div>
            <div className="w-1.5 h-1.5 bg-teal rounded-full" />
            <span className="font-mono text-xs text-paper/60">{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-content grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-16">
          <div className="max-w-2xl space-y-6">
            {post.content.map((p, i) => (
              <p key={i} className="text-slate leading-relaxed text-lg">
                {p}
              </p>
            ))}
          </div>

          <div className="space-y-8">
            <div className="border border-line p-6 bg-paper h-fit">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-4">Tags</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-xs border border-line px-3 py-1.5 text-ink bg-paper font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-line p-6 bg-paper h-fit">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">Share insights</p>
              <p className="text-xs text-slate mb-4">Discuss how process shadowing or auditing can transform your operations.</p>
              <Link href="/contact" className="inline-block text-xs uppercase font-mono tracking-wider font-semibold border-b-2 border-teal text-ink hover:text-teal hover:border-ink transition-colors">
                Book a process audit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to fix structural bottlenecks?"
        description="Every engagement starts with a process audit, fully documented, before we co-run or own."
      />
    </>
  );
}
