import { Award, GraduationCap } from 'lucide-react';
import type { Qualification } from '@/types';
import { cn } from '@/utils/cn';

interface QualificationCardProps {
  qualification: Qualification;
  index?: number;
  className?: string;
}

export function QualificationCard({ qualification, index = 0, className }: QualificationCardProps) {
  const Icon = index === 0 ? Award : GraduationCap;

  return (
    <article
      className={cn(
        'flex flex-col justify-between rounded-sm border border-border-200 bg-white p-6 sm:p-8 transition-colors hover:border-gold-500/60',
        className,
      )}
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold-500/30 bg-ivory-50 text-navy-900">
            <Icon aria-hidden="true" className="h-5 w-5 text-gold-600" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
            {qualification.category}
          </span>
        </div>
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy-900">
          {qualification.title}
        </h3>
        <p className="mt-2.5 text-sm sm:text-base font-medium text-slate-700">
          {qualification.institution}
        </p>
      </div>
      <div className="mt-6 border-t border-border-200 pt-4">
        <span className="inline-block h-0.5 w-10 bg-gold-500" aria-hidden="true" />
      </div>
    </article>
  );
}
