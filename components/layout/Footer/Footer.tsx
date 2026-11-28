import Link from 'next/link';
import ImageHolder from '@/components/ui/ImageHolder';
import SocialLinks from '@/components/ui/SocialLinks';
import { site, socialLinks } from '@/content/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-center">
        <Link href="/" aria-label="ASU DSC Home">
          <ImageHolder src={site.logo.src} alt={site.logo.alt} width={60} height={60} className="h-12 w-auto" />
        </Link>
        <SocialLinks socials={socialLinks} className="justify-center pt-0" />
        <p className="text-sm text-neutral-500">
          © {year} {site.footerName}
        </p>
      </div>
    </footer>
  );
}
