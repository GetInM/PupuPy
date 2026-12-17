import { Subscription, FREE_LEVEL_LIMIT } from '../types/schema';

/**
 * Access Control Logic: Verifies if a level is accessible by the current user.
 * Track levels with orderInTrack <= FREE_LEVEL_LIMIT (Beginner) are unconditionally free.
 * Higher levels (Intermediate, Advanced, Master Class) require an ACTIVE subscription (or LIFETIME pass).
 */
export function isLevelUnlocked(
  orderInTrack: number,
  subscription?: Subscription | null
): boolean {
  if (orderInTrack <= FREE_LEVEL_LIMIT) {
    return true;
  }
  if (!subscription) {
    return false;
  }
  if (subscription.status !== 'ACTIVE') {
    return false;
  }
  if (subscription.plan === 'LIFETIME') {
    return true;
  }
  if (!subscription.expiresAt) {
    return true;
  }

  const expiryTime = new Date(subscription.expiresAt).getTime();
  return !isNaN(expiryTime) && expiryTime > Date.now();
}

/**
 * Calculates learner rank/tier from XP.
 */
export function calculateRankFromXP(xp: number): {
  tier: string;
  level: number;
  progressPercent: number;
} {
  const XP_PER_LEVEL = 200;
  const level = Math.floor(Math.max(0, xp) / XP_PER_LEVEL) + 1;
  const progressPercent = Math.min(100, Math.floor(((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100));

  let tier = 'Novice Coder';
  if (level >= 10) tier = 'Grandmaster';
  else if (level >= 7) tier = 'Senior Architect';
  else if (level >= 4) tier = 'Junior Developer';
  else if (level >= 2) tier = 'Apprentice';

  return { tier, level, progressPercent };
}

/**
 * Evaluates whether a quiz submission passes the required threshold.
 */
export function evaluateQuizAttempt(
  scorePercent: number,
  passMarkPercent: number = 70
): { passed: boolean; scorePercent: number } {
  const validScore = Math.max(0, Math.min(100, Math.round(scorePercent)));
  return {
    passed: validScore >= passMarkPercent,
    scorePercent: validScore,
  };
}

/**
 * Validates and calculates streak continuation based on date difference in days.
 */
export function evaluateStreakUpdate(
  lastActivityISO: string | null | undefined,
  currentStreak: number,
  nowDate: Date = new Date()
): { newStreak: number; incremented: boolean } {
  if (!lastActivityISO) {
    return { newStreak: 1, incremented: true };
  }

  const lastDate = new Date(lastActivityISO);
  if (isNaN(lastDate.getTime())) {
    return { newStreak: 1, incremented: true };
  }

  const diffMs = nowDate.getTime() - lastDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Activity within the same calendar day
    return { newStreak: Math.max(1, currentStreak), incremented: false };
  } else if (diffDays === 1) {
    // Consecutive day
    return { newStreak: currentStreak + 1, incremented: true };
  } else {
    // Missed streak window
    return { newStreak: 1, incremented: false };
  }
}
