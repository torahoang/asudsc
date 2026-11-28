import Link from 'next/link';
import { formatEventDate } from '@/lib/dates';
import { eventPath } from '@/lib/eventLinks';
import type { ClubEvent } from '@/types/content';

function NavCard({ event, direction }: { event: ClubEvent; direction: 'older' | 'newer' }) {
  const older = direction === 'older';
  return (
    <Link
      href={eventPath(event)}
      className={`group flex flex-col rounded-2xl p-5 ring-1 ring-neutral-200 transition hover:bg-neutral-50 hover:ring-neutral-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue ${
        older ? 'items-start text-left' : 'items-end text-right sm:col-start-2'
      }`}
    >
      <span className="text-sm font-semibold text-neutral-500">
        {older ? '← Previous event' : 'Next event →'}
      </span>
      <span className="mt-1 text-lg font-semibold text-neutral-900 group-hover:underline">{event.name}</span>
      <span className="mt-0.5 text-sm text-neutral-500">{formatEventDate(event.start)}</span>
    </Link>
  );
}

/** Previous (older) and next (newer) event links at the bottom of an event page. */
export default function EventNav({ older, newer }: { older?: ClubEvent; newer?: ClubEvent }) {
  if (!older && !newer) return null;
  return (
    <nav aria-label="More events" className="grid gap-4 sm:grid-cols-2">
      {older && <NavCard event={older} direction="older" />}
      {newer && <NavCard event={newer} direction="newer" />}
    </nav>
  );
}
