import Image from 'next/image';

interface ImageHolderProps {
  src: string;
  alt: string;
  className?: string;
  width: number;
  height: number;
  /** Preload with high priority: only for images visible on first paint. */
  priority?: boolean;
  /**
   * 'eager' loads right away at normal priority, without a preload. Use it inside moving tracks
   * (the team marquee), where lazy images slide into view but the browser doesn't notice in time.
   */
  loading?: 'lazy' | 'eager';
}

/** Thin wrapper over next/image for files in /public. */
export default function ImageHolder({ src, alt, className, width, height, priority = false, loading }: ImageHolderProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={priority ? undefined : loading}
    />
  );
}
