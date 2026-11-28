import ImageHolder from '@/components/ui/ImageHolder';
import { cn } from '@/lib/utils';

// Google brand colours for the initials fallback. Yellow gets dark text for contrast.
const FALLBACK_COLOURS = [
  'bg-google-blue text-white',
  'bg-google-red text-white',
  'bg-google-yellow text-neutral-900',
  'bg-google-green text-white',
];

/** "Abhirup Vijay Gunakar" → "AG" */
function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** Same name → same colour, so a person's fallback never changes between builds. */
function colourFor(name: string): string {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return FALLBACK_COLOURS[hash % FALLBACK_COLOURS.length];
}

type AvatarProps = {
  name: string;
  /** Photo under /public. Without it the person's initials show on a Google-colour background. */
  src?: string;
  alt: string;
  /** Rendered image size in px (next/image width and height). */
  sizePx: number;
  priority?: boolean;
  /** Text size for the initials, matched to the circle size by the caller. */
  initialsClassName?: string;
};

/** A photo that fills its (round) container, or initials when there is no photo yet. */
export default function Avatar({ name, src, alt, sizePx, priority = false, initialsClassName }: AvatarProps) {
  if (src) {
    return (
      <ImageHolder
        src={src}
        alt={alt}
        width={sizePx}
        height={sizePx}
        priority={priority}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        'flex h-full w-full select-none items-center justify-center font-bold tracking-wide',
        colourFor(name),
        initialsClassName ?? 'text-4xl',
      )}
    >
      {initialsOf(name)}
    </div>
  );
}
