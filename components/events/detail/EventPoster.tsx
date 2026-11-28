import ImageHolder from '@/components/ui/ImageHolder';

/** The event poster at its own aspect ratio (posters are mostly square, a few tall or wide). */
export default function EventPoster({ src, name }: { src: string; name: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_18px_50px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
      <ImageHolder src={src} alt={`${name} event poster`} width={1200} height={1200} priority className="h-auto w-full" />
    </div>
  );
}
