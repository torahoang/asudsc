import type { ClubEvent } from '@/types/content';
import { spring2026 } from './2026-spring';
import { fall2025 } from './2025-fall';
import { spring2025 } from './2025-spring';

// Every event, newest first. To add an event: drop its poster in
// public/images/, add one object to the right semester file, and (for a new
// semester) import that file here.
//
// Seeded with the 17 events the home coverflow showed. The rest of the 48
// Webflow events arrive with the Phase 1 scrape (plan/07-launch.md §1).

export const events: ClubEvent[] = [...spring2026, ...fall2025, ...spring2025].sort(
  (a, b) => Date.parse(b.start) - Date.parse(a.start),
);
