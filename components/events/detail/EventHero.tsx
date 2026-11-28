import { formatDateWithWeekday, formatTimeRange } from '@/lib/dates';
import type { ClubEvent } from '@/types/content';
import AttendanceNote from './AttendanceNote';

/** Status pill, event name (the page h1), date and time, location and head count. */
export default function EventHero({ event, upcoming }: { event: ClubEvent; upcoming: boolean }) {
  return (
    <header>
      <span
        className={
          upcoming
            ? 'inline-flex rounded-full bg-google-green/10 px-3 py-1 text-sm font-semibold text-[#1e7e34]'
            : 'inline-flex rounded-full bg-neutral-100 px-3 py-1 text-sm font-semibold text-neutral-600'
        }
      >
        {upcoming ? 'Upcoming' : 'Past event'}
      </span>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">{event.name}</h1>

      <dl className="mt-6 space-y-2 text-base text-neutral-700 sm:text-lg">
        <div className="flex gap-2">
          <dt aria-hidden="true">📅</dt>
          <dd>
            <span className="sr-only">Date: </span>
            {formatDateWithWeekday(event.start)}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt aria-hidden="true">⏰</dt>
          <dd>
            <span className="sr-only">Time: </span>
            {formatTimeRange(event.start, event.end)}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt aria-hidden="true">📍</dt>
          <dd>
            <span className="sr-only">Location: </span>
            {event.location}
          </dd>
        </div>
      </dl>

      <div className="mt-4">
        <AttendanceNote attendance={event.attendance} />
      </div>
    </header>
  );
}
