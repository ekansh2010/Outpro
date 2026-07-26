export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  type: 'text' | 'video';
  videoThumbnail?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'They mapped our accounts payable process before changing a single thing about it. That two-week audit is the reason the handover actually worked.',
    name: 'Priya Nair',
    title: 'VP Finance Operations',
    company: 'Meridian Freight Logistics',
    type: 'text',
  },
  {
    quote:
      'We migrated twelve years of claims data with zero missed SLAs. I have not seen a vendor keep a rollback plan live that long before.',
    name: 'Daniel Cho',
    title: 'CTO',
    company: 'Northbridge Insurance Group',
    type: 'video',
    videoThumbnail: '/images/testimonials/daniel-cho-thumb.jpg',
  },
  {
    quote:
      'Our regional managers open the dashboard every morning without being told to. That was never true of anything we built internally.',
    name: 'Arjun Mehta',
    title: 'Director of Retail Operations',
    company: 'Harlow Retail Co.',
    type: 'text',
  },
  {
    quote:
      'Six weeks from kickoff to a fully trained support team covering our clinical software around the clock. The escalation matrix has held up under real incidents.',
    name: 'Sarah Thomas',
    title: 'Head of Customer Success',
    company: 'Ferrow Health Tech',
    type: 'video',
    videoThumbnail: '/images/testimonials/sarah-thomas-thumb.jpg',
  },
];
