import type { ClubEvent } from '@/types/content';
import { fall2026 } from './2026-fall';
import { spring2026 } from './2026-spring';
import { fall2025 } from './2025-fall';
import { spring2025 } from './2025-spring';
import { fall2024 } from './2024-fall';
import { spring2024 } from './2024-spring';
import { fall2023 } from './2023-fall';
import { spring2023 } from './2023-spring';
import { fall2022 } from './2022-fall';
import { spring2022 } from './2022-spring';

// Every event, newest first. To add an event: put its poster in
// public/images/events/<slug>/poster.png, add one object to the right semester
// file, and (for a new semester) create that file and import it here.

export const events: ClubEvent[] = [
  ...fall2026,
  ...spring2026,
  ...fall2025,
  ...spring2025,
  ...fall2024,
  ...spring2024,
  ...fall2023,
  ...spring2023,
  ...fall2022,
  ...spring2022,
].sort((a, b) => Date.parse(b.start) - Date.parse(a.start));
