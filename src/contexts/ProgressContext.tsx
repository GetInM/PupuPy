import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import {
  db,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import {
  doc,
  setDoc,
  getDocs,
  collection,
  query,
  where,
  limit,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { computeLevelProgress, applyLessonCompletion } from '../utils/progress';

export interface LastVisitedInfo {
  lessonId: string;
  lessonSlug: string;
  chapterSlug: string;
  levelSlug: string;
  trackSlug: string;
  title: string;
  trackTitle: string;
  levelTitle: string;
  timestamp: number;
}

interface ProgressContextType {
  completedLessonIds: Set<string>;
  passedQuizIds: Set<string>;
  isLessonCompleted: (lessonId: string) => boolean;
  isQuizPassed: (levelId: string) => boolean;
  markLessonComplete: (lessonId: string, xpReward?: number) => Promise<void>;
  recordQuizAttempt: (params: {
    levelId: string;
    scorePercent: number;
    passed: boolean;
    xpReward: number;
    answers: Record<string, number>;
  }) => Promise<{ newlyAwardedXp: number }>;
  getLevelProgress: (levelId: string, lessonIds: string[]) => {
    completed: number;
    total: number;
    percentage: number;
    isCompleted: boolean;
  };
  recordLessonVisit: (info: LastVisitedInfo) => void;
  lastVisitedLesson: LastVisitedInfo | null;
  totalXp: number;
  streakCount: number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_COMPLETED = 'pupupy_completed_lessons';
const LOCAL_STORAGE_KEY_PASSED_QUIZZES = 'pupupy_passed_quizzes';
const LOCAL_STORAGE_KEY_LAST_VISITED = 'pupupy_last_visited';
const LOCAL_STORAGE_KEY_XP = 'pupupy_local_xp';
const LOCAL_STORAGE_KEY_STREAK = 'pupupy_local_streak';
const LOCAL_STORAGE_KEY_LAST_DATE = 'pupupy_local_last_date';

function isPermissionError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.toLowerCase().includes('missing or insufficient permissions');
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { firebaseUser, profile, updateProfile } = useAuth();

  // Completed lessons set
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_COMPLETED);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (e) {
      console.warn('Could not read completed lessons from localStorage:', e);
    }
    return new Set<string>();
  });

  // Passed level quizzes set
  const [passedQuizIds, setPassedQuizIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_PASSED_QUIZZES);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (e) {
      console.warn('Could not read passed quizzes from localStorage:', e);
    }
    return new Set<string>();
  });

  // Last visited lesson for "Resume where you left off"
  const [lastVisitedLesson, setLastVisitedLesson] = useState<LastVisitedInfo | null>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_LAST_VISITED);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Could not read last visited lesson from localStorage:', e);
    }
    return null;
  });

  // Local XP & Streak fallback for guests or quick responsiveness
  const [localXp, setLocalXp] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_XP);
      return stored ? parseInt(stored, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [localStreak, setLocalStreak] = useState<number>(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY_STREAK);
      return stored ? parseInt(stored, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  // Fetch Firestore top-level /progress & /quiz_attempts scoped to signed-in user
  useEffect(() => {
    if (!firebaseUser) return;

    let isMounted = true;
    const uid = firebaseUser.uid;

    async function loadFirestoreProgress() {
      try {
        const progressQuery = query(
          collection(db, 'progress'),
          where('userId', '==', uid),
          limit(200)
        );
        const snapshot = await getDocs(progressQuery);
        if (!isMounted) return;

        const remoteIds: string[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          if (data.status === 'COMPLETED' && typeof data.lessonId === 'string') {
            remoteIds.push(data.lessonId);
          }
        });

        if (remoteIds.length > 0) {
          setCompletedLessonIds((prev) => {
            const merged = new Set([...prev, ...remoteIds]);
            try {
              localStorage.setItem(
                LOCAL_STORAGE_KEY_COMPLETED,
                JSON.stringify(Array.from(merged))
              );
            } catch (err) {
              console.warn(err);
            }
            return merged;
          });
        }
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, 'progress');
        }
        console.warn('Could not sync Firestore progress (offline fallback):', err);
      }

      try {
        const attemptsQuery = query(
          collection(db, 'quiz_attempts'),
          where('userId', '==', uid),
          limit(100)
        );
        const attemptSnap = await getDocs(attemptsQuery);
        if (!isMounted) return;

        const passedRemote: string[] = [];
        attemptSnap.forEach((d) => {
          const data = d.data();
          if (data.passed === true && typeof data.quizId === 'string') {
            passedRemote.push(data.quizId);
          }
        });

        if (passedRemote.length > 0) {
          setPassedQuizIds((prev) => {
            const merged = new Set([...prev, ...passedRemote]);
            try {
              localStorage.setItem(
                LOCAL_STORAGE_KEY_PASSED_QUIZZES,
                JSON.stringify(Array.from(merged))
              );
            } catch (err) {
              console.warn(err);
            }
            return merged;
          });
        }
      } catch (err) {
        if (isPermissionError(err)) {
          handleFirestoreError(err, OperationType.LIST, 'quiz_attempts');
        }
        console.warn('Could not sync Firestore quiz attempts:', err);
      }
    }

    loadFirestoreProgress();
    return () => {
      isMounted = false;
    };
  }, [firebaseUser]);

  const isLessonCompleted = useCallback(
    (lessonId: string): boolean => {
      return completedLessonIds.has(lessonId);
    },
    [completedLessonIds]
  );

  const isQuizPassed = useCallback(
    (levelId: string): boolean => {
      return passedQuizIds.has(levelId);
    },
    [passedQuizIds]
  );

  const recordLessonVisit = useCallback((info: LastVisitedInfo) => {
    setLastVisitedLesson(info);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_LAST_VISITED, JSON.stringify(info));
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const markLessonComplete = useCallback(
    async (lessonId: string, xpReward: number = 25) => {
      const currentList = Array.from(completedLessonIds);
      const currentXp = profile ? profile.xp : localXp;
      const currentStreak = profile ? profile.streakCount : localStreak;
      const lastActivity = profile
        ? profile.lastActivityDate
        : localStorage.getItem(LOCAL_STORAGE_KEY_LAST_DATE);

      const result = applyLessonCompletion({
        lessonId,
        xpReward,
        currentCompletedIds: currentList,
        currentXp,
        currentStreak,
        lastActivityDate: lastActivity,
      });

      const nextSet = new Set(result.newCompletedIds);
      setCompletedLessonIds(nextSet);

      try {
        localStorage.setItem(LOCAL_STORAGE_KEY_COMPLETED, JSON.stringify(result.newCompletedIds));
        localStorage.setItem(LOCAL_STORAGE_KEY_XP, result.newXp.toString());
        localStorage.setItem(LOCAL_STORAGE_KEY_STREAK, result.newStreak.toString());
        localStorage.setItem(LOCAL_STORAGE_KEY_LAST_DATE, result.activityDate);
      } catch (e) {
        console.warn('Failed saving progress to localStorage:', e);
      }

      setLocalXp(result.newXp);
      setLocalStreak(result.newStreak);

      if (firebaseUser) {
        const progressId = `${firebaseUser.uid}_${lessonId}`;
        const progressDocRef = doc(db, 'progress', progressId);
        try {
          await setDoc(progressDocRef, {
            id: progressId,
            userId: firebaseUser.uid,
            lessonId,
            status: 'COMPLETED',
            completedAt: serverTimestamp(),
            lastVisitedAt: serverTimestamp(),
          });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.WRITE, `progress/${progressId}`);
          }
          console.warn('Could not write progress to Firestore:', err);
        }

        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          await updateDoc(userDocRef, {
            xp: result.newXp,
            streakCount: result.newStreak,
            lastActivityDate: result.activityDate,
            updatedAt: new Date().toISOString(),
          });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
          }
          console.warn('Could not update user XP/streak in Firestore:', err);
        }

        if (profile && updateProfile) {
          updateProfile({
            xp: result.newXp,
            streakCount: result.newStreak,
            lastActivityDate: result.activityDate,
          });
        }
      }
    },
    [completedLessonIds, profile, localXp, localStreak, firebaseUser, updateProfile]
  );

  const recordQuizAttempt = useCallback(
    async (params: {
      levelId: string;
      scorePercent: number;
      passed: boolean;
      xpReward: number;
      answers: Record<string, number>;
    }): Promise<{ newlyAwardedXp: number }> => {
      const { levelId, scorePercent, passed, xpReward, answers } = params;
      const clampedScore = Math.max(0, Math.min(100, Math.round(scorePercent)));
      const alreadyPassed = passedQuizIds.has(levelId);
      const newlyAwardedXp = passed && !alreadyPassed ? xpReward : 0;

      if (passed && !alreadyPassed) {
        setPassedQuizIds((prev) => {
          const next = new Set(prev);
          next.add(levelId);
          try {
            localStorage.setItem(
              LOCAL_STORAGE_KEY_PASSED_QUIZZES,
              JSON.stringify(Array.from(next))
            );
          } catch (e) {
            console.warn(e);
          }
          return next;
        });
      }

      const currentXp = profile ? profile.xp : localXp;
      const nextXp = currentXp + newlyAwardedXp;

      if (newlyAwardedXp > 0) {
        setLocalXp(nextXp);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY_XP, nextXp.toString());
        } catch (e) {
          console.warn(e);
        }
      }

      if (firebaseUser) {
        const attemptId = `qa_${firebaseUser.uid}_${levelId}_${Date.now()}`;
        const attemptRef = doc(db, 'quiz_attempts', attemptId);
        try {
          await setDoc(attemptRef, {
            id: attemptId,
            userId: firebaseUser.uid,
            quizId: levelId,
            scorePercent: clampedScore,
            passed,
            answersJson: JSON.stringify(answers),
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          if (isPermissionError(err)) {
            handleFirestoreError(err, OperationType.CREATE, `quiz_attempts/${attemptId}`);
          }
          console.warn('Could not save quiz attempt to Firestore:', err);
        }

        if (newlyAwardedXp > 0) {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          try {
            await updateDoc(userDocRef, {
              xp: nextXp,
              updatedAt: new Date().toISOString(),
            });
          } catch (err) {
            if (isPermissionError(err)) {
              handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
            }
            console.warn('Could not update user XP after quiz:', err);
          }

          if (profile && updateProfile) {
            updateProfile({ xp: nextXp });
          }
        }
      }

      return { newlyAwardedXp };
    },
    [passedQuizIds, profile, localXp, firebaseUser, updateProfile]
  );

  const getLevelProgress = useCallback(
    (_levelId: string, lessonIds: string[]) => {
      return computeLevelProgress(lessonIds, completedLessonIds);
    },
    [completedLessonIds]
  );

  const totalXp = profile ? profile.xp : localXp;
  const streakCount = profile ? profile.streakCount : localStreak;

  return (
    <ProgressContext.Provider
      value={{
        completedLessonIds,
        passedQuizIds,
        isLessonCompleted,
        isQuizPassed,
        markLessonComplete,
        recordQuizAttempt,
        getLevelProgress,
        recordLessonVisit,
        lastVisitedLesson,
        totalXp,
        streakCount,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
