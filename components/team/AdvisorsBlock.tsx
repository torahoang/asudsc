import PersonCard from '@/components/ui/PersonCard';
import { cn } from '@/lib/utils';
import type { Advisor } from '@/types/content';

/**
 * The club advisor card(s), stacked and centred. Used on home and on /core-team.
 * priority preloads the photo: right at the top of /core-team, wasted at the bottom of home.
 */
export default function AdvisorsBlock({
  advisors,
  className,
  priority = true,
}: {
  advisors: Advisor[];
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-12', className)}>
      {advisors.map((advisor) => (
        <PersonCard
          key={advisor.name}
          name={advisor.name}
          subtitle={advisor.title}
          imageSrc={advisor.imageSrc}
          imageAlt={advisor.imageAlt}
          size="lg"
          priority={priority}
        />
      ))}
    </div>
  );
}
