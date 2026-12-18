import test from 'node:test';
import assert from 'node:assert/strict';
import { SCHOOL_LEVELS, PREVIEW_CHAPTERS } from '../data/curriculum';
import { SEEDED_LESSONS } from '../data/lessonContent';
import {
  buildLessonSequenceActivity,
  moveOrderIndex,
  swapOrderIndices,
  isSequenceSolved,
  buildLevelActivityDeck,
  recordCardMastery,
  computeDeckStats,
} from './lessonActivity';

test('buildLessonSequenceActivity generates valid non-solved initial order for all 151 lessons', () => {
  const allLessons = Object.values(SEEDED_LESSONS);
  assert.equal(allLessons.length, 151);

  for (const les of allLessons) {
    const act = buildLessonSequenceActivity(les);
    assert.ok(act.steps.length >= 2, `Expected >= 2 activity steps for ${les.slug}`);
    assert.equal(act.initialOrder.length, act.steps.length);
    assert.equal(isSequenceSolved(act.initialOrder), false, `Initial order should be scrambled for ${les.slug}`);
    assert.deepEqual(
      [...act.initialOrder].sort((a, b) => a - b),
      act.steps.map((_, i) => i)
    );
  }
});

test('moveOrderIndex, swapOrderIndices, and isSequenceSolved behave deterministically', () => {
  assert.equal(isSequenceSolved([0, 1, 2]), true);
  assert.equal(isSequenceSolved([1, 0, 2]), false);

  const moved = moveOrderIndex([1, 0, 2], 1, -1);
  assert.deepEqual(moved, [0, 1, 2]);
  assert.equal(isSequenceSolved(moved), true);

  // Out-of-bounds moves are safe no-ops
  assert.deepEqual(moveOrderIndex([0, 1, 2], 0, -1), [0, 1, 2]);
  assert.deepEqual(moveOrderIndex([0, 1, 2], 2, 1), [0, 1, 2]);

  const swapped = swapOrderIndices([2, 1, 0], 0, 2);
  assert.deepEqual(swapped, [0, 1, 2]);
});

test('buildLevelActivityDeck generates complete flashcard drill decks for all 20 levels', () => {
  for (const lvl of SCHOOL_LEVELS) {
    const chapters = PREVIEW_CHAPTERS[lvl.id] || [];
    const deck = buildLevelActivityDeck(lvl.id, chapters, SEEDED_LESSONS);
    assert.ok(deck.length >= 7, `Expected >= 7 cards in ${lvl.id}, got ${deck.length}`);
    for (const card of deck) {
      assert.ok(card.prompt.length > 5);
      assert.ok(card.answer.length > 5);
    }
  }
});

test('recordCardMastery and computeDeckStats calculate percentages safely', () => {
  let mastered = recordCardMastery([], 'c1', true);
  mastered = recordCardMastery(mastered, 'c1', true);
  mastered = recordCardMastery(mastered, 'c2', true);
  assert.deepEqual(mastered, ['c1', 'c2']);
  assert.deepEqual(computeDeckStats(4, mastered), { total: 4, mastered: 2, percent: 50 });

  mastered = recordCardMastery(mastered, 'c1', false);
  assert.deepEqual(mastered, ['c2']);
  assert.deepEqual(computeDeckStats(0, []), { total: 0, mastered: 0, percent: 0 });
});
