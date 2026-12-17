import { LessonContentItem } from '../../types/lesson';

export const JS_LESSONS: Record<string, LessonContentItem> = {
  // ============================================================================
  // LEVEL 1: BEGINNER (PRO)
  // ============================================================================
  'const-let-and-primitives': {
    id: 'les_js_1_1_1',
    slug: 'const-let-and-primitives',
    title: 'Variables: const vs let & Primitive Types',
    summary: 'Why const should be your default and how JS distinguishes strings, numbers, and booleans.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "HTML is the skeleton and CSS is the outfit—JavaScript is the brain! Everything in JavaScript starts with storing facts safely inside variables using `const` and `let`.",
    conceptSections: [
      {
        heading: 'Default to `const`, Reach for `let` When Changing',
        paragraphs: [
          "Use `const` for values that won't be reassigned (names, tax rates, configuration). Use `let` only when a counter or score will be reassigned later. Never use legacy `var`!",
        ],
        callout: {
          type: 'tip',
          title: 'The Modern JS Rule',
          content: 'Start every variable with `const`. Only switch to `let` if you intentionally reassign it with `=` later.',
        },
      },
      {
        heading: 'Core Primitive Types',
        paragraphs: [
          "`string` ('PupuPy'), `number` (499 or 3.14), `boolean` (true/false), `null` (intentionally empty), and `undefined` (not assigned yet).",
        ],
        callout: {
          type: 'warning',
          title: 'Quotes Make Numbers Into Strings!',
          content: `'499' + 1 gives "4991" text concatenation, whereas 499 + 1 gives 500! Watch your quotes.`,
        },
      },
    ],
    example: {
      language: 'javascript',
      filename: 'variables.js',
      code: `const schoolName = "PupuPy";
let xp = 25;
xp = xp + 25;
const isPlusMember = false;
console.log(schoolName, xp, isPlusMember);`,
      explanation: '`schoolName` stays constant while `xp` increments safely using `let`.',
    },
    tryIt: {
      prompt: 'Declare `const track = "JavaScript"` and `let score = 50`, then add 25 to `score`.',
      hint: 'Use `let score = 50; score += 25;`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Store & Update Learner Variables',
      instructions: 'Create `const track = "JavaScript"` and `let xp = 25`, then update `xp` to `75`.',
      starterCode: `const track = "JavaScript";
let xp = 25;
// Update xp below
`,
      solutionCode: `const track = "JavaScript";
let xp = 25;
xp = 75;
console.log(track, xp);`,
      hint: 'Reassign `xp = 75;` (without repeating `let`).',
      tests: [
        { description: 'track equals "JavaScript"', testCase: "track === 'JavaScript'" },
        { description: 'xp was updated to 75', testCase: "xp === 75" },
      ],
    },
    keyTakeaways: [
      'Always prefer `const` unless a variable needs reassignment (`let`).',
      'Numbers, Strings, Booleans, null, and undefined are JavaScript primitives.',
      'Never use outdated `var`.',
    ],
    quiz: {
      id: 'quiz_js_1_1_1',
      question: 'Which keyword should be your default choice when declaring a variable that will NOT be reassigned?',
      options: ['var', 'let', 'const', 'static'],
      correctIndex: 2,
      explanation: '`const` prevents accidental reassignment bugs and communicates intent clearly.',
    },
  },

  'template-literals-and-operators': {
    id: 'les_js_1_1_2',
    slug: 'template-literals-and-operators',
    title: 'Template Literals (`${}`) & Strict Equality (===)',
    summary: 'Why triple equals saves you from JavaScript type coercion surprises.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Did you know in JavaScript `\"5\" == 5` is `true`, and `0 == \"\"` is ALSO `true`?! Loose equality (`==`) hides nasty bugs. Always use strict triple equals (`===`)!",
    conceptSections: [
      {
        heading: 'Clean String Interpolation with Backticks',
        paragraphs: [
          "Instead of clunky `'Hello ' + name + ', you earned ' + xp + ' XP!'`, wrap strings in backticks (`` ` ``) and embed expressions directly with `${...}`!",
        ],
        callout: {
          type: 'tip',
          title: 'Multi-Line Strings for Free',
          content: 'Template literals inside backticks preserve newlines cleanly without needing `\\n`.',
        },
      },
      {
        heading: 'Always Use `===` and `!==`',
        paragraphs: [
          "Strict equality (`===`) checks BOTH value AND data type, so `\"5\" === 5` is safely `false`.",
        ],
        callout: {
          type: 'warning',
          title: 'Ban Loose == From Your Code',
          content: 'Unless intentionally checking nullish values, always default to `===` and `!==`.',
        },
      },
    ],
    example: {
      language: 'javascript',
      filename: 'templates.js',
      code: `const name = "Selam";
const xp = 120;
const banner = \`Welcome back, \${name}! XP: \${xp}\`;
console.log(banner, 5 === "5"); // false`,
      explanation: 'Uses `${...}` inside backticks and strict `===` comparison.',
    },
    tryIt: {
      prompt: 'Create a `greeting` template string embedding `learner` and `level`.',
      hint: 'const greeting = `Hello ${learner}, welcome to ${level}!`;',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Format Message with Template Literal',
      instructions: 'Define `const summary` using a template literal (backticks) combining `plan` and `priceETB` to produce `"1 Year Pass: 2499 ETB"`.',
      starterCode: `const plan = "1 Year Pass";
const priceETB = 2499;
const summary = ""; // Replace with template literal
`,
      solutionCode: `const plan = "1 Year Pass";
const priceETB = 2499;
const summary = \`\${plan}: \${priceETB} ETB\`;`,
      hint: 'Use backticks: `${plan}: ${priceETB} ETB`.',
      tests: [
        { description: 'summary produces "1 Year Pass: 2499 ETB"', testCase: "summary === '1 Year Pass: 2499 ETB'" },
      ],
    },
    keyTakeaways: [
      'Wrap template literals in backticks `` ` `` and inject expressions via `${expr}`.',
      'Always use strict equality (`===` and `!==`) to prevent type-coercion surprises.',
    ],
    quiz: {
      id: 'quiz_js_1_1_2',
      question: 'What does `"10" === 10` evaluate to in JavaScript?',
      options: ['true', 'false', 'undefined', 'NaN'],
      correctIndex: 1,
      explanation: 'Strict equality (`===`) returns `false` because a string (`"10"`) and number (`10`) have different types.',
    },
  },

  'conditionals-and-boolean-logic': {
    id: 'les_js_1_2_1',
    slug: 'conditionals-and-boolean-logic',
    title: 'Conditionals, Logical Operators (&&, ||) & Ternaries',
    summary: 'Writing clean eligibility checks for free vs Plus access tiers.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Every paywall, quiz pass check, and login guard boils down to one core question: IF this condition is true, grant access; ELSE, show an upgrade prompt!",
    conceptSections: [
      {
        heading: 'Combining Rules with `&&` (AND) and `||` (OR)',
        paragraphs: [
          "`&&` requires BOTH sides to be true (`score >= 70 && hasSubmitted`). `||` passes if EITHER side is true (`globalOrder <= 2 || hasPlus`). `!` flips true/false.",
        ],
        callout: {
          type: 'note',
          title: 'PupuPy Paywall Formula',
          content: 'PupuPy checks `globalOrder <= 2 || subscription?.status === "ACTIVE"` before revealing Pro lessons!',
        },
      },
      {
        heading: 'Concise Ternary Expressions',
        paragraphs: [
          "For quick 2-branch assignments: `const badge = hasPlus ? \"Plus Active\" : \"Free Tier\";`.",
        ],
        callout: {
          type: 'tip',
          title: 'Avoid Deeply Nested Ternaries',
          content: 'Use clean `if / else if / else` statements whenever there are 3 or more branches.',
        },
      },
    ],
    example: {
      language: 'javascript',
      filename: 'access_check.js',
      code: `function canAccess(levelOrder, hasPlus) {
  if (levelOrder <= 2 || hasPlus) {
    return true;
  }
  return false;
}`,
      explanation: 'Grants access if the level is in the first 2 free tiers OR the learner holds Plus.',
    },
    tryIt: {
      prompt: 'Write an `isUnlocked` boolean expression returning true when `level <= 2 || hasPlus`.',
      hint: 'const isUnlocked = level <= 2 || hasPlus;',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Implement Paywall Gate Function',
      instructions: 'Write `function checkAccess(globalOrder, hasPlus)` returning `true` if `globalOrder <= 2` or `hasPlus` is true, and `false` otherwise.',
      starterCode: `function checkAccess(globalOrder, hasPlus) {
  // Return true or false
}
`,
      solutionCode: `function checkAccess(globalOrder, hasPlus) {
  return globalOrder <= 2 || hasPlus === true;
}`,
      hint: 'Return `globalOrder <= 2 || Boolean(hasPlus)`.',
      tests: [
        { description: 'Free level 1 unlocked without Plus', testCase: "checkAccess(1, false) === true" },
        { description: 'Free level 2 unlocked without Plus', testCase: "checkAccess(2, false) === true" },
        { description: 'Pro level 3 locked without Plus', testCase: "checkAccess(3, false) === false" },
        { description: 'Pro level 3 unlocked WITH Plus', testCase: "checkAccess(3, true) === true" },
      ],
    },
    keyTakeaways: [
      '`&&` requires all conditions true; `||` requires at least one condition true.',
      'Ternary `cond ? a : b` simplifies single-line binary choices.',
    ],
    quiz: {
      id: 'quiz_js_1_2_1',
      question: 'When `globalOrder = 5` and `hasPlus = false`, what does `globalOrder <= 2 || hasPlus` return?',
      options: ['true', 'false', '5', 'undefined'],
      correctIndex: 1,
      explanation: 'Both `5 <= 2` and `false` are false, so the `||` expression evaluates to `false`.',
    },
  },

  'for-and-while-loops': {
    id: 'les_js_1_2_2',
    slug: 'for-and-while-loops',
    title: 'Automating Repetition: for & while Loops',
    summary: 'Iterating over ranges and avoiding infinite loop freezes.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Would you write `console.log(lesson)` 16 times by hand? Loops automate repetitive calculations cleanly in 3 lines!",
    conceptSections: [
      {
        heading: 'Classic `for` Loops & `for...of`',
        paragraphs: [
          "A `for (let i = 1; i <= 5; i++)` loop runs a predictable number of times. When looping over array items, `for (const item of items)` is even cleaner!",
        ],
        callout: {
          type: 'warning',
          title: 'Beware Infinite Loops!',
          content: 'In a `while` loop, make sure the loop variable changes on every pass so the exit condition eventually becomes false!',
        },
      },
      {
        heading: 'Accumulator Pattern',
        paragraphs: [
          "Start with `let total = 0;` BEFORE the loop, and add `total += xp` inside each iteration.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'sum_xp.js',
      code: `let totalXp = 0;
for (let i = 1; i <= 4; i++) {
  totalXp += 25;
}
console.log("Level XP:", totalXp); // 100`,
      explanation: 'Accumulates 25 XP across 4 completed lessons.',
    },
    tryIt: {
      prompt: 'Use a `for` loop from `1` to `5` to sum numbers into `let sum = 0`.',
      hint: 'for (let i = 1; i <= 5; i++) { sum += i; }',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Loop Accumulator Challenge',
      instructions: 'Write `function sumUpTo(n)` that uses a loop to return `1 + 2 + ... + n`.',
      starterCode: `function sumUpTo(n) {
  let sum = 0;
  // Loop from 1 to n
  return sum;
}
`,
      solutionCode: `function sumUpTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}`,
      hint: 'Inside for (let i = 1; i <= n; i++), add i to sum.',
      tests: [
        { description: 'sumUpTo(1) returns 1', testCase: "sumUpTo(1) === 1" },
        { description: 'sumUpTo(5) returns 15', testCase: "sumUpTo(5) === 15" },
        { description: 'sumUpTo(10) returns 55', testCase: "sumUpTo(10) === 55" },
      ],
    },
    keyTakeaways: [
      'Use `for` when repeating a known number of times and `for...of` for arrays.',
      'Initialize accumulator variables BEFORE the loop begins.',
    ],
    quiz: {
      id: 'quiz_js_1_2_2',
      question: 'How many times does `for (let i = 0; i < 4; i++)` execute?',
      options: ['3 times', '4 times', '5 times', 'Infinite'],
      correctIndex: 1,
      explanation: 'It runs for `i = 0, 1, 2, 3` — exactly 4 iterations.',
    },
  },

  'functions-and-return-values': {
    id: 'les_js_1_3_1',
    slug: 'functions-and-return-values',
    title: 'Function Declarations, Arrow Syntax & Return Values',
    summary: 'Returning computed values instead of just logging to the console.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "The #1 beginner JavaScript confusion: writing `console.log(result)` inside a function and wondering why the caller received `undefined`! Only `return` actually hands a value back.",
    conceptSections: [
      {
        heading: 'Parameters In, `return` Out',
        paragraphs: [
          "Think of a function like a coffee grinder: beans go in (parameters), fresh ground coffee comes out (`return`). `console.log` only prints to the developer window and exits empty-handed (`undefined`).",
          "Modern JS also loves concise arrow functions: `const double = (n) => n * 2;`.",
        ],
        callout: {
          type: 'warning',
          title: '`return` Exits Immediately',
          content: 'Any code placed on lines AFTER a `return` statement inside the same branch is unreachable and never runs.',
        },
      },
      {
        heading: 'Default Parameters',
        paragraphs: [
          "Write `function greet(name = \"Learner\")` so callers omitting an argument still get a clean fallback.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'arrow.js',
      code: `const calcDiscount = (price, pct = 10) => {
  return price - (price * pct) / 100;
};
console.log(calcDiscount(500)); // 450`,
      explanation: 'Uses an arrow function with a default 10% parameter and returns the discounted price.',
    },
    tryIt: {
      prompt: 'Write an arrow function `toETB` converting USD to ETB (`usd * 120`).',
      hint: 'const toETB = (usd) => usd * 120;',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Calculate Quiz Score Percentage',
      instructions: 'Write `const calcPercent = (correct, total) => ...` returning rounded percentage `0..100` (return `0` if `total <= 0`).',
      starterCode: `const calcPercent = (correct, total) => {
  // Handle total <= 0 and return rounded percentage
};
`,
      solutionCode: `const calcPercent = (correct, total) => {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
};`,
      hint: 'Guard `if (total <= 0) return 0;` then return `Math.round((correct / total) * 100)`.',
      tests: [
        { description: 'calcPercent(3, 4) returns 75', testCase: "calcPercent(3, 4) === 75" },
        { description: 'calcPercent(2, 3) rounds to 67', testCase: "calcPercent(2, 3) === 67" },
        { description: 'calcPercent(0, 0) safely returns 0', testCase: "calcPercent(0, 0) === 0" },
      ],
    },
    keyTakeaways: [
      'Always use `return` to pass values back to callers; `console.log` only prints.',
      'Arrow functions `(args) => expr` offer crisp syntax for callbacks and helpers.',
    ],
    quiz: {
      id: 'quiz_js_1_3_1',
      question: 'If a function logs an answer with `console.log(42)` but has no `return` statement, what does calling it evaluate to?',
      options: ['42', 'null', 'undefined', 'true'],
      correctIndex: 2,
      explanation: 'Functions without an explicit `return` automatically return `undefined`.',
    },
  },

  'block-scope-and-clean-code': {
    id: 'les_js_1_3_2',
    slug: 'block-scope-and-clean-code',
    title: 'Block Scope & Writing Pure Functions',
    summary: 'Keeping variables contained to prevent subtle state bugs.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "Why do `let` and `const` live strictly inside `{ ... }` curly braces? Because isolating variables stops helper functions from accidentally clobbering each other's data!",
    conceptSections: [
      {
        heading: 'Block Scope Protection',
        paragraphs: [
          "Variables declared with `let` or `const` inside an `if` block, loop, or function cannot leak outside those braces.",
        ],
        callout: {
          type: 'tip',
          title: 'Pure Functions Are Easy to Unit-Test',
          content: 'A Pure Function depends ONLY on its arguments and never mutates external variables—making it effortless to test in Vitest or node:test!',
        },
      },
      {
        heading: 'Early Returns Keep Nesting Flat',
        paragraphs: [
          "Instead of wrapping 40 lines inside `if (user) { if (active) { ... } }`, return early on failure (`if (!user) return null;`)!",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'pure.js',
      code: `function addXp(currentXp, bonus) {
  if (bonus <= 0) return currentXp;
  return currentXp + bonus;
}`,
      explanation: 'Pure function: never mutates globals and uses an early guard return.',
    },
    tryIt: {
      prompt: 'Write a pure function `formatTitle(name)` returning `"Track: " + name.trim()`.',
      hint: 'function formatTitle(name) { return "Track: " + name.trim(); }',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Pure Rank Tier Calculator',
      instructions: 'Write a pure function `getRank(xp)` returning `"Master"` if `xp >= 500`, `"Explorer"` if `xp >= 100`, otherwise `"Beginner"`.',
      starterCode: `function getRank(xp) {
  // Use clean early returns
}
`,
      solutionCode: `function getRank(xp) {
  if (xp >= 500) return "Master";
  if (xp >= 100) return "Explorer";
  return "Beginner";
}`,
      hint: 'Check >= 500 first, then >= 100, then default to "Beginner".',
      tests: [
        { description: 'xp 600 => Master', testCase: "getRank(600) === 'Master'" },
        { description: 'xp 150 => Explorer', testCase: "getRank(150) === 'Explorer'" },
        { description: 'xp 25 => Beginner', testCase: "getRank(25) === 'Beginner'" },
      ],
    },
    keyTakeaways: [
      '`let` and `const` stay strictly scoped inside their enclosing `{ ... }` block.',
      'Pure functions avoid side effects and are trivial to unit-test.',
      'Early returns flatten deeply nested conditionals.',
    ],
    quiz: {
      id: 'quiz_js_1_3_2',
      question: 'What defines a Pure Function?',
      options: [
        'It only uses single-letter variable names',
        'Given the same inputs, it always returns the same output with zero side effects',
        'It contains no return statement',
        'It must be async',
      ],
      correctIndex: 1,
      explanation: 'Pure functions rely solely on arguments and do not mutate external state.',
    },
  },

  // ============================================================================
  // LEVEL 2: INTERMEDIATE (PRO)
  // ============================================================================
  'arrays-map-and-filter': {
    id: 'les_js_2_1_1',
    slug: 'arrays-map-and-filter',
    title: 'Arrays & Modern Transforms: map(), filter() & find()',
    summary: 'Transforming curriculum arrays without mutating the original list.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "In React and modern JS, you rarely mutate arrays with `.push()` inside UI renders! Instead, `.filter()` picks matching lessons and `.map()` transforms them into cards cleanly.",
    conceptSections: [
      {
        heading: 'Immutable `.map()` and `.filter()`',
        paragraphs: [
          "`.map(fn)` returns a brand new array of the same length with transformed items. `.filter(predicate)` returns a new array keeping ONLY elements where the test returns true.",
          "`.find(predicate)` returns the VERY FIRST matching element (or `undefined`).",
        ],
        callout: {
          type: 'tip',
          title: 'Chain Them Together!',
          content: '`lessons.filter(l => l.xp >= 30).map(l => l.title)` filters and formats in two readable lines!',
        },
      },
      {
        heading: 'Never Mutate Shared State',
        paragraphs: [
          "Remember `.sort()` mutates arrays in place—use `[...items].sort(...)` or `.toSorted(...)` to keep original arrays intact.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'array_methods.js',
      code: `const levels = [
  { name: "Beginner", order: 1 },
  { name: "Intermediate", order: 2 },
  { name: "Advanced", order: 3 },
];
const freeNames = levels.filter(l => l.order <= 2).map(l => l.name);`,
      explanation: 'Filters free levels and maps them into an array of title strings.',
    },
    tryIt: {
      prompt: 'Filter `scores` for values `>= 70` using `.filter()`.',
      hint: 'const passing = scores.filter(s => s >= 70);',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Filter & Transform Curriculum Data',
      instructions: 'Given `lessons`, compute `const titles` containing ONLY titles of published lessons (`l.published === true`) using `.filter()` and `.map()`.',
      starterCode: `const lessons = [
  { title: "HTML Tags", published: true },
  { title: "Draft Lesson", published: false },
  { title: "CSS Grid", published: true },
];
const titles = []; // Replace using .filter().map()
`,
      solutionCode: `const lessons = [
  { title: "HTML Tags", published: true },
  { title: "Draft Lesson", published: false },
  { title: "CSS Grid", published: true },
];
const titles = lessons.filter((l) => l.published).map((l) => l.title);`,
      hint: 'Use lessons.filter(l => l.published).map(l => l.title).',
      tests: [
        { description: 'titles includes 2 published titles', testCase: "Array.isArray(titles) && titles.length === 2" },
        { description: 'Matches expected titles', testCase: "titles[0] === 'HTML Tags' && titles[1] === 'CSS Grid'" },
      ],
    },
    keyTakeaways: [
      '`.map()` transforms every element into a new array.',
      '`.filter()` selects matching elements into a new array.',
      '`.find()` returns the first matching object directly.',
    ],
    quiz: {
      id: 'quiz_js_2_1_1',
      question: 'Which array method returns ONLY the first matching object (not an array)?',
      options: ['.filter()', '.map()', '.find()', '.reduce()'],
      correctIndex: 2,
      explanation: '`.find()` stops at the first matching element and returns it directly (or `undefined`).',
    },
  },

  'objects-and-destructuring': {
    id: 'les_js_2_1_2',
    slug: 'objects-and-destructuring',
    title: 'Objects, Destructuring & Spread (...)',
    summary: 'Extracting user profile fields and cloning objects cleanly.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Objects store named properties like `{ name: 'Abebe', xp: 150, hasPlus: true }`. Destructuring lets you unpack the exact fields you need in one elegant line!",
    conceptSections: [
      {
        heading: 'Unpacking with `{ a, b } = obj`',
        paragraphs: [
          "Instead of `const name = user.name; const xp = user.xp;`, write `const { name, xp } = user;`!",
          "Use optional chaining `user?.subscription?.status` when nested objects might be null.",
        ],
        callout: {
          type: 'tip',
          title: 'Cloning & Updating with Spread `...`',
          content: '`const updated = { ...user, xp: user.xp + 25 };` creates a fresh updated copy without mutating the original!',
        },
      },
      {
        heading: 'Safe Defaults in Destructuring',
        paragraphs: [
          "`const { streak = 1 } = profile;` guarantees a safe fallback if `streak` is undefined.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'objects.js',
      code: `const user = { name: "Hana", xp: 100 };
const { name, xp } = user;
const nextUser = { ...user, xp: xp + 25 };`,
      explanation: 'Destructures `name` and `xp`, then creates a new object with updated XP.',
    },
    tryIt: {
      prompt: 'Create `updatedProfile` by spreading `profile` and setting `hasPlus: true`.',
      hint: 'const updatedProfile = { ...profile, hasPlus: true };',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Immutable Profile Upgrade with Spread',
      instructions: 'Destructure `xp` from `profile`, and create `const upgraded` with all `profile` fields plus `xp: xp + 50` and `hasPlus: true`.',
      starterCode: `const profile = { name: "Dawit", xp: 100, hasPlus: false };
// Destructure and create upgraded
`,
      solutionCode: `const profile = { name: "Dawit", xp: 100, hasPlus: false };
const { xp } = profile;
const upgraded = { ...profile, xp: xp + 50, hasPlus: true };`,
      hint: 'Use `const upgraded = { ...profile, xp: profile.xp + 50, hasPlus: true };`.',
      tests: [
        { description: 'Original profile stays unchanged', testCase: "profile.xp === 100 && profile.hasPlus === false" },
        { description: 'upgraded preserves name and updates xp + hasPlus', testCase: "upgraded.name === 'Dawit' && upgraded.xp === 150 && upgraded.hasPlus === true" },
      ],
    },
    keyTakeaways: [
      'Object destructuring unpacks properties cleanly: `const { id, name } = user`.',
      'Use spread `{ ...obj, key: newVal }` to create updated copies immutably.',
      'Use optional chaining `?.` to avoid null-reference crashes.',
    ],
    quiz: {
      id: 'quiz_js_2_1_2',
      question: 'What does `const copy = { ...user, xp: 200 };` accomplish?',
      options: [
        'Mutates the original `user.xp` in place',
        'Creates a shallow copy of `user` with `xp` set to 200 without modifying `user`',
        'Deletes all keys except `xp`',
        'Throws a syntax error',
      ],
      correctIndex: 1,
      explanation: 'Object spread clones existing properties into a new object and applies later overrides.',
    },
  },

  'query-selector-and-textcontent': {
    id: 'les_js_2_2_1',
    slug: 'query-selector-and-textcontent',
    title: 'querySelector() & Safe textContent Updates',
    summary: 'Finding elements by CSS selector and updating text safely without XSS risks.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "JavaScript sees your HTML page as a live tree called the DOM (Document Object Model). Using the exact same CSS selectors you already mastered, JS can grab any heading or button and update it instantly!",
    conceptSections: [
      {
        heading: 'Selecting Elements Cleanly',
        paragraphs: [
          "`document.querySelector('.title')` grabs the first matching element; `document.querySelectorAll('.card')` grabs all matching elements as a list.",
        ],
        callout: {
          type: 'warning',
          title: 'Prefer `textContent` Over `innerHTML`',
          content: 'Never inject untrusted user strings via `.innerHTML`—an attacker could inject malicious `<script>` tags (XSS)! Always use `.textContent` for text updates.',
        },
      },
      {
        heading: 'Null-Checking DOM Queries',
        paragraphs: [
          "If a selector finds nothing, `querySelector` returns `null`. Check `if (el)` before reading properties.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'dom_text.js',
      code: `const statusEl = document.querySelector('#status');
if (statusEl) {
  statusEl.textContent = "Lesson Complete! +25 XP";
}`,
      explanation: 'Safely locates `#status` and updates its text using `.textContent`.',
    },
    tryIt: {
      prompt: 'Update `#greeting` text using `document.querySelector` and `.textContent`.',
      hint: 'document.querySelector("#greeting").textContent = "...";',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Safe DOM Text Update',
      instructions: 'Write `function setStatus(doc, message)` that finds `#status` via `doc.querySelector` and safely sets its `textContent` to `message`.',
      starterCode: `function setStatus(doc, message) {
  // Select #status and update textContent
}
`,
      solutionCode: `function setStatus(doc, message) {
  const el = doc.querySelector('#status');
  if (el) el.textContent = message;
}`,
      hint: 'Use const el = doc.querySelector("#status"); if (el) el.textContent = message;.',
      tests: [
        { description: 'Updates #status textContent safely', testCase: "(() => { const mock = { textContent: '' }; const d = { querySelector: (s) => s === '#status' ? mock : null }; setStatus(d, 'Done!'); return mock.textContent === 'Done!'; })()" },
        { description: 'Handles missing element without crashing', testCase: "(() => { setStatus({ querySelector: () => null }, 'Done'); return true; })()" },
      ],
    },
    keyTakeaways: [
      'Use CSS selectors with `document.querySelector()` and `querySelectorAll()`.',
      'Always prefer `.textContent` over `.innerHTML` to prevent XSS vulnerabilities.',
    ],
    quiz: {
      id: 'quiz_js_2_2_1',
      question: 'Why should user-supplied text be assigned with `.textContent` instead of `.innerHTML`?',
      options: [
        'innerHTML cannot render English characters',
        'textContent prevents HTML/script injection (XSS) attacks automatically',
        'textContent also parses Markdown',
        'innerHTML is slower only on CSS files',
      ],
      correctIndex: 1,
      explanation: '`.textContent` inserts literal plain text without parsing HTML tags or scripts.',
    },
  },

  'classlist-and-create-element': {
    id: 'les_js_2_2_2',
    slug: 'classlist-and-create-element',
    title: 'Toggling Classes (classList) & Creating Elements',
    summary: 'Building new list items in JavaScript and appending them to the DOM.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Don't manually fiddle with `el.style.backgroundColor` across 10 properties! Toggle a clean CSS class with `el.classList.toggle('active')`, and build brand-new DOM elements safely using `document.createElement`!",
    conceptSections: [
      {
        heading: 'Clean Styling with `classList`',
        paragraphs: [
          "`.classList.add('done')`, `.classList.remove('done')`, `.classList.toggle('dark')`, and `.classList.contains('active')` keep CSS rules in your stylesheet where they belong.",
        ],
        callout: {
          type: 'tip',
          title: 'Dark Mode Toggle in One Line',
          content: '`document.documentElement.classList.toggle("dark")` is literally how PupuPy switches between Light and Dark themes!',
        },
      },
      {
        heading: 'Creating Elements Programmatically',
        paragraphs: [
          "`const li = document.createElement('li'); li.textContent = label; list.appendChild(li);` safely creates and attaches new nodes.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'dom_create.js',
      code: `const li = document.createElement('li');
li.textContent = 'Completed Lesson 1';
li.classList.add('completed');`,
      explanation: 'Creates an `<li>`, assigns safe text, and attaches a CSS state class.',
    },
    tryIt: {
      prompt: 'Write a helper toggling the `"completed"` class on a DOM element.',
      hint: 'el.classList.toggle("completed");',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'DOM Class Toggle Helper',
      instructions: 'Write `function markElementDone(el)` that removes `"pending"` and adds `"completed"` via `el.classList`.',
      starterCode: `function markElementDone(el) {
  // Update classList cleanly
}
`,
      solutionCode: `function markElementDone(el) {
  el.classList.remove('pending');
  el.classList.add('completed');
}`,
      hint: 'Call el.classList.remove("pending") and el.classList.add("completed").',
      tests: [
        { description: 'Removes pending and adds completed', testCase: "(() => { const set = new Set(['pending']); const el = { classList: { remove: (c) => set.delete(c), add: (c) => set.add(c) } }; markElementDone(el); return !set.has('pending') && set.has('completed'); })()" },
      ],
    },
    keyTakeaways: [
      'Use `el.classList.add/remove/toggle` instead of inline CSS strings.',
      'Build new nodes safely with `document.createElement` + `textContent`.',
    ],
    quiz: {
      id: 'quiz_js_2_2_2',
      question: 'Which `classList` method adds a class if absent OR removes it if already present?',
      options: ['switch()', 'flip()', 'toggle()', 'invert()'],
      correctIndex: 2,
      explanation: '`classList.toggle("className")` alternates presence cleanly.',
    },
  },

  'rendering-arrays-to-dom': {
    id: 'les_js_2_3_1',
    slug: 'rendering-arrays-to-dom',
    title: 'Rendering Data Arrays into Live HTML Cards',
    summary: 'Turning JavaScript lesson objects into clean DOM lists.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Data lives in arrays of objects (`[{ title, xp }]`), while screens show HTML elements. Bridging that gap—turning pure data into rendered lists—is the foundation of React itself!",
    conceptSections: [
      {
        heading: 'Clear, Build, Append',
        paragraphs: [
          "To re-render a list cleanly from an array: clear old children (`container.replaceChildren()`), loop through items creating elements with `createElement` + `textContent`, and append them.",
        ],
        callout: {
          type: 'tip',
          title: 'Batching with DocumentFragment',
          content: 'Building items inside `document.createDocumentFragment()` and appending once avoids repeated browser repaints on huge lists!',
        },
      },
      {
        heading: 'Data-Driven UI',
        paragraphs: [
          "When state changes, update the data array first and re-render from data—never treat DOM text as your database.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'render_list.js',
      code: `function formatCards(items) {
  return items.map(item => \`\${item.title} (+\${item.xp} XP)\`);
}`,
      explanation: 'Separates data transformation cleanly from DOM node insertion.',
    },
    tryIt: {
      prompt: 'Write `formatLessonSummary(lessons)` mapping objects into `"Title - 25 XP"` strings.',
      hint: 'return lessons.map(l => `${l.title} - ${l.xp} XP`);',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Render-Ready Data Formatter',
      instructions: 'Write `function buildSummaryRows(lessons)` returning an array of strings formatted as `"[DONE] Title"` if `l.done` is true, or `"[TODO] Title"` if false.',
      starterCode: `function buildSummaryRows(lessons) {
  // Map lessons into formatted strings
}
`,
      solutionCode: `function buildSummaryRows(lessons) {
  return lessons.map((l) => (l.done ? \`[DONE] \${l.title}\` : \`[TODO] \${l.title}\`));
}`,
      hint: 'Use lessons.map(l => l.done ? `[DONE] ${l.title}` : `[TODO] ${l.title}`).',
      tests: [
        { description: 'Formats done and todo rows cleanly', testCase: "(() => { const res = buildSummaryRows([{ title: 'HTML', done: true }, { title: 'CSS', done: false }]); return res[0] === '[DONE] HTML' && res[1] === '[TODO] CSS'; })()" },
      ],
    },
    keyTakeaways: [
      'Keep application state in JS arrays/objects and render the DOM as a pure reflection of that data.',
      'Use `.replaceChildren()` or `DocumentFragment` for clean, fast list updates.',
    ],
    quiz: {
      id: 'quiz_js_2_3_1',
      question: 'Why is keeping truth in a JS array and re-rendering the DOM better than storing state inside HTML text?',
      options: [
        'HTML cannot store strings',
        'JS data structures are easy to filter, sort, persist, and validate reliably',
        'DOM elements delete themselves every minute',
        'JavaScript arrays automatically save to Firebase',
      ],
      correctIndex: 1,
      explanation: 'Separating data state from UI presentation makes sorting, filtering, and persistence effortless.',
    },
  },

  'js-dom-counter-lab': {
    id: 'les_js_2_3_2',
    slug: 'js-dom-counter-lab',
    title: 'Lab: Interactive XP Progress Tracker Widget',
    summary: 'Build a live XP calculator that updates DOM bars dynamically.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "Let's combine arrays, objects, math, and percentage bounds to build the core logic behind PupuPy's own XP & Level progress ring!",
    conceptSections: [
      {
        heading: 'Clamping Progress Safely Between 0% and 100%',
        paragraphs: [
          "Division can accidentally produce `120%` or `NaN` when `total === 0`! Wrapping with `Math.min(100, Math.max(0, pct))` protects your UI progress bar from overflowing its track.",
        ],
        callout: {
          type: 'note',
          title: 'Defensive Division by Zero',
          content: 'Always check `if (total <= 0) return 0;` before dividing.',
        },
      },
      {
        heading: 'Computing Rank from Total XP',
        paragraphs: [
          "Every 200 XP promotes the learner one tier upward.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'xp_widget.js',
      code: `function getLevelStats(completed, total) {
  if (total <= 0) return { pct: 0, label: '0%' };
  const pct = Math.min(100, Math.round((completed / total) * 100));
  return { pct, label: \`\${pct}%\` };
}`,
      explanation: 'Safely computes rounded percentage and formatted label.',
    },
    tryIt: {
      prompt: 'Write `computeProgress(completedIds, totalLessons)` returning `{ completed, total, percent }`.',
      hint: 'Guard totalLessons <= 0 and use Math.min(100, Math.round((completed / totalLessons) * 100)).',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'JS Intermediate Lab: XP & Progress Engine',
      instructions: 'Write `function computeProgress(completedCount, totalCount)` returning `{ completed, total, percent }` clamped 0..100.',
      starterCode: `function computeProgress(completedCount, totalCount) {
  // Return { completed, total, percent }
}
`,
      solutionCode: `function computeProgress(completedCount, totalCount) {
  if (totalCount <= 0) return { completed: 0, total: 0, percent: 0 };
  const safeCompleted = Math.max(0, Math.min(totalCount, completedCount));
  const percent = Math.round((safeCompleted / totalCount) * 100);
  return { completed: safeCompleted, total: totalCount, percent };
}`,
      hint: 'Return { completed: 0, total: 0, percent: 0 } if totalCount <= 0, otherwise compute rounded percentage.',
      tests: [
        { description: 'Handles 2 of 4 => 50%', testCase: "computeProgress(2, 4).percent === 50" },
        { description: 'Handles 0 total safely => 0%', testCase: "computeProgress(3, 0).percent === 0" },
        { description: 'Clamps over-completion to 100%', testCase: "computeProgress(10, 4).percent === 100" },
      ],
    },
    keyTakeaways: [
      'Always guard division against zero denominators.',
      'Clamp UI percentages cleanly between 0 and 100.',
    ],
    quiz: {
      id: 'quiz_js_2_3_2',
      question: 'What does `Math.min(100, Math.max(0, 135))` return?',
      options: ['0', '135', '100', '35'],
      correctIndex: 2,
      explanation: '`Math.max(0, 135)` is 135, then `Math.min(100, 135)` clamps it down to 100.',
    },
  },

  // ============================================================================
  // LEVEL 3: ADVANCED (PRO)
  // ============================================================================
  'addeventlistener-and-event-object': {
    id: 'les_js_3_1_1',
    slug: 'addeventlistener-and-event-object',
    title: 'addEventListener() & Inspecting the Event Object',
    summary: 'Handling click, input, and submit events without inline HTML attributes.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Instead of messy `<button onclick=\"doSomething()\">` mixed into HTML, modern JavaScript listens cleanly using `addEventListener('click', handler)`—and hands you an `event` object packed with context!",
    conceptSections: [
      {
        heading: 'Pass the Function Reference, Not the Call!',
        paragraphs: [
          "Write `btn.addEventListener('click', handleClick)` WITHOUT `()`! Adding `()` runs the function immediately on page load instead of waiting for the user's click.",
        ],
        callout: {
          type: 'warning',
          title: 'Common Bug: `handleClick()` vs `handleClick`',
          content: 'Never write `addEventListener("click", save())` unless `save()` itself returns a callback function!',
        },
      },
      {
        heading: 'Reading `event.target` and `event.key`',
        paragraphs: [
          "`event.target.value` reads live input text on `'input'` events, while `event.key === 'Escape'` detects Escape key presses to close modals cleanly.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'events.js',
      code: `function onKeyAction(event) {
  if (event.key === 'Escape') return 'CLOSE_MODAL';
  if (event.key === 'Enter') return 'SUBMIT';
  return 'IGNORE';
}`,
      explanation: 'Inspects `event.key` cleanly inside keyboard listeners.',
    },
    tryIt: {
      prompt: 'Write `handleShortcut(event)` returning `"CLOSE"` on `"Escape"` and `"SAVE"` on `"Enter"`.',
      hint: 'Check `event.key === "Escape"` and `event.key === "Enter"`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Keyboard Shortcut Handler',
      instructions: 'Write `function handleShortcut(event)` returning `"CLOSE"` when `event.key === "Escape"`, `"SUBMIT"` when `event.key === "Enter"`, else `null`.',
      starterCode: `function handleShortcut(event) {
  // Inspect event.key
}
`,
      solutionCode: `function handleShortcut(event) {
  if (event?.key === 'Escape') return 'CLOSE';
  if (event?.key === 'Enter') return 'SUBMIT';
  return null;
}`,
      hint: 'Compare event.key strictly with "Escape" and "Enter".',
      tests: [
        { description: 'Escape returns CLOSE', testCase: "handleShortcut({ key: 'Escape' }) === 'CLOSE'" },
        { description: 'Enter returns SUBMIT', testCase: "handleShortcut({ key: 'Enter' }) === 'SUBMIT'" },
        { description: 'Other keys return null', testCase: "handleShortcut({ key: 'a' }) === null" },
      ],
    },
    keyTakeaways: [
      'Register listeners with `addEventListener(type, fn)` without trailing `()`.',
      'Inspect `event.target`, `event.key`, and `event.currentTarget` for rich event context.',
    ],
    quiz: {
      id: 'quiz_js_3_1_1',
      question: 'What happens if you write `btn.addEventListener("click", submitForm())` with parentheses?',
      options: [
        'It waits until double-click',
        '`submitForm()` executes immediately on setup instead of waiting for a click',
        'It throws a CSS error',
        'It triggers twice on click',
      ],
      correctIndex: 1,
      explanation: 'Parentheses invoke the function right away and pass its return value instead of the handler reference.',
    },
  },

  'event-bubbling-and-delegation': {
    id: 'les_js_3_1_2',
    slug: 'event-bubbling-and-delegation',
    title: 'Event Bubbling & Delegation Patterns',
    summary: 'Handling clicks across 100 dynamic list items using a single parent listener.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Suppose your curriculum list has 99 lessons. Attaching 99 separate click listeners wastes memory and breaks whenever a new lesson is added dynamically! Event Delegation solves both with ONE parent listener.",
    conceptSections: [
      {
        heading: 'How Events Bubble Upward',
        paragraphs: [
          "When you click a `<span>` inside a `<button>` inside a `<ul>`, the click bubbles upward through every ancestor! `event.target` is the exact element clicked; `event.target.closest('[data-id]')` walks up cleanly to find the button/row.",
        ],
        callout: {
          type: 'tip',
          title: 'The `closest()` Secret Weapon',
          content: 'Always use `const row = event.target.closest("[data-lesson-id]")` so clicking an icon INSIDE a lesson row still finds the parent row!',
        },
      },
      {
        heading: 'Stopping Propagation Carefully',
        paragraphs: [
          "Use `event.stopPropagation()` only when nested interactive controls shouldn't also trigger an outer card click.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'delegation.js',
      code: `function extractDelegatedId(target) {
  const item = target?.closest?.('[data-lesson-id]');
  return item ? item.dataset.lessonId : null;
}`,
      explanation: 'Safely walks upward via `.closest()` to find `data-lesson-id`.',
    },
    tryIt: {
      prompt: 'Write `getClickedAction(target)` reading `closest("[data-action]")?.dataset?.action || null`.',
      hint: 'Check target.closest("[data-action]") safely.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Event Delegation Extractor',
      instructions: 'Write `function getDelegatedAction(target)` that finds the nearest `[data-action]` via `target.closest("[data-action]")` and returns `el.dataset.action` or `null`.',
      starterCode: `function getDelegatedAction(target) {
  // Use closest('[data-action]')
}
`,
      solutionCode: `function getDelegatedAction(target) {
  const match = target?.closest?.('[data-action]');
  return match?.dataset?.action ?? null;
}`,
      hint: 'Call target?.closest?.("[data-action]") and return match?.dataset?.action ?? null.',
      tests: [
        { description: 'Extracts action from matching ancestor', testCase: "getDelegatedAction({ closest: (s) => s === '[data-action]' ? { dataset: { action: 'complete' } } : null }) === 'complete'" },
        { description: 'Returns null when no ancestor matches', testCase: "getDelegatedAction({ closest: () => null }) === null" },
      ],
    },
    keyTakeaways: [
      'Events bubble upward from the clicked child to parent containers.',
      'Event delegation puts ONE listener on a parent and checks `event.target.closest(...)`.',
    ],
    quiz: {
      id: 'quiz_js_3_1_2',
      question: 'Which DOM method finds the nearest matching ancestor element (or self) when implementing Event Delegation?',
      options: ['querySelector()', 'closest()', 'parentNode()', 'matches()'],
      correctIndex: 1,
      explanation: '`event.target.closest(selector)` safely locates the clicked card/button even if an inner icon span was clicked.',
    },
  },

  'prevent-default-and-form-data': {
    id: 'les_js_3_2_1',
    slug: 'prevent-default-and-form-data',
    title: 'e.preventDefault() & Custom Form Validation',
    summary: 'Intercepting form submissions to validate inputs cleanly in JS.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Ever clicked 'Submit' on a form and watched the entire page flash and wipe your work? That's the browser's default HTTP form reload! One line—`event.preventDefault()`—lets JavaScript handle submission smoothly.",
    conceptSections: [
      {
        heading: 'Listen on the `<form>` `submit` Event, Not Button Click',
        paragraphs: [
          "Attaching `form.addEventListener('submit', ...)` catches BOTH clicking the submit button AND pressing Enter inside any input field!",
          "First line inside the handler: `event.preventDefault()`. Then validate trimmed strings before calling your API.",
        ],
        callout: {
          type: 'tip',
          title: 'Validate Ethiopian Mobile Numbers Cleanly',
          content: 'Check `/^09\\d{8}$/.test(phone.trim())` before initiating a Telebirr checkout request!',
        },
      },
      {
        heading: 'Never Silently Substitute Invalid Required Inputs',
        paragraphs: [
          "If a required field is blank or malformed, surface a clear inline error message rather than silently inventing fake defaults.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'form_validate.js',
      code: `function validateTelebirrPhone(raw) {
  const cleaned = (raw || '').trim();
  if (!/^09\\d{8}$/.test(cleaned)) {
    return { valid: false, error: 'Enter 10 digits starting with 09' };
  }
  return { valid: true, phone: cleaned };
}`,
      explanation: 'Trims input and validates 10-digit Ethiopian Telebirr format strictly.',
    },
    tryIt: {
      prompt: 'Write `validatePhone(phone)` returning true only for strings matching `09` followed by 8 digits.',
      hint: 'Use `/^09\\d{8}$/.test(phone.trim())`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Telebirr Phone Validator',
      instructions: 'Write `function validateTelebirrPhone(phone)` returning `{ valid: true }` when trimmed input matches `/^09\\d{8}$/`, otherwise `{ valid: false, error: "..." }`.',
      starterCode: `function validateTelebirrPhone(phone) {
  // Trim and validate /^09\\d{8}$/
}
`,
      solutionCode: `function validateTelebirrPhone(phone) {
  const trimmed = String(phone || '').trim();
  if (!/^09\\d{8}$/.test(trimmed)) {
    return { valid: false, error: 'Phone must be 10 digits starting with 09' };
  }
  return { valid: true };
}`,
      hint: 'Use /^09\\d{8}$/.test(String(phone || "").trim()).',
      tests: [
        { description: 'Accepts valid 0911223344', testCase: "validateTelebirrPhone('0911223344').valid === true" },
        { description: 'Rejects short number 091122', testCase: "validateTelebirrPhone('091122').valid === false" },
        { description: 'Rejects wrong prefix 0811223344', testCase: "validateTelebirrPhone('0811223344').valid === false" },
      ],
    },
    keyTakeaways: [
      'Listen to the form’s `submit` event and call `event.preventDefault()` first.',
      'Trim user inputs and validate formats strictly before network calls.',
    ],
    quiz: {
      id: 'quiz_js_3_2_1',
      question: 'Why is listening to `form.addEventListener("submit", ...)` better than `button.addEventListener("click", ...)`?',
      options: [
        'Click events do not work on buttons',
        'The submit event handles both button clicks AND pressing Enter inside form inputs',
        'Submit skips validation automatically',
        'Buttons cannot be styled in CSS',
      ],
      correctIndex: 1,
      explanation: 'Listening on the form `submit` event captures keyboard Enter submissions as well as mouse/touch clicks.',
    },
  },

  'localstorage-and-json-persistence': {
    id: 'les_js_3_2_2',
    slug: 'localstorage-and-json-persistence',
    title: 'Persisting State with localStorage & JSON',
    summary: 'Saving theme preferences and completed notes right in the browser.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Refresh your browser and unsaved React state disappears! `localStorage` lets you save lightweight preferences (like Dark Mode or Resume Lesson) across reloads—when wrapped carefully with `JSON.stringify` and `try/catch`.",
    conceptSections: [
      {
        heading: 'Strings Only: `JSON.stringify` & `JSON.parse`',
        paragraphs: [
          "`localStorage` stores ONLY strings! Saving an array directly turns it into `'1,2,3'`. Always serialize objects/arrays with `JSON.stringify(val)` and restore with `JSON.parse(raw)`.",
        ],
        callout: {
          type: 'warning',
          title: 'Always Wrap `JSON.parse` in `try/catch`',
          content: 'Corrupted or manually edited storage strings will throw a `SyntaxError` on `JSON.parse`! Always catch errors and fall back cleanly.',
        },
      },
      {
        heading: 'Never Store Secrets in `localStorage`',
        paragraphs: [
          "Any script on the page can read `localStorage`—save UI preferences and caches there, NEVER private API secrets or auth tokens.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'storage.js',
      code: `function safeParseJSON(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}`,
      explanation: 'Safely parses stored JSON without crashing on malformed strings.',
    },
    tryIt: {
      prompt: 'Write `safeParseList(raw)` returning parsed array or `[]` on invalid JSON.',
      hint: 'Wrap JSON.parse(raw) in try/catch and verify Array.isArray(parsed).',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Crash-Proof JSON Storage Helper',
      instructions: 'Write `function safeReadArray(raw)` that parses `raw` JSON, returning the array if `Array.isArray(parsed)`, otherwise returning `[]` without throwing.',
      starterCode: `function safeReadArray(raw) {
  // Safely parse JSON array or return []
}
`,
      solutionCode: `function safeReadArray(raw) {
  try {
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}`,
      hint: 'Use try { const p = JSON.parse(raw); return Array.isArray(p) ? p : []; } catch { return []; }.',
      tests: [
        { description: 'Parses valid JSON array', testCase: "JSON.stringify(safeReadArray('[\"a\",\"b\"]')) === '[\"a\",\"b\"]'" },
        { description: 'Handles corrupted JSON without throwing', testCase: "JSON.stringify(safeReadArray('{broken')) === '[]'" },
        { description: 'Handles non-array JSON safely', testCase: "JSON.stringify(safeReadArray('{\"xp\":10}')) === '[]'" },
      ],
    },
    keyTakeaways: [
      'Use `JSON.stringify` / `JSON.parse` when storing structured data in `localStorage`.',
      'Always wrap `JSON.parse` in `try/catch` with a safe fallback.',
      'Never store sensitive credentials or secrets in browser storage.',
    ],
    quiz: {
      id: 'quiz_js_3_2_2',
      question: 'Why should `JSON.parse(localStorage.getItem(key))` always be wrapped inside `try/catch`?',
      options: [
        'localStorage is asynchronous',
        'Invalid or corrupted JSON strings throw a SyntaxError that could crash the app',
        'JSON.parse only supports numbers',
        'try/catch encrypts the stored data',
      ],
      correctIndex: 1,
      explanation: 'Defensive `try/catch` ensures corrupt local data resets gracefully instead of crashing your UI.',
    },
  },

  'timers-and-debouncing': {
    id: 'les_js_3_3_1',
    slug: 'timers-and-debouncing',
    title: 'setTimeout, setInterval & Search Debouncing',
    summary: 'Running delayed checks and clearing timers cleanly to avoid leaks.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "When a user types `'python'` into a search bar, firing 6 separate server queries—one for `'p'`, `'py'`, `'pyt'`—wastes bandwidth! Debouncing waits until they pause typing for 300ms before searching once.",
    conceptSections: [
      {
        heading: 'One-Shot `setTimeout` vs Repeating `setInterval`',
        paragraphs: [
          "`setTimeout(fn, 300)` waits 300ms then runs once. `setInterval(fn, 1000)` repeats every second until `clearInterval(id)` stops it.",
        ],
        callout: {
          type: 'warning',
          title: 'Always Clean Up Timers!',
          content: 'In React `useEffect`, always return `() => clearTimeout(id)` or `() => clearInterval(id)` so unmounted components stop leaking timers!',
        },
      },
      {
        heading: 'Building a Clean `debounce` Utility',
        paragraphs: [
          "On each call, `clearTimeout(timer)` cancels any pending run and schedules a fresh `timer = setTimeout(...)`.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'debounce.js',
      code: `function debounce(fn, delayMs) {
  let timerId = null;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}`,
      explanation: 'Resets the countdown on every keystroke so `fn` runs only once typing pauses.',
    },
    tryIt: {
      prompt: 'Write `formatCountdown(seconds)` turning `125` into `"02:05"`.',
      hint: 'Compute Math.floor(seconds / 60) and seconds % 60 padded with String(n).padStart(2, "0").',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Format Timer MM:SS Display',
      instructions: 'Write `function formatCountdown(totalSeconds)` converting non-negative seconds into `"MM:SS"` (e.g. `65` -> `"01:05"`, `0` -> `"00:00"`).',
      starterCode: `function formatCountdown(totalSeconds) {
  // Format minutes and seconds padded to 2 digits
}
`,
      solutionCode: `function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, '0');
  const secs = String(safe % 60).padStart(2, '0');
  return \`\${mins}:\${secs}\`;
}`,
      hint: 'Use Math.floor(safe / 60) and safe % 60 with .padStart(2, "0").',
      tests: [
        { description: '65 seconds => "01:05"', testCase: "formatCountdown(65) === '01:05'" },
        { description: '0 seconds => "00:00"', testCase: "formatCountdown(0) === '00:00'" },
        { description: '600 seconds => "10:00"', testCase: "formatCountdown(600) === '10:00'" },
      ],
    },
    keyTakeaways: [
      'Always save timer IDs and call `clearTimeout`/`clearInterval` during cleanup.',
      'Debouncing delays expensive calls until rapid user input settles.',
    ],
    quiz: {
      id: 'quiz_js_3_3_1',
      question: 'What is the main purpose of debouncing a search input handler?',
      options: [
        'To prevent users from typing fast',
        'To wait until typing pauses before running the search, avoiding excessive API calls',
        'To sort search results alphabetically',
        'To encrypt the query in localStorage',
      ],
      correctIndex: 1,
      explanation: 'Debouncing resets a short timer on each keystroke so only the final paused input fires.',
    },
  },

  'js-interactive-study-timer': {
    id: 'les_js_3_3_2',
    slug: 'js-interactive-study-timer',
    title: 'Lab: Pomodoro Study Timer Engine',
    summary: 'Write the state logic and controls for a coding study timer.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Let's combine clean state transitions and timers into a real Pomodoro Study Timer engine—switching cleanly between `IDLE`, `RUNNING`, `PAUSED`, and `COMPLETED`!",
    conceptSections: [
      {
        heading: 'Finite State Transitions',
        paragraphs: [
          "Model timer logic as pure functions (`tickTimer(state)`) so the exact transition rules can be tested cleanly without waiting 25 real minutes!",
        ],
        callout: {
          type: 'tip',
          title: 'Decouple Time Logic from `setInterval`',
          content: 'Pure `tick(state)` functions let unit tests simulate 1,500 seconds in 1 millisecond!',
        },
      },
      {
        heading: 'Preventing Negative Seconds',
        paragraphs: [
          "Once `remaining` reaches `0`, flip `status` to `'COMPLETED'` cleanly.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'pomodoro.js',
      code: `function tickTimer(state) {
  if (state.status !== 'RUNNING') return state;
  const next = Math.max(0, state.remaining - 1);
  return {
    remaining: next,
    status: next === 0 ? 'COMPLETED' : 'RUNNING',
  };
}`,
      explanation: 'Pure state transition that decrements only when running and marks COMPLETED at 0.',
    },
    tryIt: {
      prompt: 'Implement `tickTimer(state)` so paused timers freeze and hitting 0 transitions to `COMPLETED`.',
      hint: 'Return state untouched if status !== "RUNNING"; at 0 set status: "COMPLETED".',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'JS Advanced Lab: Timer State Machine',
      instructions: 'Write `function tickTimer(state)` accepting `{ remaining, status }`: if `status !== "RUNNING"` return unchanged; otherwise decrement `remaining` by 1 and set `status: "COMPLETED"` when `remaining` reaches 0.',
      starterCode: `function tickTimer(state) {
  // Implement pure state transition
}
`,
      solutionCode: `function tickTimer(state) {
  if (state.status !== 'RUNNING') return state;
  const remaining = Math.max(0, state.remaining - 1);
  return {
    remaining,
    status: remaining === 0 ? 'COMPLETED' : 'RUNNING',
  };
}`,
      hint: 'Check status === "RUNNING", decrement remaining, and mark COMPLETED when remaining === 0.',
      tests: [
        { description: 'Does not decrement when PAUSED', testCase: "tickTimer({ remaining: 10, status: 'PAUSED' }).remaining === 10" },
        { description: 'Decrements while RUNNING', testCase: "tickTimer({ remaining: 10, status: 'RUNNING' }).remaining === 9" },
        { description: 'Transitions to COMPLETED at 0', testCase: "(() => { const s = tickTimer({ remaining: 1, status: 'RUNNING' }); return s.remaining === 0 && s.status === 'COMPLETED'; })()" },
      ],
    },
    keyTakeaways: [
      'Modeling UI flows as explicit state machines prevents impossible states.',
      'Pure state transition functions are fast and deterministic to unit-test.',
    ],
    quiz: {
      id: 'quiz_js_3_3_2',
      question: 'Why should timer state transitions like `tickTimer(state)` be written as pure functions separate from `setInterval`?',
      options: [
        'JavaScript timers cannot modify numbers',
        'Pure transitions can be unit-tested instantly without waiting real clock time',
        'setInterval only runs once per hour',
        'It makes CSS animations faster',
      ],
      correctIndex: 1,
      explanation: 'Separating pure state transitions from real-time timers allows instant deterministic testing.',
    },
  },

  // ============================================================================
  // LEVEL 4: MASTER CLASS (PRO)
  // ============================================================================
  'promises-and-event-loop': {
    id: 'les_js_4_1_1',
    slug: 'promises-and-event-loop',
    title: 'Why JavaScript Never Freezes: Promises & Event Loop',
    summary: 'How pending, fulfilled, and rejected Promises keep UIs responsive.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "JavaScript runs on a single main thread—so how can it fetch lessons from Firestore AND still let you scroll smoothly without freezing? Because slow I/O returns a Promise while the Event Loop keeps moving!",
    conceptSections: [
      {
        heading: 'Three States of a Promise',
        paragraphs: [
          "Every Promise starts `pending`, and settles once into either `fulfilled` (resolved with data) or `rejected` (failed with an Error).",
          "Use `Promise.all([p1, p2])` when two independent requests can run in parallel instead of waiting one by one!",
        ],
        callout: {
          type: 'tip',
          title: 'Parallel Beats Sequential When Independent',
          content: 'Fetching user profile and curriculum tracks together with `Promise.all` cuts total wait time roughly in half!',
        },
      },
      {
        heading: 'Handling Rejection Cleanly',
        paragraphs: [
          "Unrejected promises never stay silent—always attach `.catch()` or `try/catch` around `await`.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'promises.js',
      code: `const checkAmount = (etb) =>
  new Promise((resolve, reject) => {
    if (etb > 0) resolve({ verified: true, etb });
    else reject(new Error("Amount must be positive"));
  });`,
      explanation: 'Creates a Promise that resolves on valid ETB amounts or rejects with an Error.',
    },
    tryIt: {
      prompt: 'Write `verifyAmount(amount)` returning a resolved Promise if `> 0`, else rejected.',
      hint: 'Return Promise.resolve(true) when > 0, or Promise.reject(new Error("Invalid")).',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Promise Resolver & Guard',
      instructions: 'Write `function verifyPositiveETB(amount)` returning a Promise that resolves to `amount` when `amount > 0`, and rejects with an `Error` otherwise.',
      starterCode: `function verifyPositiveETB(amount) {
  // Return a Promise
}
`,
      solutionCode: `function verifyPositiveETB(amount) {
  if (typeof amount === 'number' && amount > 0) {
    return Promise.resolve(amount);
  }
  return Promise.reject(new Error('Invalid ETB amount'));
}`,
      hint: 'Use Promise.resolve(amount) for valid positive numbers and Promise.reject(new Error(...)) otherwise.',
      tests: [
        { description: 'Returns a Promise instance', testCase: "verifyPositiveETB(499) instanceof Promise" },
        { description: 'Resolves positive amount (499)', testCase: "await verifyPositiveETB(499) === 499" },
        { description: 'Rejects zero or negative amount', testCase: "await verifyPositiveETB(0).then(() => false, () => true)" },
      ],
    },
    keyTakeaways: [
      'A Promise is `pending`, then settles into `fulfilled` or `rejected`.',
      'Use `Promise.all` to run independent async tasks concurrently.',
    ],
    quiz: {
      id: 'quiz_js_4_1_1',
      question: 'Which static method waits for multiple independent Promises concurrently and resolves with an array of their results?',
      options: ['Promise.one()', 'Promise.all()', 'Promise.loop()', 'Promise.sync()'],
      correctIndex: 1,
      explanation: '`Promise.all([...])` executes promises concurrently and resolves once all succeed.',
    },
  },

  'async-await-and-try-catch': {
    id: 'les_js_4_1_2',
    slug: 'async-await-and-try-catch',
    title: 'Modern Async/Await & Graceful Error Handling',
    summary: 'Writing asynchronous workflows that read like clean synchronous steps.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "`async / await` is clean syntactic sugar over Promises—letting you write network calls and Telebirr verifications top-to-bottom without `.then()` callback pyramids!",
    conceptSections: [
      {
        heading: 'Using `try / catch` Around `await`',
        paragraphs: [
          "Always wrap `await` calls inside `try { ... } catch (err) { ... }` so failed network calls surface friendly messages instead of unhandled rejections.",
        ],
        callout: {
          type: 'warning',
          title: 'Do Not Forget `await`!',
          content: 'Calling an `async` function without `await` gives you a `Promise { <pending> }` object instead of its resolved value!',
        },
      },
      {
        heading: 'Finally Blocks for Loading Spinners',
        paragraphs: [
          "`finally { setLoading(false); }` guarantees loading spinners stop spinning whether the request succeeded or failed.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'async_flow.js',
      code: `async function loadProfile(fetcher) {
  try {
    const user = await fetcher();
    return { ok: true, user };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}`,
      explanation: 'Awaits async work inside `try/catch` and returns structured success/error state.',
    },
    tryIt: {
      prompt: 'Write `async function safeFetchData(fn)` returning `{ ok: true, data }` or `{ ok: false, error }`.',
      hint: 'Use try { const data = await fn(); return { ok: true, data }; } catch (e) { ... }.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Graceful Async Wrapper',
      instructions: 'Write `async function safeRun(taskFn)` that awaits `taskFn()`, returning `{ ok: true, value }` on success or `{ ok: false, error: err.message }` on error.',
      starterCode: `async function safeRun(taskFn) {
  // Wrap await taskFn() in try / catch
}
`,
      solutionCode: `async function safeRun(taskFn) {
  try {
    const value = await taskFn();
    return { ok: true, value };
  } catch (err) {
    return { ok: false, error: err?.message || 'Unknown error' };
  }
}`,
      hint: 'Use try { const value = await taskFn(); ... } catch (err) { ... }.',
      tests: [
        { description: 'Returns { ok: true, value } when resolved', testCase: "(await safeRun(async () => 42)).value === 42" },
        { description: 'Catches rejection into { ok: false, error }', testCase: "(() => safeRun(async () => { throw new Error('Network down'); }).then(r => r.ok === false && r.error === 'Network down'))()" },
      ],
    },
    keyTakeaways: [
      '`await` pauses only the current `async` function until the Promise settles.',
      'Wrap awaited operations in `try/catch` and clean up loading flags in `finally`.',
    ],
    quiz: {
      id: 'quiz_js_4_1_2',
      question: 'Which block runs unconditionally after `try` or `catch` completes—ideal for turning off loading spinners?',
      options: ['always', 'finally', 'done', 'cleanup'],
      correctIndex: 1,
      explanation: 'The `finally` block executes whether the `try` block succeeded or entered `catch`.',
    },
  },

  'fetch-api-and-status-checks': {
    id: 'les_js_4_2_1',
    slug: 'fetch-api-and-status-checks',
    title: 'Fetch API: Checking response.ok & Parsing JSON',
    summary: 'Why fetch() only rejects on network failures and how to handle HTTP 404/500.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Classic JavaScript gotcha: if your server returns a `404 Not Found` or `500 Server Error`, `fetch()` STILL resolves without throwing! You MUST inspect `response.ok` manually.",
    conceptSections: [
      {
        heading: 'The Two-Step Fetch Pattern',
        paragraphs: [
          "1. `const res = await fetch(url);` — resolves when headers arrive.",
          "2. `if (!res.ok) throw new Error(\`HTTP \${res.status}\`);` — catches HTTP 4xx/5xx failures!",
          "3. `const data = await res.json();` — awaits parsing the JSON body stream.",
        ],
        callout: {
          type: 'warning',
          title: 'Always Check `res.ok` Before `res.json()`',
          content: 'If a 502 error page returns HTML instead of JSON, calling `res.json()` without checking `res.ok` throws a confusing JSON syntax error!',
        },
      },
      {
        heading: 'Sending JSON POST Bodies',
        paragraphs: [
          "Set `method: 'POST'`, `headers: { 'Content-Type': 'application/json' }`, and `body: JSON.stringify(payload)`.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'fetch_client.js',
      code: `async function parseResponse(res) {
  if (!res.ok) {
    throw new Error(\`Request failed: \${res.status}\`);
  }
  return res.json();
}`,
      explanation: 'Enforces `res.ok` verification prior to JSON deserialization.',
    },
    tryIt: {
      prompt: 'Write `handleHttpResponse(res)` throwing an error if `!res.ok` and returning `await res.json()` otherwise.',
      hint: 'Check if (!res.ok) throw new Error("HTTP " + res.status);.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Safe Fetch Response Guard',
      instructions: 'Write `async function readJsonSafely(res)` that throws `new Error("HTTP " + res.status)` when `!res.ok`, otherwise returns `await res.json()`.',
      starterCode: `async function readJsonSafely(res) {
  // Check res.ok before calling res.json()
}
`,
      solutionCode: `async function readJsonSafely(res) {
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}\`);
  }
  return res.json();
}`,
      hint: 'Guard with `if (!res.ok) throw new Error("HTTP " + res.status);`.',
      tests: [
        { description: 'Returns parsed JSON when res.ok is true', testCase: "(await readJsonSafely({ ok: true, status: 200, json: async () => ({ plan: 'YEARLY' }) })).plan === 'YEARLY'" },
        { description: 'Throws when res.ok is false (404)', testCase: "await readJsonSafely({ ok: false, status: 404, json: async () => ({}) }).then(() => false, (e) => e.message.includes('404'))" },
      ],
    },
    keyTakeaways: [
      '`fetch()` does NOT reject on HTTP 404/500 responses—always check `res.ok`.',
      'Pass `Content-Type: application/json` and `JSON.stringify(body)` on POST requests.',
    ],
    quiz: {
      id: 'quiz_js_4_2_1',
      question: 'When `fetch()` receives an HTTP `500 Internal Server Error` from an API, what happens by default?',
      options: [
        'It throws a NetworkError automatically',
        'It resolves normally with `response.ok === false` and `response.status === 500`',
        'It retries 3 times',
        'It returns null',
      ],
      correctIndex: 1,
      explanation: '`fetch()` only rejects on network connection failures; HTTP error codes resolve with `response.ok === false`.',
    },
  },

  'es6-modules-import-export': {
    id: 'les_js_4_2_2',
    slug: 'es6-modules-import-export',
    title: 'ES6 Modules: Named vs Default Exports',
    summary: 'Splitting business rules cleanly from UI views for testable architecture.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Putting 3,000 lines of code in a single script turns debugging into a treasure hunt! ES6 Modules (`export` / `import`) split pure rules, API clients, and UI components into crisp, testable files.",
    conceptSections: [
      {
        heading: 'Named Exports vs Default Exports',
        paragraphs: [
          "Named exports (`export function isLevelUnlocked(...)`) require curly braces on import (`import { isLevelUnlocked } from './rules'`), keeping names consistent and tree-shakeable across large apps!",
          "Default exports (`export default App`) allow one main export per file.",
        ],
        callout: {
          type: 'tip',
          title: 'Prefer Named Exports for Utilities',
          content: 'Named exports give better IDE autocomplete and ensure all imports share identical clear symbol names.',
        },
      },
      {
        heading: 'Why Modular Separation Matters',
        paragraphs: [
          "Because `rules.ts` and `telebirr.ts` have zero React/DOM imports, unit tests can run them in milliseconds directly inside Node.js!",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'pricing_module.js',
      code: `export const CURRENCY = 'ETB';
export function formatETB(amount) {
  return \`\${amount.toLocaleString()} \${CURRENCY}\`;
}`,
      explanation: 'Exports reusable constant and pure formatter as named ES6 module members.',
    },
    tryIt: {
      prompt: 'Write a pure helper `formatETB(amount)` returning e.g. `"2499 ETB"`.',
      hint: 'function formatETB(amount) { return `${amount} ETB`; }',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Clean Utility Module Function',
      instructions: 'Write `function formatETB(amount)` returning `"<amount> ETB"` for positive numbers and `"0 ETB"` for invalid/negative amounts.',
      starterCode: `function formatETB(amount) {
  // Format currency cleanly
}
`,
      solutionCode: `function formatETB(amount) {
  const safe = typeof amount === 'number' && amount > 0 ? amount : 0;
  return \`\${safe} ETB\`;
}`,
      hint: 'Check typeof amount === "number" && amount > 0, then return `${safe} ETB`.',
      tests: [
        { description: 'Formats 499 => "499 ETB"', testCase: "formatETB(499) === '499 ETB'" },
        { description: 'Guards negative amounts => "0 ETB"', testCase: "formatETB(-50) === '0 ETB'" },
      ],
    },
    keyTakeaways: [
      'Named exports (`export const/function`) encourage consistent naming and dead-code tree shaking.',
      'Separating pure logic modules from UI makes fast unit testing effortless.',
    ],
    quiz: {
      id: 'quiz_js_4_2_2',
      question: 'Which import syntax matches `export function calculateXP() {}`?',
      options: [
        'import calculateXP from "./xp"',
        'import { calculateXP } from "./xp"',
        'require("./xp").default',
        'include "./xp"',
      ],
      correctIndex: 1,
      explanation: 'Named exports are imported inside curly braces matching the exported identifier.',
    },
  },

  'closures-and-state-machines': {
    id: 'les_js_4_3_1',
    slug: 'closures-and-state-machines',
    title: 'Closures & Predictable State Containers',
    summary: 'Encapsulating private state inside lightweight factory functions.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "How can a function remember a private counter variable even after it finished returning? Meet Closures—one of JavaScript's most powerful superpowers!",
    conceptSections: [
      {
        heading: 'Functions Carrying Their Lexical Backpack',
        paragraphs: [
          "When an outer function creates a `let count = 0` variable and returns an inner function that reads/updates `count`, that inner function closes over `count`—keeping `count` private from external tampering!",
        ],
        callout: {
          type: 'note',
          title: 'React Hooks Rely on Closures',
          content: 'Understanding closures explains why React hooks capture state snapshots inside renders and callbacks!',
        },
      },
      {
        heading: 'Encapsulated Counter Store',
        paragraphs: [
          "Factory functions returning `{ increment, getValue }` protect internal state invariants cleanly.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'closure_store.js',
      code: `function createXpTracker(initial = 0) {
  let xp = initial;
  return {
    add: (pts) => { xp += pts; return xp; },
    get: () => xp,
  };
}`,
      explanation: '`xp` remains hidden privately inside the closure, only modifiable via `.add()`.',
    },
    tryIt: {
      prompt: 'Build `createStreakTracker()` returning `{ bump(), reset(), current() }` using a private closure variable.',
      hint: 'Keep `let streak = 0;` inside `createStreakTracker` and return methods updating it.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Private Closure Streak Store',
      instructions: 'Write `function createStreakTracker()` with private `streak = 0` and methods `bump()` (increments & returns), `reset()` (sets to 0), and `current()` (returns value).',
      starterCode: `function createStreakTracker() {
  let streak = 0;
  // Return { bump, reset, current }
}
`,
      solutionCode: `function createStreakTracker() {
  let streak = 0;
  return {
    bump: () => ++streak,
    reset: () => { streak = 0; return streak; },
    current: () => streak,
  };
}`,
      hint: 'Return an object with bump, reset, and current closures modifying `streak`.',
      tests: [
        { description: 'Starts at 0 and bumps cleanly', testCase: "(() => { const t = createStreakTracker(); return t.current() === 0 && t.bump() === 1 && t.bump() === 2 && t.current() === 2; })()" },
        { description: 'Resets cleanly back to 0', testCase: "(() => { const t = createStreakTracker(); t.bump(); t.reset(); return t.current() === 0; })()" },
      ],
    },
    keyTakeaways: [
      'A Closure is an inner function that retains access to variables from its outer lexical scope.',
      'Closures enable private state encapsulation without exposing raw variables globally.',
    ],
    quiz: {
      id: 'quiz_js_4_3_1',
      question: 'What enables an inner returned function to continue accessing an outer function’s local variable after the outer function returns?',
      options: ['Hoisting', 'A Closure', 'Strict equality', 'Event bubbling'],
      correctIndex: 1,
      explanation: 'JavaScript creates a Closure preserving the outer lexical scope referenced by the returned inner function.',
    },
  },

  'js-capstone-currency-converter': {
    id: 'les_js_4_3_2',
    slug: 'js-capstone-currency-converter',
    title: 'Capstone: ETB Tuition & Budget Planner Engine',
    summary: 'Implement async rate fetching, conversion rules, and validation tests.',
    estimatedMinutes: 12,
    xpReward: 50,
    hook: "Welcome to the JavaScript Master Class Capstone! Build a complete, tested budget planner computing PupuPy Plus ETB pass pricing, optional USD reference conversion, and validation guards.",
    conceptSections: [
      {
        heading: 'Capstone Design Rules',
        paragraphs: [
          "1. Official checkout settles strictly in ETB (`499`, `2499`, `4999`).",
          "2. Reference USD display divides ETB cleanly by the provided exchange rate, rounded to 2 decimals.",
          "3. Async quote fetcher guards invalid plans and negative rates gracefully.",
        ],
        callout: {
          type: 'tip',
          title: 'Ready for Python!',
          content: 'Passing this capstone proves you have mastered core JS, DOM, events, and async workflows. Next up: Track 4 — Python!',
        },
      },
      {
        heading: 'Validating Plan Inputs',
        paragraphs: [
          "Reject unknown plan codes explicitly instead of falling back silently.",
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'planner.js',
      code: `const PLANS = { MONTHLY: 499, YEARLY: 2499, LIFETIME: 4999 };
function quotePlan(plan, usdRate = 120) {
  const etb = PLANS[plan];
  if (!etb) throw new Error('Unknown plan');
  return { etb, usdRef: Number((etb / usdRate).toFixed(2)) };
}`,
      explanation: 'Computes strict ETB price and optional reference USD figure.',
    },
    tryIt: {
      prompt: 'Build `quotePass(plan, usdRate)` validating the plan and returning `{ plan, amountETB, refUSD }`.',
      hint: 'Check PLANS[plan], throw Error if missing or usdRate <= 0, and compute refUSD.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'JavaScript Master Class Capstone Engine',
      instructions: 'Write `async function quotePass(plan, usdRate = 120)` supporting `MONTHLY (499)`, `YEARLY (2499)`, and `LIFETIME (4999)`. Throw an Error for unknown plans or `usdRate <= 0`, otherwise return `{ plan, amountETB, refUSD }`.',
      starterCode: `const PASS_PRICES_ETB = {
  MONTHLY: 499,
  YEARLY: 2499,
  LIFETIME: 4999,
};

async function quotePass(plan, usdRate = 120) {
  // Validate plan & usdRate, return { plan, amountETB, refUSD }
}
`,
      solutionCode: `const PASS_PRICES_ETB = {
  MONTHLY: 499,
  YEARLY: 2499,
  LIFETIME: 4999,
};

async function quotePass(plan, usdRate = 120) {
  const amountETB = PASS_PRICES_ETB[plan];
  if (!amountETB) throw new Error('Unknown plan');
  if (typeof usdRate !== 'number' || usdRate <= 0) throw new Error('Invalid exchange rate');
  const refUSD = Number((amountETB / usdRate).toFixed(2));
  return { plan, amountETB, refUSD };
}`,
      hint: 'Look up PASS_PRICES_ETB[plan], guard usdRate > 0, and compute Number((amountETB / usdRate).toFixed(2)).',
      tests: [
        { description: 'Quotes YEARLY in ETB + USD ref', testCase: "(() => quotePass('YEARLY', 120).then(q => q.amountETB === 2499 && q.refUSD === 20.83))()" },
        { description: 'Rejects unknown plan', testCase: "await quotePass('INVALID').then(() => false, () => true)" },
        { description: 'Rejects zero exchange rate', testCase: "await quotePass('MONTHLY', 0).then(() => false, () => true)" },
      ],
    },
    keyTakeaways: [
      'Validate external inputs and unknown enum keys explicitly.',
      'Combine async workflows, pure math helpers, and defensive checks for rock-solid apps.',
    ],
    quiz: {
      id: 'quiz_js_4_3_2',
      question: 'When `Number((499 / 120).toFixed(2))` runs in JavaScript, what value is returned?',
      options: ['"4.16"', '4.16', '4.1583', '4'],
      correctIndex: 1,
      explanation: '`.toFixed(2)` formats a string `"4.16"`, and `Number(...)` converts it back into a numeric value `4.16`.',
    },
  },
};
