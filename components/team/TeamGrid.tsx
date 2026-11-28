import PersonCard from '@/components/ui/PersonCard';
import type { TeamMember } from '@/types/content';

/**
 * The full core team, in content/team.ts order: 2 columns on phones, 3 on tablets, 4 on desktop.
 * Flex-wrap instead of grid so a short last row is centred.
 */
export default function TeamGrid({ members }: { members: TeamMember[] }) {
  return (
    <ul className="-mx-2 flex flex-wrap justify-center gap-y-10 sm:-mx-4 lg:gap-y-14">
      {members.map((member, i) => (
        <li key={member.name} className="flex w-1/2 justify-center px-2 sm:px-4 md:w-1/3 lg:w-1/4">
          <PersonCard
            name={member.name}
            subtitle={member.role}
            imageSrc={member.imageSrc}
            imageAlt={member.imageAlt}
            href={member.href}
            priority={i < 4}
            className="w-full max-w-[16rem]"
          />
        </li>
      ))}
    </ul>
  );
}
