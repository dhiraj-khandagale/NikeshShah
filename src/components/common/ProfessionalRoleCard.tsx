import { BookOpen, Briefcase, Compass, Presentation, type LucideIcon } from 'lucide-react';
import type { ProfessionalRole } from '@/types';
import { cn } from '@/utils/cn';

interface ProfessionalRoleCardProps {
  role: ProfessionalRole;
  className?: string;
}

const roleIconMap: Record<string, LucideIcon> = {
  'practicing-ca': Briefcase,
  'afm-educator': BookOpen,
  'fdp-trainer': Presentation,
  entrepreneurship: Compass,
};

export function ProfessionalRoleCard({ role, className }: ProfessionalRoleCardProps) {
  const Icon = roleIconMap[role.id] ?? Compass;

  return (
    <article
      className={cn(
        'flex flex-col rounded-sm border border-border-200 bg-white p-6 transition-colors hover:border-gold-500/60',
        className,
      )}
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm border border-gold-500/30 bg-ivory-50">
        <Icon aria-hidden="true" className="h-5 w-5 text-gold-600" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-navy-900">{role.title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{role.description}</p>
    </article>
  );
}
