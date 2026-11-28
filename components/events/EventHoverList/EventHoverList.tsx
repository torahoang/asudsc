'use client';

import { cn } from '@/lib/utils';
import EventRow, { type EventRowData } from './_parts/EventRow';
import FloatingPoster from './_parts/FloatingPoster';
import { useFloatingPoster } from './_parts/useFloatingPoster';

export type EventHoverListItem = EventRowData & {
  posterSrc: string;
};

/**
 * Desktop events list (Webflow "Hover-In / Mouse Animation"): rows of date · name · arrow, each a
 * link to the event page. Hovering or focusing a row shows its poster next to the pointer.
 */
export default function EventHoverList({ events, className }: { events: EventHoverListItem[]; className?: string }) {
  const { activeId, containerRef, posterWrapRef, posterCardRef, activate, moveInRow, moveInContainer, deactivate } =
    useFloatingPoster();

  const activeEvent = activeId ? events.find((e) => e.id === activeId) : undefined;

  return (
    <section
      ref={containerRef}
      aria-label="All events"
      className={cn('relative mx-auto w-full max-w-5xl overflow-visible bg-white px-6 pb-10 sm:px-10 sm:pb-14', className)}
      onMouseMove={(e) => moveInContainer({ x: e.clientX, y: e.clientY })}
    >
      <ul className="mx-auto w-full max-w-6xl">
        {events.map((item) => (
          <li key={item.id}>
            <EventRow
              item={item}
              isActive={activeId === item.id}
              onActivate={(rowEl, pointer) => activate(item.id, rowEl, pointer)}
              onMove={(rowEl, pointer) => moveInRow(item.id, rowEl, pointer)}
              onDeactivate={() => deactivate(item.id)}
            />
          </li>
        ))}
      </ul>

      <FloatingPoster
        wrapRef={posterWrapRef}
        cardRef={posterCardRef}
        poster={activeEvent ? activeEvent.posterSrc : null}
      />
    </section>
  );
}
