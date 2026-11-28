import LinkedText from '@/components/ui/LinkedText';
import type { ClubEvent } from '@/types/content';
import UpcomingEventCard from './_parts/UpcomingEventCard';

type UpcomingEventsProps = {
  events: ClubEvent[];
  heading: string;
  /** Sentence shown when nothing is upcoming; {instagram} and {discord} become links. */
  stayTuned: string;
  instagramUrl: string;
  discordUrl: string;
};

/** "Stay tuned on our Instagram and Discord…" with the two names linked. */
function StayTuned({ text, instagramUrl, discordUrl }: { text: string; instagramUrl: string; discordUrl: string }) {
  return (
    <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-7 text-neutral-600 sm:text-lg">
      <LinkedText
        text={text}
        links={{
          instagram: { label: 'Instagram', href: instagramUrl },
          discord: { label: 'Discord', href: discordUrl },
        }}
      />
    </p>
  );
}

/**
 * Upcoming events (soonest first) as big cards with a countdown and buttons. With nothing upcoming
 * it shows the "Stay tuned" line instead, which is what the Webflow page effectively showed.
 */
export default function UpcomingEvents({ events, heading, stayTuned, instagramUrl, discordUrl }: UpcomingEventsProps) {
  if (events.length === 0) {
    return <StayTuned text={stayTuned} instagramUrl={instagramUrl} discordUrl={discordUrl} />;
  }

  return (
    <section aria-labelledby="upcoming-heading" className="mx-auto w-full max-w-5xl px-6 pt-14 sm:px-10">
      <h2 id="upcoming-heading" className="text-center text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        {heading}
      </h2>
      <div className="mt-10 space-y-10">
        {events.map((event, i) => (
          <UpcomingEventCard key={event.slug} event={event} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}
