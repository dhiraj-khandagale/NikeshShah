import type { OfficialResource, StudyResource } from '@/types';

export const officialResources: OfficialResource[] = [
  {
    id: 'icai',
    title: 'The Institute of Chartered Accountants of India (ICAI)',
    organization: 'ICAI',
    description:
      'Official portal of the statutory body regulating the Chartered Accountancy profession in India, including curriculum, announcements, and ethical guidelines.',
    url: 'https://www.icai.org/',
    category: 'Statutory & Regulatory',
  },
  {
    id: 'income-tax',
    title: 'Income Tax Department, Government of India',
    organization: 'Income Tax Department',
    description:
      'Official e-filing and direct tax information portal maintained by the Central Board of Direct Taxes.',
    url: 'https://www.incometax.gov.in/',
    category: 'Statutory & Regulatory',
  },
  {
    id: 'gst',
    title: 'Goods and Services Tax (GST) Portal',
    organization: 'GST Council / GSTN',
    description:
      'Official Goods and Services Tax portal for registrations, returns, notifications, and statutory updates.',
    url: 'https://www.gst.gov.in/',
    category: 'Statutory & Regulatory',
  },
  {
    id: 'mca',
    title: 'Ministry of Corporate Affairs (MCA)',
    organization: 'Government of India',
    description:
      'Official portal for corporate governance, company filings, LLP compliance, and notifications under the Companies Act.',
    url: 'https://www.mca.gov.in/',
    category: 'Statutory & Regulatory',
  },
  {
    id: 'rbi',
    title: 'Reserve Bank of India (RBI)',
    organization: 'Central Bank of India',
    description:
      'Official repository for monetary policy statements, foreign exchange regulations, and banking circulars.',
    url: 'https://www.rbi.org.in/',
    category: 'Statutory & Regulatory',
  },
  {
    id: 'sebi',
    title: 'Securities and Exchange Board of India (SEBI)',
    organization: 'SEBI',
    description:
      'Official capital markets regulator providing regulations, circulars, and investor education material.',
    url: 'https://www.sebi.gov.in/',
    category: 'Statutory & Regulatory',
  },
];

/**
 * Downloadable study material, revision notes, and educational documents.
 * Remains empty until the client supplies verified files and approves publication.
 */
export const studyResources: StudyResource[] = [];
