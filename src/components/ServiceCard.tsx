import React from 'react';
import Link from 'next/link';
import type { Service } from '@/lib/services-data';

const iconPaths: Record<Service['icon'], React.JSX.Element> = {
  ops: (
    <path d="M4 7h16M4 12h16M4 17h10" strokeWidth="1.6" strokeLinecap="round" />
  ),
  tech: (
    <path
      d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  data: (
    <path
      d="M4 19V11M10 19V5M16 19V13M4 19h16"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  cx: (
    <path
      d="M12 4a8 8 0 00-8 8v4a2 2 0 002 2h1v-6H5v-0a7 7 0 0114 0v0h-2v6h1a2 2 0 002-2v-4a8 8 0 00-8-8z"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  ),
  talent: (
    <path
      d="M9 11a3 3 0 100-6 3 3 0 000 6zM15 11a3 3 0 100-6 3 3 0 000 6zM3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1M14 14a5 5 0 015 5v1"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col justify-between h-full border border-line bg-paper p-7 hover:border-teal transition-colors"
    >
      <div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-teal">
          {iconPaths[service.icon]}
        </svg>
        <h3 className="mt-5 font-display text-xl font-medium text-ink">{service.name}</h3>
        <p className="mt-3 text-sm text-slate leading-relaxed">{service.summary}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-teal group-hover:gap-2.5 transition-all">
        View service <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
