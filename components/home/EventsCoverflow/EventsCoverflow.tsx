// Coverflow courtesy of https://github.com/ashishgogula/coverflow.git
import React from "react";
import { CoverFlow, type CoverFlowItem } from "./_parts/CoverFlow";
import { formatEventDate } from "@/lib/dates";
import type { ClubEvent } from "@/types/content";

type EventsCoverflowProps = {
  heading: string;
  /** Events to show, in display order (newest first). */
  events: ClubEvent[];
};

export default function EventsCoverflow({ heading, events }: EventsCoverflowProps) {
  const items: CoverFlowItem[] = events.map((event) => ({
    id: event.slug,
    image: event.poster,
    title: formatEventDate(event.start),
    href: `/events/${event.slug}`,
  }));

  return (
    <div className="w-full">
      <h2 className="mb-3 text-center text-4xl font-semibold">
        {heading}
      </h2>

      <div className="h-[400px] w-full border-b border-border/40">
        <CoverFlow
          items={items}
          itemWidth={250}
          itemHeight={250}
          initialIndex={0}
          enableScroll={true}
          centerGap={180}
          stackSpacing={60}
          enableReflection={true}
        />
      </div>
    </div>
  );
}
