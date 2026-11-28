import { SmartLink } from '@/components/ui/ExternalLink';
import ImageHolder from '@/components/ui/ImageHolder';
import { cn } from '@/lib/utils';
import type { SocialLink } from '@/types/content';

export default function SocialLinks({ socials, className }: { socials: SocialLink[]; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3 pt-4 sm:gap-4 md:gap-6', className)}>
      {socials.map((s) => (
        <SmartLink
          key={s.label}
          href={s.href}
          aria-label={s.label}
          className="group inline-flex items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
        >
          <span className="relative h-9 w-9 opacity-80 transition group-hover:opacity-100 sm:h-10 sm:w-10">
            <ImageHolder
              src={s.iconSrc}
              alt={s.iconAlt}
              width={50}
              height={50}
              className="h-6 w-6 object-contain sm:h-7 sm:w-7 md:h-8 md:w-8"
            />
          </span>
        </SmartLink>
      ))}
    </div>
  );
}
