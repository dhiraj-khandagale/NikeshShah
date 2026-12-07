import type { FeatureFlags, NavItem, SiteConfig } from '@/types';

/**
 * Centralized feature and approval flags controlling which sections and
 * routes are active on the website across both local development and builds.
 *
 * Unapproved professional services, downloadable files, contact forms, and
 * maps remain disabled until explicitly verified and supplied by the client.
 */
export const features: FeatureFlags = {
  professionalProfile: true,
  professionalServices: false,
  afmEducation: true,
  videoLectures: true,
  facultyDevelopment: true,
  entrepreneurship: true,
  telegramCommunity: true,
  downloadableResources: false,
  contactForm: false,
  googleMaps: false,
};

export const siteConfig: SiteConfig = {
  siteName: 'CA. Nikesh Shah',
  tagline: 'Chartered Accountant',
  // Set once the official domain is confirmed by the client (e.g., "https://canikeshshah.in")
  domain: null,
  // Keep false during private client review so search engines do not index the site
  allowIndexing: false,
  defaultLocale: 'en_IN',
  features,
};

export const navigationItems: NavItem[] = [
  { label: 'Home', to: '/', group: 'primary' },
  { label: 'About', to: '/about', group: 'primary' },
  {
    label: 'Professional Profile',
    to: '/professional-profile',
    featureKey: 'professionalProfile',
    group: 'primary',
  },
  {
    label: 'AFM Education',
    to: '/afm',
    featureKey: 'afmEducation',
    group: 'primary',
  },
  {
    label: 'Lectures',
    to: '/lectures',
    featureKey: 'videoLectures',
    group: 'primary',
  },
  { label: 'Resources', to: '/resources', group: 'primary' },
  {
    label: 'Faculty Development',
    to: '/workshops',
    featureKey: 'facultyDevelopment',
    group: 'secondary',
  },
  {
    label: 'Entrepreneurship',
    to: '/entrepreneurship',
    featureKey: 'entrepreneurship',
    group: 'secondary',
  },
  { label: 'Contact', to: '/contact', group: 'primary' },
];

export function isRouteEnabled(path: string, activeFeatures: FeatureFlags): boolean {
  switch (path) {
    case '/professional-profile':
      return activeFeatures.professionalProfile;
    case '/afm':
      return activeFeatures.afmEducation;
    case '/lectures':
      return activeFeatures.videoLectures;
    case '/workshops':
      return activeFeatures.facultyDevelopment;
    case '/entrepreneurship':
      return activeFeatures.entrepreneurship;
    default:
      return true;
  }
}
