export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'anatomy-of-a-process-audit',
    title: 'The Anatomy of a Two-Week Process Audit',
    excerpt: 'Why we shadow for 80 hours before writing a single line of proposal code, and what we typically find in the shadows.',
    content: [
      'In our first meeting with a prospective client, we almost never talk about our technology or our rates. Instead, we ask for a walkthrough of their highest-friction process. If they want to work with us, they have to let us shadow their operators for a minimum of two weeks.',
      'To some, this feels like an unnecessary hurdle. Most agencies are happy to quote a price based on a two-page PDF brief. But we have learned that briefs are almost always wrong. They describe how a process is *supposed* to work, not how it actually works when exceptions arise.',
      'During a typical 80-hour audit, we look for three specific things: manual handoffs that could be automated with a simple API, "tribal knowledge" exceptions that aren\'t documented anywhere, and bottlenecks where work sits waiting for a single approval.',
      'By the end of the two weeks, we produce a flow diagram of the actual process, a list of friction points, and a target operating model. Even if the client decides not to work with us, they keep the audit. It is the only way we know how to start an engagement with absolute clarity.',
    ],
    author: 'Rajeev Kulkarni',
    authorRole: 'Founder & CEO',
    date: 'July 15, 2026',
    readTime: '4 min read',
    category: 'Operations',
    tags: ['Process Audit', 'Methodology', 'Efficiency'],
  },
  {
    slug: 'ticketing-queues-vs-named-leads',
    title: 'Why Ticketing Queues Kill Customer Satisfaction',
    excerpt: 'How a named escalation lead outperforms a ticket queue by 3x on complex operations, with actual SLAs.',
    content: [
      'When most companies scale their back-office or support operations, their first instinct is to install a ticketing system. They assign incoming work to a generic queue, set up automated auto-responders, and measure success by "average handle time."',
      'For simple queries, this works. For complex operations—like vendor reconciliation, custom integrations, or high-tier support—it is a recipe for frustration. The customer gets a different agent every time, has to explain their problem from scratch, and feels like a number in a database.',
      'At Outpro, we run a different model. Every client is assigned a named delivery lead. When a vendor reconciliation fails or a critical integration goes down, the client doesn\'t open a ticket. They call their lead directly.',
      'This direct line of communication cuts resolution time because the lead already has the context. We back this up with rigorous SLA dashboards, showing turnaround and accuracy unfiltered. Because trust is built on named relationships, not anonymous tickets.',
    ],
    author: 'Meera Iyer',
    authorRole: 'VP, Client Operations',
    date: 'June 28, 2026',
    readTime: '5 min read',
    category: 'Customer Experience',
    tags: ['Customer Support', 'Operations', 'Account Management'],
  },
  {
    slug: 'modernizing-legacy-accounts-payable',
    title: 'Modernizing Legacy Accounts Payable: A Case Study',
    excerpt: 'How we took a manufacturing firm from a 9-day close cycle to 14 hours using API connectors instead of hiring more staff.',
    content: [
      'Last year, a manufacturing firm approached us with a classic scaling problem: their accounts payable (AP) invoice processing was taking 9 days per cycle. With their order volume growing at 30% year-over-year, they were facing a choice: hire three more AP clerks or fall behind on vendor payments.',
      'Instead of adding headcount, we audited their flow. We found that 70% of the invoice processing time was spent manually copying invoice details from PDFs into their ERP system, and another 20% was spent chasing managers for approval via email.',
      'We designed a custom API connector that read the invoice PDFs using optical character recognition (OCR), matched them automatically with corresponding purchase orders, and routed discrepancies directly to the purchaser\'s dashboard.',
      'The result? Cycle time dropped from 9 days to 14 hours, with zero headcount added. The existing team now focuses entirely on exceptions rather than data entry. It is a clear reminder that technology should augment human potential, not just automate it.',
    ],
    author: 'Vikram Rao',
    authorRole: 'Chief Technology Officer',
    date: 'May 14, 2026',
    readTime: '6 min read',
    category: 'Engineering',
    tags: ['Automation', 'AP Modernization', 'API Integration'],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
