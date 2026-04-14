import { format, differenceInCalendarDays, parseISO } from 'date-fns';

/**
 * Determine if the streak should continue, increment, or reset
 * based on the last log date.
 */
export function evaluateStreak(
  lastLogDate: string | null,
  currentStreak: number
): { newStreak: number; streakBroken: boolean; isNewDay: boolean } {
  const today = format(new Date(), 'yyyy-MM-dd');

  if (!lastLogDate) {
    return { newStreak: 1, streakBroken: false, isNewDay: true };
  }

  const daysDiff = differenceInCalendarDays(new Date(), parseISO(lastLogDate));

  if (daysDiff === 0) {
    // Already logged today
    return { newStreak: currentStreak, streakBroken: false, isNewDay: false };
  }

  if (daysDiff === 1) {
    // Consecutive day — streak continues
    return { newStreak: currentStreak + 1, streakBroken: false, isNewDay: true };
  }

  // Missed a day — streak resets
  return { newStreak: 1, streakBroken: true, isNewDay: true };
}

/**
 * Check if current streak has reached a milestone.
 */
export function checkStreakMilestone(streak: number): number | null {
  const milestones = [3, 7, 14, 30, 60, 90, 180, 365];
  return milestones.includes(streak) ? streak : null;
}

/**
 * Check if a dose was logged within the scheduled window (within 1 hour).
 */
export function isOnSchedule(scheduledTime: string, loggedAt: Date): boolean {
  const [hours, minutes] = scheduledTime.split(':').map(Number);
  const scheduled = new Date(loggedAt);
  scheduled.setHours(hours, minutes, 0, 0);

  const diffMs = Math.abs(loggedAt.getTime() - scheduled.getTime());
  const oneHourMs = 60 * 60 * 1000;

  return diffMs <= oneHourMs;
}
