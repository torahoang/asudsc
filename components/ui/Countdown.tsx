'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';

const UNITS = [
  { label: 'Days', seconds: 86400 },
  { label: 'Hours', seconds: 3600 },
  { label: 'Minutes', seconds: 60 },
  { label: 'Seconds', seconds: 1 },
] as const;

/** Seconds left → ["03", "14", "05", "09"] (days, hours, minutes, seconds), or "--" when unknown. */
function splitSeconds(total: number | null): string[] {
  if (total === null) return UNITS.map(() => '--');
  let rest = Math.max(0, total);
  return UNITS.map((unit) => {
    const value = Math.floor(rest / unit.seconds);
    rest -= value * unit.seconds;
    return String(value).padStart(2, '0');
  });
}

type CountdownProps = {
  /** ISO date-time to count down to. */
  target: string;
  size?: 'md' | 'sm';
  className?: string;
};

/**
 * Days / Hours / Minutes / Seconds boxes counting down to `target`. The server and the first
 * client render show "--" (no hydration mismatch), then it ticks every second and stops at 0.
 */
export default function Countdown({ target, size = 'md', className }: CountdownProps) {
  const targetMs = Date.parse(target);

  const subscribe = useCallback(
    (onTick: () => void) => {
      if (Date.now() >= targetMs) return () => {};
      const id = window.setInterval(() => {
        onTick();
        if (Date.now() >= targetMs) window.clearInterval(id);
      }, 1000);
      return () => window.clearInterval(id);
    },
    [targetMs],
  );
  // Whole seconds, so the snapshot only changes once per second. null on the server.
  const nowSeconds = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );

  const values = splitSeconds(nowSeconds === null ? null : Math.floor(targetMs / 1000) - nowSeconds);

  return (
    <div role="timer" className={cn('flex justify-center gap-3 sm:gap-4', className)}>
      {UNITS.map((unit, i) => (
        <div
          key={unit.label}
          className={cn(
            'flex flex-col items-center rounded-2xl bg-neutral-100 ring-1 ring-black/5',
            size === 'md' ? 'w-[4.5rem] py-3 sm:w-24 sm:py-4' : 'w-16 py-2',
          )}
        >
          <span
            className={cn(
              'font-bold tabular-nums text-neutral-900',
              size === 'md' ? 'text-2xl sm:text-4xl' : 'text-xl',
            )}
          >
            {values[i]}
          </span>
          <span className={cn('mt-1 text-neutral-600', size === 'md' ? 'text-xs sm:text-sm' : 'text-[11px]')}>
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
