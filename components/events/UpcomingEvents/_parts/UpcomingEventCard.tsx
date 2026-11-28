import Image from 'next/image';
import Link from 'next/link';
import EventActions from '@/components/events/EventActions';
import Countdown from '@/components/ui/Countdown';
import { formatDateWithWeekday, formatTimeRange } from '@/lib/dates';
import { eventPath } from '@/lib/eventLinks';
import type { ClubEvent } from '@/types/content';

/** An upcoming event: poster, name, date/time/location, countdown and action buttons. */
export default function UpcomingEventCard({ event, priority = false }: { event: ClubEvent; priority?: boolean }) {
  const href = eventPath(event);

  return (
    <article className="overflow-hidden rounded-3xl bg-white text-left shadow-[0_10px_40px_rgba(0,0,0,0.08)] ring-1 ring-black/5 md:grid md:grid-cols-[minmax(0,340px)_1fr]">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-square bg-neutral-200">
        <Image
          src={event.poster}
          alt=""
          fill
          sizes="(min-width: 768px) 340px, 100vw"
          priority={priority}
          className="object-cover"
        />
      </Link>

      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          <Link href={href} className="hover:underline focus:outline-none focus-visible:underline">
            {event.name}
          </Link>
        </h3>

        <ul className="mt-4 space-y-1.5 text-base text-neutral-700">
          <li>
            <span aria-hidden="true">📅</span> {formatDateWithWeekday(event.start)}
          </li>
          <li>
            <span aria-hidden="true">⏰</span> {formatTimeRange(event.start, event.end)}
          </li>
          <li>
            <span aria-hidden="true">📍</span> {event.location}
          </li>
        </ul>

        {event.shortDescription && <p className="mt-4 leading-7 text-neutral-600">{event.shortDescription}</p>}

        <Countdown target={event.start} size="sm" className="mt-6 justify-start" />

        <EventActions event={event} upcoming className="mt-6" />
      </div>
    </article>
  );
}
