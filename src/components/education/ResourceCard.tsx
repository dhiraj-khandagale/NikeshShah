import { ExternalLink, FileText } from 'lucide-react';
import type { OfficialResource, StudyResource } from '@/types';
import { cn } from '@/utils/cn';

interface OfficialResourceCardProps {
  resource: OfficialResource;
  className?: string;
}

export function OfficialResourceCard({ resource, className }: OfficialResourceCardProps) {
  return (
    <article
      className={cn(
        'flex flex-col justify-between rounded-sm border border-border-200 bg-white p-6 transition-colors hover:border-gold-500/60',
        className,
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
            External Official Portal
          </span>
          <span className="text-xs font-medium text-muted-500">{resource.organization}</span>
        </div>
        <h3 className="mt-3 font-serif text-xl font-semibold text-navy-900">{resource.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{resource.description}</p>
      </div>

      <div className="mt-5 border-t border-border-200 pt-4">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-gold-500/70 underline-offset-4 transition-colors hover:text-navy-800"
        >
          <span>Visit Official Website</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

interface StudyResourceCardProps {
  resource: StudyResource;
  className?: string;
}

export function StudyResourceCard({ resource, className }: StudyResourceCardProps) {
  return (
    <article
      className={cn(
        'flex flex-col justify-between rounded-sm border border-border-200 bg-white p-6',
        className,
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
            {resource.category}
          </span>
          <span className="text-xs font-medium text-muted-500">{resource.fileType}</span>
        </div>
        <h3 className="mt-3 font-serif text-xl font-semibold text-navy-900">{resource.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{resource.description}</p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-border-200 pt-4 text-xs text-muted-500">
        <span>Published: {resource.publishedDate}</span>
        <a
          href={resource.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:underline underline-offset-4"
        >
          <FileText aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" />
          <span>Open Resource</span>
        </a>
      </div>
    </article>
  );
}
