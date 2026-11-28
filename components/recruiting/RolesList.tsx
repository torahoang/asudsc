import type { RecruitingRole } from '@/types/content';

/** One card per open officer role: title, one-line summary, bullets. */
export default function RolesList({ roles }: { roles: RecruitingRole[] }) {
  if (roles.length === 0) return null;

  return (
    <ul className="space-y-6">
      {roles.map((role) => (
        <li key={role.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
          <h3 className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">{role.title}</h3>
          <p className="mt-2 text-base leading-7 text-neutral-700">{role.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-neutral-600 marker:text-google-blue">
            {role.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
