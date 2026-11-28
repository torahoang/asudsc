import Image from 'next/image';

interface ImageHolderProps {
  src: string;
  alt: string;
  className?: string;
  width: number;
  height: number;
  priority?: boolean;
}

/** Thin wrapper over next/image for files in /public. */
export default function ImageHolder({ src, alt, className, width, height, priority = false }: ImageHolderProps) {
  return <Image src={src} alt={alt} width={width} height={height} className={className} priority={priority} />;
}
