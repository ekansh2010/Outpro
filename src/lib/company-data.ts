export const companyStory = {
  founded: '2014',
  headline: 'Started as a three-person finance-ops team. Still run that way.',
  paragraphs: [
    'Outpro.India started in 2014 solving one narrow problem: a Bengaluru manufacturing client whose accounts payable process took nine people and still missed month-end close. We fixed that first, and only took on a second client once the first one would vouch for us.',
    'That habit stuck. We still cap the number of active engagements per delivery lead, still run a process audit before proposing any change, and still measure ourselves on whether the client would refer us — not on utilization.',
    'Today the team spans business operations, software engineering, data, and customer experience, but every pod still reports through a named lead who is reachable directly, not through a ticketing system.',
  ],
};

export const missionVisionValues = {
  mission:
    'Take on the operational work that slows a growing company down, and run it with more rigor than the company would apply itself.',
  vision:
    'To be the operating partner mid-size companies call before they consider hiring a full department for something.',
  values: [
    {
      title: 'Show the audit, not the pitch',
      detail: 'Every proposal is backed by a documented current-state process, not a template deck.',
    },
    {
      title: 'Named people, not a ticket queue',
      detail: 'Every client has a delivery lead they can call directly — escalation is a phone number, not a form.',
    },
    {
      title: 'Earn ownership in stages',
      detail: 'We shadow before we co-run, and co-run before we own. Trust is built in view of the client.',
    },
    {
      title: 'Measure what the client measures',
      detail: 'Our scorecards use the client’s own success metrics, shared unfiltered, including the weeks we miss.',
    },
  ],
};

export type LeadershipMember = {
  name: string;
  role: string;
  bio: string;
};

export const leadership: LeadershipMember[] = [
  {
    name: 'Rajeev Kulkarni',
    role: 'Founder & Chief Executive Officer',
    bio: 'Started Outpro in 2014 after eight years running finance operations for a manufacturing group in Pune. Still leads the process audit on every new enterprise engagement personally.',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Chief Operating Officer',
    bio: 'Oversees delivery across all pods. Built the shadow-co-run-own handover model that every engagement still follows today.',
  },
  {
    name: 'Vikram Rao',
    role: 'Chief Technology Officer',
    bio: 'Leads the engineering and data practice. Previously built platform infrastructure at two Bengaluru-based product companies before joining Outpro in 2018.',
  },
  {
    name: 'Meera Iyer',
    role: 'VP, Client Operations',
    bio: 'Runs the customer experience and talent augmentation practices, and owns the quarterly scorecard review process for every active client.',
  },
];

export type TeamGroup = {
  name: string;
  count: string;
  description: string;
};

export const teamGroups: TeamGroup[] = [
  { name: 'Business Operations', count: '140+', description: 'Finance, procurement and support-process specialists.' },
  { name: 'Engineering', count: '90+', description: 'Product engineers, platform architects and QA specialists.' },
  { name: 'Data & Analytics', count: '35+', description: 'Analysts, data engineers and BI specialists.' },
  { name: 'Customer Experience', count: '110+', description: 'Multi-channel support agents and quality leads.' },
];

export const companyMetrics = [
  { label: 'Years operating', value: '11' },
  { label: 'Active client engagements', value: '46' },
  { label: 'Team members', value: '375+' },
  { label: 'Average client tenure', value: '3.6 yrs' },
];

export const contactDetails = {
  email: 'hello@outpro.in',
  offices: 'Bengaluru · Pune · Remote-first delivery',
  responseTime: 'Within one business day',
};
