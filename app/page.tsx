import type { Metadata } from 'next';
import HeroHeader from '@/components/home/VideoBanner/HeroHeader';
import GetInvolvedSection from '@/components/home/GetInvolved/GetInvolvedSection';
import AboutClubSection from '@/components/home/About/AboutClubSection';
import EventsCoverflow from '@/components/home/EventsCoverflow/EventsCoverflow';
import CoreTeamSection from '@/components/home/CoreTeam/CoreTeamSection';
import ClubAdvisorsSection from '@/components/home/ClubAdvisors/ClubAdvisorsSection';
import FeaturedEvent from '@/components/home/FeaturedEvent/FeaturedEvent';
import RecruitingBanner from '@/components/recruiting/RecruitingBanner';
import { recruiting } from '@/content/recruiting';
import { formatDeadline, isRecruitingOpen } from '@/lib/recruiting';
import { site, socialLinks } from '@/content/site';
import { about, clubAdvisors, eventsCoverflow, getInvolved, hero } from '@/content/home';
import { team } from '@/content/team';
import { getEventsBySlugs, getFeaturedEvent, getPastEvents } from '@/lib/events';
import { jsonLdScript, organizationJsonLd } from '@/lib/jsonld';
import PageReadyProvider from '@/components/layout/PageReady/PageReadyProvider';

// Title and description come from the layout defaults (content/site.ts).
export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Re-render hourly so events move from upcoming to past without a redeploy.
export const revalidate = 3600;

export default function Home() {
  const now = new Date();
  const pastEvents = eventsCoverflow.slugs.length
    ? getEventsBySlugs(eventsCoverflow.slugs)
    : getPastEvents(now).slice(0, eventsCoverflow.count);

  return (
    <PageReadyProvider overlay="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }} />
      <HeroHeader video={site.heroVideo} headingLines={hero.headingLines} tagline={hero.tagline} />
      {/* Shows only while a featured event is upcoming (content/events: `featured`). */}
      <FeaturedEvent event={getFeaturedEvent(now)} />
      {/* Shows only while officer recruiting is open (content/recruiting.ts). */}
      {isRecruitingOpen(now) && (
        <RecruitingBanner
          heading={recruiting.banner.heading}
          blurb={recruiting.banner.blurb}
          deadline={formatDeadline()}
          cta={recruiting.banner.cta}
          href="/officer-recruiting-roles"
        />
      )}
      <GetInvolvedSection
        heading={getInvolved.heading}
        title={getInvolved.title}
        description={getInvolved.description}
        discordHref={site.discordUrl}
        discordLabel={getInvolved.discordLabel}
        sunDevilCentralHref={site.sunDevilCentralUrl}
        sunDevilCentralLabel={getInvolved.sunDevilCentralLabel}
        socials={socialLinks}
        illustration={getInvolved.illustration}
      />
      <AboutClubSection heading={about.heading} paragraphs={about.paragraphs} cards={about.cards} />
      <EventsCoverflow heading={eventsCoverflow.heading} events={pastEvents} />
      <CoreTeamSection title={`Meet the Core Team of ${team.year}`} members={team.members} />
      <ClubAdvisorsSection
        heading={clubAdvisors.heading}
        advisors={team.advisors}
        viewAll={clubAdvisors.viewAll}
      />
    </PageReadyProvider>
  );
}
