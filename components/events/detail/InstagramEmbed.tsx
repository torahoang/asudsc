import ExternalLink from '@/components/ui/ExternalLink';
import { instagramEmbedUrl } from '@/lib/media';

/** "Instagram Post": the post's embed iframe. Hidden without a URL; a link it can't parse shows as a plain link. */
export default function InstagramEmbed({ url, title }: { url?: string; title: string }) {
  if (!url) return null;
  const embed = instagramEmbedUrl(url);

  return (
    <section aria-labelledby="instagram-heading">
      <h2 id="instagram-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        Instagram Post
      </h2>
      {embed ? (
        <div className="mt-6 w-full max-w-[540px] overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
          <iframe
            src={embed}
            title={`${title} on Instagram`}
            loading="lazy"
            scrolling="no"
            className="h-[640px] w-full border-0 sm:h-[720px]"
          />
        </div>
      ) : (
        <p className="mt-4">
          <ExternalLink href={url} className="font-semibold text-google-blue hover:underline">
            View the post on Instagram
          </ExternalLink>
        </p>
      )}
    </section>
  );
}
