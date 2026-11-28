'use client';

import type { Ref } from 'react';
import ImageHolder from '@/components/ui/ImageHolder';

/**
 * The poster card that floats next to the pointer on the desktop events list. Position, tilt and
 * arc are written to `wrapRef` / `cardRef` by useFloatingPoster; this only handles show/hide.
 */
export default function FloatingPoster({
  wrapRef,
  cardRef,
  poster,
}: {
  wrapRef: Ref<HTMLDivElement>;
  cardRef: Ref<HTMLDivElement>;
  /** Poster image path, or null when no row is active. Decorative: the row text is the link name. */
  poster: string | null;
}) {
  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={[
        'pointer-events-none absolute left-0 top-0 z-20',
        'transition-opacity duration-200',
        poster ? 'opacity-100' : 'opacity-0',
      ].join(' ')}
      style={{ transform: 'translate3d(0px, 0px, 0)' }}
    >
      <div
        ref={cardRef}
        className={[
          'relative -translate-y-1/2 translate-x-6',
          'h-40 w-40 sm:h-48 sm:w-48',
          'rounded-2xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.22)] ring-1 ring-neutral-200',
          'overflow-hidden',
          // Only the scale transitions; tilt and arc are set inline every frame.
          'transition-transform duration-200',
          poster ? 'scale-100' : 'scale-95',
        ].join(' ')}
        style={{
          transform: 'translate3d(0px, 0px, 0) translate3d(0px, 0px, 0) rotateZ(0deg)',
          willChange: 'transform',
        }}
      >
        {poster ? (
          <ImageHolder src={poster} alt="" width={512} height={512} className="h-full w-full object-cover" />
        ) : null}
      </div>
    </div>
  );
}
