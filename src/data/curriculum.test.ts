import test from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, SCHOOL_LEVELS, PREVIEW_CHAPTERS } from './curriculum';
import { SEEDED_LESSONS, LEVEL_QUIZZES } from './lessonContent';
import { isLevelUnlocked } from '../utils/rules';

test('curriculum defines 5 sequential tracks and 20 school levels', () => {
  assert.equal(TRACKS.length, 5);
  assert.equal(SCHOOL_LEVELS.length, 20);

  const orders = SCHOOL_LEVELS.map((l) => l.globalOrder).sort((a, b) => a - b);
  assert.deepEqual(
    orders,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  );

  const dmTrack = TRACKS.find((t) => t.slug === 'digital-marketing');
  assert.ok(dmTrack, 'Digital Marketing track must exist');
  assert.equal(dmTrack.order, 5);

  for (const track of TRACKS) {
    const levels = SCHOOL_LEVELS.filter((l) => l.trackId === track.id).sort(
      (a, b) => a.orderInTrack - b.orderInTrack
    );
    assert.deepEqual(
      levels.map((l) => l.title),
      ['Beginner', 'Intermediate', 'Advanced', 'Master Class']
    );
  }

  const freeLevels = SCHOOL_LEVELS.filter((l) => isLevelUnlocked(l.orderInTrack, null));
  assert.equal(freeLevels.length, TRACKS.length);
  assert.ok(freeLevels.every((l) => l.title === 'Beginner' && l.orderInTrack === 1));
});

test('all 20 levels have chapters and every lesson resolves in SEEDED_LESSONS with interactive exercises and quizzes', () => {
  let totalLessons = 0;
  const seenIds = new Set<string>();

  for (const level of SCHOOL_LEVELS) {
    const chapters = PREVIEW_CHAPTERS[level.id];
    const minChapters = level.id.startsWith('lvl_html_') ? 5 : 4;
    assert.ok(chapters && chapters.length >= minChapters, `Expected >= ${minChapters} chapters for ${level.id}`);

    for (const chapter of chapters) {
      assert.ok(
        chapter.lessons && chapter.lessons.length >= 1,
        `Expected >= 1 lesson in ${chapter.id}`
      );

      for (const lesson of chapter.lessons) {
        totalLessons += 1;
        assert.ok(!seenIds.has(lesson.id), `Duplicate lesson id ${lesson.id}`);
        seenIds.add(lesson.id);

        const content = SEEDED_LESSONS[lesson.slug];
        assert.ok(content, `Missing SEEDED_LESSONS entry for slug "${lesson.slug}"`);
        assert.equal(content.id, lesson.id, `ID mismatch for ${lesson.slug}`);
        assert.ok(content.hook.length > 20, `Hook too short for ${lesson.slug}`);
        assert.ok(content.conceptSections.length >= 2, `Need >= 2 concept sections for ${lesson.slug}`);
        assert.ok(content.keyTakeaways.length >= 2, `Need >= 2 takeaways for ${lesson.slug}`);
        assert.ok(content.quiz.options.length === 4, `Need 4 quiz options for ${lesson.slug}`);
        assert.ok(
          content.quiz.correctIndex >= 0 && content.quiz.correctIndex < 4,
          `Invalid quiz correctIndex for ${lesson.slug}`
        );
        assert.ok(content.exercise, `Missing interactive exercise for ${lesson.slug}`);
        assert.ok(
          content.exercise.tests.length >= 1,
          `Need >= 1 automated test for ${lesson.slug}`
        );
        assert.ok(
          content.exercise.starterCode.length > 0 && content.exercise.solutionCode.length > 0,
          `Starter and solution code required for ${lesson.slug}`
        );
      }
    }
  }

  assert.equal(totalLessons, 151);
});

test('all 20 levels have a Graduation Quiz with >= 4 valid questions', () => {
  for (const level of SCHOOL_LEVELS) {
    const quiz = LEVEL_QUIZZES[level.id];
    assert.ok(quiz, `Missing level quiz for ${level.id}`);
    assert.equal(quiz.passMarkPercent, 70);
    assert.ok(quiz.questions.length >= 4, `Need >= 4 questions for ${level.id}`);
    for (const q of quiz.questions) {
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
    }
  }
});

test('all JavaScript exercises across all tracks pass their automated tests with solutionCode', async () => {
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
    ...args: string[]
  ) => (...callArgs: unknown[]) => Promise<void>;

  for (const lvl of SCHOOL_LEVELS) {
    const chapters = PREVIEW_CHAPTERS[lvl.id] || [];
    for (const ch of chapters) {
      for (const les of ch.lessons || []) {
        const content = SEEDED_LESSONS[les.slug];
        const ex = content?.exercise;
        assert.ok(ex, `Missing exercise for ${les.slug}`);
        if (ex.language === 'JAVASCRIPT') {
          const testBody = ex.tests
            .map(
              (t) =>
                `if (!Boolean(${t.testCase})) throw new Error(${JSON.stringify(t.description)});`
            )
            .join('\n');
          const quietConsole = { log: () => {}, info: () => {}, warn: () => {}, error: () => {} };
          const fn = new AsyncFunction('console', `"use strict";\n${ex.solutionCode}\n;\n${testBody}`);
          await fn(quietConsole);
        }
      }
    }
  }
});
