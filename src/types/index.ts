export interface FeatureFlags {
  professionalProfile: boolean;
  professionalServices: boolean;
  afmEducation: boolean;
  videoLectures: boolean;
  facultyDevelopment: boolean;
  entrepreneurship: boolean;
  telegramCommunity: boolean;
  downloadableResources: boolean;
  contactForm: boolean;
  googleMaps: boolean;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  domain: string | null;
  allowIndexing: boolean;
  defaultLocale: string;
  features: FeatureFlags;
}

export interface Qualification {
  id: string;
  title: string;
  institution: string;
  category: string;
  detail?: string;
}

export interface ProfessionalRole {
  id: string;
  title: string;
  description: string;
  featureKey?: keyof FeatureFlags;
}

export interface ProfileData {
  name: string;
  designation: string;
  location: string;
  district: string;
  employment: string;
  email: string | null;
  phone: string | null;
  officeAddress: string | null;
  profileImage: string | null;
  profileImageAlt: string;
  membershipNumber: string | null;
  firmName: string | null;
  firmRegistrationNumber: string | null;
  yearsOfExperience: string | null;
  linkedin: string;
  youtube: string;
  telegram: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export type LectureCategory = 'AFM Fundamentals' | 'Security Valuation';

export interface Lecture {
  id: string;
  lectureNumber: number;
  title: string;
  originalTitle: string;
  description: string;
  duration: string;
  category: LectureCategory;
  examSession: string;
  videoId: string | null;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  fallbackThumbnailUrl?: string | null;
  approved: boolean;
}

export interface AFMTopic {
  id: string;
  title: string;
  description: string;
  iconName: 'LineChart' | 'Globe' | 'Layers' | 'PieChart' | 'TrendingUp' | 'Clock';
}

export interface OfficialResource {
  id: string;
  title: string;
  organization: string;
  description: string;
  url: string;
  category: 'Statutory & Regulatory';
}

export interface StudyResource {
  id: string;
  title: string;
  description: string;
  category: 'AFM Study Material' | 'Revision Resources' | 'Financial Education';
  fileUrl: string;
  fileType: string;
  publishedDate: string;
  approved: boolean;
}

export interface WorkshopEvent {
  id: string;
  title: string;
  category:
    | 'Faculty Development Programmes'
    | 'Academic Sessions'
    | 'Guest Lectures'
    | 'Finance Workshops'
    | 'Institutional Engagements';
  institution: string | null;
  date: string | null;
  description: string;
  approved: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  requiresEducationApproval?: boolean;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'youtube' | 'telegram';
  label: string;
  handle: string;
  url: string;
  description: string;
  category: 'professional' | 'educational';
}

export interface NavItem {
  label: string;
  to: string;
  featureKey?: keyof FeatureFlags;
  group?: 'primary' | 'secondary';
}
