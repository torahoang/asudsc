import type { Metadata } from 'next';
import PageReadyProvider from '@/components/layout/PageReady/PageReadyProvider';
import AdvisorsBlock from '@/components/team/AdvisorsBlock';
import TeamGrid from '@/components/team/TeamGrid';
import { team, teamPage } from '@/content/team';

export const metadata: Metadata = {
  title: teamPage.title,
  description: teamPage.description,
  alternates: { canonical: '/core-team' },
};

export default function CoreTeamPage() {
  const { advisors, members, year } = team;

  return (
    <PageReadyProvider overlay="coreTeam">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h1 className="sr-only">{teamPage.title}</h1>

        <section aria-labelledby="advisors-heading">
          <h2
            id="advisors-heading"
            className="text-center text-4xl font-semibold tracking-tight text-neutral-900"
          >
            {advisors.length === 1 ? teamPage.advisorHeading.one : teamPage.advisorHeading.many}
          </h2>
          <AdvisorsBlock advisors={advisors} className="mt-12" />
        </section>

        <section aria-labelledby="team-heading" className="mt-20 sm:mt-24">
          <h2 id="team-heading" className="text-center text-4xl font-semibold tracking-tight text-neutral-900">
            {teamPage.teamHeadingPrefix} {year}
          </h2>
          <div className="mt-12">
            <TeamGrid members={members} />
          </div>
        </section>
      </div>
    </PageReadyProvider>
  );
}
