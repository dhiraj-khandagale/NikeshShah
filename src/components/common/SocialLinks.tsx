import { ExternalLink, Send } from 'lucide-react';
import { LinkedInIcon, YouTubeIcon } from '@/components/common/BrandIcons';
import { features } from '@/config/site.config';
import { socialLinks } from '@/data/socialLinks';
import { cn } from '@/utils/cn';

interface SocialLinksProps {
  theme?: 'light' | 'dark';
  showDescriptions?: boolean;
  className?: string;
}

const socialIconMap = {
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  telegram: Send,
};

export function SocialLinks({
  theme = 'light',
  showDescriptions = false,
  className,
}: SocialLinksProps) {
  const isDark = theme === 'dark';

  const visibleLinks = socialLinks.filter((item) => {
    if (item.id === 'linkedin') return true;
    if (item.id === 'youtube') return features.afmEducation || features.videoLectures;
    if (item.id === 'telegram') return features.telegramCommunity;
    return false;
  });

  return (
    <ul className={cn('space-y-3', className)}>
      {visibleLinks.map((item) => {
        const Icon = socialIconMap[item.id];
        return (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group flex items-start gap-3.5 rounded-sm border p-4 transition-colors',
                isDark
                  ? 'border-white/15 bg-navy-800/60 text-white hover:border-gold-500/60'
                  : 'border-border-200 bg-white text-navy-900 hover:border-gold-500/70',
              )}
            >
              <div
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border',
                  isDark
                    ? 'border-gold-500/30 bg-navy-900 text-gold-400'
                    : 'border-gold-500/30 bg-ivory-50 text-gold-600',
                )}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm sm:text-base">{item.label}</span>
                  <ExternalLink
                    aria-hidden="true"
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5',
                      isDark ? 'text-gold-400' : 'text-muted-500',
                    )}
                  />
                </div>
                <p
                  className={cn(
                    'mt-0.5 truncate text-xs font-medium',
                    isDark ? 'text-gold-400' : 'text-gold-600',
                  )}
                >
                  {item.handle}
                </p>
                {showDescriptions && (
                  <p
                    className={cn(
                      'mt-1.5 text-sm leading-relaxed',
                      isDark ? 'text-ivory-100/80' : 'text-slate-700',
                    )}
                  >
                    {item.description}
                  </p>
                )}
              </div>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
