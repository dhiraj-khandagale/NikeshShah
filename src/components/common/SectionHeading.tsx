import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
  actions?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className,
  actions,
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'mx-auto max-w-2xl text-center items-center',
        className,
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]',
            isDark ? 'text-gold-400' : 'text-gold-600',
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-gold-500" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          'heading-section font-serif font-semibold',
          isDark ? 'text-white' : 'text-navy-900',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-base leading-relaxed',
            isDark ? 'text-ivory-100/85' : 'text-slate-700',
          )}
        >
          {description}
        </p>
      )}
      {actions && <div className="pt-2">{actions}</div>}
    </div>
  );
}
