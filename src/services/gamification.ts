import { XP } from '../lib/constants';
import { calculateLevel } from '../lib/xp';
import { evaluateStreak, isOnSchedule, checkStreakMilestone } from '../lib/streak';
import { streakMultiplier } from '../lib/xp';

export interface XPEvent {
  xpEarned: number;
  reason: string;
  newLevel: number | null; // non-null if leveled up
  streakMilestone: number | null;
}

/**
 * Calculate XP earned from logging a dose.
 */
export function calculateDoseXP(params: {
  scheduledTime: string | null;
  loggedAt: Date;
  currentStreak: number;
  currentXp: number;
  lastLogDate: string | null;
}): XPEvent & { newStreak: number; streakBroken: boolean } {
  const { scheduledTime, loggedAt, currentStreak, currentXp, lastLogDate } = params;

  // Base XP
  let xp: number = XP.LOG_DOSE;
  let reason = 'Dose logged';

  // On-schedule bonus
  if (scheduledTime && isOnSchedule(scheduledTime, loggedAt)) {
    xp = XP.LOG_ON_SCHEDULE;
    reason = 'On-time dose';
  }

  // Evaluate streak
  const streakResult = evaluateStreak(lastLogDate, currentStreak);

  // Streak multiplier
  if (streakResult.newStreak > 1) {
    const multiplier = streakMultiplier(streakResult.newStreak);
    xp = Math.round(xp * multiplier);
  }

  // Check level up
  const oldLevel = calculateLevel(currentXp);
  const newTotalXp = currentXp + xp;
  const newLevel = calculateLevel(newTotalXp);
  const leveledUp = newLevel > oldLevel ? newLevel : null;

  // Check streak milestone
  const streakMilestone = checkStreakMilestone(streakResult.newStreak);

  return {
    xpEarned: xp,
    reason,
    newLevel: leveledUp,
    streakMilestone,
    newStreak: streakResult.newStreak,
    streakBroken: streakResult.streakBroken,
  };
}
