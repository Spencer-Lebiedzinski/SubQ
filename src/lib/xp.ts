/**
 * Calculate level from total XP.
 * Level = floor(sqrt(total_xp / 100))
 * Level 1 = 0 XP, Level 2 = 400 XP, Level 5 = 2500 XP, Level 10 = 10000 XP
 */
export function calculateLevel(totalXp: number): number {
  return Math.max(1, Math.floor(Math.sqrt(totalXp / 100)));
}

/**
 * Get XP required for a given level.
 */
export function xpForLevel(level: number): number {
  return level * level * 100;
}

/**
 * Get progress percentage toward next level.
 */
export function levelProgress(totalXp: number): number {
  const currentLevel = calculateLevel(totalXp);
  const currentLevelXp = xpForLevel(currentLevel);
  const nextLevelXp = xpForLevel(currentLevel + 1);
  const progress = (totalXp - currentLevelXp) / (nextLevelXp - currentLevelXp);
  return Math.min(1, Math.max(0, progress));
}

/**
 * Calculate streak multiplier bonus.
 * Every 7 days of streak adds 0.1x multiplier (capped at 2x).
 */
export function streakMultiplier(streak: number): number {
  return Math.min(2, 1 + Math.floor(streak / 7) * 0.1);
}
