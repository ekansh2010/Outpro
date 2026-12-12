import type { MetadataRoute } from 'next';
import { services } from '@/lib/services-data';
import { caseStudies } from '@/lib/portfolio-data';

const baseUrl = 'https://www.outpro.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/portfolio',
    '/testimonials',
    '/contact',
    '/blog',
    '/careers',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const portfolioRoutes = caseStudies.map((c) => ({
    url: `${baseUrl}/portfolio/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes];
}
