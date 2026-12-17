import { LevelQuizSpec } from '../types/lesson';

export const LEVEL_QUIZZES: Record<string, LevelQuizSpec> = {
  // ============================================================================
  // TRACK 1: HTML FOUNDATIONS
  // ============================================================================
  lvl_html_1: {
    levelId: 'lvl_html_1',
    title: 'HTML Beginner Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_html1_1',
        question: 'Which tag wraps ALL visible content on an HTML5 page?',
        options: ['<head>', '<body>', '<title>', '<!DOCTYPE html>'],
        correctIndex: 1,
        explanation: 'All visible text, headings, images, and links live inside the <body> element.',
      },
      {
        id: 'q_html1_2',
        question: 'How many <h1> tags should a well-structured web page contain?',
        options: [
          'As many as needed for large text',
          'Zero, start with <h2>',
          'Exactly one <h1> representing the primary topic',
          'One inside every <p> tag',
        ],
        correctIndex: 2,
        explanation: 'A single <h1> clearly signals the main page topic to screen readers and search engines.',
      },
      {
        id: 'q_html1_3',
        question: 'Which attribute on an <a> tag sets the destination URL?',
        options: ['src', 'href', 'link', 'target'],
        correctIndex: 1,
        explanation: 'Hypertext links use <a href="https://..."> to point to destination URLs.',
      },
      {
        id: 'q_html1_4',
        question: 'Which pair of tags creates a numbered (ordered) list of steps?',
        options: ['<ul> and <li>', '<ol> and <li>', '<dl> and <dt>', '<list> and <item>'],
        correctIndex: 1,
        explanation: '<ol> creates a numbered Ordered List containing <li> list items.',
      },
    ],
  },

  lvl_html_2: {
    levelId: 'lvl_html_2',
    title: 'HTML Intermediate Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_html2_1',
        question: 'Which semantic landmark holds the primary navigation links of a site?',
        options: ['<div class="links">', '<nav>', '<section>', '<aside>'],
        correctIndex: 1,
        explanation: '<nav> identifies major navigation blocks for assistive technologies.',
      },
      {
        id: 'q_html2_2',
        question: 'When should you choose <article> over <section>?',
        options: [
          'When styling text bold',
          'When the content is self-contained and makes sense syndicated on its own',
          'Only inside table headers',
          'Never, they are deprecated',
        ],
        correctIndex: 1,
        explanation: '<article> represents independent, reusable compositions such as blog cards or forum posts.',
      },
      {
        id: 'q_html2_3',
        question: 'What is the purpose of the alt attribute on an <img> tag?',
        options: [
          'To resize the image automatically',
          'To provide a text alternative for screen readers and broken image fallbacks',
          'To encrypt the image URL',
          'To add hover drop shadows',
        ],
        correctIndex: 1,
        explanation: 'alt text describes the image meaningfully for blind users and displays if the file fails to load.',
      },
      {
        id: 'q_html2_4',
        question: 'In an accessible HTML table, which attribute on <th> clarifies whether it heads a column or row?',
        options: ['role="cell"', 'scope="col" or scope="row"', 'align="top"', 'alt="header"'],
        correctIndex: 1,
        explanation: 'Adding scope="col" or scope="row" helps screen readers announce cell headers accurately.',
      },
    ],
  },

  lvl_html_3: {
    levelId: 'lvl_html_3',
    title: 'HTML Advanced Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_html3_1',
        question: 'How do you explicitly link a <label> to an <input> for accessibility and click focus?',
        options: [
          'Match label name to input class',
          'Match label for="..." to input id="..."',
          'Put placeholder inside label',
          'Use data-link attribute',
        ],
        correctIndex: 1,
        explanation: 'When <label for="email"> matches <input id="email">, clicking the label focuses the input and screen readers announce it.',
      },
      {
        id: 'q_html3_2',
        question: 'How do you make a group of <input type="radio"> buttons mutually exclusive?',
        options: [
          'Give them the same id attribute',
          'Give them the exact same name attribute',
          'Wrap them inside a <p> tag',
          'Add type="single"',
        ],
        correctIndex: 1,
        explanation: 'Sharing the same name attribute groups radio buttons so only one option can be selected.',
      },
      {
        id: 'q_html3_3',
        question: 'Which HTML5 attribute enforces that a form input cannot be submitted empty?',
        options: ['validate', 'mandatory', 'required', 'nonempty'],
        correctIndex: 2,
        explanation: 'The boolean required attribute triggers native browser validation before submission.',
      },
      {
        id: 'q_html3_4',
        question: 'Which combination should you NEVER put together on an untrusted <iframe sandbox>?',
        options: [
          'allow-scripts + allow-same-origin',
          'srcdoc + title',
          'allow-scripts alone',
          'loading="lazy" + width',
        ],
        correctIndex: 0,
        explanation: 'Combining allow-scripts and allow-same-origin lets untrusted script remove its own sandbox.',
      },
    ],
  },

  lvl_html_4: {
    levelId: 'lvl_html_4',
    title: 'HTML Master Class Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_html4_1',
        question: 'What is the First Rule of ARIA?',
        options: [
          'Put role="button" on every <div>',
          'Use native semantic HTML elements (<button>, <a>) before reaching for ARIA attributes',
          'Always hide labels from screen readers',
          'Avoid keyboard focus completely',
        ],
        correctIndex: 1,
        explanation: 'Native HTML controls automatically provide keyboard support, focus, and semantics.',
      },
      {
        id: 'q_html4_2',
        question: 'Which ARIA attribute gives an accessible name to an icon-only button like <button><svg/></button>?',
        options: ['aria-live', 'aria-label', 'aria-hidden', 'data-name'],
        correctIndex: 1,
        explanation: 'aria-label provides a clear text label for assistive technology when no visible text exists.',
      },
      {
        id: 'q_html4_3',
        question: 'Which <meta> tag ensures responsive mobile layouts render at device CSS width instead of zoomed out?',
        options: [
          '<meta name="description" ...>',
          '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
          '<meta property="og:title" ...>',
          '<meta charset="UTF-8">',
        ],
        correctIndex: 1,
        explanation: 'The viewport meta tag sets the layout viewport width to match the device screen.',
      },
      {
        id: 'q_html4_4',
        question: 'Which HTML attribute defers off-screen images until the user scrolls near them?',
        options: ['defer="true"', 'async', 'loading="lazy"', 'preload="none"'],
        correctIndex: 2,
        explanation: 'loading="lazy" saves mobile data and speeds up initial page load.',
      },
    ],
  },

  // ============================================================================
  // TRACK 2: CSS3 & MODERN LAYOUTS
  // ============================================================================
  lvl_css_1: {
    levelId: 'lvl_css_1',
    title: 'CSS3 Beginner Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_css1_1',
        question: 'Which symbol prefixes a CSS class selector?',
        options: ['#', '.', '@', '*'],
        correctIndex: 1,
        explanation: 'A dot (.) targets classes (e.g. .card), whereas # targets unique IDs.',
      },
      {
        id: 'q_css1_2',
        question: 'Which CSS unit scales relative to the root <html> font size for accessible typography?',
        options: ['px', 'cm', 'rem', 'vw'],
        correctIndex: 2,
        explanation: 'rem (root em) respects the user’s browser font-size settings cleanly.',
      },
      {
        id: 'q_css1_3',
        question: 'What are the 4 concentric layers of the CSS Box Model from inside out?',
        options: [
          'Margin, Border, Padding, Content',
          'Content, Padding, Border, Margin',
          'Padding, Content, Margin, Border',
          'Border, Padding, Content, Margin',
        ],
        correctIndex: 1,
        explanation: 'Content sits inside Padding, wrapped by Border, spaced from neighbors by Margin.',
      },
      {
        id: 'q_css1_4',
        question: 'Why do developers set `box-sizing: border-box` globally?',
        options: [
          'It adds drop shadows to every box',
          'Padding and border are included INSIDE the declared width instead of expanding it',
          'It centers all headings',
          'It removes default margins automatically',
        ],
        correctIndex: 1,
        explanation: 'border-box guarantees width: 300px stays 300px total even with padding and borders.',
      },
    ],
  },

  lvl_css_2: {
    levelId: 'lvl_css_2',
    title: 'CSS3 Intermediate Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_css2_1',
        question: 'Between `#nav a` and `.nav-link`, which CSS selector has higher specificity?',
        options: ['.nav-link', '#nav a', 'They are equal', 'Whichever is shorter'],
        correctIndex: 1,
        explanation: 'An ID selector (#nav) carries specificity weight (1,0,0), beating a single class (0,1,0).',
      },
      {
        id: 'q_css2_2',
        question: 'Which Flexbox property aligns items along the MAIN axis (horizontally in row mode)?',
        options: ['align-items', 'justify-content', 'flex-wrap', 'place-self'],
        correctIndex: 1,
        explanation: 'justify-content controls distribution along the main axis; align-items controls the cross axis.',
      },
      {
        id: 'q_css2_3',
        question: 'Which CSS property cleanly adds spacing ONLY between flex or grid items without outer edges?',
        options: ['margin: auto', 'padding-between', 'gap', 'border-spacing'],
        correctIndex: 2,
        explanation: 'gap creates gutters strictly between adjacent flex or grid children.',
      },
      {
        id: 'q_css2_4',
        question: 'If a badge uses `position: absolute; top: 8px; right: 8px;`, what should its parent card have?',
        options: ['position: static', 'position: relative', 'display: inline', 'overflow: scroll'],
        correctIndex: 1,
        explanation: 'position: relative establishes the parent card as the positioning anchor for absolute children.',
      },
    ],
  },

  lvl_css_3: {
    levelId: 'lvl_css_3',
    title: 'CSS3 Advanced Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_css3_1',
        question: 'What does `grid-template-columns: 1fr 2fr` create?',
        options: [
          'Two fixed 100px and 200px columns',
          'Two flexible columns where the second takes twice as much remaining space as the first',
          'Three equal rows',
          'A horizontal scrollbar',
        ],
        correctIndex: 1,
        explanation: 'The fr unit divides available grid track space proportionally.',
      },
      {
        id: 'q_css3_2',
        question: 'What is the modern mobile-first media query pattern?',
        options: [
          'Write desktop styles first, override with max-width',
          'Write base mobile styles first, progressively enhance with @media (min-width: ...)',
          'Use fixed widths only',
          'Hide content on mobile',
        ],
        correctIndex: 1,
        explanation: 'Mobile-first CSS starts simple and adds complexity via min-width breakpoints.',
      },
      {
        id: 'q_css3_3',
        question: 'What does `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` do?',
        options: [
          'Locks cards at 240px forever',
          'Automatically fits as many >=240px columns as space allows, wrapping responsively without media queries',
          'Creates 240 columns',
          'Only works in Flexbox',
        ],
        correctIndex: 1,
        explanation: 'repeat(auto-fit, minmax(...)) builds fluid responsive card grids automatically.',
      },
      {
        id: 'q_css3_4',
        question: 'How do you make a Bento Grid hero card span 2 columns?',
        options: ['flex-grow: 2', 'grid-column: span 2', 'colspan: 2', 'column-width: 2'],
        correctIndex: 1,
        explanation: 'grid-column: span 2 expands the item across two grid column tracks.',
      },
    ],
  },

  lvl_css_4: {
    levelId: 'lvl_css_4',
    title: 'CSS3 Master Class Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_css4_1',
        question: 'How do you read a CSS custom property named `--brand-blue`?',
        options: ['$brand-blue', 'var(--brand-blue)', 'get(--brand-blue)', '@brand-blue'],
        correctIndex: 1,
        explanation: 'CSS variables are declared with `--name` and referenced via `var(--name)`.',
      },
      {
        id: 'q_css4_2',
        question: 'Which two CSS properties animate on the GPU smoothly at 60fps without layout reflow?',
        options: [
          'width and height',
          'margin-top and left',
          'transform and opacity',
          'font-size and border-width',
        ],
        correctIndex: 2,
        explanation: 'transform and opacity are composited directly on the GPU without triggering layout recalculation.',
      },
      {
        id: 'q_css4_3',
        question: 'Which media query respects users who experience motion sickness?',
        options: [
          '@media (prefers-reduced-motion: reduce)',
          '@media (no-animation)',
          '@media (hover: none)',
          '@media (prefers-color-scheme: dark)',
        ],
        correctIndex: 0,
        explanation: 'prefers-reduced-motion: reduce lets you disable or soften non-essential motion.',
      },
      {
        id: 'q_css4_4',
        question: 'Which property MUST be defined on `::before` or `::after` for the pseudo-element to appear?',
        options: ['display: grid', 'content: ""', 'position: fixed', 'z-index: 99'],
        correctIndex: 1,
        explanation: 'A pseudo-element will not render at all unless the content property is set.',
      },
    ],
  },

  // ============================================================================
  // TRACK 3: JAVASCRIPT & WEB INTERACTIVITY
  // ============================================================================
  lvl_js_1: {
    levelId: 'lvl_js_1',
    title: 'JS Beginner Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_js1_1',
        question: 'Which keyword should be your default choice for variables that are not reassigned?',
        options: ['var', 'let', 'const', 'fixed'],
        correctIndex: 2,
        explanation: 'const prevents accidental reassignment bugs and makes intent clear.',
      },
      {
        id: 'q_js1_2',
        question: 'What does `"5" === 5` evaluate to in JavaScript?',
        options: ['true', 'false', 'undefined', '"55"'],
        correctIndex: 1,
        explanation: 'Strict equality (===) checks both value AND type, preventing coercion surprises.',
      },
      {
        id: 'q_js1_3',
        question: 'What is the output of `const xp = 25; `Score: ${xp}``?',
        options: ['"Score: ${xp}"', '"Score: 25"', 'SyntaxError', '"Score: undefined"'],
        correctIndex: 1,
        explanation: 'Backtick template literals interpolate `${expression}` dynamically.',
      },
      {
        id: 'q_js1_4',
        question: 'What happens if a function finishes without an explicit `return` statement?',
        options: ['It returns 0', 'It returns null', 'It returns undefined', 'It throws an error'],
        correctIndex: 2,
        explanation: 'Functions without a return value evaluate to undefined.',
      },
    ],
  },

  lvl_js_2: {
    levelId: 'lvl_js_2',
    title: 'JS Intermediate Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_js2_1',
        question: 'Which Array method creates a new array of the same length by transforming every element?',
        options: ['.filter()', '.map()', '.find()', '.pop()'],
        correctIndex: 1,
        explanation: '.map() transforms each item 1-to-1 into a new array without mutating the original.',
      },
      {
        id: 'q_js2_2',
        question: 'Which DOM property should you use to update text safely without XSS injection risks?',
        options: ['.innerHTML', '.outerHTML', '.textContent', '.write()'],
        correctIndex: 2,
        explanation: '.textContent escapes HTML automatically so user text is never parsed as scripts.',
      },
      {
        id: 'q_js2_3',
        question: 'What does `{ ...profile, xp: 200 }` do?',
        options: [
          'Mutates profile directly',
          'Creates a new object copying all properties of profile and setting xp to 200',
          'Converts profile to JSON',
          'Deletes other properties',
        ],
        correctIndex: 1,
        explanation: 'Spread syntax creates an immutable updated shallow copy.',
      },
      {
        id: 'q_js2_4',
        question: 'How do you toggle a CSS class `"open"` on a DOM element `el` cleanly?',
        options: [
          'el.style = "open"',
          'el.classList.toggle("open")',
          'el.addClass("open")',
          'el.toggle("open")',
        ],
        correctIndex: 1,
        explanation: 'el.classList.toggle("open") adds or removes the class cleanly.',
      },
    ],
  },

  lvl_js_3: {
    levelId: 'lvl_js_3',
    title: 'JS Advanced Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_js3_1',
        question: 'Why should you call `event.preventDefault()` inside a form submit listener?',
        options: [
          'To clear the database',
          'To stop the browser from reloading the page on submit so JS can handle it',
          'To disable CSS transitions',
          'To clear localStorage',
        ],
        correctIndex: 1,
        explanation: 'preventDefault() stops the browser’s default full-page form navigation.',
      },
      {
        id: 'q_js3_2',
        question: 'Which method enables Event Delegation when clicking an icon nested inside a button `[data-id]`?',
        options: [
          'event.target.closest("[data-id]")',
          'document.getElementById("data-id")',
          'event.stopAll()',
          'window.delegate()',
        ],
        correctIndex: 0,
        explanation: 'closest() walks up the DOM tree from the clicked target to the matching interactive element.',
      },
      {
        id: 'q_js3_3',
        question: 'Why wrap `JSON.parse(localStorage.getItem(key))` in `try/catch`?',
        options: [
          'localStorage returns binary buffers',
          'Corrupted JSON throws a SyntaxError that could crash the UI',
          'JSON.parse is async',
          'It speeds up CSS',
        ],
        correctIndex: 1,
        explanation: 'Catching SyntaxError lets your app recover safely with a default value.',
      },
      {
        id: 'q_js3_4',
        question: 'What does debouncing a search input do?',
        options: [
          'Runs search twice',
          'Waits until typing pauses for a short delay before running the search once',
          'Blocks typing numbers',
          'Encrypts the input',
        ],
        correctIndex: 1,
        explanation: 'Debouncing cancels earlier timers on each keystroke so only the final pause triggers work.',
      },
    ],
  },

  lvl_js_4: {
    levelId: 'lvl_js_4',
    title: 'JS Master Class Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_js4_1',
        question: 'Why MUST you check `if (!response.ok)` after `await fetch(url)`?',
        options: [
          'fetch() returns HTML by default',
          'fetch() only rejects on network errors, NOT HTTP 404 or 500 error statuses',
          'response.ok converts JSON automatically',
          'It disables CORS',
        ],
        correctIndex: 1,
        explanation: 'fetch() resolves on HTTP 404/500 responses with response.ok === false, so explicit checks are essential.',
      },
      {
        id: 'q_js4_2',
        question: 'How do you run two independent `fetch()` calls concurrently and wait for both?',
        options: [
          'await fetch(a); await fetch(b);',
          'await Promise.all([fetch(a), fetch(b)])',
          'fetch(a && b)',
          'Promise.sync([fetch(a), fetch(b)])',
        ],
        correctIndex: 1,
        explanation: 'Promise.all executes promises in parallel and resolves once all finish.',
      },
      {
        id: 'q_js4_3',
        question: 'What is a JavaScript Closure?',
        options: [
          'Closing the browser tab',
          'An inner function retaining access to variables from its outer scope even after the outer function returns',
          'A syntax error in ES modules',
          'An unclosed curly brace',
        ],
        correctIndex: 1,
        explanation: 'Closures encapsulate private state cleanly inside factory functions and hooks.',
      },
      {
        id: 'q_js4_4',
        question: 'In ES6 modules, how do you import a named export `calculateTax` from `./math.ts`?',
        options: [
          'import calculateTax from "./math"',
          'import { calculateTax } from "./math"',
          'require("./math").calculateTax',
          'use calculateTax from "./math"',
        ],
        correctIndex: 1,
        explanation: 'Named exports require curly braces `{ calculateTax }` when importing.',
      },
    ],
  },

  // ============================================================================
  // TRACK 4: PYTHON CORE & AUTOMATION
  // ============================================================================
  lvl_py_1: {
    levelId: 'lvl_py_1',
    title: 'Python Beginner Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_py1_1',
        question: 'How does Python define which statements belong inside a loop or `if` block?',
        options: [
          'Curly braces { }',
          'Consistent indentation (4 spaces)',
          'Square brackets [ ]',
          'Semicolons ;',
        ],
        correctIndex: 1,
        explanation: 'Python enforces block structure via consistent leading indentation.',
      },
      {
        id: 'q_py1_2',
        question: 'What does `range(1, 5)` produce in Python?',
        options: ['[1, 2, 3, 4, 5]', '1, 2, 3, 4', '0, 1, 2, 3, 4', '1, 5'],
        correctIndex: 1,
        explanation: 'range(start, stop) includes start (1) and stops strictly BEFORE stop (5).',
      },
      {
        id: 'q_py1_3',
        question: 'Which operator performs integer floor division in Python (e.g. `7 // 2 == 3`)?',
        options: ['/', '//', '%', '**'],
        correctIndex: 1,
        explanation: '`//` divides and rounds down to an integer quotient.',
      },
      {
        id: 'q_py1_4',
        question: 'Which expression extracts the last character of a string `word` in Python?',
        options: ['word[-1]', 'word[last]', 'word.end()', 'word[0]'],
        correctIndex: 0,
        explanation: 'Negative index -1 accesses the final element cleanly.',
      },
    ],
  },

  lvl_py_2: {
    levelId: 'lvl_py_2',
    title: 'Python Intermediate Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_py2_1',
        question: 'Which Python collection guarantees unique items and supports fast O(1) `in` membership checks?',
        options: ['list', 'tuple', 'set', 'str'],
        correctIndex: 2,
        explanation: 'Sets automatically deduplicate items and provide hash-based O(1) lookup.',
      },
      {
        id: 'q_py2_2',
        question: 'Why prefer `user.get("xp", 0)` over `user["xp"]` when reading optional dictionary keys?',
        options: [
          'It sorts the dictionary',
          'It returns 0 instead of raising a KeyError crash if "xp" is missing',
          'It converts integers to strings',
          'It saves to disk',
        ],
        correctIndex: 1,
        explanation: '.get(key, default) returns the safe fallback if the key is absent.',
      },
      {
        id: 'q_py2_3',
        question: 'What does `[x * 2 for x in [1, 2, 3]]` evaluate to?',
        options: ['[2, 4, 6]', '[1, 2, 3]', '(2, 4, 6)', '{2, 4, 6}'],
        correctIndex: 0,
        explanation: 'This list comprehension transforms each item `x` into `x * 2`.',
      },
      {
        id: 'q_py2_4',
        question: 'Why should you NEVER write `def add_tag(tags=[]):` with a mutable list default?',
        options: [
          'Python forbids list parameters',
          'The same list object is shared across every subsequent function call',
          'It runs slower',
          'It freezes Pyodide',
        ],
        correctIndex: 1,
        explanation: 'Default argument objects are evaluated once at function definition time; use `None` instead.',
      },
    ],
  },

  lvl_py_3: {
    levelId: 'lvl_py_3',
    title: 'Python Advanced Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_py3_1',
        question: 'What is the role of `self` inside a Python class method?',
        options: [
          'It imports the standard library',
          'It refers to the specific object instance whose method was called',
          'It marks a private static method',
          'It stops loops',
        ],
        correctIndex: 1,
        explanation: 'Python passes the object instance automatically as the first argument `self`.',
      },
      {
        id: 'q_py3_2',
        question: 'Which dunder method controls what `print(my_object)` outputs for humans?',
        options: ['__init__', '__str__', '__len__', '__call__'],
        correctIndex: 1,
        explanation: '__str__ defines the friendly human-readable string representation of an instance.',
      },
      {
        id: 'q_py3_3',
        question: 'Why avoid writing a bare `except:` clause that catches everything silently?',
        options: [
          'Bare except is invalid syntax',
          'It hides real bugs and unintended errors—always catch specific exceptions like `ValueError`',
          'It deletes variables',
          'It prevents return statements',
        ],
        correctIndex: 1,
        explanation: 'Catching specific exceptions avoids masking typos or unexpected bugs.',
      },
      {
        id: 'q_py3_4',
        question: 'Which decorator auto-generates `__init__`, `__repr__`, and `==` for data-holding classes?',
        options: ['@staticmethod', '@dataclass', '@property', '@functools'],
        correctIndex: 1,
        explanation: '@dataclass from `dataclasses` removes boilerplate constructor code cleanly.',
      },
    ],
  },

  lvl_py_4: {
    levelId: 'lvl_py_4',
    title: 'Python Master Class Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_py4_1',
        question: 'Which `json` module function parses a JSON string into a Python dictionary?',
        options: ['json.dumps()', 'json.loads()', 'json.parse()', 'json.dict()'],
        correctIndex: 1,
        explanation: 'json.loads() ("load string") parses JSON text into Python data structures.',
      },
      {
        id: 'q_py4_2',
        question: 'What does `yield` do inside a Python generator function?',
        options: [
          'Terminates the entire script',
          'Produces the next value lazily and pauses state until the next item is requested',
          'Sorts a list in place',
          'Runs code in a separate process',
        ],
        correctIndex: 1,
        explanation: 'Generators yield values one at a time, saving memory on huge streams.',
      },
      {
        id: 'q_py4_3',
        question: 'What is a Python decorator (`@wrapper`)?',
        options: [
          'A CSS color comment',
          'A higher-order function that wraps another function to add cross-cutting behavior',
          'A type of dictionary',
          'A regex flag',
        ],
        correctIndex: 1,
        explanation: 'Decorators wrap functions cleanly for logging, timing, caching, or auth checks.',
      },
      {
        id: 'q_py4_4',
        question: 'Which built-in statement lets you verify function outputs during automated unit testing?',
        options: ['verify', 'check', 'assert', 'ensure'],
        correctIndex: 2,
        explanation: 'assert condition raises AssertionError immediately if an expectation fails.',
      },
    ],
  },

  lvl_dm_1: {
    levelId: 'lvl_dm_1',
    title: 'Digital Marketing Beginner Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_dm1_1',
        question: 'Which digital media type refers to assets you directly control, such as your website, blog, and email list?',
        options: ['Paid media', 'Earned media', 'Owned media', 'Rental media'],
        correctIndex: 2,
        explanation: 'Owned media is web property and audience distribution you control without paying per impression.',
      },
      {
        id: 'q_dm1_2',
        question: 'In a TOFU -> MOFU -> BOFU funnel, which stage specifically focuses on closing purchase objections with clear ETB pricing and checkout trust?',
        options: ['TOFU (Top of Funnel)', 'MOFU (Middle of Funnel)', 'BOFU (Bottom of Funnel)', 'Offline billboard'],
        correctIndex: 2,
        explanation: 'BOFU targets decision-ready learners with pricing clarity, payment proof, and clear CTAs.',
      },
      {
        id: 'q_dm1_3',
        question: 'Why should above-the-fold hero sections emphasize one clear primary CTA instead of five competing buttons?',
        options: [
          'Browsers only render one button per page',
          'Single-action hierarchy reduces decision friction and lifts conversion',
          'Search engines ban secondary links',
          'It eliminates the need for HTML headings',
        ],
        correctIndex: 1,
        explanation: 'One focused primary action guides visitors cleanly without visual overwhelm.',
      },
      {
        id: 'q_dm1_4',
        question: 'What makes a Value Proposition headline effective within the first 5 seconds?',
        options: [
          'Using mysterious buzzwords',
          'Stating clearly what outcome learners get and who it is for',
          'Listing server CPU specs',
          'Hiding the product category',
        ],
        correctIndex: 1,
        explanation: 'Outcome-driven clarity immediately tells visitors why the offer matters to them.',
      },
    ],
  },

  lvl_dm_2: {
    levelId: 'lvl_dm_2',
    title: 'Digital Marketing Intermediate Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_dm2_1',
        question: 'A visitor searches "PupuPy Plus price in ETB via Telebirr". Which search intent does this represent?',
        options: ['Transactional intent', 'Navigational typo', 'Informational intent', 'Image-only intent'],
        correctIndex: 0,
        explanation: 'Price and payment terms signal a ready-to-buy transactional searcher.',
      },
      {
        id: 'q_dm2_2',
        question: 'What is the ideal target character length window for an on-page SEO `<title>` tag?',
        options: ['3–8 characters', '30–60 characters', '150–250 characters', '500+ characters'],
        correctIndex: 1,
        explanation: 'Keeping titles around 30–60 characters displays cleanly in search results without clipping.',
      },
      {
        id: 'q_dm2_3',
        question: 'Which metadata standard controls how a shared link card renders title and description in Telegram, WhatsApp, and LinkedIn?',
        options: ['OpenGraph (`og:*`) meta tags', 'Robots.txt disallow', 'CSS Variables', 'Favicon ICO'],
        correctIndex: 0,
        explanation: 'Messaging and social platforms inspect `og:title`, `og:description`, and `og:type` to build rich link cards.',
      },
      {
        id: 'q_dm2_4',
        question: 'What does `<script type="application/ld+json">` add for search engines?',
        options: [
          'Browser alert popups',
          'Machine-readable Schema.org structured data (such as Course or Organization details)',
          'Automatic server backups',
          'Dark mode CSS tokens',
        ],
        correctIndex: 1,
        explanation: 'JSON-LD gives crawlers explicit structured entities for rich search snippets.',
      },
    ],
  },

  lvl_dm_3: {
    levelId: 'lvl_dm_3',
    title: 'Digital Marketing Advanced Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_dm3_1',
        question: 'In a digital ad auction, how can a brand with a lower Max Bid still beat a higher-bidding rival?',
        options: [
          'By achieving a significantly higher Quality/Relevance Score',
          'By removing the landing page CTA',
          'By breaking URL parameters',
          'By using random uppercase UTMs',
        ],
        correctIndex: 0,
        explanation: 'Ad Rank multiplies Bid by Quality/Relevance, rewarding tightly matched ads and landing pages.',
      },
      {
        id: 'q_dm3_2',
        question: 'Which UTM parameter identifies the exact campaign promotion name (e.g., `plus_launch_q4`)?',
        options: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_charset'],
        correctIndex: 2,
        explanation: '`utm_campaign` groups clicks under a named initiative across all channels.',
      },
      {
        id: 'q_dm3_3',
        question: 'An email delivered to 1,000 subscribers receives 400 opens and 100 clicks. What is the Click-to-Open Rate (CTOR)?',
        options: ['10%', '25%', '40%', '50%'],
        correctIndex: 1,
        explanation: 'CTOR divides unique clicks by unique opens: 100 / 400 = 25%.',
      },
      {
        id: 'q_dm3_4',
        question: 'Which Conversion Rate Optimization (CRO) tactic reliably improves mobile checkout completion?',
        options: [
          'Cutting optional fields and clearly displaying total ETB cost on the action button',
          'Adding a 12-question survey before payment',
          'Hiding accepted payment methods until the end',
          'Using low-contrast gray submit text',
        ],
        correctIndex: 0,
        explanation: 'Streamlining fields and keeping ETB cost transparent removes friction right before purchase.',
      },
    ],
  },

  lvl_dm_4: {
    levelId: 'lvl_dm_4',
    title: 'Digital Marketing Master Class Graduation Quiz',
    passMarkPercent: 70,
    xpReward: 100,
    questions: [
      {
        id: 'q_dm4_1',
        question: 'If an ad campaign spends 5,000 ETB and drives 20,000 ETB in verified revenue, what is its ROAS?',
        options: ['0.25x', '4.0x', '5.0x', '15,000x'],
        correctIndex: 1,
        explanation: 'ROAS = Revenue / Spend = 20,000 / 5,000 = 4.0x.',
      },
      {
        id: 'q_dm4_2',
        question: 'Why does a healthy subscription business target an LTV:CAC ratio of at least 3:1?',
        options: [
          'So lifetime gross margin comfortably repays acquisition cost and funds operations',
          'Because Google Analytics blocks lower numbers',
          'To avoid tracking retention cohorts',
          'To double ad cost per click',
        ],
        correctIndex: 0,
        explanation: 'An LTV >= 3x CAC provides sustainable unit economics with room for overhead and reinvestment.',
      },
      {
        id: 'q_dm4_3',
        question: 'Why should an A/B test change only ONE clear hypothesis variable at a time?',
        options: [
          'To isolate with certainty which change drove any conversion lift',
          'Because browsers prohibit two CSS edits',
          'To shorten UTM strings',
          'To reduce email deliverability',
        ],
        correctIndex: 0,
        explanation: 'Bundling multiple simultaneous changes makes it impossible to tell which edit helped or hurt.',
      },
      {
        id: 'q_dm4_4',
        question: 'How does Linear Multi-Touch Attribution differ from Last-Touch Attribution?',
        options: [
          'It ignores all paid campaigns',
          'It distributes conversion credit evenly across every touchpoint in the buyer journey',
          'It credits only the first impression',
          'It only counts phone calls',
        ],
        correctIndex: 1,
        explanation: 'Linear attribution credits awareness, nurture, and closing channels equally rather than giving 100% to the final click.',
      },
    ],
  },
};
