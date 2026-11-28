'use client';

import Link from 'next/link';
import { useRef } from 'react';
import ImageHolder from '@/components/ui/ImageHolder';

type Point = { x: number; y: number };

export type EventRowData = {
  id: string;
  href: string;
  date: string;
  title: string;
};

/** One row of the desktop events list: date · name · arrow, then a divider. The whole row is a link. */
export default function EventRow({
  item,
  isActive,
  onActivate,
  onMove,
  onDeactivate,
}: {
  item: EventRowData;
  isActive: boolean;
  /** Pointer entered (with its position) or keyboard focus arrived (no position). */
  onActivate: (rowEl: HTMLElement, pointer?: Point) => void;
  onMove: (rowEl: HTMLElement, pointer: Point) => void;
  onDeactivate: () => void;
}) {
  const rowRef = useRef<HTMLAnchorElement | null>(null);
  const shift = isActive ? 'translate-x-2' : 'translate-x-0';

  return (
    <Link
      ref={rowRef}
      href={item.href}
      className="group relative block select-none rounded-sm py-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue focus-visible:ring-offset-4 sm:py-8"
      onMouseEnter={(e) => rowRef.current && onActivate(rowRef.current, { x: e.clientX, y: e.clientY })}
      onMouseMove={(e) => rowRef.current && onMove(rowRef.current, { x: e.clientX, y: e.clientY })}
      onMouseLeave={onDeactivate}
      onFocus={() => rowRef.current && onActivate(rowRef.current)}
      onBlur={onDeactivate}
    >
      {/* 3 columns on sm+: date | title | arrow */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[220px_1fr_40px] sm:items-center sm:gap-10">
        <div
          className={`text-lg font-semibold text-neutral-900 transition-transform duration-200 ease-out sm:text-xl ${shift}`}
        >
          {item.date}
        </div>

        <div
          className={`text-2xl font-semibold tracking-tight text-neutral-900 transition-transform duration-200 ease-out sm:text-3xl ${shift}`}
        >
          {item.title}
        </div>

        <div
          className={`hidden items-center justify-end transition-transform duration-200 ease-out sm:flex ${
            isActive ? 'translate-x-1' : 'translate-x-0'
          }`}
        >
          <ImageHolder src="/images/arrow_right.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
        </div>
      </div>

      {/* Divider (shifts left on hover) */}
      <div className="mt-5 sm:mt-6">
        <div
          className={`h-px w-full bg-neutral-900/80 will-change-transform transition-transform duration-200 ease-out ${
            isActive ? '-translate-x-2' : 'translate-x-0'
          }`}
        />
      </div>
    </Link>
  );
}
