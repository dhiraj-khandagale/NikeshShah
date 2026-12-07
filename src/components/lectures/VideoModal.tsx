import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, Play, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { YOUTUBE_CHANNEL_URL } from '@/data/lectures';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import type { Lecture } from '@/types';

interface VideoModalProps {
  lecture: Lecture | null;
  onClose: () => void;
}

export function VideoModal({ lecture, onClose }: VideoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, 'fallback' | 'failed'>>({});

  const handleClose = () => {
    setActiveEmbedId(null);
    onClose();
  };

  useFocusTrap(Boolean(lecture), modalRef, handleClose);

  const embedActive = Boolean(lecture && activeEmbedId === lecture.id);
  const watchOnYouTubeUrl = lecture?.videoUrl ?? YOUTUBE_CHANNEL_URL;

  const getThumbnailSrc = (item: Lecture) => {
    const status = failedThumbIds[item.id];
    if (status === 'failed') return null;
    if (status === 'fallback') {
      return (
        item.fallbackThumbnailUrl ??
        (item.videoId ? `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg` : null)
      );
    }
    return (
      item.thumbnailUrl ??
      (item.videoId ? `https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg` : null)
    );
  };

  const handleThumbError = (item: Lecture) => {
    setFailedThumbIds((prev) => ({
      ...prev,
      [item.id]: prev[item.id] === 'fallback' ? 'failed' : 'fallback',
    }));
  };

  return (
    <AnimatePresence>
      {lecture && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            onClick={handleClose}
            className="fixed inset-0 bg-navy-950/75 backdrop-blur-[1px]"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-gold-500/30 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-200 bg-navy-900 px-6 py-5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                  Lecture {String(lecture.lectureNumber).padStart(2, '0')} · {lecture.category}
                </p>
                <h2
                  id="video-modal-title"
                  className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-white"
                >
                  {lecture.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lecture dialog"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-gold-400 hover:text-gold-400 cursor-pointer"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {lecture.videoId ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-border-200 bg-navy-900">
                  {embedActive ? (
                    <iframe
                      title={lecture.originalTitle}
                      src={`https://www.youtube-nocookie.com/embed/${lecture.videoId}?autoplay=0&rel=0`}
                      className="h-full w-full"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <>
                      {getThumbnailSrc(lecture) && (
                        <img
                          src={getThumbnailSrc(lecture) ?? undefined}
                          alt={lecture.originalTitle}
                          onError={() => handleThumbError(lecture)}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                      <div className="relative z-10 flex h-full flex-col items-center justify-center bg-navy-950/70 p-6 text-center text-white">
                        <p className="max-w-md text-sm text-ivory-100/90">
                          Privacy-enhanced YouTube embed (
                          <code className="text-gold-400">youtube-nocookie.com</code>). Click below
                          to load the video player.
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveEmbedId(lecture.id)}
                          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-400 cursor-pointer"
                        >
                          <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                          <span>Load &amp; Play Lecture</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="rounded-sm border border-gold-500/30 bg-ivory-50 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    External Channel Access
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Individual video embedding will become available once the verified YouTube video
                    ID is configured. You can open the official YouTube channel below.
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-200 pb-4">
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock aria-hidden="true" className="h-4 w-4 text-gold-600" />
                      Duration: <strong className="text-navy-900">{lecture.duration}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar aria-hidden="true" className="h-4 w-4 text-gold-600" />
                      Session: <strong className="text-navy-900">{lecture.examSession}</strong>
                    </span>
                  </div>

                  <a
                    href={watchOnYouTubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-navy-900/20 bg-ivory-50 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-gold-500 hover:bg-white"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-gold-600" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                    YouTube Lecture Title
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy-900">{lecture.originalTitle}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-500">
                    Educational Overview
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {lecture.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
