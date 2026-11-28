import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import EventActions from '@/components/events/EventActions';
import BackToEvents from '@/components/events/detail/BackToEvents';
import EventDescription from '@/components/events/detail/EventDescription';
import EventGallery from '@/components/events/detail/EventGallery/EventGallery';
import EventHero from '@/components/events/detail/EventHero';
import EventNav from '@/components/events/detail/EventNav';
import EventPoster from '@/components/events/detail/EventPoster';
import InstagramEmbed from '@/components/events/detail/InstagramEmbed';
import YouTubeEmbed from '@/components/events/detail/YouTubeEmbed';
import ImageHolder from '@/components/ui/ImageHolder';
import { site } from '@/content/site';
import { formatLong } from '@/lib/dates';
import { eventPath } from '@/lib/eventLinks';
import { getAllEvents, getEventBySlug, isUpcoming } from '@/lib/events';
import { eventJsonLd, jsonLdScript } from '@/lib/jsonld';

type Props = { params: Promise<{ slug: string }> };

/** One static page per event, at its exact Webflow slug. */
export function generateStaticParams() {
  return getAllEvents().map((event) => ({ slug: event.slug }));
}

/** Any other slug is a 404. */
export const dynamicParams = false;

// Re-render hourly so the Upcoming/Past state and the RSVP/calendar buttons flip without a redeploy.
export const revalidate = 3600;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};

  const description =
    event.shortDescription ?? `${event.name}, ${formatLong(event.start)} at ${event.location}. Hosted by GDG on Campus ASU.`;
  return {
    // Same title format as the Webflow template, so search results keep their titles.
    title: { absolute: `ASU DSC Event: ${event.name}` },
    description,
    alternates: { canonical: eventPath(event) },
    // This replaces the layout's openGraph as a whole, so siteName is repeated here.
    openGraph: {
      siteName: site.name,
      title: event.name,
      description,
      url: eventPath(event),
      images: [{ url: event.poster, alt: `${event.name} event poster` }],
    },
    twitter: { card: 'summary_large_image', title: event.name, description, images: [event.poster] },
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const all = getAllEvents(); // newest first
  const index = all.findIndex((e) => e.slug === slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index < all.length - 1 ? all[index + 1] : undefined;

  const upcoming = isUpcoming(event, new Date());
  // The Webflow "description page image". Several are also gallery photos, shown there instead.
  const detailImage = event.detailImage && !event.gallery?.includes(event.detailImage) ? event.detailImage : undefined;

  return (
    <article className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(eventJsonLd(event)) }} />

      <BackToEvents />

      <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start lg:gap-14">
        <EventPoster src={event.poster} name={event.name} />
        <div className="space-y-8">
          <EventHero event={event} upcoming={upcoming} />
          <EventDescription event={event} />
          <EventActions event={event} upcoming={upcoming} />
        </div>
      </div>

      <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
        {detailImage && (
          <figure className="overflow-hidden rounded-2xl ring-1 ring-black/5">
            <ImageHolder src={detailImage} alt={`${event.name}`} width={1600} height={1000} className="h-auto w-full" />
          </figure>
        )}
        <EventGallery images={event.gallery} title={event.name} />
        <InstagramEmbed url={event.instagramPostUrl} title={event.name} />
        <YouTubeEmbed url={event.recordingUrl} title={event.name} />
        <EventNav older={older} newer={newer} />
      </div>
    </article>
  );
}
