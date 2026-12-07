import type { SocialLinkItem } from '@/types';
import { profile } from '@/data/profile';

export const socialLinks: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/itsnikeshshah',
    url: profile.linkedin,
    description: 'Professional profile and background updates.',
    category: 'professional',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@canikeshshah',
    url: profile.youtube,
    description: 'Official educational channel for CA Final AFM lectures.',
    category: 'educational',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: 't.me/afmbycanikeshshah',
    url: profile.telegram,
    description: 'Academic updates and lecture announcements for AFM learners.',
    category: 'educational',
  },
];
