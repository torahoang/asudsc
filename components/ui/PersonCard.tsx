import Avatar from '@/components/ui/Avatar';
import ExternalLink from '@/components/ui/ExternalLink';
import ImageHolder from '@/components/ui/ImageHolder';
import { cn } from '@/lib/utils';

type PersonCardProps = {
  name: string;
  /** Role or title under the name. */
  subtitle?: React.ReactNode;
  /** Photo under /public. Without one, the person's initials show instead (see Avatar). */
  imageSrc?: string;
  imageAlt: string;
  /** LinkedIn or portfolio. With it the whole card is one link that opens in a new tab. */
  href?: string;
  /** lg = advisor (home + /core-team), sm = team grid. */
  size?: 'sm' | 'lg';
  priority?: boolean;
  /** Extra content under the subtitle (e.g. alumni role history). */
  children?: React.ReactNode;
  className?: string;
};

const sizes = {
  lg: {
    circle: 'h-35 w-35 sm:h-56 sm:w-56',
    imagePx: 250,
    initials: 'text-5xl sm:text-7xl',
    name: 'mt-8 text-2xl tracking-tight text-neutral-900 sm:text-xl',
    subtitle: 'mt-2 text-base text-neutral-600 sm:text-lg',
  },
  sm: {
    circle: 'h-32 w-32 sm:h-44 sm:w-44 lg:h-48 lg:w-48',
    imagePx: 400,
    initials: 'text-4xl sm:text-5xl',
    name: 'mt-5 text-lg tracking-tight text-neutral-900 sm:text-xl',
    subtitle: 'mt-1.5 text-sm leading-snug text-neutral-600 sm:text-base',
  },
} as const;

/** Small round badge on the photo of a linked card: LinkedIn logo, or an arrow for other sites. */
function LinkBadge({ href }: { href: string }) {
  const isLinkedIn = /linkedin\.com/i.test(href);
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/10 transition group-hover:scale-110 sm:bottom-2 sm:right-2 sm:h-9 sm:w-9"
    >
      {isLinkedIn ? (
        <ImageHolder src="/images/linkedin.png" alt="" width={50} height={50} className="h-5 w-5 object-contain" />
      ) : (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-neutral-800">
          <path d="M7 13 13 7M8 7h5v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/**
 * Round photo, name and subtitle. Used for the club advisor (home + /core-team), the /core-team
 * grid and /alumni. With `href` the whole card is one external link with a hover lift and a badge.
 */
export default function PersonCard({
  name,
  subtitle,
  imageSrc,
  imageAlt,
  href,
  size = 'sm',
  priority = false,
  children,
  className,
}: PersonCardProps) {
  const s = sizes[size];

  const body = (
    <>
      <div className="relative">
        <div
          className={cn(
            'overflow-hidden rounded-full border-2 border-neutral-500/70 transition',
            href && 'group-hover:border-google-blue group-focus-visible:border-google-blue',
            s.circle,
          )}
        >
          <Avatar
            name={name}
            src={imageSrc}
            alt={imageAlt}
            sizePx={s.imagePx}
            priority={priority}
            initialsClassName={s.initials}
          />
        </div>
        {href && <LinkBadge href={href} />}
      </div>

      <h3 className={cn('font-semibold', s.name)}>{name}</h3>
      {subtitle && <p className={s.subtitle}>{subtitle}</p>}
      {children}
    </>
  );

  const base = 'flex flex-col items-center text-center';

  if (!href) return <div className={cn(base, className)}>{body}</div>;

  return (
    <ExternalLink
      href={href}
      className={cn(
        base,
        'group rounded-2xl p-2 transition duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue focus-visible:ring-offset-4 motion-reduce:hover:translate-y-0',
        className,
      )}
    >
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </ExternalLink>
  );
}
