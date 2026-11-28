import HeroHeader from '@/components/home/VideoBanner/HeroHeader';
import GetInvolvedSection from '@/components/home/GetInvolved/GetInvolvedSection';
import AboutClubSection from '@/components/home/About/AboutClubSection';
import EventsCoverflow from '@/components/home/EventsCoverflow/EventsCoverflow';
import CoreTeamSection from '@/components/home/CoreTeam/CoreTeamSection';
import ClubAdvisorsSection from '@/components/home/ClubAdvisors/ClubAdvisorsSection';
import { site, socialLinks } from '@/content/site';
import { about, clubAdvisors, eventsCoverflow, getInvolved, hero } from '@/content/home';
import { team } from '@/content/team';
import { getPastEvents } from '@/lib/events';
import { jsonLdScript, organizationJsonLd } from '@/lib/jsonld';

// Re-render hourly so events move from upcoming to past without a redeploy.
export const revalidate = 3600;

export default function Home() {
  const pastEvents = getPastEvents(new Date()).slice(0, eventsCoverflow.count);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }} />
      <HeroHeader video={site.heroVideo} headingLines={hero.headingLines} tagline={hero.tagline} />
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
      <ClubAdvisorsSection heading={clubAdvisors.heading} advisors={team.advisors} />
    </>
  );
}
