import ActionButton from '@/components/ui/ActionButton';

/**
 * Home banner while officer recruiting is open (Webflow `.core-team-hiring`, hidden on live):
 * heading, blurb, "Apply by …" and Apply Here → /officer-recruiting-roles. The page decides
 * whether to render it (isRecruitingOpen), so this only lays it out.
 */
export default function RecruitingBanner({
  heading,
  blurb,
  deadline,
  cta,
  href,
}: {
  heading: string;
  blurb: string;
  /** Pre-formatted deadline, e.g. "March 21, 2027 at 11:59 PM". */
  deadline: string | null;
  cta: string;
  href: string;
}) {
  return (
    <section aria-labelledby="recruiting-banner-heading" className="w-full bg-white px-6 pt-16">
      <div className="mx-auto max-w-4xl rounded-3xl bg-linear-to-br from-google-blue/10 via-white to-google-green/10 px-6 py-12 text-center ring-1 ring-black/5 sm:px-12">
        <h2 id="recruiting-banner-heading" className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-neutral-700 sm:text-lg">{blurb}</p>
        {deadline && (
          <p className="mt-4 text-base font-semibold text-neutral-900">Apply by {deadline}.</p>
        )}
        <div className="mt-8">
          <ActionButton href={href}>{cta}</ActionButton>
        </div>
      </div>
    </section>
  );
}
