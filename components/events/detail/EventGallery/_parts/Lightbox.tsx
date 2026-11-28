'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const buttonClass =
  'flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

/**
 * Full-screen photo viewer on a native <dialog> (focus is trapped and Esc closes it for free).
 * ← / → step through the photos, clicking the dark backdrop closes it.
 */
export default function Lightbox({
  images,
  index,
  title,
  onClose,
  onIndexChange,
}: {
  images: string[];
  /** Open photo, or null when the lightbox is closed. */
  index: number | null;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const count = images.length;
  const step = (delta: number) => {
    if (index === null) return;
    onIndexChange((index + delta + count) % count);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} photos`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 p-0 text-white backdrop:bg-black/60"
    >
      {index !== null && (
        <div className="pointer-events-none flex h-full w-full flex-col">
          <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-3">
            <p className="text-sm text-white/80" aria-live="polite">
              {index + 1} / {count}
            </p>
            <button type="button" onClick={() => dialogRef.current?.close()} className={buttonClass} aria-label="Close">
              ×
            </button>
          </div>

          <div className="relative flex-1">
            <Image
              src={images[index]}
              alt={`${title}, photo ${index + 1} of ${count}`}
              fill
              sizes="100vw"
              className="pointer-events-auto object-contain"
            />
          </div>

          {count > 1 && (
            <div className="pointer-events-auto flex items-center justify-center gap-6 px-4 py-4">
              <button type="button" onClick={() => step(-1)} className={buttonClass} aria-label="Previous photo">
                ‹
              </button>
              <button type="button" onClick={() => step(1)} className={buttonClass} aria-label="Next photo">
                ›
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
