import type { Metadata } from 'next';
import EventCardGrid from '@/components/events/EventCardGrid/EventCardGrid';
import EventHoverList from '@/components/events/EventHoverList/EventHoverList';
import EventsHeader from '@/components/events/EventsHeader';
import UpcomingEvents from '@/components/events/UpcomingEvents/UpcomingEvents';
import PageReadyProvider from '@/components/layout/PageReady/PageReadyProvider';
import { eventsPage } from '@/content/events-page';
import { site, socials } from '@/content/site';
import { formatDateLong, formatEventDate } from '@/lib/dates';
import { eventPath } from '@/lib/eventLinks';
import { getPastEvents, getUpcomingEvents } from '@/lib/events';

export const metadata: Metadata = {
  title: eventsPage.metaTitle,
  description: eventsPage.description,
  alternates: { canonical: '/events' },
};

// Re-render hourly so events move from upcoming to past without a redeploy.
export const revalidate = 3600;

export default function EventsPage() {
  const now = new Date();
  const upcoming = getUpcomingEvents(now);
  const past = getPastEvents(now);

  return (
    <PageReadyProvider overlay="events">
      <div className="bg-white">
        <EventsHeader heading={eventsPage.heading} />

        <UpcomingEvents
          events={upcoming}
          heading={eventsPage.upcomingHeading}
          stayTuned={eventsPage.stayTuned}
          instagramUrl={socials.instagram}
          discordUrl={site.discordUrl}
        />

        {upcoming.length > 0 && (
          <h2 className="mx-auto mt-20 max-w-5xl px-6 text-center text-3xl font-semibold tracking-tight text-neutral-900 sm:px-10 sm:text-4xl">
            {eventsPage.pastHeading}
          </h2>
        )}

        <div className="mt-10 sm:mt-14">
          {/* ≥ 768px: hover list with the floating poster. */}
          <EventHoverList
            className="hidden md:block"
            events={past.map((event) => ({
              id: event.slug,
              href: eventPath(event),
              date: formatEventDate(event.start),
              title: event.name,
              posterSrc: event.poster,
            }))}
          />
          {/* < 768px: poster cards. */}
          <EventCardGrid
            className="md:hidden"
            events={past.map((event) => ({
              href: eventPath(event),
              title: event.name,
              date: formatDateLong(event.start),
              posterSrc: event.poster,
            }))}
          />
        </div>
      </div>
    </PageReadyProvider>
  );
}
