import Link from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string;
  children: ReactNode;
};

/** True for links that leave the site: http(s), protocol-relative, mailto: and tel:. */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href);
}

/** A plain <a>. Web URLs open in a new tab with rel="noopener noreferrer". */
export default function ExternalLink({ href, children, ...rest }: AnchorProps) {
  const opensNewTab = /^(https?:)?\/\//i.test(href);
  return (
    <a href={href} {...(opensNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}

/** next/link for routes inside the site, ExternalLink for everything else. */
export function SmartLink({ href, children, ...rest }: AnchorProps) {
  if (isExternalHref(href)) {
    return (
      <ExternalLink href={href} {...rest}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
