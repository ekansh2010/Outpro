export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  services: string[];
  kpis: { label: string; value: string }[];
  challenge: string;
  approach: string[];
  result: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'meridian-freight-ap-automation',
    client: 'Meridian Freight Logistics',
    industry: 'Logistics',
    title: 'Cutting invoice processing time from 9 days to 14 hours',
    summary:
      'A regional freight operator was drowning in manual accounts-payable work across four warehouses. We rebuilt the workflow and staffed a dedicated finance-ops pod.',
    services: ['Business Process Outsourcing', 'Data & Analytics'],
    kpis: [
      { label: 'Invoice cycle time', value: '9d → 14h' },
      { label: 'Processing accuracy', value: '99.3%' },
      { label: 'Monthly volume handled', value: '18,400 invoices' },
    ],
    challenge:
      'Four warehouses each ran accounts payable differently, with invoices matched by hand against paper delivery notes. Month-end close regularly slipped by a week.',
    approach: [
      'Mapped all four regional workflows and standardized on a single matching process.',
      'Digitized delivery-note intake with OCR and built exception queues for true mismatches only.',
      'Staffed a five-person finance-ops pod with a two-week shadow period before taking ownership.',
    ],
    result:
      'Invoice cycle time dropped from nine days to under fourteen hours, and month-end close now finishes on schedule every cycle.',
    featured: true,
  },
  {
    slug: 'northbridge-claims-platform',
    client: 'Northbridge Insurance Group',
    industry: 'Insurance',
    title: 'Rebuilding a 12-year-old claims platform without downtime',
    summary:
      'A legacy claims system was blocking every new product launch. We re-platformed it in parallel, migrating claims in batches with zero missed SLAs.',
    services: ['Technology Consulting & Engineering'],
    kpis: [
      { label: 'Platform downtime during migration', value: '0 hours' },
      { label: 'Claims migrated', value: '2.1M records' },
      { label: 'New feature lead time', value: '11 weeks → 9 days' },
    ],
    challenge:
      'The existing claims system had no automated tests and three undocumented integrations. Any change risked breaking claims processing for policyholders.',
    approach: [
      'Built a parallel platform behind a feature-reverse-proxy, migrating claim types one at a time.',
      'Wrote a regression test suite against production traffic before touching any code.',
      'Kept a rollback path live for eight weeks after each migration batch.',
    ],
    result:
      'The full migration ran with zero missed claims SLAs, and new features that once took eleven weeks now ship in under two.',
    featured: true,
  },
  {
    slug: 'harlow-retail-dashboards',
    client: 'Harlow Retail Co.',
    industry: 'Retail',
    title: 'One dashboard that regional managers actually check daily',
    summary:
      'Forty regional managers were getting six separate weekly spreadsheets. We consolidated reporting into a single dashboard tied to three decisions.',
    services: ['Data & Analytics'],
    kpis: [
      { label: 'Weekly reports replaced', value: '6 → 1' },
      { label: 'Daily active dashboard users', value: '87%' },
      { label: 'Stock-out reduction', value: '23%' },
    ],
    challenge:
      'Regional managers received six disconnected spreadsheets weekly and mostly ignored them. Stock-outs were discovered after the fact, not predicted.',
    approach: [
      'Interviewed twelve regional managers to identify the three decisions the dashboard needed to support.',
      'Built a single view on top of the existing inventory warehouse, no new database required.',
      'Shipped a one-page reading guide and ran a 30-minute training session per region.',
    ],
    result:
      '87% of managers now open the dashboard daily without being asked, and stock-outs dropped 23% in the first two quarters.',
  },
  {
    slug: 'ferrow-support-transition',
    client: 'Ferrow Health Tech',
    industry: 'Healthcare Technology',
    title: 'Standing up 24/6 clinical-software support in six weeks',
    summary:
      'A fast-growing health-tech company needed round-the-clock support without hiring a full internal team. We trained and launched a dedicated pod in six weeks.',
    services: ['Customer Experience Operations', 'Talent Augmentation'],
    kpis: [
      { label: 'Time to launch', value: '6 weeks' },
      { label: 'First-contact resolution', value: '76%' },
      { label: 'Coverage window', value: '24 hours, 6 days' },
    ],
    challenge:
      'Support tickets were being handled ad hoc by engineers, pulling them away from product work, with no coverage outside business hours.',
    approach: [
      'Built a training curriculum directly from the product documentation and six months of past tickets.',
      'Ran a two-week pilot on a single ticket channel with full transcript review before scaling.',
      'Defined a clear escalation matrix so clinical-safety issues reach an internal engineer within minutes.',
    ],
    result:
      'The pod launched in six weeks with 76% first-contact resolution, freeing the internal engineering team from routine tickets entirely.',
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
