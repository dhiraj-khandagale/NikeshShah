import { useState } from 'react';
import { Award } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ProfileImageProps {
  src: string | null;
  alt: string;
  className?: string;
  showCredentialFallback?: boolean;
  priority?: boolean;
}

/**
 * Displays the authentic client portrait with restrained editorial gold-accent framing.
 * Uses a square portrait frame (`aspect-square` + `object-cover object-top`) to preserve
 * the client's full head, shoulders, and natural framing without awkward cropping.
 * Falls back cleanly if the image fails to load.
 */
export function ProfileImage({
  src,
  alt,
  className,
  showCredentialFallback = true,
  priority = true,
}: ProfileImageProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <figure
        className={cn('relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none', className)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full rounded-sm border border-gold-500/45 sm:-right-3.5 sm:-bottom-3.5"
        />
        <div className="relative aspect-square overflow-hidden rounded-sm border border-gold-500/50 bg-navy-800 shadow-lg">
          <img
            src={src}
            alt={alt}
            width={900}
            height={900}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, 100vw"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-500/80 via-gold-400 to-gold-500/80"
          />
        </div>
      </figure>
    );
  }

  if (!showCredentialFallback) {
    return null;
  }

  return (
    <div
      className={cn(
        'rounded-sm border border-gold-500/30 bg-navy-800/70 p-6 sm:p-8 text-ivory-50',
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold-500/40 bg-navy-900 text-gold-400">
          <Award aria-hidden="true" className="h-5 w-5" />
        </div>
        <div>
          <p className="font-serif text-lg font-semibold text-white">CA. Nikesh Shah</p>
          <p className="text-xs uppercase tracking-[0.16em] text-gold-400">Chartered Accountant</p>
        </div>
      </div>
      <dl className="mt-5 space-y-4 text-sm">
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-ivory-100/60">Location</dt>
          <dd className="mt-0.5 font-medium text-white">Pune District, Maharashtra, India</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-ivory-100/60">
            Professional Qualification
          </dt>
          <dd className="mt-0.5 font-medium text-white">
            The Institute of Chartered Accountants of India (ICAI)
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.14em] text-ivory-100/60">
            Academic Background
          </dt>
          <dd className="mt-0.5 font-medium text-white">
            B.Com (Entrepreneurship), Symbiosis College of Arts &amp; Commerce, Pune
          </dd>
        </div>
      </dl>
    </div>
  );
}
