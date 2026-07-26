export type Service = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  icon: 'ops' | 'tech' | 'data' | 'cx' | 'talent';
  description: string[];
  deliverables: string[];
  engagementModel: { step: string; detail: string }[];
};

export const services: Service[] = [
  {
    slug: 'business-process-outsourcing',
    name: 'Business Process Outsourcing',
    tagline: 'Run the back office like it was built in-house.',
    summary:
      'Finance, procurement and support operations managed by dedicated teams, with the same reporting rigor as an internal department.',
    icon: 'ops',
    description: [
      'We take on repeatable, high-volume operations — accounts payable, order processing, vendor reconciliation, tier-1 support — and run them as an extension of your team, not a black box.',
      'Every engagement starts with a two-week process audit. We map the current workflow exactly as it exists today, flag the steps that are manual for no good reason, and only then propose a target operating model.',
      'Handover is staged: shadow, co-run, own. Nothing moves to full ownership until your team has signed off on three consecutive weeks of matched output.',
    ],
    deliverables: [
      'Process audit and target operating model',
      'Dedicated pod with named team lead',
      'Weekly SLA dashboard (turnaround, accuracy, backlog)',
      'Quarterly process-improvement review',
    ],
    engagementModel: [
      { step: 'Audit', detail: 'Two weeks mapping current-state workflows and exception handling.' },
      { step: 'Shadow', detail: 'Our team observes and documents alongside yours, no live handling yet.' },
      { step: 'Co-run', detail: 'Joint ownership with daily variance checks against your baseline.' },
      { step: 'Own', detail: 'Full ownership with weekly SLA reporting and a named escalation path.' },
    ],
  },
  {
    slug: 'technology-consulting',
    name: 'Technology Consulting & Engineering',
    tagline: 'Software delivery without the agency overhead.',
    summary:
      'Product engineering, platform modernization and integration work delivered by teams who stay through to production support.',
    icon: 'tech',
    description: [
      'We embed engineering pods directly into client roadmaps — building new products, modernizing legacy platforms, or wiring up the integrations that internal teams never have bandwidth for.',
      'Architecture decisions are documented as we make them, not reconstructed afterward for a handover deck. You get a living record of why the system looks the way it does.',
      'Every pod includes at least one engineer who continues into production support after launch, so the people who shipped the feature are the ones who answer the 2 a.m. page.',
    ],
    deliverables: [
      'Technical architecture and decision log',
      'Sprint-based delivery with a public roadmap board',
      'Automated test suite and CI/CD pipeline',
      '90-day post-launch support window',
    ],
    engagementModel: [
      { step: 'Discovery', detail: 'Technical scoping, architecture options, and a fixed-fee estimate.' },
      { step: 'Build', detail: 'Two-week sprints with a demo at the end of every cycle.' },
      { step: 'Launch', detail: 'Staged rollout with rollback plan and monitoring in place.' },
      { step: 'Support', detail: 'Embedded engineer on-call for 90 days, then transitioned to a retainer if needed.' },
    ],
  },
  {
    slug: 'data-analytics',
    name: 'Data & Analytics',
    tagline: 'Dashboards people actually open on a Monday morning.',
    summary:
      'Reporting infrastructure, data pipelines and decision dashboards built around the three or four metrics that actually change what your team does next.',
    icon: 'data',
    description: [
      'Most reporting projects fail by trying to show everything. We start by asking what decision this dashboard is meant to change, then build backward from that answer.',
      'Pipelines are built on infrastructure you already own where possible — we would rather configure your existing warehouse well than sell you a new one.',
      'Every dashboard ships with a one-page "how to read this" guide, written for the person who will use it weekly, not the analyst who built it.',
    ],
    deliverables: [
      'Data pipeline and warehouse configuration',
      'Decision-focused dashboards (3–5 core views)',
      'Data dictionary and lineage documentation',
      'Monthly metric-review session with your team',
    ],
    engagementModel: [
      { step: 'Define', detail: 'Identify the decisions the reporting needs to support, not just the data available.' },
      { step: 'Build', detail: 'Pipeline and dashboard construction on existing or new infrastructure.' },
      { step: 'Validate', detail: 'Numbers reconciled against source systems before anyone relies on them.' },
      { step: 'Adopt', detail: 'Training session and a documented owner for every metric.' },
    ],
  },
  {
    slug: 'customer-experience',
    name: 'Customer Experience Operations',
    tagline: 'Support that resolves, not just responds.',
    summary:
      'Multi-channel customer support teams trained on your product, measured on resolution quality rather than ticket count.',
    icon: 'cx',
    description: [
      'We staff and train dedicated support teams across chat, email and voice, with a training curriculum built from your actual product and past ticket history — not a generic script.',
      'Quality is measured by first-contact resolution and customer follow-up sentiment, not tickets closed per hour. We share the scorecard with you, unfiltered.',
      'Escalation paths are agreed before go-live, so edge cases reach the right person on your side within minutes, not after three rounds of triage.',
    ],
    deliverables: [
      'Trained multi-channel support team',
      'Custom knowledge base built from your product',
      'Weekly quality and resolution scorecard',
      'Defined escalation matrix with your internal team',
    ],
    engagementModel: [
      { step: 'Train', detail: 'Curriculum built from your product docs and historical ticket data.' },
      { step: 'Pilot', detail: 'Small ticket volume with full transcript review before scaling.' },
      { step: 'Scale', detail: 'Full volume handling with agreed coverage hours.' },
      { step: 'Refine', detail: 'Monthly scorecard review and curriculum updates.' },
    ],
  },
  {
    slug: 'talent-augmentation',
    name: 'Talent Augmentation',
    tagline: 'Add capacity without adding a hiring cycle.',
    summary:
      'Vetted specialists — engineers, analysts, designers, project managers — placed directly into your existing teams within two to three weeks.',
    icon: 'talent',
    description: [
      'When the constraint is headcount, not process, we place individual specialists into your existing team structure rather than proposing a separate managed service.',
      'Every candidate is matched against a written scope of work, not a generic resume filter, and you interview before anyone starts.',
      'Placements report into your management chain from day one. We stay involved only for contracting, payroll and a monthly check-in.',
    ],
    deliverables: [
      'Shortlist of 3–5 vetted candidates within 10 business days',
      'Direct reporting line into your team',
      'Contracting, compliance and payroll handled on our side',
      'Monthly check-in on fit and scope',
    ],
    engagementModel: [
      { step: 'Scope', detail: 'Written role brief agreed with your hiring manager.' },
      { step: 'Match', detail: 'Shortlist drawn from our vetted specialist bench.' },
      { step: 'Interview', detail: 'You interview and select; we handle the offer logistics.' },
      { step: 'Integrate', detail: 'Onboarding into your tools and team, with a 30-day fit check.' },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
