import Link from 'next/link';

const columns = [
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/careers', label: 'Careers' },
      { href: '/blog', label: 'Insights' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { href: '/services/business-process-outsourcing', label: 'Business Process Outsourcing' },
      { href: '/services/technology-consulting', label: 'Technology Consulting' },
      { href: '/services/data-analytics', label: 'Data & Analytics' },
      { href: '/services/customer-experience', label: 'Customer Experience' },
      { href: '/services/talent-augmentation', label: 'Talent Augmentation' },
    ],
  },
  {
    heading: 'Work',
    links: [
      { href: '/portfolio', label: 'Case studies' },
      { href: '/testimonials', label: 'Client testimonials' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-content py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_1fr] gap-12">
          <div>
            <p className="font-display text-xl font-semibold">Outpro.India</p>
            <p className="mt-4 text-sm text-paper/70 leading-relaxed max-w-xs">
              Business operations, engineering, data and customer experience, delivered by named
              teams — not a ticket queue.
            </p>
            <p className="mt-6 font-mono text-xs text-paper/50 tracking-widest2 uppercase">
              Bengaluru · Pune · Remote
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="font-mono text-xs uppercase tracking-widest2 text-paper/50 mb-4">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-paper/80 hover:text-teal-soft transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="tick-divider mt-14 mb-6 opacity-20" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-paper/50">
          <p>&copy; {new Date().getFullYear()} Outpro.India. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-paper/80">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-paper/80">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
