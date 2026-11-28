'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';

type NavItemLinkProps = {
  href: string;
  children: ReactNode;
  variant: 'desktop' | 'mobile';
  onClick?: () => void;
  isCurrent?: boolean;
  desktopLinkClass?: string;
  mobileItemClass?: string;
};

/** "/#about-section" → { path: "/", id: "about-section" }; null for links without a #. */
function splitHash(href: string): { path: string; id: string } | null {
  const i = href.indexOf('#');
  if (i < 0 || i === href.length - 1) return null;
  return { path: href.slice(0, i) || '/', id: href.slice(i + 1) };
}

export default function NavItemLink({
  href,
  children,
  variant,
  onClick,
  isCurrent = false,
  desktopLinkClass = '',
  mobileItemClass = '',
}: NavItemLinkProps) {
  const pathname = usePathname();
  const className = variant === 'desktop' ? desktopLinkClass : mobileItemClass;
  const hash = splitHash(href);

  // A section link ("About" → /#about-section) on the page it points to scrolls there smoothly,
  // every time, instead of going through the router (which jumps, and does nothing when the URL
  // already ends in that #). From other pages it is a normal link that lands on the section.
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!hash || hash.path !== pathname) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab / window
    const target = document.getElementById(hash.id);
    if (!target) return;

    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The section's scroll-margin-top keeps its heading clear of the fixed navbar.
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (window.location.hash !== `#${hash.id}`) window.history.pushState(null, '', `#${hash.id}`);
  };

  return (
    <Link href={href} className={className} onClick={handleClick} aria-current={isCurrent ? 'page' : undefined}>
      {children}
    </Link>
  );
}
