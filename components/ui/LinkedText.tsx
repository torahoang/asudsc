import ExternalLink from '@/components/ui/ExternalLink';

const defaultLinkClass = 'font-semibold text-google-blue underline-offset-2 hover:underline';

/**
 * A sentence from content/ with {key} placeholders turned into links, e.g.
 * "Follow us on {instagram} and {discord}" + { instagram: { label: 'Instagram', href } }.
 * Unknown placeholders are left as written.
 */
export default function LinkedText({
  text,
  links,
  linkClassName = defaultLinkClass,
}: {
  text: string;
  links: Record<string, { label: string; href: string }>;
  linkClassName?: string;
}) {
  return (
    <>
      {text.split(/(\{\w+\})/).map((part, i) => {
        const link = part.startsWith('{') && part.endsWith('}') ? links[part.slice(1, -1)] : undefined;
        if (!link) return part;
        return (
          <ExternalLink key={i} href={link.href} className={linkClassName}>
            {link.label}
          </ExternalLink>
        );
      })}
    </>
  );
}
