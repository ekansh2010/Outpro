import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Blog | Outpro.India',
  description: 'Notes on operations, engineering and delivery from the Outpro.India team.',
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-20 md:py-28">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">Blog</p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            Notes from the delivery floor.
          </h1>
          <p className="mt-5 text-paper/75 max-w-xl leading-relaxed">
            Case studies, technical trade-offs, and operational lessons learned from shipping real engagements across our engineering and operations practices.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-content">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.slug} className="flex flex-col border border-line p-7 bg-paper justify-between group hover:border-teal transition-colors">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs text-slate">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="text-teal font-medium uppercase tracking-wider">{post.category}</span>
                  </div>
                  <h2 className="mt-4 font-display text-xl text-ink font-medium leading-snug group-hover:text-teal transition-colors">
                    <Link href={`/blog/${post.slug}`} className="outline-none">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm text-slate leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-line flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs text-ink font-medium">{post.author}</span>
                    <span className="text-[10px] text-slate font-mono uppercase tracking-wider">{post.authorRole}</span>
                  </div>
                  <span className="font-mono text-xs text-slate">{post.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want early access to our first posts?"
        description="Leave your email and we'll send the first set of write-ups before they're public."
        primaryLabel="Subscribe to updates"
        primaryHref="/contact"
      />
    </>
  );
}
