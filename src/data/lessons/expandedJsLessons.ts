import { LessonContentItem } from '../../types/lesson';

export const EXPANDED_JS_LESSONS: Record<string, LessonContentItem> = {
  'js-xp-calculator-activity': {
    id: 'les_js_1_4_1',
    slug: 'js-xp-calculator-activity',
    title: 'Activity: Streak & XP Bonus Calculator',
    summary: 'Combine functions, conditionals, and loops to compute learner XP totals including streak bonuses.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "How does PupuPy compute your daily XP total when you complete multiple lessons on a hot streak? Let's write the actual pure JS calculation function!",
    conceptSections: [
      {
        heading: 'Combining Loops & Branching Rules',
        paragraphs: [
          'Pure functions accept clear inputs, perform predictable math without mutating outside globals, and return a deterministic result.',
          'For example, looping through completed lesson rewards and adding a +10 XP bonus whenever `streakDays >= 3` keeps progression rules transparent and testable.',
        ],
        callout: {
          type: 'tip',
          title: 'Guard Empty Inputs',
          content: 'Initialize `let total = 0;` before looping so empty arrays cleanly return `0` instead of `undefined` or `NaN`.',
        },
      },
      {
        heading: 'Strict Comparisons',
        paragraphs: [
          'Always use `>=` and `===` when checking streak milestones to avoid subtle truthy bugs.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'xpCalculator.js',
      code: `function calculateTotalXp(xpList, streakDays) {
  let total = 0;
  for (const xp of xpList) {
    total += xp;
  }
  if (streakDays >= 3) {
    total += 10;
  }
  return total;
}`,
      explanation: 'Sums an array of XP rewards and adds a 10 XP bonus for 3+ day streaks.',
    },
    tryIt: {
      prompt: 'Implement `calculateTotalXp(xpList, streakDays)` to sum all values in `xpList` and add `15` bonus XP if `streakDays >= 5`.',
      hint: 'Loop over `xpList` accumulating `total`, then `if (streakDays >= 5) total += 15;`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Build calculateTotalXp(xpList, streakDays)',
      instructions: 'Write `calculateTotalXp(xpList, streakDays)` returning the sum of `xpList` plus `+15` bonus XP if `streakDays >= 5`.',
      starterCode: `function calculateTotalXp(xpList, streakDays) {
  let total = 0;
  // Sum xpList and apply +15 bonus when streakDays >= 5
  return total;
}`,
      solutionCode: `function calculateTotalXp(xpList, streakDays) {
  let total = 0;
  for (const xp of xpList) {
    total += xp;
  }
  if (streakDays >= 5) {
    total += 15;
  }
  return total;
}`,
      hint: 'Use `for (const xp of xpList) total += xp;` and `if (streakDays >= 5) total += 15;`.',
      tests: [
        { description: 'Sums XP without bonus for 2-day streak', testCase: "calculateTotalXp([25, 30], 2) === 55" },
        { description: 'Adds +15 bonus for 5-day streak', testCase: "calculateTotalXp([25, 30], 5) === 70" },
        { description: 'Handles empty array safely', testCase: "calculateTotalXp([], 1) === 0" },
      ],
    },
    keyTakeaways: [
      'Initialize numeric accumulators to `0` before looping.',
      'Combine loops and `if` checks inside pure functions for predictable scoring rules.',
      'Test edge cases like empty arrays and exact threshold boundaries.',
    ],
    quiz: {
      id: 'quiz_js_1_4_1',
      question: 'Why should `let total = 0;` be declared outside the `for` loop in a sum function?',
      options: [
        'Because `let` is forbidden inside loops',
        'So `total` keeps accumulating across every iteration instead of resetting to 0 each step',
        'Because `return` only reads global variables',
        'To force asynchronous execution',
      ],
      correctIndex: 1,
      explanation: 'Declaring the accumulator before the loop lets every iteration add onto the running sum.',
    },
  },

  'js-lesson-filter-activity': {
    id: 'les_js_2_4_1',
    slug: 'js-lesson-filter-activity',
    title: 'Activity: Filter Published Track Lessons',
    summary: 'Chain Array.filter() and Array.map() to extract published lesson titles cleanly without mutating source data.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Curriculum lists contain drafts and published lessons. Modern UI apps chain `.filter()` and `.map()` to derive clean view arrays in two readable steps!",
    conceptSections: [
      {
        heading: 'Declarative Pipelines: filter() -> map()',
        paragraphs: [
          '`lessons.filter(l => l.isPublished)` returns a brand-new array containing only live lessons, leaving the original data untouched.',
          'Chaining `.map(l => l.title)` extracts just the string titles needed by the sidebar.',
        ],
        callout: {
          type: 'note',
          title: 'Zero Mutation Safety',
          content: 'Unlike `.push()` or `.splice()`, `.filter()` and `.map()` never alter the original array passed in.',
        },
      },
      {
        heading: 'Destructuring Parameters',
        paragraphs: [
          'Destructuring inside callbacks like `({ title }) => title` keeps array transformations concise and expressive.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'lessonFilter.js',
      code: `function getFreeLessonTitles(lessons) {
  return lessons
    .filter((l) => l.isPublished && l.isFree)
    .map((l) => l.title);
}`,
      explanation: 'Filters published free lessons and returns an array of their titles.',
    },
    tryIt: {
      prompt: 'Implement `getPublishedTitles(lessons)` returning an array of `title` strings where `isPublished === true`.',
      hint: 'Use `lessons.filter(l => l.isPublished === true).map(l => l.title)`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Extract Published Lesson Titles',
      instructions: 'Write `getPublishedTitles(lessons)` returning titles of lessons where `isPublished` is strictly `true`.',
      starterCode: `function getPublishedTitles(lessons) {
  // Return array of title strings for published lessons only
  return [];
}`,
      solutionCode: `function getPublishedTitles(lessons) {
  return lessons
    .filter((lesson) => lesson.isPublished === true)
    .map((lesson) => lesson.title);
}`,
      hint: 'Chain `.filter((lesson) => lesson.isPublished === true)` followed by `.map((lesson) => lesson.title)`.',
      tests: [
        { description: 'Includes published titles only', testCase: "JSON.stringify(getPublishedTitles([{title:'HTML',isPublished:true},{title:'Draft',isPublished:false},{title:'CSS',isPublished:true}])) === JSON.stringify(['HTML','CSS'])" },
        { description: 'Returns empty array when none are published', testCase: "getPublishedTitles([{title:'Draft',isPublished:false}]).length === 0" },
      ],
    },
    keyTakeaways: [
      '`.filter()` selects matching items without mutating the source array.',
      '`.map()` transforms each kept item into the exact shape the UI expects.',
      'Chaining `.filter().map()` creates readable, declarative data pipelines.',
    ],
    quiz: {
      id: 'quiz_js_2_4_1',
      question: 'What does `Array.prototype.filter()` return if zero elements match the predicate?',
      options: ['null', 'undefined', 'An empty array []', 'An error'],
      correctIndex: 2,
      explanation: '`.filter()` always returns a new array—returning `[]` when no elements pass the test.',
    },
  },

  'js-quiz-grader-activity': {
    id: 'les_js_3_4_1',
    slug: 'js-quiz-grader-activity',
    title: 'Activity: Live Quiz Score & Pass Guard',
    summary: 'Compute quiz percentages, enforce pass thresholds, and sanitize edge cases safely.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "How does a graduation quiz know whether to award your certificate at 70%? Let's build the real quiz grading state helper!",
    conceptSections: [
      {
        heading: 'Guarding Zero Division',
        paragraphs: [
          'Never divide by `totalQuestions` without checking `totalQuestions <= 0` first—otherwise JavaScript produces `NaN`.',
          'Use `Math.round((correctCount / totalQuestions) * 100)` for crisp integer percentages.',
        ],
        callout: {
          type: 'warning',
          title: 'Clamp Correct Answers',
          content: 'Verify inputs so `correctCount` cannot exceed `totalQuestions` or drop below `0`.',
        },
      },
      {
        heading: 'Returning Structured Result Objects',
        paragraphs: [
          'Returning `{ percent, passed }` makes UI badges and progress trackers cleanly consumable in one call.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'grader.js',
      code: `function evaluateQuiz(correctCount, totalQuestions, passMark = 70) {
  if (totalQuestions <= 0) return { percent: 0, passed: false };
  const safeCorrect = Math.max(0, Math.min(correctCount, totalQuestions));
  const percent = Math.round((safeCorrect / totalQuestions) * 100);
  return { percent, passed: percent >= passMark };
}`,
      explanation: 'Guards empty totals, computes rounded percentage, and evaluates pass threshold.',
    },
    tryIt: {
      prompt: 'Implement `gradeQuiz(correct, total)` returning `{ percent, passed }` with a 70% pass mark and zero-total guard.',
      hint: 'Check `if (total <= 0) return { percent: 0, passed: false };`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Implement gradeQuiz(correct, total)',
      instructions: 'Write `gradeQuiz(correct, total)` returning `{ percent, passed }` where `passed` is `true` when `percent >= 70`. Handle `total <= 0` safely.',
      starterCode: `function gradeQuiz(correct, total) {
  // Compute rounded percent and passed boolean (>= 70)
}`,
      solutionCode: `function gradeQuiz(correct, total) {
  if (total <= 0) {
    return { percent: 0, passed: false };
  }
  const clamped = Math.max(0, Math.min(correct, total));
  const percent = Math.round((clamped / total) * 100);
  return { percent, passed: percent >= 70 };
}`,
      hint: 'Compute `Math.round((clamped / total) * 100)` and return `{ percent, passed: percent >= 70 }`.',
      tests: [
        { description: 'Passes at 75% (3/4)', testCase: "JSON.stringify(gradeQuiz(3, 4)) === JSON.stringify({ percent: 75, passed: true })" },
        { description: 'Fails at 50% (2/4)', testCase: "JSON.stringify(gradeQuiz(2, 4)) === JSON.stringify({ percent: 50, passed: false })" },
        { description: 'Guards division by zero cleanly', testCase: "JSON.stringify(gradeQuiz(0, 0)) === JSON.stringify({ percent: 0, passed: false })" },
      ],
    },
    keyTakeaways: [
      'Always check `total <= 0` before dividing to prevent `NaN`.',
      'Return structured result objects `{ percent, passed }` instead of loose strings.',
      'Clamp numerical inputs so bad arguments never produce >100% scores.',
    ],
    quiz: {
      id: 'quiz_js_3_4_1',
      question: 'What does `0 / 0` evaluate to in JavaScript if left unguarded?',
      options: ['0', 'Infinity', 'NaN', 'null'],
      correctIndex: 2,
      explanation: '`0 / 0` evaluates to `NaN` (Not a Number), which breaks numeric comparisons silently.',
    },
  },

  'js-async-leaderboard-activity': {
    id: 'les_js_4_4_1',
    slug: 'js-async-leaderboard-activity',
    title: 'Activity: Leaderboard Formatter & Rank Sorter',
    summary: 'Sort learner records immutably with [...arr].sort() and format top-N summary objects cleanly.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Warning: JavaScript's `.sort()` mutates arrays in place! Let's build an immutable leaderboard sorter that ranks PupuPy learners safely.",
    conceptSections: [
      {
        heading: 'Immutable Sorting with Spread `[...list]`',
        paragraphs: [
          'Calling `learners.sort(...)` modifies the original array directly, causing subtle React UI bugs. Always clone first: `[...learners].sort((a, b) => b.xp - a.xp)`.',
          'Chain `.slice(0, topN)` to pick top performers cleanly.',
        ],
        callout: {
          type: 'note',
          title: 'Tie-Breaking Rules',
          content: 'When two learners tie on XP (`b.xp === a.xp`), sort alphabetically with `a.name.localeCompare(b.name)` for deterministic ordering.',
        },
      },
      {
        heading: 'Adding 1-Based Ranks',
        paragraphs: [
          'Map sorted items with index `(item, idx) => ({ ...item, rank: idx + 1 })` to attach rank badges cleanly.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'leaderboard.js',
      code: `function rankTopLearners(learners, limit = 3) {
  return [...learners]
    .sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map((learner, index) => ({ ...learner, rank: index + 1 }));
}`,
      explanation: 'Clones array, sorts descending by XP cleanly, slices top N, and attaches 1-based ranks.',
    },
    tryIt: {
      prompt: 'Write `rankTopLearners(learners, limit)` without mutating the input array, returning top `limit` learners with `rank` (`1, 2, ...`).',
      hint: 'Start with `[...learners].sort((a, b) => b.xp - a.xp).slice(0, limit)`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Build Immutable rankTopLearners',
      instructions: 'Implement `rankTopLearners(learners, limit)` returning top `limit` learners sorted highest XP first with `rank: index + 1`, leaving `learners` unmutated.',
      starterCode: `function rankTopLearners(learners, limit = 3) {
  // Clone, sort descending by xp, slice, and add rank
}`,
      solutionCode: `function rankTopLearners(learners, limit = 3) {
  return [...learners]
    .sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map((item, idx) => ({ ...item, rank: idx + 1 }));
}`,
      hint: 'Use `[...learners].sort((a, b) => b.xp - a.xp || a.name.localeCompare(b.name)).slice(0, limit).map((item, idx) => ({ ...item, rank: idx + 1 }))`.',
      tests: [
        { description: 'Ranks highest XP learner #1', testCase: "rankTopLearners([{name:'Hana',xp:120},{name:'Abebe',xp:300}], 2)[0].name === 'Abebe' && rankTopLearners([{name:'Hana',xp:120},{name:'Abebe',xp:300}], 2)[0].rank === 1" },
        { description: 'Respects limit parameter', testCase: "rankTopLearners([{name:'A',xp:10},{name:'B',xp:20},{name:'C',xp:30}], 2).length === 2" },
        { description: 'Does not mutate original array', testCase: "(() => { const src = [{name:'Hana',xp:10},{name:'Abebe',xp:90}]; rankTopLearners(src, 2); return src[0].name === 'Hana'; })()" },
      ],
    },
    keyTakeaways: [
      'Always clone with `[...arr]` before calling `.sort()` to prevent side-effect mutations.',
      'Provide a secondary tie-breaker comparator for deterministic UI ordering.',
      'Combine `.slice()` and `.map()` to shape top-N ranked items.',
    ],
    quiz: {
      id: 'quiz_js_4_4_1',
      question: 'Why do developers write `[...items].sort(...)` instead of `items.sort(...)`?',
      options: [
        'Because `.sort()` throws on arrays under 5 elements',
        'Because `.sort()` mutates the original array in place, whereas spreading creates a safe shallow copy',
        'Because spread syntax turns arrays into Sets',
        'Because `[...items]` reverses the array automatically',
      ],
      correctIndex: 1,
      explanation: 'Array.prototype.sort mutates its target in place; copying first preserves immutability.',
    },
  },
};
