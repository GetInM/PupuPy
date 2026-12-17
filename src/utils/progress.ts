/**
 * PupuPy Progress, XP, and Streak Pure Calculation Utilities
 */

export interface LessonProgressState {
  completedLessonIds: string[];
  lastVisited?: {
    lessonId: string;
    lessonSlug: string;
    chapterSlug: string;
    levelSlug: string;
    trackSlug: string;
    title: string;
    trackTitle: string;
    levelTitle: string;
    timestamp: number;
  } | null;
}

/**
 * Calculates completion percentage (0 - 100 integer)
 */
export function calculateProgressPercentage(completedCount: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  const pct = Math.round((completedCount / totalCount) * 100);
  return Math.min(100, Math.max(0, pct));
}

/**
 * Computes level progress from a list of lesson IDs in the level
 */
export function computeLevelProgress(
  levelLessonIds: string[],
  completedLessonIds: string[] | Set<string>
): { completed: number; total: number; percentage: number; isCompleted: boolean } {
  const set = completedLessonIds instanceof Set ? completedLessonIds : new Set(completedLessonIds);
  const total = levelLessonIds.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0, isCompleted: false };

  let completed = 0;
  for (const id of levelLessonIds) {
    if (set.has(id)) completed++;
  }

  const percentage = calculateProgressPercentage(completed, total);
  return {
    completed,
    total,
    percentage,
    isCompleted: completed === total && total > 0,
  };
}

/**
 * Calculates XP earned and new rank
 */
export function calculateTotalXp(baseXp: number, lessonXpReward: number): number {
  return Math.max(0, baseXp + Math.max(0, lessonXpReward));
}

/**
 * Evaluates whether marking a lesson complete adds to streak and awards XP
 */
export function applyLessonCompletion(params: {
  lessonId: string;
  xpReward: number;
  currentCompletedIds: string[];
  currentXp: number;
  currentStreak: number;
  lastActivityDate?: string | null;
  now?: Date;
}): {
  newCompletedIds: string[];
  newXp: number;
  newStreak: number;
  isFirstCompletion: boolean;
  activityDate: string;
} {
  const { lessonId, xpReward, currentCompletedIds, currentXp, currentStreak, lastActivityDate } = params;
  const now = params.now || new Date();
  const activityDate = now.toISOString();

  const alreadyCompleted = currentCompletedIds.includes(lessonId);

  if (alreadyCompleted) {
    return {
      newCompletedIds: currentCompletedIds,
      newXp: currentXp,
      newStreak: currentStreak,
      isFirstCompletion: false,
      activityDate,
    };
  }

  // Calculate streak
  let newStreak = currentStreak;
  if (!lastActivityDate) {
    newStreak = 1;
  } else {
    const lastDate = new Date(lastActivityDate);
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const lastMidnight = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate()).getTime();
    const dayDiff = Math.floor((todayMidnight - lastMidnight) / (1000 * 60 * 60 * 24));

    if (dayDiff === 0) {
      // Same day, preserve current streak
      newStreak = Math.max(1, currentStreak);
    } else if (dayDiff === 1) {
      // Consecutive day!
      newStreak = currentStreak + 1;
    } else {
      // Streak broken
      newStreak = 1;
    }
  }

  return {
    newCompletedIds: [...currentCompletedIds, lessonId],
    newXp: currentXp + xpReward,
    newStreak,
    isFirstCompletion: true,
    activityDate,
  };
}
