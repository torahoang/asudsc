import PersonCard from '@/components/ui/PersonCard';
import type { Alumnus } from '@/types/content';

/** PersonCard with the alumnus's role history: one line per role, years in muted text. */
export default function AlumniCard({ alumnus, priority }: { alumnus: Alumnus; priority?: boolean }) {
  return (
    <PersonCard
      name={alumnus.name}
      imageSrc={alumnus.imageSrc}
      imageAlt={`Portrait of ${alumnus.name}`}
      href={alumnus.href}
      priority={priority}
      className="w-full max-w-[17rem]"
    >
      <ul className="mt-2 space-y-1 text-sm leading-snug text-neutral-700 sm:text-base">
        {alumnus.roles.map((role) => (
          <li key={`${role.title}-${role.years}`}>
            {role.title} <span className="whitespace-nowrap text-neutral-500">({role.years})</span>
          </li>
        ))}
      </ul>
    </PersonCard>
  );
}
