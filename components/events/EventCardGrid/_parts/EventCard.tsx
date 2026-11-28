import Image from 'next/image';
import Link from 'next/link';

export type EventCardData = {
  href: string;
  title: string;
  /** Long date, e.g. "November 14, 2026". */
  date: string;
  posterSrc: string;
};

/**
 * Mobile event card (Webflow `.event-card`): poster with a 30% dark overlay and the title in white,
 * then a white strip with the date. 82vw × 60vw under 480px, 300px tall above.
 */
export default function EventCard({ event, priority = false }: { event: EventCardData; priority?: boolean }) {
  return (
    <Link
      href={event.href}
      className="group mx-auto flex h-[60vw] w-[82vw] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] ring-1 ring-black/5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue focus-visible:ring-offset-2 min-[480px]:h-[300px] min-[480px]:w-full min-[480px]:max-w-xl"
    >
      <div className="relative flex-1 bg-neutral-300">
        <Image
          src={event.posterSrc}
          alt=""
          fill
          sizes="82vw"
          priority={priority}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 px-4">
          <h3 className="text-center text-xl font-semibold leading-snug text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.6)] min-[480px]:text-2xl">
            {event.title}
          </h3>
        </div>
      </div>
      <p className="px-4 py-3 text-center text-lg font-bold text-black">{event.date}</p>
    </Link>
  );
}
