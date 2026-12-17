import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProgressPercentage,
  computeLevelProgress,
  calculateTotalXp,
  applyLessonCompletion,
} from './progress';

test('calculateProgressPercentage computes bounds and rounding correctly', () => {
  assert.equal(calculateProgressPercentage(0, 0), 0);
  assert.equal(calculateProgressPercentage(0, 5), 0);
  assert.equal(calculateProgressPercentage(1, 3), 33);
  assert.equal(calculateProgressPercentage(2, 3), 67);
  assert.equal(calculateProgressPercentage(3, 3), 100);
  assert.equal(calculateProgressPercentage(5, 3), 100); // capped at 100
});

test('computeLevelProgress computes completion statistics', () => {
  const lessonIds = ['l1', 'l2', 'l3', 'l4'];

  const initial = computeLevelProgress(lessonIds, []);
  assert.equal(initial.completed, 0);
  assert.equal(initial.total, 4);
  assert.equal(initial.percentage, 0);
  assert.equal(initial.isCompleted, false);

  const halfway = computeLevelProgress(lessonIds, ['l1', 'l3']);
  assert.equal(halfway.completed, 2);
  assert.equal(halfway.total, 4);
  assert.equal(halfway.percentage, 50);
  assert.equal(halfway.isCompleted, false);

  const full = computeLevelProgress(lessonIds, new Set(['l1', 'l2', 'l3', 'l4']));
  assert.equal(full.completed, 4);
  assert.equal(full.percentage, 100);
  assert.equal(full.isCompleted, true);
});

test('calculateTotalXp awards XP without negatives', () => {
  assert.equal(calculateTotalXp(100, 25), 125);
  assert.equal(calculateTotalXp(0, 50), 50);
  assert.equal(calculateTotalXp(100, -10), 100);
});

test('applyLessonCompletion awards XP and increments streak on first completion', () => {
  const now = new Date('2026-03-20T12:00:00Z');
  const result = applyLessonCompletion({
    lessonId: 'l1',
    xpReward: 25,
    currentCompletedIds: [],
    currentXp: 50,
    currentStreak: 0,
    lastActivityDate: null,
    now,
  });

  assert.equal(result.isFirstCompletion, true);
  assert.deepEqual(result.newCompletedIds, ['l1']);
  assert.equal(result.newXp, 75);
  assert.equal(result.newStreak, 1);
});

test('applyLessonCompletion does not double-award XP or duplicate lesson ID', () => {
  const now = new Date('2026-03-20T12:00:00Z');
  const result = applyLessonCompletion({
    lessonId: 'l1',
    xpReward: 25,
    currentCompletedIds: ['l1'],
    currentXp: 75,
    currentStreak: 1,
    lastActivityDate: '2026-03-20T10:00:00Z',
    now,
  });

  assert.equal(result.isFirstCompletion, false);
  assert.deepEqual(result.newCompletedIds, ['l1']);
  assert.equal(result.newXp, 75);
  assert.equal(result.newStreak, 1);
});

test('applyLessonCompletion correctly calculates consecutive vs lapsed streaks', () => {
  const yesterday = new Date('2026-03-19T10:00:00Z').toISOString();
  const today = new Date('2026-03-20T12:00:00Z');

  // Consecutive day => streak increases
  const consecutive = applyLessonCompletion({
    lessonId: 'l2',
    xpReward: 25,
    currentCompletedIds: ['l1'],
    currentXp: 75,
    currentStreak: 3,
    lastActivityDate: yesterday,
    now: today,
  });
  assert.equal(consecutive.newStreak, 4);

  // Lapsed day (3 days ago) => streak resets to 1
  const threeDaysAgo = new Date('2026-03-17T10:00:00Z').toISOString();
  const lapsed = applyLessonCompletion({
    lessonId: 'l2',
    xpReward: 25,
    currentCompletedIds: ['l1'],
    currentXp: 75,
    currentStreak: 5,
    lastActivityDate: threeDaysAgo,
    now: today,
  });
  assert.equal(lapsed.newStreak, 1);
});
