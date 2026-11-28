'use client';

import Image from 'next/image';
import { useState } from 'react';
import Lightbox from './_parts/Lightbox';

/** "Gallery": a grid of event photos that open in a lightbox. Hidden when there are no photos. */
export default function EventGallery({ images, title }: { images?: string[]; title: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  if (!images || images.length === 0) return null;

  return (
    <section aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        Gallery
      </h2>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue focus-visible:ring-offset-2"
              aria-label={`Open photo ${i + 1} of ${images.length}`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        images={images}
        index={openIndex}
        title={title}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </section>
  );
}
