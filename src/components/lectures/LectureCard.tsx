import { Calendar, Clock, ExternalLink, Play, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import { YOUTUBE_CHANNEL_URL } from '@/data/lectures';
import type { Lecture } from '@/types';
import { cn } from '@/utils/cn';

interface LectureCardProps {
  lecture: Lecture;
  onSelectLecture: (lecture: Lecture) => void;
  className?: string;
}

export function LectureCard({ lecture, onSelectLecture, className }: LectureCardProps) {
  const paddedNumber = String(lecture.lectureNumber).padStart(2, '0');
  const primaryThumbnail =
    lecture.thumbnailUrl ??
    (lecture.videoId ? `https://i.ytimg.com/vi/${lecture.videoId}/maxresdefault.jpg` : null);
  const fallbackThumbnail =
    lecture.fallbackThumbnailUrl ??
    (lecture.videoId ? `https://i.ytimg.com/vi/${lecture.videoId}/hqdefault.jpg` : null);

  const [thumbStage, setThumbStage] = useState<'primary' | 'fallback' | 'failed'>('primary');

  const activeThumbnail =
    thumbStage === 'primary'
      ? primaryThumbnail
      : thumbStage === 'fallback'
        ? fallbackThumbnail
        : null;

  const handleThumbError = () => {
    if (thumbStage === 'primary' && fallbackThumbnail && fallbackThumbnail !== primaryThumbnail) {
      setThumbStage('fallback');
    } else {
      setThumbStage('failed');
    }
  };

  const watchOnYouTubeUrl = lecture.videoUrl ?? YOUTUBE_CHANNEL_URL;

  return (
    <article
      className={cn(
        'flex flex-col justify-between overflow-hidden rounded-sm border border-border-200 bg-white transition-colors hover:border-gold-500/60',
        className,
      )}
    >
      <div>
        {activeThumbnail && lecture.videoId ? (
          <button
            type="button"
            onClick={() => onSelectLecture(lecture)}
            aria-label={`Watch Lecture ${paddedNumber}: ${lecture.title}`}
            className="group relative block aspect-video w-full overflow-hidden border-b border-border-200 bg-navy-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-500"
          >
            <img
              src={activeThumbnail}
              alt={lecture.originalTitle}
              loading="lazy"
              decoding="async"
              onError={handleThumbError}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-navy-950/15 transition-colors duration-200 group-hover:bg-navy-950/30"
            />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-navy-900/80 text-white shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:border-gold-400 group-hover:bg-navy-900/95">
                <Play className="ml-0.5 h-5 w-5 fill-current text-gold-400" />
              </span>
            </span>
            <span className="absolute top-3 left-3 rounded-sm bg-navy-950/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-400">
              Lecture {paddedNumber}
            </span>
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-sm bg-navy-950/90 px-2.5 py-1 text-xs font-semibold text-white">
              <Clock aria-hidden="true" className="h-3 w-3 text-gold-400" />
              <span>{lecture.duration}</span>
            </span>
          </button>
        ) : (
          <div className="flex items-center justify-between border-b border-gold-500/20 bg-navy-900 px-6 py-4 text-white">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Lecture {paddedNumber}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory-100/90">
              <Clock aria-hidden="true" className="h-3.5 w-3.5 text-gold-400" />
              <span>{lecture.duration}</span>
            </span>
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="rounded-sm border border-gold-500/30 bg-ivory-50 px-2.5 py-1 font-semibold text-navy-900">
              {lecture.category}
            </span>
            <span className="inline-flex items-center gap-1 text-muted-500">
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" />
              <span>{lecture.examSession}</span>
            </span>
          </div>

          <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-navy-900">
            {lecture.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{lecture.description}</p>
        </div>
      </div>

      <div className="border-t border-border-200 bg-ivory-50/60 px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectLecture(lecture)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-800 cursor-pointer"
          >
            <PlayCircle aria-hidden="true" className="h-4 w-4 text-gold-400" />
            <span>{lecture.videoId ? 'Watch Lecture' : 'Lecture Details'}</span>
          </button>

          <a
            href={watchOnYouTubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-border-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-gold-500"
          >
            <span>Watch on YouTube</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
