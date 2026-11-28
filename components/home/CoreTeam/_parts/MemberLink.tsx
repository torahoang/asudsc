import ExternalLink from '@/components/ui/ExternalLink';

/**
 * Wraps a marquee card in a link to the member's LinkedIn or portfolio when
 * they have one. Copies in the aria-hidden duplicate pass are taken out of the
 * tab order so keyboard users only meet each link once.
 */
export default function MemberLink({
  href,
  duplicate = false,
  children,
}: {
  href?: string;
  duplicate?: boolean;
  children: React.ReactNode;
}) {
  if (!href) return <>{children}</>;

  return (
    <ExternalLink
      href={href}
      tabIndex={duplicate ? -1 : undefined}
      className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
    >
      {children}
    </ExternalLink>
  );
}
