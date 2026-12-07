import { ExternalLink as ExternalLinkIcon } from 'lucide-react';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  showIcon?: boolean;
  className?: string;
}

export function ExternalLink({
  href,
  children,
  showIcon = true,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1.5 font-medium text-navy-900 underline decoration-gold-500/70 underline-offset-4 transition-colors hover:text-navy-800 hover:decoration-navy-900',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && (
        <ExternalLinkIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold-600" />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
