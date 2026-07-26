export type JobOpening = {
  slug: string;
  title: string;
  practice: string;
  location: string;
  employmentType: string;
  reportingLead: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobOpenings: JobOpening[] = [
  {
    slug: 'delivery-lead-finance-operations',
    title: 'Delivery Lead — Finance Operations',
    practice: 'Business Operations',
    location: 'Bengaluru, India (On-site)',
    employmentType: 'Full-time',
    reportingLead: 'Ananya Deshmukh (Chief Operating Officer)',
    summary: 'Lead an operations team handling accounts payable, procurement and general ledger entries for our enterprise manufacturing clients, ensuring high SLA accuracy and proactive process improvements.',
    responsibilities: [
      'Manage a dedicated pod of 10–15 operations analysts handling end-to-end finance processes.',
      'Act as the primary escalation point and named lead for two enterprise client accounts.',
      'Conduct regular process audits to identify manual bottlenecks and implement automation opportunities.',
      'Prepare and present weekly SLA performance scorecards directly to client leadership.',
      'Train and mentor team members on accounting practices, ERP workflows, and exception handling.'
    ],
    requirements: [
      '5+ years of experience running corporate accounting or finance-ops teams.',
      'Demonstrated experience in client-facing account management or operations delivery.',
      'Deep familiarity with major ERP systems (NetSuite, SAP, or Tally).',
      'Strong analytical capabilities and intermediate to advanced Excel/data analysis skills.',
      'Excellent verbal and written communication skills.'
    ],
  },
  {
    slug: 'senior-data-engineer',
    title: 'Senior Data Engineer',
    practice: 'Data & Analytics',
    location: 'Remote (India)',
    employmentType: 'Full-time',
    reportingLead: 'Vikram Rao (Chief Technology Officer)',
    summary: 'Build robust data pipelines, orchestrate workflows, and optimize data warehousing to deliver actionable business intelligence dashboards for growing companies.',
    responsibilities: [
      'Design, build, and optimize ETL/ELT pipelines using SQL, Python, and DBT.',
      'Configure and maintain client data warehouses (BigQuery, Snowflake, or Redshift).',
      'Work directly with client operations teams to identify key decision metrics and model them.',
      'Produce clear technical documentation, data dictionaries, and data lineage mapping.',
      'Collaborate with front-end developers to construct fast, reliable dashboard APIs.'
    ],
    requirements: [
      '4+ years of professional experience in data engineering or analytics engineering.',
      'Expert-level proficiency in SQL and Python database programming.',
      'Experience with modern data orchestration tools (Airflow, Prefect, or Dagster).',
      'Familiarity with version control (Git) and CI/CD pipelines for data models.',
      'Ability to design data models that reflect business rules accurately.'
    ],
  },
  {
    slug: 'product-engineer-nextjs',
    title: 'React & Next.js Product Engineer',
    practice: 'Technology Consulting & Engineering',
    location: 'Bengaluru, India (Hybrid)',
    employmentType: 'Full-time',
    reportingLead: 'Vikram Rao (Chief Technology Officer)',
    summary: 'Develop premium, accessible, and fast web application interfaces using Next.js, React, and TypeScript, embedding directly into client product roadmaps.',
    responsibilities: [
      'Develop modern, highly interactive web applications using Next.js App Router and Tailwind CSS.',
      'Integrate frontend UIs with GraphQL, REST APIs, and CRM platforms.',
      'Write clean, typed TypeScript code and comprehensive unit/integration test cases.',
      'Participate in architecture design sessions and maintain architectural decision logs.',
      'Collaborate with designers to implement custom interaction design systems.'
    ],
    requirements: [
      '3+ years of experience shipping production-grade React web applications.',
      'Expert knowledge of modern CSS, Tailwind, TypeScript, and the browser DOM.',
      'Hands-on experience with Next.js Server Components and Server Actions.',
      'Strong debugging and performance profiling skills (Lighthouse, Core Web Vitals).',
      'A detail-oriented eye for design implementation, transitions, and micro-animations.'
    ],
  },
];

export function getJobOpeningBySlug(slug: string) {
  return jobOpenings.find((job) => job.slug === slug);
}
export function getJobOpeningsByPractice(practice: string) {
  return jobOpenings.filter((job) => job.practice === practice);
}
