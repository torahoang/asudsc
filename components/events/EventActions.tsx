import ActionButton from '@/components/ui/ActionButton';
import { directionsUrl, googleCalendarUrl, hasPhysicalLocation } from '@/lib/eventLinks';
import { cn } from '@/lib/utils';
import type { ClubEvent } from '@/types/content';

/**
 * Buttons for an event, shared by the /events upcoming card and the event page. Each one hides
 * itself when it has nothing to link to. RSVP and Add to Calendar only show for upcoming events.
 */
export default function EventActions({
  event,
  upcoming,
  className,
}: {
  event: ClubEvent;
  upcoming: boolean;
  className?: string;
}) {
  const actions = [
    upcoming && event.rsvpUrl && { label: 'RSVP for this event', href: event.rsvpUrl, variant: 'primary' as const },
    upcoming && { label: 'Add to Calendar', href: googleCalendarUrl(event), variant: 'outline' as const },
    hasPhysicalLocation(event.location) && {
      label: upcoming ? 'Navigate to Venue' : 'Directions',
      href: directionsUrl(event.location),
      variant: 'outline' as const,
    },
    event.githubUrl && { label: 'GitHub', href: event.githubUrl, variant: 'outline' as const },
    event.slidesUrl && { label: 'Slides', href: event.slidesUrl, variant: 'outline' as const },
    event.assetsUrl && { label: 'Download assets for this event', href: event.assetsUrl, variant: 'outline' as const },
  ].filter((a): a is { label: string; href: string; variant: 'primary' | 'outline' } => Boolean(a));

  if (actions.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {actions.map((action) => (
        <ActionButton key={action.label} href={action.href} variant={action.variant}>
          {action.label}
        </ActionButton>
      ))}
    </div>
  );
}
