import type { Alumnus } from '@/types/content';
import AlumniCard from './AlumniCard';

/** All alumni in content/alumni.ts order: 2 columns on phones, 3 from tablets up, last row centred. */
export default function AlumniGrid({ alumni }: { alumni: Alumnus[] }) {
  return (
    <ul className="-mx-2 flex flex-wrap justify-center gap-y-12 sm:-mx-4 lg:gap-y-16">
      {alumni.map((alumnus, i) => (
        <li key={alumnus.name} className="flex w-1/2 justify-center px-2 sm:px-4 md:w-1/3">
          <AlumniCard alumnus={alumnus} priority={i < 3} />
        </li>
      ))}
    </ul>
  );
}
