import ActionButton from '@/components/ui/ActionButton';
import { youtubeEmbedUrl, youtubeId } from '@/lib/media';

/**
 * "Video Recording": a lazy 16:9 YouTube embed (youtube-nocookie, no Embedly) plus a
 * "Watch Recording" button. Hidden without a URL. A non-YouTube URL gets just the button.
 */
export default function YouTubeEmbed({ url, title }: { url?: string; title: string }) {
  if (!url) return null;
  const id = youtubeId(url);

  return (
    <section aria-labelledby="recording-heading">
      <h2 id="recording-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        Video Recording
      </h2>
      {id && (
        <div className="relative mt-6 aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-sm ring-1 ring-black/5">
          <iframe
            src={youtubeEmbedUrl(id)}
            title={`${title} recording`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      )}
      <div className="mt-6">
        <ActionButton href={url}>Watch Recording</ActionButton>
      </div>
    </section>
  );
}
