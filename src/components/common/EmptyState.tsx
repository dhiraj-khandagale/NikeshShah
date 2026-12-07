import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';
import { cn } from '@/utils/cn';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-sm border border-border-200 bg-white px-6 py-14 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-sm border border-gold-500/30 bg-ivory-50 text-gold-600">
        <SearchX aria-hidden="true" className="h-5 w-5" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-700">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
