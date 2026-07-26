import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import CapabilityIndex from '@/components/home/CapabilityIndex';
import ServicesOverview from '@/components/home/ServicesOverview';
import FeaturedPortfolio from '@/components/home/FeaturedPortfolio';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Outpro.India | Business Operations & Technology Partner',
  description: 'We run the business operations, technology engineering, data reporting, and customer experience that would otherwise slow your company down.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityIndex />
      <ServicesOverview />
      <FeaturedPortfolio />
      <TestimonialsSection />
      <CTASection
        title="Ready to run more efficiently?"
        description="Let's audit one of your internal processes. We will map the current state and propose an SLA-backed co-run model."
      />
    </>
  );
}

