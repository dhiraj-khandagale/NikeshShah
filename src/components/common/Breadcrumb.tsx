import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  theme?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumb({ items, theme = 'dark', className }: BreadcrumbProps) {
  const isDark = theme === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={cn('mb-5', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className={cn('h-3.5 w-3.5', isDark ? 'text-ivory-100/50' : 'text-muted-500')}
                />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={cn(
                    'transition-colors hover:underline underline-offset-4',
                    isDark
                      ? 'text-ivory-100/80 hover:text-gold-400'
                      : 'text-muted-500 hover:text-navy-900',
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(isDark ? 'text-gold-400' : 'text-navy-900')}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
