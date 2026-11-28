import ActionButton from '@/components/ui/ActionButton';
import AdvisorsBlock from '@/components/team/AdvisorsBlock';
import type { Advisor } from '@/types/content';

export default function ClubAdvisorsSection({
  advisors,
  heading,
  viewAll,
  className = '',
}: {
  advisors: Advisor[];
  heading: string;
  /** Optional button below the advisors, e.g. "View all members" → /core-team. */
  viewAll?: { label: string; href: string };
  className?: string;
}) {
  return (
    <section className={`w-full ${className}`}>
      {/* Container encapsulating the whole thing */}
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-center text-4xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          {heading}
        </h2>

        {/* Bottom of the home page: no preload, so it doesn't compete with the hero. */}
        <AdvisorsBlock advisors={advisors} className="mt-14" priority={false} />

        {viewAll && (
          <div className="mt-14 flex justify-center">
            <ActionButton href={viewAll.href} variant="secondary">
              {viewAll.label}
            </ActionButton>
          </div>
        )}
      </div>
    </section>
  );
}
