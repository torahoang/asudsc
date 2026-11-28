import type { Metadata } from 'next';
import RolesList from '@/components/recruiting/RolesList';
import ActionButton from '@/components/ui/ActionButton';
import LinkedText from '@/components/ui/LinkedText';
import { recruiting } from '@/content/recruiting';
import { site, socials } from '@/content/site';
import { formatDeadline, isRecruitingOpen } from '@/lib/recruiting';

// Re-render hourly so the page closes itself once the deadline passes.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const deadline = formatDeadline();
  const description = isRecruitingOpen(new Date())
    ? `We're looking for new officers to grow our team!${deadline ? ` Apply by ${deadline}.` : ''}`
    : 'Officer roles at Google Developer Group on Campus at Arizona State University. Applications are currently closed.';
  return {
    title: 'Officer Recruiting – Open Roles',
    description,
    alternates: { canonical: '/officer-recruiting-roles' },
  };
}

export default function OfficerRecruitingPage() {
  const open = isRecruitingOpen(new Date());
  const deadline = formatDeadline();
  const roles = recruiting.roles.filter((role) => role.open);

  return (
    <div className="bg-neutral-50">
      {/* Blue title band, as on the Webflow page. */}
      <header className="bg-brand-primary px-6 py-14 text-center sm:py-16">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{recruiting.title}</h1>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <p className="text-center text-base leading-7 text-neutral-700 sm:text-lg sm:leading-8">{recruiting.intro}</p>

        <div className="mt-8 text-center">
          {open ? (
            <>
              {deadline && <p className="mb-6 font-semibold text-neutral-900">Apply by {deadline}.</p>}
              <ActionButton href={recruiting.applyUrl}>Apply Here</ActionButton>
            </>
          ) : (
            <p className="mx-auto max-w-xl rounded-2xl bg-white px-6 py-4 text-base leading-7 text-neutral-700 ring-1 ring-black/5">
              <LinkedText
                text={recruiting.closedMessage}
                links={{
                  instagram: { label: 'Instagram', href: socials.instagram },
                  discord: { label: 'Discord', href: site.discordUrl },
                }}
              />
            </p>
          )}
        </div>

        {roles.length > 0 && (
          <section aria-labelledby="roles-heading" className="mt-14">
            <h2 id="roles-heading" className="sr-only">
              Roles
            </h2>
            <RolesList roles={roles} />
          </section>
        )}
      </div>
    </div>
  );
}
