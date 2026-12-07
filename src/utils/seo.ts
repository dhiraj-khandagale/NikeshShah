import { profile, qualifications } from '@/data/profile';
import { isRouteEnabled, siteConfig } from '@/config/site.config';
import type { FeatureFlags } from '@/types';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export function getRouteMeta(pathname: string, features: FeatureFlags): RouteMeta {
  if (!isRouteEnabled(pathname, features)) {
    return {
      path: pathname,
      title: 'Page Not Found | CA. Nikesh Shah',
      description: 'The requested page could not be found.',
      noindex: true,
    };
  }

  switch (pathname) {
    case '/':
      return {
        path: '/',
        title: 'CA. Nikesh Shah | Chartered Accountant, Pune',
        description:
          'Professional profile of CA. Nikesh Shah, a Chartered Accountant based in Pune, Maharashtra, with academic qualifications from ICAI and Symbiosis College of Arts & Commerce.',
      };
    case '/about':
      return {
        path: '/about',
        title: 'About CA. Nikesh Shah | Professional Qualifications',
        description:
          'Background, academic qualifications from ICAI and Symbiosis College of Arts & Commerce, and professional principles of CA. Nikesh Shah in Pune, Maharashtra.',
      };
    case '/professional-profile':
      return {
        path: '/professional-profile',
        title: 'Professional Profile | CA. Nikesh Shah',
        description:
          'Overview of the professional qualifications, designation, and location of CA. Nikesh Shah, Chartered Accountant in Pune, Maharashtra.',
      };
    case '/afm':
      return {
        path: '/afm',
        title: 'CA Final AFM Education | CA. Nikesh Shah',
        description:
          'Conceptual and logic-driven education in Advanced Financial Management (AFM) for CA Final students, covering Security Valuation, Forex, Derivatives, and Portfolio Management.',
      };
    case '/lectures':
      return {
        path: '/lectures',
        title: 'CA Final AFM Lectures | CA. Nikesh Shah',
        description:
          'Structured CA Final Advanced Financial Management (AFM) lecture series for November 2026 & May 2027 covering Time Value of Money, Bond Valuation, Duration, Immunization, and Refunding.',
      };
    case '/resources':
      return {
        path: '/resources',
        title: 'Knowledge & Resources | CA. Nikesh Shah',
        description:
          'Official regulatory links including ICAI, Income Tax Department, GST Portal, MCA, RBI, and SEBI, along with answers to frequently asked questions.',
      };
    case '/workshops':
      return {
        path: '/workshops',
        title: 'Faculty Development & Knowledge Sharing | CA. Nikesh Shah',
        description:
          'Information regarding Faculty Development Programme training and academic knowledge-sharing initiatives of CA. Nikesh Shah.',
      };
    case '/entrepreneurship':
      return {
        path: '/entrepreneurship',
        title: 'Entrepreneurial Journey | CA. Nikesh Shah',
        description:
          'Overview of CA. Nikesh Shah as Co-Founder of 3Alpha Capital, maintained independently from Chartered Accountancy practice.',
      };
    case '/contact':
      return {
        path: '/contact',
        title: 'Contact Information | CA. Nikesh Shah',
        description: `Verified location and official communication channels for CA. Nikesh Shah in ${profile.location}.`,
      };
    case '/privacy-policy':
      return {
        path: '/privacy-policy',
        title: 'Privacy Policy | CA. Nikesh Shah',
        description:
          'Privacy policy describing how this static informational website handles external links, embedded media, and hosting logs.',
      };
    case '/disclaimer':
      return {
        path: '/disclaimer',
        title: 'Disclaimer | CA. Nikesh Shah',
        description:
          'Legal and professional disclaimer governing general informational and educational content published on this website.',
      };
    default:
      return {
        path: pathname,
        title: 'Page Not Found | CA. Nikesh Shah',
        description: 'The requested page could not be found.',
        noindex: true,
      };
  }
}

export function buildPersonJsonLd(features: FeatureFlags): Record<string, unknown> {
  const sameAs = [profile.linkedin];
  if (features.afmEducation || features.videoLectures) {
    sameAs.push(profile.youtube);
  }
  if (features.telegramCommunity) {
    sameAs.push(profile.telegram);
  }

  const knowsAbout: string[] = ['Chartered Accountancy', 'Accounting', 'Finance'];
  if (features.afmEducation) {
    knowsAbout.push('Advanced Financial Management', 'Security Valuation', 'Time Value of Money');
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.designation,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    alumniOf: qualifications.map((q) => ({
      '@type': 'EducationalOrganization',
      name: q.institution,
    })),
    sameAs,
    knowsAbout,
  };

  if (siteConfig.domain) {
    schema.url = siteConfig.domain;
  }

  return schema;
}
