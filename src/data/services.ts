import type { ServiceCategory } from '@/types';

/**
 * Proposed professional service categories.
 * All categories remain disabled (`enabled: false`) until explicitly confirmed
 * and approved by CA. Nikesh Shah for public presentation.
 */
export const proposedServiceCategories: ServiceCategory[] = [
  {
    id: 'direct-taxation',
    title: 'Direct Taxation',
    description: 'Statutory compliance and advisory under applicable direct tax laws.',
    enabled: false,
  },
  {
    id: 'indirect-taxation',
    title: 'Indirect Taxation',
    description: 'GST compliance, reconciliations, and statutory filings.',
    enabled: false,
  },
  {
    id: 'accounting-financial-reporting',
    title: 'Accounting & Financial Reporting',
    description: 'Preparation and review of financial statements under applicable standards.',
    enabled: false,
  },
  {
    id: 'audit-assurance',
    title: 'Audit & Assurance',
    description:
      'Statutory and internal assurance engagements conducted in accordance with auditing standards.',
    enabled: false,
  },
  {
    id: 'regulatory-compliance',
    title: 'Regulatory Compliance',
    description: 'Corporate and statutory compliance filings under applicable Indian legislation.',
    enabled: false,
  },
  {
    id: 'financial-management',
    title: 'Financial Management',
    description: 'Financial planning, capital structure review, and valuation frameworks.',
    enabled: false,
  },
  {
    id: 'business-advisory',
    title: 'Business Advisory',
    description: 'Structured financial analysis and operational process guidance.',
    enabled: false,
  },
];
