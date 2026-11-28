'use client';

import Link from 'next/link';
import ImageHolder from '@/components/ui/ImageHolder';
import { site } from '@/content/site';

type NavbarLogoProps = {
  href?: string;
  className?: string;
};

export default function NavbarLogo({ href = '/', className = '' }: NavbarLogoProps) {
  return (
    <Link href={href} aria-label="ASU DSC Home" className={`flex items-center ${className}`}>
      <ImageHolder
        src={site.logo.src}
        alt={site.logo.alt}
        width={60}
        height={60}
        className="h-14 sm:h-16 md:h-18 w-auto"
        priority
      />
    </Link>
  );
}
