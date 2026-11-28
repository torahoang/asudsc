import Link from 'next/link';

/** "← All events" link back to /events. */
export default function BackToEvents() {
  return (
    <Link
      href="/events"
      className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-neutral-600 transition hover:text-neutral-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue focus-visible:ring-offset-2"
    >
      <span aria-hidden="true">←</span> All events
    </Link>
  );
}
