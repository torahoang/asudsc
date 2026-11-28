import ActionButton from '@/components/ui/ActionButton';
import Countdown from '@/components/ui/Countdown';
import ImageHolder from '@/components/ui/ImageHolder';
import { formatShortDate, formatTimeRange } from '@/lib/dates';
import type { ClubEvent } from '@/types/content';
import EventTags from './_parts/EventTags';

/**
 * Home banner for the next featured event (Webflow `.workshop-announcement`): kicker, headline,
 * banner image, countdown, paragraphs, 📍/📅/⏰ tags and RSVP. Renders nothing without an event,
 * so home looks exactly as before when nothing is featured. The page passes getFeaturedEvent(now).
 */
export default function FeaturedEvent({ event }: { event: ClubEvent | null }) {
  const featured = event?.featured;
  if (!event || !featured) return null;

  return (
    <section aria-labelledby="featured-event-heading" className="w-full bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <p className="text-base font-bold text-neutral-800">{featured.kicker}</p>
        <h2
          id="featured-event-heading"
          className="mt-1 bg-linear-to-r from-google-blue via-google-green to-google-yellow bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl"
        >
          {featured.headline}
        </h2>

        <div className="mx-auto mt-8 w-full max-w-[500px] overflow-hidden rounded-[20px] border-[5px] border-[#e4e0c0cc] shadow-[12px_12px_13px_2px_rgba(110,123,195,0.2)]">
          <ImageHolder
            src={featured.bannerImage}
            alt={`${event.name} banner`}
            width={1000}
            height={1000}
            className="h-auto w-full"
          />
        </div>

        <Countdown target={event.start} className="mt-10" />

        <div className="mx-auto mt-10 max-w-[862px] space-y-4 text-base leading-7 text-neutral-800">
          {featured.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-8">
          <EventTags
            location={event.location}
            date={formatShortDate(event.start)}
            time={featured.timeLabel || formatTimeRange(event.start, event.end)}
          />
        </div>

        {event.rsvpUrl && (
          <div className="mt-10">
            <ActionButton href={event.rsvpUrl}>RSVP</ActionButton>
          </div>
        )}
      </div>
    </section>
  );
}
