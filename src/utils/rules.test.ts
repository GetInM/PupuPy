import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isLevelUnlocked,
  calculateRankFromXP,
  evaluateQuizAttempt,
  evaluateStreakUpdate,
} from './rules.ts';
import { Subscription } from '../types/schema.ts';

test('isLevelUnlocked unlocks only Beginner level (orderInTrack 1) unconditionally', () => {
  assert.equal(isLevelUnlocked(1, null), true);
  assert.equal(isLevelUnlocked(1, undefined), true);
});

test('isLevelUnlocked locks Intermediate, Advanced, and Master Class (2..4) without subscription', () => {
  assert.equal(isLevelUnlocked(2, null), false);
  assert.equal(isLevelUnlocked(3, null), false);
  assert.equal(isLevelUnlocked(4, null), false);
});

test('isLevelUnlocked unlocks Intermediate..Master Class with active lifetime subscription', () => {
  const lifetimeSub: Subscription = {
    id: 'sub_1',
    userId: 'u_1',
    plan: 'LIFETIME',
    status: 'ACTIVE',
    startsAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  assert.equal(isLevelUnlocked(2, lifetimeSub), true);
  assert.equal(isLevelUnlocked(3, lifetimeSub), true);
  assert.equal(isLevelUnlocked(4, lifetimeSub), true);
});

test('isLevelUnlocked handles active vs expired subscriptions correctly', () => {
  const activeMonthly: Subscription = {
    id: 'sub_2',
    userId: 'u_2',
    plan: 'MONTHLY',
    status: 'ACTIVE',
    startsAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(), // 10 days in future
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  assert.equal(isLevelUnlocked(2, activeMonthly), true);
  assert.equal(isLevelUnlocked(4, activeMonthly), true);

  const expiredMonthly: Subscription = {
    ...activeMonthly,
    status: 'EXPIRED',
    expiresAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hr ago
  };
  assert.equal(isLevelUnlocked(1, expiredMonthly), true);
  assert.equal(isLevelUnlocked(2, expiredMonthly), false);
});

test('calculateRankFromXP accurately computes tiers and level progress', () => {
  const rank0 = calculateRankFromXP(0);
  assert.equal(rank0.level, 1);
  assert.equal(rank0.progressPercent, 0);
  assert.equal(rank0.tier, 'Novice Coder');

  const rank250 = calculateRankFromXP(250);
  assert.equal(rank250.level, 2);
  assert.equal(rank250.progressPercent, 25);
  assert.equal(rank250.tier, 'Apprentice');
});

test('evaluateQuizAttempt enforces pass mark threshold', () => {
  assert.equal(evaluateQuizAttempt(70, 70).passed, true);
  assert.equal(evaluateQuizAttempt(85, 70).passed, true);
  assert.equal(evaluateQuizAttempt(69, 70).passed, false);
});

test('evaluateStreakUpdate correctly increments or resets streaks', () => {
  const today = new Date('2026-12-15T12:00:00Z');
  const yesterday = new Date('2026-12-14T12:00:00Z').toISOString();
  const threeDaysAgo = new Date('2026-12-12T12:00:00Z').toISOString();

  // Consecutive day -> increments
  const res1 = evaluateStreakUpdate(yesterday, 5, today);
  assert.equal(res1.newStreak, 6);
  assert.equal(res1.incremented, true);

  // Missed days -> resets to 1
  const res2 = evaluateStreakUpdate(threeDaysAgo, 5, today);
  assert.equal(res2.newStreak, 1);
  assert.equal(res2.incremented, false);
});
