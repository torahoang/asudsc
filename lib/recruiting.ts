import { recruiting } from '@/content/recruiting';
import { formatDateLong, formatTime } from '@/lib/dates';

/** Recruiting is open while the switch is on and the deadline (if any) hasn't passed. */
export function isRecruitingOpen(now: Date): boolean {
  if (!recruiting.isOpen) return false;
  return !recruiting.deadline || Date.parse(recruiting.deadline) >= now.getTime();
}

/** "March 21, 2027 at 11:59 PM", or null without a deadline. */
export function formatDeadline(): string | null {
  return recruiting.deadline ? `${formatDateLong(recruiting.deadline)} at ${formatTime(recruiting.deadline)}` : null;
}
