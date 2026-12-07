import type { ProfessionalRole, ProfileData, Qualification } from '@/types';

export const profile: ProfileData = {
  name: 'CA. Nikesh Shah',
  designation: 'Chartered Accountant',
  location: 'Pune, Maharashtra, India',
  district: 'Pune District, Maharashtra, India',
  employment: 'Self-employed',
  email: null,
  phone: null,
  officeAddress: null,
  profileImage: '/images/profile/nikesh-shah.webp',
  profileImageAlt: 'CA. Nikesh Shah, Chartered Accountant and Finance Educator',
  membershipNumber: null,
  firmName: null,
  firmRegistrationNumber: null,
  yearsOfExperience: null,
  linkedin: 'https://www.linkedin.com/in/itsnikeshshah/',
  youtube: 'https://www.youtube.com/@canikeshshah',
  telegram: 'https://t.me/afmbycanikeshshah',
};

export const qualifications: Qualification[] = [
  {
    id: 'ca-icai',
    title: 'Chartered Accountant (CA)',
    institution: 'The Institute of Chartered Accountants of India (ICAI)',
    category: 'Professional Qualification',
  },
  {
    id: 'bcom-symbiosis',
    title: 'Bachelor of Commerce (B.Com)',
    institution: 'Symbiosis College of Arts & Commerce, Pune',
    category: 'Specialization: Entrepreneurship / Entrepreneurial Studies',
  },
];

export const professionalRoles: ProfessionalRole[] = [
  {
    id: 'practicing-ca',
    title: 'Practicing Chartered Accountant',
    description:
      'Self-employed Chartered Accountant based in Pune District, Maharashtra, guided by professional ethics, integrity, and applicable statutory standards.',
    featureKey: 'professionalProfile',
  },
  {
    id: 'afm-educator',
    title: 'CA Final AFM Educator & Visiting Faculty',
    description:
      'Focused on teaching Advanced Financial Management (AFM) for CA Final students through logical explanations, conceptual clarity, and structured revision.',
    featureKey: 'afmEducation',
  },
  {
    id: 'fdp-trainer',
    title: 'Faculty Development Programme Trainer',
    description:
      'Involved in Faculty Development Programme activities supporting conceptual teaching, financial education, and academic knowledge sharing.',
    featureKey: 'facultyDevelopment',
  },
  {
    id: 'entrepreneurship',
    title: 'Co-Founder, 3Alpha Capital',
    description:
      'Entrepreneurial role in finance as Co-Founder of 3Alpha Capital, maintained separately from Chartered Accountancy practice.',
    featureKey: 'entrepreneurship',
  },
];

export const professionalValues = [
  {
    title: 'Integrity',
    description:
      'Adhering to truthfulness, objectivity, and ethical standards across professional and academic responsibilities.',
  },
  {
    title: 'Professional Responsibility',
    description:
      'Approaching practice and educational work with diligence, accountability, and respect for regulatory frameworks.',
  },
  {
    title: 'Continuous Learning',
    description:
      'Remaining engaged with evolving accounting standards, financial regulations, and curriculum developments.',
  },
  {
    title: 'Conceptual Understanding',
    description:
      'Prioritizing first-principles reasoning over rote memorization when studying or explaining financial frameworks.',
  },
  {
    title: 'Knowledge Sharing',
    description:
      'Contributing thoughtfully to financial literacy and structured academic discussion for learners and peers.',
  },
];
