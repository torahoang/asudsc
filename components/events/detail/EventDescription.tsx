import type { ClubEvent } from '@/types/content';

/** The description paragraphs, or the short description when there is no long one. Hidden when both are empty. */
export default function EventDescription({ event }: { event: ClubEvent }) {
  const paragraphs = event.description?.length
    ? event.description
    : event.shortDescription
      ? [event.shortDescription]
      : [];
  if (paragraphs.length === 0) return null;

  return (
    <div className="space-y-4 text-base leading-7 text-neutral-700 sm:text-lg sm:leading-8">
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}
