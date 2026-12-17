import { LessonContentItem } from '../../types/lesson';

export const CSS_LESSONS: Record<string, LessonContentItem> = {
  // ============================================================================
  // LEVEL 1: BEGINNER (PRO)
  // ============================================================================
  'what-is-css': {
    id: 'les_css_1_1_1',
    slug: 'what-is-css',
    title: 'How CSS Rules Work: Selectors & Declarations',
    summary: 'Anatomy of a CSS rule: targeting elements and applying style properties.',
    estimatedMinutes: 6,
    xpReward: 25,
    hook: "If HTML builds the wooden frame and walls of a house, CSS (Cascading Style Sheets) is the interior designer choosing the paint colors, lighting, typography, and spacing.",
    conceptSections: [
      {
        heading: 'Selectors, Properties, and Values',
        paragraphs: [
          "Every CSS rule has two parts: a Selector (WHO to paint, like `h1` or `p`) and a Declaration Block `{ ... }` containing property-value pairs.",
          "Inside curly braces, write `property: value;` ending every line with a semicolon (`;`). Missing a semicolon breaks the line right below it!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Forget the Semicolon',
          content: 'Always end each CSS declaration with a semicolon (`;`) so the browser knows where one style ends and the next begins.',
        },
      },
      {
        heading: 'How Browsers Paint Style Rules',
        paragraphs: [
          "CSS applies styles non-destructively—you can restyle an entire website from dark navy to crisp white in minutes without touching a single line of HTML!",
        ],
        callout: {
          type: 'tip',
          title: 'British vs US Spelling',
          content: 'CSS always uses American spelling: `color`, `background-color`, and `text-align: center` (never `colour` or `centre`).',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'styles.css',
      code: `h1 {
  color: #1565C0;
  font-size: 28px;
}

p {
  color: #334155;
  line-height: 1.6;
}`,
      explanation: 'Targets all <h1> tags with brand blue color and styles paragraphs with crisp dark slate text.',
    },
    tryIt: {
      prompt: 'Style the <h1> inside <style> with color: #1565C0 and a <p> with font-size: 18px.',
      hint: 'Inside <style>...</style>, write h1 { color: #1565C0; }.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Your First CSS Rule',
      instructions: 'Inside the <style> block, style `h1` with a blue color (`#1565C0` or `blue`) and give `p` a `font-size` of `18px`.',
      starterCode: `<style>
  h1 {
    /* Add color here */
  }
</style>
<h1>Welcome to CSS3</h1>
<p>CSS turns raw HTML into beautiful interfaces.</p>`,
      solutionCode: `<style>
  h1 {
    color: #1565C0;
  }
  p {
    font-size: 18px;
  }
</style>
<h1>Welcome to CSS3</h1>
<p>CSS turns raw HTML into beautiful interfaces.</p>`,
      hint: 'Set color: #1565C0 on h1 and font-size: 18px on p.',
      tests: [
        { description: 'h1 has non-default color applied', testCase: "win.getComputedStyle(doc.querySelector('h1')).color !== 'rgb(0, 0, 0)'" },
        { description: 'p has font-size set to 18px', testCase: "win.getComputedStyle(doc.querySelector('p')).fontSize === '18px'" },
      ],
    },
    keyTakeaways: [
      'A CSS rule consists of a Selector and a `{ property: value; }` declaration block.',
      'Always terminate declarations with a semicolon (`;`).',
      'CSS strictly uses US English spelling (`color`, `center`).',
    ],
    quiz: {
      id: 'quiz_css_1_1_1',
      question: 'In `p { color: navy; }`, what is `p` called?',
      options: ['Property', 'Value', 'Selector', 'Declaration'],
      correctIndex: 2,
      explanation: 'The Selector (`p`) chooses which HTML elements the style block targets.',
    },
  },

  'three-ways-to-add-css': {
    id: 'les_css_1_1_2',
    slug: 'three-ways-to-add-css',
    title: 'External vs Internal vs Inline: The Clear Winner',
    summary: 'Why external .css stylesheets reign supreme over inline styles.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "You can attach CSS in three places: inline inside HTML tags, inside a `<style>` block in `<head>`, or in a separate `.css` file. Only one scales cleanly to real websites!",
    conceptSections: [
      {
        heading: 'External Stylesheets Win Every Time',
        paragraphs: [
          "1. Inline (`<p style=\"color:red\">`): Hard to maintain and overrides everything cleanly.",
          "2. Internal (`<style>` in `<head>`): Great for quick single-page demos and learning sandboxes.",
          "3. External (`<link rel=\"stylesheet\" href=\"styles.css\">`): One cached CSS file styles 1,000 pages simultaneously!",
        ],
        callout: {
          type: 'tip',
          title: 'Browser Caching Speed',
          content: 'Once a visitor downloads styles.css on your home page, every other page reuses it instantly from browser cache.',
        },
      },
      {
        heading: 'Linking External CSS Properly',
        paragraphs: [
          "Remember: `<link>` is a void tag inside `<head>` with `rel=\"stylesheet\"` and `href=\"...\"` (not `src`).",
        ],
        callout: {
          type: 'warning',
          title: 'Avoid Inline Style Sprawl',
          content: 'Avoid repeating style="..." on dozens of tags—centralize shared rules into reusable classes inside <style> or an external stylesheet.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'index.html',
      code: `<head>
  <link rel="stylesheet" href="styles.css">
</head>`,
      explanation: 'Connects an external styles.css file cleanly inside the document head.',
    },
    tryIt: {
      prompt: 'Replace the messy inline style on the paragraph with a clean internal <style> rule targeting `.notice`.',
      hint: 'Move color: #177A42 and font-weight: bold into <style> .notice { ... } </style>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Refactor Inline Style to Stylesheet Rule',
      instructions: 'Remove the inline `style="..."` attribute from `<p>` and apply `color: #177A42` and `font-weight: 700` via `<style>`.',
      starterCode: `<style>
  /* Define .notice rule here */
</style>
<p class="notice" style="color: red;">Verified Lesson</p>`,
      solutionCode: `<style>
  .notice {
    color: #177A42;
    font-weight: 700;
  }
</style>
<p class="notice">Verified Lesson</p>`,
      hint: 'Remove style="color: red;" from <p> and style .notice in <style>.',
      tests: [
        { description: 'No inline style attribute on <p>', testCase: "!doc.querySelector('p')?.hasAttribute('style')" },
        { description: '.notice has bold green color', testCase: "win.getComputedStyle(doc.querySelector('.notice')).color === 'rgb(23, 122, 66)'" },
      ],
    },
    keyTakeaways: [
      'External stylesheets (<link rel="stylesheet">) are best for multi-page maintainability and caching.',
      'Internal <style> tags work well for isolated single-file sandboxes.',
      'Avoid inline style attributes for repeatable styling.',
    ],
    quiz: {
      id: 'quiz_css_1_1_2',
      question: 'Which method of adding CSS caches across all pages of a website for best performance?',
      options: [
        'Inline style attributes',
        'Internal <style> tags',
        'External stylesheet via <link rel="stylesheet">',
        'JavaScript style injection',
      ],
      correctIndex: 2,
      explanation: 'External .css files are downloaded once and cached by the browser across every route.',
    },
  },

  'classes-and-ids': {
    id: 'les_css_1_1_3',
    slug: 'classes-and-ids',
    title: 'Targeting Elements: Classes (.) vs IDs (#)',
    summary: 'When to reuse class tokens and why IDs are dangerous for styling.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "Suppose you want three cards styled identically, without turning every `<div>` on the whole page blue. Classes (`.card`) let you label reusable groups cleanly without locking yourself into rigid IDs!",
    conceptSections: [
      {
        heading: 'Class Selectors (`.name`) Are Reusable',
        paragraphs: [
          "Prefix class selectors with a dot (`.badge`, `.btn-primary`). An HTML element can carry multiple space-separated classes like `class=\"btn btn-primary\"`!",
        ],
        callout: {
          type: 'tip',
          title: 'Style with Classes, Hook JS/Anchors with IDs',
          content: 'Professional teams keep CSS selectors class-based (`.card`) so specificity stays predictable and styles remain reusable.',
        },
      },
      {
        heading: 'Why IDs (`#name`) Cause Styling Headaches',
        paragraphs: [
          "An `id` must be 100% unique on a page and carries massive specificity weight—making future overrides painful. Save IDs for `<label for>` links and `#section` anchors.",
        ],
        callout: {
          type: 'warning',
          title: 'Dot vs Hash',
          content: 'Class uses a leading DOT (`.card`). ID uses a leading HASH (`#hero`). Mixing them up is a classic beginner typo!',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'classes.css',
      code: `.card {
  padding: 16px;
  border-radius: 12px;
  background: #f8fafc;
}
.card-highlight {
  border: 2px solid #1565C0;
}`,
      explanation: 'Elements can combine both `.card` and `.card-highlight` for composable styling.',
    },
    tryIt: {
      prompt: 'Style both `.pill` elements with background #FFD60A and color #0B2A5B.',
      hint: 'Target `.pill` in CSS and apply background-color and color.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Composable Class Styling',
      instructions: 'Style `.card` with `padding: 16px` and `background-color: #EFF6FF`, and apply `class="card"` to both divs.',
      starterCode: `<style>
  /* Add .card rule */
</style>
<div class="card">Track 1: HTML</div>
<div>Track 2: CSS3</div>`,
      solutionCode: `<style>
  .card {
    padding: 16px;
    background-color: #EFF6FF;
  }
</style>
<div class="card">Track 1: HTML</div>
<div class="card">Track 2: CSS3</div>`,
      hint: 'Add class="card" to the second div and define .card { padding: 16px; background-color: #EFF6FF; }.',
      tests: [
        { description: 'Both divs share .card class', testCase: "doc.querySelectorAll('.card').length >= 2" },
        { description: '.card has 16px padding', testCase: "win.getComputedStyle(doc.querySelector('.card')).paddingTop === '16px'" },
      ],
    },
    keyTakeaways: [
      'Classes (`.name`) are reusable across many elements and composable.',
      'IDs (`#name`) must be unique per page—prefer classes for CSS styling.',
    ],
    quiz: {
      id: 'quiz_css_1_1_3',
      question: 'Which CSS selector targets `<div class="lesson-card">`?',
      options: ['#lesson-card', '.lesson-card', 'lesson-card', '*lesson-card'],
      correctIndex: 1,
      explanation: 'Class selectors always start with a dot (`.`).',
    },
  },

  'hex-rgb-and-hsl-colors': {
    id: 'les_css_1_2_1',
    slug: 'hex-rgb-and-hsl-colors',
    title: 'Color Systems: From Hex Codes to Modern HSL',
    summary: 'Understanding RGB channels, Alpha transparency, and accessible contrast ratios.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "How do screens mix millions of shades from just three tiny LEDs? Whether you write `#1565C0`, `rgb(21, 101, 192)`, or `hsl(212, 80%, 42%)`, you're mixing light cleanly!",
    conceptSections: [
      {
        heading: 'HEX & RGB vs Intuitive HSL',
        paragraphs: [
          "Hex codes (`#RRGGBB`) encode Red, Green, and Blue intensity from `00` to `FF`. HSL (`hsl(hue, saturation%, lightness%)`) lets humans tweak lightness directly without guessing hex math!",
          "Need transparency? Add alpha: `rgba(21, 101, 192, 0.15)` or `hsl(212 80% 42% / 0.15)`.",
        ],
        callout: {
          type: 'tip',
          title: 'WCAG AA Contrast Ratio',
          content: 'Always maintain at least a 4.5:1 contrast ratio between body text and its background so learners can read comfortably in bright sunlight.',
        },
      },
      {
        heading: 'Brand Tokens in Practice',
        paragraphs: [
          "PupuPy uses deep navy `#0B2A5B` for readable ink, `#1565C0` primary blue, and `#FFD60A` amber accents paired with dark text—never white text on yellow!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Put White Text on Bright Yellow',
          content: 'White on #FFD60A fails contrast badly! Always pair bright yellow surfaces with dark navy `#0B2A5B` text.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'colors.css',
      code: `.banner {
  background-color: #0B2A5B;
  color: #FFFFFF;
}
.highlight-btn {
  background-color: #FFD60A;
  color: #0B2A5B;
}`,
      explanation: 'Pairs dark navy surface with crisp white text and bright yellow CTA with dark navy ink.',
    },
    tryIt: {
      prompt: 'Style `.badge` with `#FFD60A` background and `#0B2A5B` dark navy text.',
      hint: '.badge { background-color: #FFD60A; color: #0B2A5B; }',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'High-Contrast Brand Badge',
      instructions: 'Style `.badge` with background `#FFD60A`, text color `#0B2A5B`, and `padding: 8px 12px`.',
      starterCode: `<style>
  .badge {
    /* Set high contrast PupuPy amber + navy */
  }
</style>
<span class="badge">PupuPy Plus</span>`,
      solutionCode: `<style>
  .badge {
    background-color: #FFD60A;
    color: #0B2A5B;
    padding: 8px 12px;
  }
</style>
<span class="badge">PupuPy Plus</span>`,
      hint: 'Set background-color: #FFD60A and color: #0B2A5B on .badge.',
      tests: [
        { description: 'Background is #FFD60A (rgb(255, 214, 10))', testCase: "win.getComputedStyle(doc.querySelector('.badge')).backgroundColor === 'rgb(255, 214, 10)'" },
        { description: 'Text is dark #0B2A5B (rgb(11, 42, 91))', testCase: "win.getComputedStyle(doc.querySelector('.badge')).color === 'rgb(11, 42, 91)'" },
      ],
    },
    keyTakeaways: [
      'HEX and RGB mix Red, Green, and Blue channels; HSL controls Hue, Saturation, and Lightness.',
      'Target at least 4.5:1 contrast for body text readability.',
      'Pair bright yellow backgrounds with dark ink, never light text.',
    ],
    quiz: {
      id: 'quiz_css_1_2_1',
      question: 'Which color format makes adjusting lightness intuitively human-readable?',
      options: ['HEX (#RRGGBB)', 'HSL (Hue, Saturation, Lightness)', 'Binary', 'ASCII'],
      correctIndex: 1,
      explanation: 'HSL lets you keep the same hue and raise or lower lightness percentage directly.',
    },
  },

  'web-typography-rules': {
    id: 'les_css_1_2_2',
    slug: 'web-typography-rules',
    title: 'Font Families, Line Heights, and Unit Systems',
    summary: 'Why rem and em beat fixed pixels for accessible scalable text.',
    estimatedMinutes: 9,
    xpReward: 30,
    hook: "Great web design is 90% typography. Even with zero images, a clean font stack, comfortable 1.6 line-height, and a 65-character reading measure make a tutorial a joy to read!",
    conceptSections: [
      {
        heading: '`rem` vs `px` Units',
        paragraphs: [
          "1rem equals the browser root font size (typically 16px). Using `rem` for font sizes respects learners who enlarge their default browser font size for easier reading, whereas fixed `px` ignores their preference!",
        ],
        callout: {
          type: 'tip',
          title: 'The Ideal Reading Column',
          content: 'Set `max-width: 68ch` on article paragraphs so lines stay 60–75 characters wide—neither cramped nor exhausting to scan.',
        },
      },
      {
        heading: 'Unitless `line-height` & Fallback Font Stacks',
        paragraphs: [
          "Always write `line-height: 1.6` (unitless!) so line spacing scales proportionally with font size. Always list a fallback system stack like `'Inter', system-ui, sans-serif`.",
        ],
        callout: {
          type: 'note',
          title: 'Why Unitless line-height?',
          content: 'Unitless 1.6 multiplies the current element font-size dynamically, preventing squished lines inside nested headings.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'typography.css',
      code: `article {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.65;
  max-width: 65ch;
}`,
      explanation: 'Combines rem sizing, unitless line height, and comfortable 65ch column width.',
    },
    tryIt: {
      prompt: 'Style `.prose` with font-size: 1.125rem, line-height: 1.6, and max-width: 65ch.',
      hint: 'Set all three properties inside `.prose { ... }`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Reading Column Typography',
      instructions: 'Style `.prose` with `font-size: 1.125rem` (18px), `line-height: 1.6`, and `max-width: 65ch`.',
      starterCode: `<style>
  .prose {
    /* Add readable typography rules */
  }
</style>
<p class="prose">Comfortable line length and breathing room transform reading stamina.</p>`,
      solutionCode: `<style>
  .prose {
    font-size: 1.125rem;
    line-height: 1.6;
    max-width: 65ch;
  }
</style>
<p class="prose">Comfortable line length and breathing room transform reading stamina.</p>`,
      hint: 'Add font-size: 1.125rem; line-height: 1.6; max-width: 65ch; inside .prose.',
      tests: [
        { description: 'font-size resolves to 18px (1.125rem)', testCase: "win.getComputedStyle(doc.querySelector('.prose')).fontSize === '18px'" },
        { description: 'max-width uses 65ch', testCase: "doc.querySelector('style')?.textContent?.includes('65ch')" },
      ],
    },
    keyTakeaways: [
      'Use `rem` for typography so user browser zoom preferences are respected.',
      'Use unitless `line-height` (around 1.5–1.7) for readable body paragraphs.',
      'Limit long reading blocks with `max-width: 65ch` to `75ch`.',
    ],
    quiz: {
      id: 'quiz_css_1_2_2',
      question: 'Why should `font-size` generally be set in `rem` instead of `px`?',
      options: [
        'rem loads fonts faster over Wi-Fi',
        'rem scales relative to the user’s root browser font preference for accessibility',
        'px is no longer supported in CSS3',
        'rem automatically centers text',
      ],
      correctIndex: 1,
      explanation: 'rem respects root browser font-size settings configured by users who need larger text.',
    },
  },

  'anatomy-of-the-box-model': {
    id: 'les_css_1_3_1',
    slug: 'anatomy-of-the-box-model',
    title: 'Content, Padding, Border, Margin: The 4 Layers',
    summary: 'Visualizing spacing around and inside your UI elements.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "Secret of CSS: EVERY element on a webpage—even a circle button or tiny span—is secretly a rectangular box with four nested layers wrapped like a framed painting!",
    conceptSections: [
      {
        heading: 'Inside Out: Content -> Padding -> Border -> Margin',
        paragraphs: [
          "1. Content: Your text or image in the middle.",
          "2. Padding: Breathing room INSIDE the box between content and border (shares the box background!).",
          "3. Border: The visible frame wrapping content + padding.",
          "4. Margin: Transparent personal space OUTSIDE the border pushing neighboring elements away.",
        ],
        callout: {
          type: 'tip',
          title: 'Background Paints Padding, Never Margin',
          content: 'If you want space INSIDE a colored button around its label, use `padding`. If you want space BETWEEN two buttons, use `margin` (or `gap`).',
        },
      },
      {
        heading: 'Shorthand Clockwise Rule',
        paragraphs: [
          "Four-value shorthand runs clockwise from the top: `padding: 10px 20px 10px 20px` (Top, Right, Bottom, Left). Two values mean `Top/Bottom Left/Right`: `padding: 10px 20px`.",
        ],
        callout: {
          type: 'note',
          title: 'TRouBLe Mnemonic',
          content: 'Remember Top-Right-Bottom-Left ("TRBL" — trouble!) for clockwise CSS shorthands.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'box_model.css',
      code: `.box {
  padding: 16px 24px;
  border: 2px solid #1565C0;
  margin-bottom: 20px;
  border-radius: 12px;
}`,
      explanation: 'Creates spacious internal padding, a 2px blue frame, and 20px spacing below.',
    },
    tryIt: {
      prompt: 'Give `.pill-box` 16px padding, a 2px solid #1565C0 border, and 24px margin.',
      hint: 'Set padding: 16px; border: 2px solid #1565C0; margin: 24px;',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Frame a Card with the Box Model',
      instructions: 'Style `.card` with `padding: 20px`, `border: 2px solid #1565C0`, and `margin: 16px`.',
      starterCode: `<style>
  .card {
    background: #EFF6FF;
  }
</style>
<div class="card">Box Model Mastered</div>`,
      solutionCode: `<style>
  .card {
    background: #EFF6FF;
    padding: 20px;
    border: 2px solid #1565C0;
    margin: 16px;
  }
</style>
<div class="card">Box Model Mastered</div>`,
      hint: 'Add padding: 20px; border: 2px solid #1565C0; margin: 16px; to .card.',
      tests: [
        { description: 'padding is 20px', testCase: "win.getComputedStyle(doc.querySelector('.card')).paddingTop === '20px'" },
        { description: 'border-width is 2px', testCase: "win.getComputedStyle(doc.querySelector('.card')).borderTopWidth === '2px'" },
        { description: 'margin is 16px', testCase: "win.getComputedStyle(doc.querySelector('.card')).marginTop === '16px'" },
      ],
    },
    keyTakeaways: [
      'Every element consists of Content -> Padding -> Border -> Margin.',
      'Padding sits inside the border and shows background color; Margin sits outside.',
      'Four-side shorthand goes clockwise: Top, Right, Bottom, Left.',
    ],
    quiz: {
      id: 'quiz_css_1_3_1',
      question: 'Which layer creates breathing space INSIDE a button between its text and its border?',
      options: ['Margin', 'Padding', 'Outline', 'Gap'],
      correctIndex: 1,
      explanation: 'Padding adds internal space between the element content and its border.',
    },
  },

  'box-sizing-border-box': {
    id: 'les_css_1_3_2',
    slug: 'box-sizing-border-box',
    title: 'The Magic Reset: box-sizing: border-box',
    summary: 'The one CSS declaration that prevents width calculation headaches forever.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "Wait—you set `width: 300px` on a card, added `padding: 20px`, and suddenly the card became 340px wide and broke your two-column row! Meet `box-sizing: border-box`—the one line every stylesheet starts with.",
    conceptSections: [
      {
        heading: 'Content-Box vs Border-Box',
        paragraphs: [
          "By default (`content-box`), CSS adds padding and border ON TOP OF your declared width! Switching to `box-sizing: border-box` tells the browser: 'When I say width: 300px, keep the total outer box 300px—absorb padding and border inside!'",
        ],
        callout: {
          type: 'tip',
          title: 'The Universal Reset Snippet',
          content: 'Start every project with `*, *::before, *::after { box-sizing: border-box; }` so layouts remain 100% predictable.',
        },
      },
      {
        heading: 'Predictable Grids & Sidebars',
        paragraphs: [
          "With `border-box`, putting two `width: 50%` panels side-by-side works cleanly even when both have generous padding and 2px borders.",
        ],
        callout: {
          type: 'note',
          title: 'Modern Frameworks Bake This In',
          content: 'Tailwind CSS and Bootstrap automatically apply `box-sizing: border-box` globally via Preflight.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'reset.css',
      code: `*, *::before, *::after {
  box-sizing: border-box;
}
.panel {
  width: 240px;
  padding: 24px;
  border: 4px solid #1565C0;
}`,
      explanation: 'Even with 24px padding and 4px border, `.panel` stays exactly 240px wide total.',
    },
    tryIt: {
      prompt: 'Apply box-sizing: border-box to `.panel` so its rendered width stays exactly 200px.',
      hint: 'Add box-sizing: border-box; inside `.panel`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Lock Outer Box Width with border-box',
      instructions: 'Add `box-sizing: border-box;` to `.panel` so its total bounding width equals 200px despite padding and border.',
      starterCode: `<style>
  .panel {
    width: 200px;
    padding: 20px;
    border: 5px solid #1565C0;
  }
</style>
<div class="panel">200px Exact</div>`,
      solutionCode: `<style>
  .panel {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    border: 5px solid #1565C0;
  }
</style>
<div class="panel">200px Exact</div>`,
      hint: 'Add box-sizing: border-box; inside .panel.',
      tests: [
        { description: 'box-sizing is border-box', testCase: "win.getComputedStyle(doc.querySelector('.panel')).boxSizing === 'border-box'" },
        { description: 'Total outer width is exactly 200px', testCase: "Math.round(doc.querySelector('.panel').getBoundingClientRect().width) === 200" },
      ],
    },
    keyTakeaways: [
      'Default `content-box` adds padding and border outside declared width.',
      '`box-sizing: border-box` includes padding and border inside the declared width/height.',
    ],
    quiz: {
      id: 'quiz_css_1_3_2',
      question: 'A box has `width: 200px`, `padding: 15px`, `border: 5px solid`, and `box-sizing: border-box`. What is its total outer rendered width?',
      options: ['240px', '230px', '200px', '160px'],
      correctIndex: 2,
      explanation: 'With border-box, padding and border fit inside the declared 200px total width.',
    },
  },

  // ============================================================================
  // LEVEL 2: INTERMEDIATE (PRO)
  // ============================================================================
  'css-specificity-wars': {
    id: 'les_css_2_1_1',
    slug: 'css-specificity-wars',
    title: 'Specificity Math: Why Your Rule Got Ignored',
    summary: 'How browsers score inline styles, IDs, classes, and element selectors.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "You changed `p { color: blue; }` at the bottom of your CSS file, refreshed the browser, and NOTHING changed! Welcome to CSS Specificity—the tie-breaker rules browsers use when styles collide.",
    conceptSections: [
      {
        heading: 'The 4-Tier Hierarchy',
        paragraphs: [
          "From strongest to weakest: Inline Styles (1000) > IDs `#id` (100) > Classes `.cls` & Pseudo-classes `:hover` (10) > Elements `p` (1). If two rules tie in specificity, the one written LAST wins!",
        ],
        callout: {
          type: 'warning',
          title: 'Avoid !important Addiction',
          content: 'Slapping `!important` onto rules starts an arms race that makes stylesheets impossible to debug. Fix selector specificity instead!',
        },
      },
      {
        heading: 'Keeping Specificity Low & Clean',
        paragraphs: [
          "Using single classes like `.btn-active` (score 10) makes overrides straightforward without fighting `#id` weights.",
        ],
        callout: {
          type: 'tip',
          title: 'Order Matters on Ties',
          content: 'When two single classes conflict on the same element, whichever rule appears later in the CSS file wins.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'specificity.css',
      code: `p { color: gray; }           /* Score: 1 */
.lead { color: #0B2A5B; }    /* Score: 10 (Wins!) */
.lead.urgent { color: #B91C1C; } /* Score: 20 (Wins over .lead!) */`,
      explanation: 'Higher specificity beats source order; equal specificity uses the rule declared last.',
    },
    tryIt: {
      prompt: 'Override the gray `p` rule cleanly using `.highlight` without using !important.',
      hint: 'Define `.highlight { color: #1565C0; }` which outscores `p`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Win Specificity Without !important',
      instructions: 'Add a `.highlight` class rule so the highlighted paragraph turns `#1565C0` without using `!important`.',
      starterCode: `<style>
  p { color: #64748B; }
  /* Add .highlight rule below */
</style>
<p class="highlight">Important Notice</p>`,
      solutionCode: `<style>
  p { color: #64748B; }
  .highlight { color: #1565C0; }
</style>
<p class="highlight">Important Notice</p>`,
      hint: '.highlight scores 10 vs 1 for p, so .highlight { color: #1565C0; } wins.',
      tests: [
        { description: 'Text is brand blue #1565C0', testCase: "win.getComputedStyle(doc.querySelector('.highlight')).color === 'rgb(21, 101, 192)'" },
        { description: 'Does not use !important', testCase: "!doc.querySelector('style')?.textContent?.includes('!important')" },
      ],
    },
    keyTakeaways: [
      'Specificity scores: Inline > ID (#) > Class (.) > Element (tag).',
      'When two selectors have equal score, the last rule in the stylesheet wins.',
      'Avoid `!important` by sticking to predictable single-class selectors.',
    ],
    quiz: {
      id: 'quiz_css_2_1_1',
      question: 'Which CSS selector carries the HIGHEST specificity weight?',
      options: ['p.intro', '.card .title', '#main-header', 'div > p'],
      correctIndex: 2,
      explanation: 'An ID selector (`#main-header`) scores 100, outweighing any number of classes or element tags.',
    },
  },

  'pseudo-classes-and-states': {
    id: 'les_css_2_1_2',
    slug: 'pseudo-classes-and-states',
    title: 'Interactive States: :hover, :focus-visible & :nth-child',
    summary: 'Styling buttons, keyboard focus rings, and alternating table rows.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Buttons shouldn't feel dead! Pseudo-classes let CSS respond automatically when a mouse hovers, a keyboard learner tabs onto a control, or a table needs alternating row stripes.",
    conceptSections: [
      {
        heading: 'Hover & Keyboard Focus Rings',
        paragraphs: [
          "`:hover` triggers on pointer hover, `:active` while pressed, and `:focus-visible` shows a crisp keyboard outline ONLY when navigating via Tab key—never hiding focus from keyboard users!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Write `outline: none` Without a Replacement',
          content: 'Removing focus outlines leaves keyboard users completely blind to where they are on the page! Use `:focus-visible` instead.',
        },
      },
      {
        heading: 'Structural Selection: `:nth-child()`',
        paragraphs: [
          "Style zebra-striped tables effortlessly with `tr:nth-child(even) { background: #f8fafc; }` without adding extra classes in HTML!",
        ],
        callout: {
          type: 'tip',
          title: 'First & Last Cleanup',
          content: 'Use `:last-child { border-bottom: none; }` to remove trailing divider lines cleanly.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'states.css',
      code: `.btn {
  background: #1565C0;
  color: white;
}
.btn:hover {
  background: #0D47A1;
}
.btn:focus-visible {
  outline: 3px solid #FFD60A;
  outline-offset: 2px;
}`,
      explanation: 'Adds hover feedback and an accessible high-contrast keyboard focus ring.',
    },
    tryIt: {
      prompt: 'Style even list items (`li:nth-child(even)`) with background `#EFF6FF` and add a `.cta:hover` state.',
      hint: 'Use `li:nth-child(even) { background-color: #EFF6FF; }`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Zebra Stripes & Interactive Hover',
      instructions: 'Add `li:nth-child(even)` with `background-color: #EFF6FF` and a `.cta:hover` rule.',
      starterCode: `<style>
  .cta { padding: 8px 16px; background: #1565C0; color: white; border: none; }
</style>
<ul><li>Row 1</li><li>Row 2</li><li>Row 3</li><li>Row 4</li></ul>
<button class="cta">Start</button>`,
      solutionCode: `<style>
  .cta { padding: 8px 16px; background: #1565C0; color: white; border: none; }
  .cta:hover { background: #0D47A1; }
  li:nth-child(even) { background-color: #EFF6FF; }
</style>
<ul><li>Row 1</li><li>Row 2</li><li>Row 3</li><li>Row 4</li></ul>
<button class="cta">Start</button>`,
      hint: 'Define `.cta:hover` and `li:nth-child(even)` inside `<style>`.',
      tests: [
        { description: 'Even <li> rows have #EFF6FF background', testCase: "win.getComputedStyle(doc.querySelectorAll('li')[1]).backgroundColor === 'rgb(239, 246, 255)'" },
        { description: 'Includes .cta:hover rule', testCase: "doc.querySelector('style')?.textContent?.includes('.cta:hover')" },
      ],
    },
    keyTakeaways: [
      'Pseudo-classes start with a single colon (`:hover`, `:focus-visible`, `:nth-child`).',
      'Always preserve visible keyboard focus outlines via `:focus-visible`.',
      '`:nth-child(even)` stripes lists and tables without extra classes.',
    ],
    quiz: {
      id: 'quiz_css_2_1_2',
      question: 'Which pseudo-class applies a clear focus outline specifically for keyboard navigation without distracting mouse clicks?',
      options: [':hover', ':focus-visible', ':active', ':visited'],
      correctIndex: 1,
      explanation: ':focus-visible triggers reliably on keyboard Tab navigation while keeping mouse clicks clean.',
    },
  },

  'flexbox-main-and-cross-axis': {
    id: 'les_css_2_2_1',
    slug: 'flexbox-main-and-cross-axis',
    title: 'Main Axis vs Cross Axis: justify-content & align-items',
    summary: 'Finally remember the difference between horizontal and vertical Flexbox alignment.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Every developer forgets whether `justify-content` or `align-items` centers vertically! Here is the golden secret: `justify-content` ALWAYS follows the main axis (direction of items), while `align-items` crosses it.",
    conceptSections: [
      {
        heading: 'Setting `display: flex` on the Parent',
        paragraphs: [
          "Put `display: flex` on the CONTAINER, and its direct children instantly line up in a horizontal row (`flex-direction: row`).",
          "`justify-content` spaces items along that row (`flex-start`, `center`, `space-between`). `align-items` aligns them vertically (`center`, `stretch`).",
        ],
        callout: {
          type: 'tip',
          title: 'The Flip When Using `flex-direction: column`',
          content: 'If you switch to `flex-direction: column`, the main axis becomes VERTICAL—so `justify-content` now aligns vertically and `align-items` aligns horizontally!',
        },
      },
      {
        heading: 'One-Line Perfect Centering',
        paragraphs: [
          "`display: flex; justify-content: center; align-items: center;` centers anything horizontally and vertically in seconds.",
        ],
        callout: {
          type: 'note',
          title: 'Always Put Flex Properties on Parent',
          content: 'justify-content and align-items belong on the flex parent container, not the child elements.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'flex_axes.css',
      code: `.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}`,
      explanation: 'Pushes left and right toolbar items to opposite edges while centering vertically.',
    },
    tryIt: {
      prompt: 'Turn `.row` into a flex container with `justify-content: space-between` and `align-items: center`.',
      hint: 'Set display: flex; justify-content: space-between; align-items: center; on .row.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Align a Toolbar with Flexbox',
      instructions: 'Style `.toolbar` using `display: flex`, `justify-content: space-between`, and `align-items: center`.',
      starterCode: `<style>
  .toolbar {
    height: 64px;
    padding: 0 16px;
    background: #EFF6FF;
  }
</style>
<div class="toolbar">
  <span>PupuPy</span>
  <button>Start</button>
</div>`,
      solutionCode: `<style>
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 64px;
    padding: 0 16px;
    background: #EFF6FF;
  }
</style>
<div class="toolbar">
  <span>PupuPy</span>
  <button>Start</button>
</div>`,
      hint: 'Add display: flex; justify-content: space-between; align-items: center; to .toolbar.',
      tests: [
        { description: 'display is flex', testCase: "win.getComputedStyle(doc.querySelector('.toolbar')).display === 'flex'" },
        { description: 'justify-content is space-between', testCase: "win.getComputedStyle(doc.querySelector('.toolbar')).justifyContent === 'space-between'" },
        { description: 'align-items is center', testCase: "win.getComputedStyle(doc.querySelector('.toolbar')).alignItems === 'center'" },
      ],
    },
    keyTakeaways: [
      '`display: flex` turns direct children into flexible items on a main axis.',
      '`justify-content` controls alignment along the main axis.',
      '`align-items` controls alignment along the perpendicular cross axis.',
    ],
    quiz: {
      id: 'quiz_css_2_2_1',
      question: 'In a default horizontal flex container (`flex-direction: row`), which property spaces items apart horizontally?',
      options: ['align-items', 'justify-content', 'flex-wrap', 'text-align'],
      correctIndex: 1,
      explanation: 'In row mode, the main axis is horizontal, controlled by `justify-content`.',
    },
  },

  'flex-wrap-gap-and-grow': {
    id: 'les_css_2_2_2',
    slug: 'flex-wrap-gap-and-grow',
    title: 'flex-wrap, gap & flex: 1 Responsive Cards',
    summary: 'Spacing flex children cleanly without messy margin hacks.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Previously, developers used negative margins and `:last-child` hacks just to put 16px space between flex cards! Modern Flexbox gives us `gap` and `flex-wrap: wrap` to handle wrapping cleanly.",
    conceptSections: [
      {
        heading: 'Clean Spacing with `gap` & Wrapping with `flex-wrap`',
        paragraphs: [
          "By default, flex items cram onto a single line (`nowrap`) even if they overflow off screen! Adding `flex-wrap: wrap` lets cards wrap gracefully onto new rows on mobile.",
          "Using `gap: 16px` adds spacing strictly BETWEEN items—never on the outer edges!",
        ],
        callout: {
          type: 'tip',
          title: 'Equal Width Cards with `flex: 1`',
          content: 'Setting `flex: 1 1 180px` lets cards grow equally to share remaining width, while wrapping onto a new line below 180px!',
        },
      },
      {
        heading: 'Avoiding Squished Children',
        paragraphs: [
          "Remember `flex-shrink: 0` on icons or avatars inside flex rows so long text never squashes your square icons into ovals!",
        ],
        callout: {
          type: 'warning',
          title: 'Watch Icon Distortion',
          content: 'Add `flex-shrink: 0` (or Tailwind `shrink-0`) on icons next to wrapping paragraphs.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'flex_cards.css',
      code: `.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.card {
  flex: 1 1 140px;
  padding: 16px;
  background: #F1F5F9;
}`,
      explanation: 'Creates fluid wrapping cards separated by consistent 16px gaps.',
    },
    tryIt: {
      prompt: 'Configure `.cards` with flex, flex-wrap: wrap, and gap: 16px, and `.card` with flex: 1.',
      hint: 'Set display: flex; flex-wrap: wrap; gap: 16px; on .cards.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Fluid Wrapping Flex Cards',
      instructions: 'Style `.cards` with `display: flex`, `flex-wrap: wrap`, and `gap: 16px`, and give `.card` `flex: 1`.',
      starterCode: `<style>
  .cards { display: flex; }
  .card { padding: 12px; background: #EFF6FF; }
</style>
<div class="cards">
  <div class="card">HTML</div>
  <div class="card">CSS3</div>
  <div class="card">Python</div>
</div>`,
      solutionCode: `<style>
  .cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }
  .card {
    flex: 1;
    padding: 12px;
    background: #EFF6FF;
  }
</style>
<div class="cards">
  <div class="card">HTML</div>
  <div class="card">CSS3</div>
  <div class="card">Python</div>
</div>`,
      hint: 'Add flex-wrap: wrap and gap: 16px to .cards and flex: 1 to .card.',
      tests: [
        { description: 'flex-wrap is wrap', testCase: "win.getComputedStyle(doc.querySelector('.cards')).flexWrap === 'wrap'" },
        { description: 'gap is 16px', testCase: "win.getComputedStyle(doc.querySelector('.cards')).rowGap === '16px'" },
        { description: '.card flex-grow is 1', testCase: "win.getComputedStyle(doc.querySelector('.card')).flexGrow === '1'" },
      ],
    },
    keyTakeaways: [
      '`flex-wrap: wrap` allows flex items to flow onto multiple rows gracefully.',
      '`gap` spaces flex items cleanly without edge-margin bugs.',
      '`flex: 1` expands items proportionally to fill available space.',
    ],
    quiz: {
      id: 'quiz_css_2_2_2',
      question: 'Which property adds spacing strictly BETWEEN flex items without adding extra margin outside the container edges?',
      options: ['padding', 'margin', 'gap', 'border-spacing'],
      correctIndex: 2,
      explanation: 'The `gap` property creates clean gutters solely between adjacent flex or grid children.',
    },
  },

  'css-position-modes': {
    id: 'les_css_2_3_1',
    slug: 'css-position-modes',
    title: 'Relative vs Absolute vs Sticky Positioning',
    summary: 'Anchoring notification badges onto avatars and pinning headers on scroll.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "How does a tiny 'NEW' ribbon pin cleanly to the top-right corner of a course card, or a lesson sidebar stay glued on screen while you scroll? Master CSS `position` modes!",
    conceptSections: [
      {
        heading: 'The `relative` Parent + `absolute` Child Anchor Pattern',
        paragraphs: [
          "`position: absolute` pulls an element out of normal document flow and pins it using `top`, `right`, `bottom`, `left`—relative to the nearest ancestor with `position: relative`!",
          "Forgetting `position: relative` on the parent card makes the badge fly all the way up to the corner of the browser window!",
        ],
        callout: {
          type: 'warning',
          title: 'Always Anchor Absolute Elements to a Relative Parent',
          content: 'Set `position: relative` on the card wrapper whenever pinning a badge with `position: absolute` inside it.',
        },
      },
      {
        heading: 'Sticky Sidebars & Headers (`position: sticky`)',
        paragraphs: [
          "`position: sticky; top: 16px;` acts like a normal element until scrolling reaches 16px from the top—then it sticks smoothly inside its parent section!",
        ],
        callout: {
          type: 'tip',
          title: 'Sticky Needs a `top` Offset',
          content: '`position: sticky` will NOT stick unless you specify at least one threshold like `top: 0` or `top: 16px`.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'badge_pin.css',
      code: `.plan-card {
  position: relative;
  padding: 24px;
  border: 2px solid #1565C0;
}
.ribbon {
  position: absolute;
  top: -10px;
  right: 16px;
  background: #FFD60A;
}`,
      explanation: 'Pins the `.ribbon` badge neatly to the top-right edge of `.plan-card`.',
    },
    tryIt: {
      prompt: 'Anchor `.badge` inside `.card` using position: relative on `.card` and position: absolute on `.badge`.',
      hint: 'Add position: relative to .card and position: absolute; top: 8px; right: 8px; to .badge.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Pin a Corner Badge Cleanly',
      instructions: 'Set `position: relative` on `.card`, and `position: absolute; top: 8px; right: 8px;` on `.badge`.',
      starterCode: `<style>
  .card {
    padding: 24px;
    background: #EFF6FF;
  }
  .badge {
    background: #FFD60A;
    padding: 4px 8px;
  }
</style>
<div class="card">
  <span class="badge">PRO</span>
  <h3>Python Core</h3>
</div>`,
      solutionCode: `<style>
  .card {
    position: relative;
    padding: 24px;
    background: #EFF6FF;
  }
  .badge {
    position: absolute;
    top: 8px;
    right: 8px;
    background: #FFD60A;
    padding: 4px 8px;
  }
</style>
<div class="card">
  <span class="badge">PRO</span>
  <h3>Python Core</h3>
</div>`,
      hint: 'Add position: relative to .card and position: absolute; top: 8px; right: 8px; to .badge.',
      tests: [
        { description: '.card is position: relative', testCase: "win.getComputedStyle(doc.querySelector('.card')).position === 'relative'" },
        { description: '.badge is position: absolute', testCase: "win.getComputedStyle(doc.querySelector('.badge')).position === 'absolute'" },
      ],
    },
    keyTakeaways: [
      'Pair `position: relative` on a parent container with `position: absolute` on corner badges.',
      'Use `position: sticky` + `top: ...` for headers and sidebars that stick during scroll.',
    ],
    quiz: {
      id: 'quiz_css_2_3_1',
      question: 'Why does a `position: absolute` badge jump to the corner of the entire page instead of its parent card?',
      options: [
        'Missing z-index',
        'The parent card does not have `position: relative` (or another positioned value)',
        'The badge needs display: block',
        'The parent card lacks padding',
      ],
      correctIndex: 1,
      explanation: 'Absolute elements position relative to their nearest positioned ancestor; without one, they fall back to the viewport.',
    },
  },

  'build-flexbox-navbar': {
    id: 'les_css_2_3_2',
    slug: 'build-flexbox-navbar',
    title: 'Lab: Build a Responsive Flexbox Navigation Bar',
    summary: 'Combine brand logo, nav links, and CTA button into one crisp header.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "Let's put everything from CSS Intermediate together! Build a crisp, 3-zone single-line header like PupuPy's own navigation bar using Flexbox, gap, and hover states.",
    conceptSections: [
      {
        heading: 'Three-Zone Header Architecture',
        paragraphs: [
          "1. Left: Brand logo text (`font-weight: 800`, `white-space: nowrap`).",
          "2. Center: `<nav>` using `display: flex; gap: 20px;` for clean single-line navigation links.",
          "3. Right: Primary CTA button.",
        ],
        callout: {
          type: 'tip',
          title: 'Never Wrap Button Text',
          content: 'Adding `white-space: nowrap` ensures navigation links and CTAs stay cleanly on a single line.',
        },
      },
      {
        heading: 'Visual Polish',
        paragraphs: [
          "Add `border-bottom: 1px solid #e2e8f0` and comfortable vertical padding for an airy, high-craft bar.",
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'navbar.css',
      code: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid #e2e8f0;
}
.nav-links {
  display: flex;
  gap: 20px;
}`,
      explanation: 'Aligns brand, link list, and CTA on one clean horizontal centerline.',
    },
    tryIt: {
      prompt: 'Style `.navbar` and `.nav-links` with Flexbox so logo, links, and button align horizontally.',
      hint: 'Both .navbar and .nav-links need display: flex.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'CSS Intermediate Lab: Flexbox Header',
      instructions: 'Make `.navbar` a flex bar with `justify-content: space-between; align-items: center;`, and make `.nav-links` flex with `gap: 16px`.',
      starterCode: `<style>
  .navbar { padding: 12px 20px; border-bottom: 1px solid #CBD5E1; }
  .nav-links { list-style: none; margin: 0; padding: 0; }
</style>
<header class="navbar">
  <strong>PupuPy</strong>
  <ul class="nav-links">
    <li>Tracks</li>
    <li>School</li>
    <li>Plus</li>
  </ul>
  <button>Start</button>
</header>`,
      solutionCode: `<style>
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    border-bottom: 1px solid #CBD5E1;
  }
  .nav-links {
    display: flex;
    gap: 16px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
</style>
<header class="navbar">
  <strong>PupuPy</strong>
  <ul class="nav-links">
    <li>Tracks</li>
    <li>School</li>
    <li>Plus</li>
  </ul>
  <button>Start</button>
</header>`,
      hint: 'Set display: flex on both .navbar and .nav-links.',
      tests: [
        { description: '.navbar uses Flexbox centered vertically', testCase: "win.getComputedStyle(doc.querySelector('.navbar')).display === 'flex' && win.getComputedStyle(doc.querySelector('.navbar')).alignItems === 'center'" },
        { description: '.nav-links lays out horizontally with 16px gap', testCase: "win.getComputedStyle(doc.querySelector('.nav-links')).display === 'flex' && win.getComputedStyle(doc.querySelector('.nav-links')).columnGap === '16px'" },
      ],
    },
    keyTakeaways: [
      'Flex containers can nest cleanly inside one another (a flex `<nav>` inside a flex `<header>`).',
      'Always remove default list bullets (`list-style: none`) and padding on horizontal nav lists.',
    ],
    quiz: {
      id: 'quiz_css_2_3_2',
      question: 'Which CSS declaration removes default round bullet points from a horizontal `<ul class="nav-links">`?',
      options: ['bullets: off', 'list-style: none', 'text-decoration: none', 'display: none'],
      correctIndex: 1,
      explanation: '`list-style: none` strips bullet markers cleanly from navigation lists.',
    },
  },

  // ============================================================================
  // LEVEL 3: ADVANCED (PRO)
  // ============================================================================
  'grid-columns-and-fr-units': {
    id: 'les_css_3_1_1',
    slug: 'grid-columns-and-fr-units',
    title: 'Grid Tracks, repeat() & The Fractional (fr) Unit',
    summary: 'Dividing screen space proportionally without brittle percentages.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Flexbox excels at single rows or columns. When you need BOTH rows AND columns aligned simultaneously—like PupuPy's 4-level track grid—CSS Grid gives you surgical 2D control!",
    conceptSections: [
      {
        heading: 'The Magic Fractional Unit (`fr`)',
        paragraphs: [
          "Forget calculating `33.333%` minus `16px` gaps! In CSS Grid, `1fr` means '1 share of remaining free space after gaps are subtracted'.",
          "`grid-template-columns: repeat(3, 1fr); gap: 16px;` creates 3 rock-solid equal columns that never overflow horizontally!",
        ],
        callout: {
          type: 'tip',
          title: 'Asymmetric Sidebars Made Trivial',
          content: 'Write `grid-template-columns: 260px 1fr` to pair a fixed 260px sidebar with a fluid reading column!',
        },
      },
      {
        heading: 'Rows & Gutters',
        paragraphs: [
          "`gap` sets both row and column spacing in one clean declaration.",
        ],
        callout: {
          type: 'note',
          title: 'Grid vs Flexbox',
          content: 'Use Grid for overall 2D page/card grids; use Flexbox inside individual cards and toolbars.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'grid_tracks.css',
      code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}`,
      explanation: 'Creates a crisp 3-column layout with proportional fr tracks and 16px gutters.',
    },
    tryIt: {
      prompt: 'Turn `.grid` into a 3-column CSS Grid using repeat(3, 1fr) and gap: 16px.',
      hint: 'Set display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: '3-Column Proportional Grid',
      instructions: 'Style `.grid` with `display: grid`, `grid-template-columns: repeat(3, 1fr)`, and `gap: 16px`.',
      starterCode: `<style>
  .grid { }
  .item { padding: 16px; background: #EFF6FF; }
</style>
<div class="grid">
  <div class="item">HTML</div>
  <div class="item">CSS3</div>
  <div class="item">JS</div>
</div>`,
      solutionCode: `<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .item { padding: 16px; background: #EFF6FF; }
</style>
<div class="grid">
  <div class="item">HTML</div>
  <div class="item">CSS3</div>
  <div class="item">JS</div>
</div>`,
      hint: 'Apply display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; to .grid.',
      tests: [
        { description: 'display is grid', testCase: "win.getComputedStyle(doc.querySelector('.grid')).display === 'grid'" },
        { description: 'Renders 3 equal columns', testCase: "win.getComputedStyle(doc.querySelector('.grid')).gridTemplateColumns.split(' ').length === 3" },
      ],
    },
    keyTakeaways: [
      'CSS Grid controls rows and columns simultaneously in 2 dimensions.',
      '`1fr` divides remaining free space proportionally after gaps.',
      '`repeat(N, 1fr)` avoids tedious column repetition.',
    ],
    quiz: {
      id: 'quiz_css_3_1_1',
      question: 'Why is `grid-template-columns: repeat(3, 1fr)` with `gap: 16px` safer than `33.3%` widths?',
      options: [
        '1fr subtracts gaps first before splitting remaining space, preventing overflow',
        'Percentages do not work in CSS3',
        '1fr automatically centers all text',
        'repeat() disables borders',
      ],
      correctIndex: 0,
      explanation: '`fr` distributes remaining available space AFTER fixed gaps and fixed tracks are accounted for.',
    },
  },

  'grid-template-areas': {
    id: 'les_css_3_1_2',
    slug: 'grid-template-areas',
    title: 'Visual Layout Blueprints with grid-template-areas',
    summary: 'Draw your entire page architecture using readable ASCII-style area names.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "What if you could literally draw your website skeleton as readable text right inside CSS? `grid-template-areas` lets you map header, sidebar, main, and footer visually!",
    conceptSections: [
      {
        heading: 'Naming Areas and Placing Children',
        paragraphs: [
          "First give each child a `grid-area: sidebar` (no quotes!). Then draw the grid inside the parent with quoted strings per row: `'header header' 'sidebar main' 'footer footer'`.",
        ],
        callout: {
          type: 'tip',
          title: 'Use a Dot (.) for Empty Cells',
          content: 'Want an intentional blank grid cell? Place a period `.` inside the quoted template row!',
        },
      },
      {
        heading: 'Instant Responsive Reflow',
        paragraphs: [
          "Changing from desktop 2-column to mobile 1-column takes just rewriting the `grid-template-areas` map inside one media query!",
        ],
        callout: {
          type: 'warning',
          title: 'Rectangles Only',
          content: 'Every named area in grid-template-areas must form a clean rectangle—L-shaped areas are invalid.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'areas.css',
      code: `.shell {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "top top"
    "nav main";
}
.top { grid-area: top; }
.nav { grid-area: nav; }
.main { grid-area: main; }`,
      explanation: 'Draws a 2-row shell where `.top` spans both columns above `.nav` and `.main`.',
    },
    tryIt: {
      prompt: 'Wire `.shell` using grid-template-areas for `.hd`, `.side`, and `.body`.',
      hint: 'Assign grid-area on each child and grid-template-areas on .shell.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'ASCII-Style App Shell Blueprint',
      instructions: 'Map `.hd` across the top row and `.side` + `.body` side-by-side below using `grid-template-areas`.',
      starterCode: `<style>
  .shell {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 8px;
  }
  .hd, .side, .body { padding: 12px; background: #EFF6FF; }
</style>
<div class="shell">
  <div class="hd">Header</div>
  <div class="side">Sidebar</div>
  <div class="body">Lesson</div>
</div>`,
      solutionCode: `<style>
  .shell {
    display: grid;
    grid-template-columns: 120px 1fr;
    grid-template-areas:
      "hd hd"
      "side body";
    gap: 8px;
  }
  .hd { grid-area: hd; }
  .side { grid-area: side; }
  .body { grid-area: body; }
  .hd, .side, .body { padding: 12px; background: #EFF6FF; }
</style>
<div class="shell">
  <div class="hd">Header</div>
  <div class="side">Sidebar</div>
  <div class="body">Lesson</div>
</div>`,
      hint: 'Define grid-template-areas: "hd hd" "side body"; on .shell and matching grid-area values.',
      tests: [
        { description: '.hd spans full shell width', testCase: "doc.querySelector('.hd').getBoundingClientRect().width > doc.querySelector('.side').getBoundingClientRect().width" },
        { description: '.side and .body sit on the same vertical row', testCase: "Math.abs(doc.querySelector('.side').getBoundingClientRect().top - doc.querySelector('.body').getBoundingClientRect().top) < 2" },
      ],
    },
    keyTakeaways: [
      '`grid-template-areas` makes complex page layouts visually self-documenting.',
      'Area names on children (`grid-area: main`) must NOT have quotes.',
      'Every named region must form a rectangle.',
    ],
    quiz: {
      id: 'quiz_css_3_1_2',
      question: 'In `grid-template-areas`, what character represents an intentionally empty grid cell?',
      options: ['_', '.', 'null', 'empty'],
      correctIndex: 1,
      explanation: 'A period (`.`) marks a cell as intentionally empty inside `grid-template-areas`.',
    },
  },

  'mobile-first-media-queries': {
    id: 'les_css_3_2_1',
    slug: 'mobile-first-media-queries',
    title: 'Mobile-First @media Queries Done Right',
    summary: 'Starting with clean single-column mobile styles and enhancing upward with min-width.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Over 70% of learners browse tutorials on phones first! Mobile-first CSS keeps your base styles super simple—single column, readable spacing—then layers multi-column upgrades upward as screens grow.",
    conceptSections: [
      {
        heading: 'Using `min-width` Breakpoints',
        paragraphs: [
          "Write default mobile styles outside any media query. Then add `@media (min-width: 768px) { ... }` for tablets and `@media (min-width: 1024px) { ... }` for desktops.",
        ],
        callout: {
          type: 'tip',
          title: 'Less Override Code',
          content: 'Mobile-first CSS avoids writing desktop complexity only to undo it later on small viewports.',
        },
      },
      {
        heading: 'Zero Horizontal Scroll Rule',
        paragraphs: [
          "Always test at 390px width—images and cards should shrink cleanly (`max-width: 100%`) instead of forcing horizontal scrollbars.",
        ],
        callout: {
          type: 'warning',
          title: 'Avoid Fixed Pixel Widths on Containers',
          content: 'Write `width: 100%; max-width: 720px;` instead of `width: 720px;` so mobile viewports never clip.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'responsive.css',
      code: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
@media (min-width: 768px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}`,
      explanation: 'Stacks 1 column on phones and upgrades to 2 columns at >= 768px.',
    },
    tryIt: {
      prompt: 'Create a mobile-first `.deck` starting at 1fr and switching to 2 columns inside `@media (min-width: 600px)`.',
      hint: 'Place `@media (min-width: 600px) { .deck { grid-template-columns: 1fr 1fr; } }` below the base rule.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Mobile-First Responsive Grid',
      instructions: 'Start `.deck` at `grid-template-columns: 1fr` and add `@media (min-width: 600px)` switching it to `repeat(2, 1fr)`.',
      starterCode: `<style>
  .deck {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  /* Add @media (min-width: 600px) below */
</style>
<div class="deck">
  <div style="background:#EFF6FF;padding:12px;">Card A</div>
  <div style="background:#EFF6FF;padding:12px;">Card B</div>
</div>`,
      solutionCode: `<style>
  .deck {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  @media (min-width: 600px) {
    .deck {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
<div class="deck">
  <div style="background:#EFF6FF;padding:12px;">Card A</div>
  <div style="background:#EFF6FF;padding:12px;">Card B</div>
</div>`,
      hint: 'Add `@media (min-width: 600px) { .deck { grid-template-columns: repeat(2, 1fr); } }`.',
      tests: [
        { description: 'Uses mobile-first min-width media query', testCase: "doc.querySelector('style')?.textContent?.includes('min-width')" },
        { description: 'Uses display: grid', testCase: "win.getComputedStyle(doc.querySelector('.deck')).display === 'grid'" },
      ],
    },
    keyTakeaways: [
      'Mobile-first starts with single-column base styles and scales up via `@media (min-width: ...)`.',
      'Prefer `width: 100%; max-width: ...` over rigid pixel widths.',
    ],
    quiz: {
      id: 'quiz_css_3_2_1',
      question: 'Which media query pattern aligns with mobile-first progressive enhancement?',
      options: [
        '@media (max-width: 480px)',
        '@media (min-width: 768px)',
        '@media (device: desktop)',
        '@media (orientation: square)',
      ],
      correctIndex: 1,
      explanation: 'Mobile-first stylesheets define mobile defaults first and enhance larger screens with `min-width` queries.',
    },
  },

  'auto-fit-minmax-and-clamp': {
    id: 'les_css_3_2_2',
    slug: 'auto-fit-minmax-and-clamp',
    title: 'Zero-Breakpoint Magic: auto-fit, minmax() & clamp()',
    summary: 'Fluid typography and responsive card grids in two lines of modern CSS.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "What if your card grid automatically switched between 1, 2, 3, and 4 columns based on available space—with ZERO media queries?! Meet `repeat(auto-fit, minmax(220px, 1fr))`.",
    conceptSections: [
      {
        heading: 'Intrinsic Grids with `auto-fit` & `minmax()`',
        paragraphs: [
          "`grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));` tells the browser: 'Pack as many columns as can safely stay at least 180px wide, and stretch them equally to fill leftover space!'",
        ],
        callout: {
          type: 'tip',
          title: 'Prevent Narrow-Screen Overflow with `min(100%, 240px)`',
          content: 'Using `minmax(min(100%, 240px), 1fr)` ensures cards never overflow even on 200px ultra-narrow widgets!',
        },
      },
      {
        heading: 'Fluid Typography with `clamp()`',
        paragraphs: [
          "`font-size: clamp(1.5rem, 3vw, 2.5rem);` smoothly scales a heading between a minimum of `1.5rem` and a maximum of `2.5rem` without a single breakpoint!",
        ],
        callout: {
          type: 'note',
          title: 'Three Arguments of clamp()',
          content: 'clamp(minimum, preferred-fluid-value, maximum) guarantees text never gets unreadably tiny or absurdly giant.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'intrinsic.css',
      code: `.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}
.hero-title {
  font-size: clamp(1.5rem, 4vw, 2.75rem);
}`,
      explanation: 'Creates an automatically wrapping responsive grid and fluid headline sizing.',
    },
    tryIt: {
      prompt: 'Use `repeat(auto-fit, minmax(140px, 1fr))` on `.auto-grid`.',
      hint: 'Write grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); inside .auto-grid.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Zero-Breakpoint Auto-Fit Grid',
      instructions: 'Style `.auto-grid` with `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(140px, 1fr))`, and `gap: 12px`.',
      starterCode: `<style>
  .auto-grid { }
  .box { padding: 14px; background: #EFF6FF; }
</style>
<div class="auto-grid">
  <div class="box">Track 1</div>
  <div class="box">Track 2</div>
  <div class="box">Track 3</div>
  <div class="box">Track 4</div>
</div>`,
      solutionCode: `<style>
  .auto-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
  }
  .box { padding: 14px; background: #EFF6FF; }
</style>
<div class="auto-grid">
  <div class="box">Track 1</div>
  <div class="box">Track 2</div>
  <div class="box">Track 3</div>
  <div class="box">Track 4</div>
</div>`,
      hint: 'Include auto-fit and minmax(140px, 1fr) inside grid-template-columns.',
      tests: [
        { description: 'Uses display: grid with auto-fit & minmax', testCase: "doc.querySelector('style')?.textContent?.includes('auto-fit') && doc.querySelector('style')?.textContent?.includes('minmax')" },
        { description: 'display is grid', testCase: "win.getComputedStyle(doc.querySelector('.auto-grid')).display === 'grid'" },
      ],
    },
    keyTakeaways: [
      '`repeat(auto-fit, minmax(X, 1fr))` creates responsive grids without media queries.',
      '`clamp(min, preferred, max)` fluidly scales typography and spacing within safe bounds.',
    ],
    quiz: {
      id: 'quiz_css_3_2_2',
      question: 'In `font-size: clamp(1rem, 3vw, 2.5rem)`, what is `1rem`?',
      options: ['The preferred size', 'The minimum allowed font size', 'The maximum allowed font size', 'The line height'],
      correctIndex: 1,
      explanation: 'The first argument to `clamp()` sets the minimum floor value.',
    },
  },

  'grid-column-and-row-spanning': {
    id: 'les_css_3_3_1',
    slug: 'grid-column-and-row-spanning',
    title: 'Spanning Columns & Rows cleanly',
    summary: 'Highlighting hero cards inside a multi-column grid.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Sometimes one featured card deserves double width or double height inside a dashboard. `grid-column: span 2` lets any grid child expand gracefully!",
    conceptSections: [
      {
        heading: 'Using `span N` Without Fragile Line Numbers',
        paragraphs: [
          "Instead of counting vertical grid lines (`grid-column: 1 / 3`), write `grid-column: span 2` so the card spans 2 columns regardless of where it starts!",
          "Combine with `grid-row: span 2` for tall editorial showcase tiles.",
        ],
        callout: {
          type: 'tip',
          title: 'Dense Auto-Packing',
          content: 'If spanning leaves an empty pocket in your grid, `grid-auto-flow: dense` lets smaller cards backfill gaps automatically.',
        },
      },
      {
        heading: 'Full-Width Banners Inside Any Grid',
        paragraphs: [
          "Want a banner to span from the very first track to the very last track regardless of column count? Write `grid-column: 1 / -1;`!",
        ],
        callout: {
          type: 'note',
          title: '-1 Means Last Grid Line',
          content: 'Negative line index `-1` always targets the far right edge of explicit grids.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'spans.css',
      code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.featured {
  grid-column: span 2;
}`,
      explanation: 'Makes `.featured` occupy two horizontal tracks while siblings fill remaining slots.',
    },
    tryIt: {
      prompt: 'Give `.featured` `grid-column: span 2` inside a 3-column grid.',
      hint: 'Add grid-column: span 2; to .featured.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Featured Double-Width Card',
      instructions: 'Make `.featured` span 2 columns (`grid-column: span 2`) inside the 3-column grid.',
      starterCode: `<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .tile { padding: 14px; background: #EFF6FF; }
  .featured { background: #FFD60A; }
</style>
<div class="grid">
  <div class="tile featured">Featured</div>
  <div class="tile">Tile 2</div>
  <div class="tile">Tile 3</div>
</div>`,
      solutionCode: `<style>
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .tile { padding: 14px; background: #EFF6FF; }
  .featured { grid-column: span 2; background: #FFD60A; }
</style>
<div class="grid">
  <div class="tile featured">Featured</div>
  <div class="tile">Tile 2</div>
  <div class="tile">Tile 3</div>
</div>`,
      hint: 'Add grid-column: span 2; inside .featured.',
      tests: [
        { description: '.featured is roughly twice as wide as .tile', testCase: "doc.querySelector('.featured').getBoundingClientRect().width > doc.querySelectorAll('.tile')[1].getBoundingClientRect().width * 1.5" },
      ],
    },
    keyTakeaways: [
      '`grid-column: span 2` spans two columns safely without hardcoding line numbers.',
      '`grid-column: 1 / -1` spans cleanly across every explicit column from edge to edge.',
    ],
    quiz: {
      id: 'quiz_css_3_3_1',
      question: 'What does `grid-column: 1 / -1` do inside an explicit CSS Grid?',
      options: [
        'Hides the element',
        'Spans the element across all columns from the first line to the last line',
        'Reverses the column order',
        'Creates 1 column only',
      ],
      correctIndex: 1,
      explanation: 'Line `1` is the start edge and `-1` is the final line of the explicit grid.',
    },
  },

  'css-grid-bento-lab': {
    id: 'les_css_3_3_2',
    slug: 'css-grid-bento-lab',
    title: 'Lab: PupuPy Feature Bento Grid',
    summary: 'Build a responsive 3-column bento showcase with featured spans.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "Bento grids—clean asymmetric tiles named after Japanese bento boxes—are everywhere in modern developer products. Let's craft one with CSS Grid!",
    conceptSections: [
      {
        heading: 'Combining Row & Column Spans',
        paragraphs: [
          "By combining `grid-column: span 2` on one hero card and `grid-row: span 2` on a vertical progress tile, you build rich visual hierarchy with tiny CSS!",
        ],
        callout: {
          type: 'tip',
          title: 'Uniform Border Radius',
          content: 'Keep consistent `border-radius: 16px` and `gap: 12px` across every bento cell so gutters look crisp.',
        },
      },
      {
        heading: 'Readable Contrast',
        paragraphs: [
          "Highlight the hero tile in `#0B2A5B` navy with white text while keeping supporting tiles light and calm.",
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'bento.css',
      code: `.bento {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.bento-hero { grid-column: span 2; }
.bento-tall { grid-row: span 2; }`,
      explanation: 'Pairs a wide hero card and tall side tile inside a 3-column bento.',
    },
    tryIt: {
      prompt: 'Make `.bento` a 3-column grid with `.hero` spanning 2 columns and `.tall` spanning 2 rows.',
      hint: 'Use grid-column: span 2 on .hero and grid-row: span 2 on .tall.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'PupuPy Bento Grid Lab',
      instructions: 'Style `.bento` as a 3-column grid (`gap: 12px`), `.hero` with `grid-column: span 2`, and `.tall` with `grid-row: span 2`.',
      starterCode: `<style>
  .bento { }
  .tile { padding: 16px; border-radius: 12px; background: #EFF6FF; }
  .hero { background: #0B2A5B; color: white; }
</style>
<div class="bento">
  <div class="tile hero">16 Progressive Levels</div>
  <div class="tile tall">Pyodide Sandbox</div>
  <div class="tile">Telebirr Pass</div>
  <div class="tile">Certificates</div>
</div>`,
      solutionCode: `<style>
  .bento {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .tile { padding: 16px; border-radius: 12px; background: #EFF6FF; }
  .hero { grid-column: span 2; background: #0B2A5B; color: white; }
  .tall { grid-row: span 2; }
</style>
<div class="bento">
  <div class="tile hero">16 Progressive Levels</div>
  <div class="tile tall">Pyodide Sandbox</div>
  <div class="tile">Telebirr Pass</div>
  <div class="tile">Certificates</div>
</div>`,
      hint: 'Set display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; on .bento, span 2 cols on .hero, and span 2 rows on .tall.',
      tests: [
        { description: '.bento uses CSS Grid', testCase: "win.getComputedStyle(doc.querySelector('.bento')).display === 'grid'" },
        { description: '.hero spans wider than normal tile', testCase: "doc.querySelector('.hero').getBoundingClientRect().width > doc.querySelectorAll('.tile')[2].getBoundingClientRect().width * 1.5" },
        { description: '.tall spans taller than single tile', testCase: "doc.querySelector('.tall').getBoundingClientRect().height > doc.querySelectorAll('.tile')[2].getBoundingClientRect().height * 1.4" },
      ],
    },
    keyTakeaways: [
      'Bento grids combine `grid-column: span 2` and `grid-row: span 2` cleanly.',
      'Consistent gap and border-radius values keep asymmetric tiles cohesive.',
    ],
    quiz: {
      id: 'quiz_css_3_3_2',
      question: 'Which property makes a grid item double its vertical height across two tracks?',
      options: ['grid-height: 2', 'grid-row: span 2', 'flex-grow: 2', 'row-span: 2'],
      correctIndex: 1,
      explanation: '`grid-row: span 2` spans the grid item vertically across two row tracks.',
    },
  },

  // ============================================================================
  // LEVEL 4: MASTER CLASS (PRO)
  // ============================================================================
  'css-custom-properties': {
    id: 'les_css_4_1_1',
    slug: 'css-custom-properties',
    title: 'CSS Variables: :root & Dynamic Scopes',
    summary: 'Eliminating duplicated color hex codes across hundreds of rules.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Imagine hardcoding `#1565C0` in 85 different CSS files, and then your brand shifts slightly to `#1D4ED8`. Instead of painful Find & Replace, CSS Custom Properties let you update ONE token in `:root`!",
    conceptSections: [
      {
        heading: 'Declaring `--tokens` & Reading with `var()`',
        paragraphs: [
          "Define variables starting with two dashes inside `:root { --brand-primary: #1565C0; }`. Read them anywhere with `color: var(--brand-primary);`.",
          "You can even provide a fallback value: `var(--brand-primary, blue)`!",
        ],
        callout: {
          type: 'tip',
          title: 'Local Component Overrides',
          content: 'Because CSS variables cascade, you can override `--brand-primary: #177A42` inside `.card-success` and all buttons inside automatically adapt!',
        },
      },
      {
        heading: 'Live Runtime Power',
        paragraphs: [
          "Unlike Sass variables, CSS custom properties stay live in the browser—meaning media queries and JavaScript can swap themes instantly!",
        ],
        callout: {
          type: 'note',
          title: 'Double Hyphen Syntax',
          content: 'Custom property names are case-sensitive and must always begin with `--`.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'tokens.css',
      code: `:root {
  --brand: #1565C0;
  --accent: #FFD60A;
}
.btn {
  background-color: var(--brand);
  color: white;
}`,
      explanation: 'Centralizes colors in `:root` and consumes them via `var(...)`.',
    },
    tryIt: {
      prompt: 'Define `--brand: #1565C0` in `:root` and apply it via `var(--brand)` on `.btn`.',
      hint: ':root { --brand: #1565C0; } .btn { background: var(--brand); }',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Centralize Colors with CSS Variables',
      instructions: 'Declare `--brand: #1565C0` inside `:root` and style `.btn` background using `var(--brand)`.',
      starterCode: `<style>
  :root {
    /* Define --brand here */
  }
  .btn {
    color: white;
    padding: 10px 18px;
    border: none;
  }
</style>
<button class="btn">PupuPy Action</button>`,
      solutionCode: `<style>
  :root {
    --brand: #1565C0;
  }
  .btn {
    background-color: var(--brand);
    color: white;
    padding: 10px 18px;
    border: none;
  }
</style>
<button class="btn">PupuPy Action</button>`,
      hint: 'Add --brand: #1565C0; in :root and background-color: var(--brand); on .btn.',
      tests: [
        { description: 'Uses CSS variable syntax var(--brand)', testCase: "doc.querySelector('style')?.textContent?.includes('var(--brand)')" },
        { description: '.btn resolves background to #1565C0', testCase: "win.getComputedStyle(doc.querySelector('.btn')).backgroundColor === 'rgb(21, 101, 192)'" },
      ],
    },
    keyTakeaways: [
      'Declare global tokens in `:root` prefixed with `--`.',
      'Consume tokens anywhere via `var(--token-name, optionalFallback)`.',
      'CSS variables cascade dynamically across child scopes.',
    ],
    quiz: {
      id: 'quiz_css_4_1_1',
      question: 'Which syntax correctly reads a CSS custom property named `--surface`?',
      options: ['$surface', '@surface', 'var(--surface)', 'prop(surface)'],
      correctIndex: 2,
      explanation: 'CSS custom properties are retrieved with the `var(--name)` function.',
    },
  },

  'dark-mode-prefers-color-scheme': {
    id: 'les_css_4_1_2',
    slug: 'dark-mode-prefers-color-scheme',
    title: 'Theme Switching & prefers-color-scheme',
    summary: 'Swapping semantic surface and text tokens seamlessly for night reading.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Why write separate dark-mode overrides for 50 components when you can swap just 3 semantic tokens (`--bg`, `--surface`, `--ink`) inside `.dark` or `@media (prefers-color-scheme: dark)`?",
    conceptSections: [
      {
        heading: 'Semantic Token Abstraction',
        paragraphs: [
          "Don't name tokens `--white` and `--black`—name them `--surface` and `--ink`! Then `.dark { --surface: #111C30; --ink: #E2E8F0; }` updates every single card automatically.",
        ],
        callout: {
          type: 'warning',
          title: 'Avoid Pure Pitch Black (#000) & Harsh Opacity Layers',
          content: 'Use rich deep navy surfaces like `#0A1220` and `#111C30` with solid colors for crisp readability.',
        },
      },
      {
        heading: 'Respecting OS Preferences',
        paragraphs: [
          "`@media (prefers-color-scheme: dark)` lets CSS read the user's device dark mode setting automatically.",
        ],
        callout: {
          type: 'tip',
          title: 'Class Toggle + System Default',
          content: 'Combine OS detection with a `.dark` root class override so learners can always pick their preferred theme.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'theme.css',
      code: `:root { --surface: #FFFFFF; --ink: #0B2A5B; }
.dark { --surface: #111C30; --ink: #E2E8F0; }
.card {
  background: var(--surface);
  color: var(--ink);
}`,
      explanation: 'Toggling `.dark` swaps surface and ink tokens cleanly across `.card`.',
    },
    tryIt: {
      prompt: 'Define `--surface` and `--ink` on `:root` and override them inside `.dark`.',
      hint: '.dark { --surface: #111C30; --ink: #E2E8F0; }',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Semantic Dark Mode Tokens',
      instructions: 'Set `--surface: #FFFFFF; --ink: #0B2A5B;` on `:root`, override them in `.dark` (`#111C30` and `#E2E8F0`), and style `.card` using both vars.',
      starterCode: `<style>
  :root { --surface: #FFFFFF; --ink: #0B2A5B; }
  /* Add .dark token overrides */
  .card { padding: 16px; border-radius: 12px; }
</style>
<div class="dark">
  <div class="card">Night Study Mode</div>
</div>`,
      solutionCode: `<style>
  :root { --surface: #FFFFFF; --ink: #0B2A5B; }
  .dark { --surface: #111C30; --ink: #E2E8F0; }
  .card {
    background-color: var(--surface);
    color: var(--ink);
    padding: 16px;
    border-radius: 12px;
  }
</style>
<div class="dark">
  <div class="card">Night Study Mode</div>
</div>`,
      hint: 'Add .dark overrides and apply background-color: var(--surface); color: var(--ink); on .card.',
      tests: [
        { description: '.card resolves to dark navy surface #111C30', testCase: "win.getComputedStyle(doc.querySelector('.card')).backgroundColor === 'rgb(17, 28, 48)'" },
        { description: '.card resolves text to #E2E8F0', testCase: "win.getComputedStyle(doc.querySelector('.card')).color === 'rgb(226, 232, 240)'" },
      ],
    },
    keyTakeaways: [
      'Name theme variables semantically (`--surface`, `--ink`) rather than by color name.',
      'Swapping tokens inside `.dark` or `@media (prefers-color-scheme: dark)` scales across an entire app effortlessly.',
    ],
    quiz: {
      id: 'quiz_css_4_1_2',
      question: 'Which media feature detects whether the visitor’s OS is configured for Dark Mode?',
      options: ['theme-mode', 'prefers-color-scheme', 'dark-ui', 'color-contrast'],
      correctIndex: 1,
      explanation: '`@media (prefers-color-scheme: dark)` checks the operating system dark appearance preference.',
    },
  },

  'css-transitions-and-transforms': {
    id: 'les_css_4_2_1',
    slug: 'css-transitions-and-transforms',
    title: 'Smooth Transitions, Transforms & Easing Curves',
    summary: 'Why animating transform/opacity stays buttery smooth without layout thrashing.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Ever hovered over a card that snapped awkwardly, or jittered at 15fps? Smooth UIs animate GPU-friendly properties (`transform`, `opacity`) with clean easing transitions!",
    conceptSections: [
      {
        heading: 'GPU-Accelerated `transform` vs Slow `margin`/`top`',
        paragraphs: [
          "Animating `top`, `left`, or `width` forces the browser to recalculate page layout every frame! Animating `transform: translateY(-4px)` and `opacity` runs cleanly on the compositor thread at 60fps.",
        ],
        callout: {
          type: 'tip',
          title: 'Subtle Lift on Hover',
          content: 'Write `transition: transform 200ms ease, box-shadow 200ms ease;` on cards with `transform: translateY(-3px)` on `:hover`.',
        },
      },
      {
        heading: 'Put `transition` on the Base Class, Not `:hover`',
        paragraphs: [
          "Putting `transition` on the base `.card` ensures BOTH hover-in and hover-out animate smoothly instead of snapping back abruptly!",
        ],
        callout: {
          type: 'warning',
          title: 'Avoid `transition: all` on Large Trees',
          content: 'List exact properties like `transition: transform 0.2s ease, background-color 0.2s ease` for predictable performance.',
        },
      },
    ],
    example: {
      language: 'css',
      filename: 'motion.css',
      code: `.card {
  transition: transform 200ms ease, background-color 200ms ease;
}
.card:hover {
  transform: translateY(-4px);
}`,
      explanation: 'Smoothly lifts the card 4px upward on hover and returns gracefully on mouse-out.',
    },
    tryIt: {
      prompt: 'Add a `transition` on `.btn` and `transform: translateY(-2px)` on `.btn:hover`.',
      hint: 'Put transition: transform 200ms ease; on .btn.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: '60fps Smooth Hover Lift',
      instructions: 'Add `transition: transform 200ms ease;` to `.btn` and `transform: translateY(-3px);` on `.btn:hover`.',
      starterCode: `<style>
  .btn {
    padding: 10px 20px;
    background: #1565C0;
    color: white;
    border: none;
    border-radius: 10px;
  }
</style>
<button class="btn">Hover Me</button>`,
      solutionCode: `<style>
  .btn {
    padding: 10px 20px;
    background: #1565C0;
    color: white;
    border: none;
    border-radius: 10px;
    transition: transform 200ms ease;
  }
  .btn:hover {
    transform: translateY(-3px);
  }
</style>
<button class="btn">Hover Me</button>`,
      hint: 'Put transition: transform 200ms ease on .btn and transform: translateY(-3px) on .btn:hover.',
      tests: [
        { description: '.btn declares a transform transition', testCase: "win.getComputedStyle(doc.querySelector('.btn')).transitionProperty.includes('transform')" },
        { description: 'Includes .btn:hover translateY', testCase: "doc.querySelector('style')?.textContent?.includes('translateY')" },
      ],
    },
    keyTakeaways: [
      'Animate `transform` and `opacity` for smooth GPU-composited motion.',
      'Declare `transition` on the base selector so both enter and exit animate smoothly.',
    ],
    quiz: {
      id: 'quiz_css_4_2_1',
      question: 'Which pair of CSS properties animates smoothly on the GPU without triggering costly layout recalculation?',
      options: [
        'width and height',
        'margin-top and padding-left',
        'transform and opacity',
        'top and left',
      ],
      correctIndex: 2,
      explanation: '`transform` and `opacity` are handled by the compositor without reflowing surrounding layout.',
    },
  },

  'keyframes-and-reduced-motion': {
    id: 'les_css_4_2_2',
    slug: 'keyframes-and-reduced-motion',
    title: '@keyframes Loops & Respecting prefers-reduced-motion',
    summary: 'Building custom loading pulses while keeping motion safe for sensitive users.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "When waiting for a Telebirr payment webhook, a gentle pulsing indicator reassures the learner something is happening. Let's build multi-step `@keyframes` animations responsibly!",
    conceptSections: [
      {
        heading: 'Defining Multi-Step `@keyframes`',
        paragraphs: [
          "Write `@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }` and attach it with `animation: pulse 1.6s ease-in-out infinite;`.",
        ],
        callout: {
          type: 'warning',
          title: 'Respect `prefers-reduced-motion`',
          content: 'Spinning or pulsing animations can trigger dizziness in users with vestibular disorders. Always include `@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }`!',
        },
      },
      {
        heading: 'Use Infinite Loops Sparingly',
        paragraphs: [
          "Save continuous animations strictly for active loading indicators—never distract learners while reading lessons.",
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'keyframes.css',
      code: `@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.dot { animation: pulse 1.5s infinite; }
@media (prefers-reduced-motion: reduce) {
  .dot { animation: none; }
}`,
      explanation: 'Creates a gentle pulse that cleanly disables itself when reduced motion is enabled.',
    },
    tryIt: {
      prompt: 'Create a `@keyframes` animation on `.pulse-dot` paired with `@media (prefers-reduced-motion: reduce)`.',
      hint: 'Define `@keyframes pulse` and attach `animation: pulse 1.5s infinite;` to `.pulse-dot`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Keyframe Pulse',
      instructions: 'Define `@keyframes pulse`, attach `animation` to `.pulse-dot`, and include `@media (prefers-reduced-motion: reduce)`.',
      starterCode: `<style>
  .pulse-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #177A42;
  }
</style>
<div class="pulse-dot"></div>`,
      solutionCode: `<style>
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }
  .pulse-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #177A42;
    animation: pulse 1.5s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .pulse-dot { animation: none; }
  }
</style>
<div class="pulse-dot"></div>`,
      hint: 'Include @keyframes pulse, animation on .pulse-dot, and prefers-reduced-motion media query.',
      tests: [
        { description: 'Defines @keyframes', testCase: "doc.querySelector('style')?.textContent?.includes('@keyframes')" },
        { description: '.pulse-dot runs animation', testCase: "win.getComputedStyle(doc.querySelector('.pulse-dot')).animationName !== 'none'" },
        { description: 'Respects prefers-reduced-motion', testCase: "doc.querySelector('style')?.textContent?.includes('prefers-reduced-motion')" },
      ],
    },
    keyTakeaways: [
      '`@keyframes` defines multi-step animation states attached via `animation: ...`.',
      'Always honor `@media (prefers-reduced-motion: reduce)` for accessibility.',
    ],
    quiz: {
      id: 'quiz_css_4_2_2',
      question: 'Which media query allows disabling continuous animations for users sensitive to motion?',
      options: [
        '@media (no-animation)',
        '@media (prefers-reduced-motion: reduce)',
        '@media (static: true)',
        '@media (motion: off)',
      ],
      correctIndex: 1,
      explanation: 'Always pair keyframe animations with `@media (prefers-reduced-motion: reduce)`.',
    },
  },

  'pseudo-elements-before-after': {
    id: 'les_css_4_3_1',
    slug: 'pseudo-elements-before-after',
    title: 'Decorative Polish with ::before and ::after',
    summary: 'Adding accent ribbons and subtle badges without extra HTML clutter.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "Pseudo-classes (`:hover`) target states; Pseudo-elements (`::before`, `::after`) actually inject virtual decorative content straight from CSS without cluttering your HTML!",
    conceptSections: [
      {
        heading: 'The Mandatory `content` Property',
        paragraphs: [
          "A `::before` or `::after` rule will NOT render at all unless it includes `content: ''` (even for empty decorative shapes)!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Put Critical Text Inside ::before',
          content: 'Screen reader support for CSS generated content varies—keep `::before` and `::after` strictly for decorative accents.',
        },
      },
      {
        heading: 'Double Colon Convention',
        paragraphs: [
          "CSS3 uses two colons (`::before`, `::after`) to distinguish pseudo-elements from single-colon pseudo-classes (`:hover`).",
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'pseudo.css',
      code: `.callout::before {
  content: "Tip: ";
  font-weight: 800;
  color: #177A42;
}`,
      explanation: 'Prepends styled label cleanly inside `.callout`.',
    },
    tryIt: {
      prompt: 'Add a decorative vertical accent bar before `.note` using `::before` with `content: ""`.',
      hint: 'Set position: relative on .note and use .note::before { content: ""; ... }.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accent Bar with ::before',
      instructions: 'Style `.note::before` with `content: ""`, `width: 4px`, and `background: #1565C0`.',
      starterCode: `<style>
  .note { position: relative; padding: 12px 16px; background: #EFF6FF; }
  /* Add .note::before rule */
</style>
<div class="note">CSS Pseudo-Elements Demo</div>`,
      solutionCode: `<style>
  .note { position: relative; padding: 12px 16px; background: #EFF6FF; }
  .note::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: #1565C0;
  }
</style>
<div class="note">CSS Pseudo-Elements Demo</div>`,
      hint: 'Include content: ""; width: 4px; background: #1565C0; in .note::before.',
      tests: [
        { description: 'Uses ::before pseudo-element', testCase: "doc.querySelector('style')?.textContent?.includes('::before')" },
        { description: 'Includes required content property', testCase: "doc.querySelector('style')?.textContent?.includes('content:')" },
      ],
    },
    keyTakeaways: [
      '`::before` and `::after` require `content: ""` to render.',
      'Reserve pseudo-elements strictly for decorative polish, never essential text.',
    ],
    quiz: {
      id: 'quiz_css_4_3_1',
      question: 'Which CSS property is mandatory for a `::before` or `::after` pseudo-element to appear?',
      options: ['display', 'content', 'position', 'visibility'],
      correctIndex: 1,
      explanation: 'Without a `content` property (even an empty string `""`), browsers do not generate the pseudo-element.',
    },
  },

  'css-capstone-pricing-card': {
    id: 'les_css_4_3_2',
    slug: 'css-capstone-pricing-card',
    title: 'Capstone: Animated PupuPy Plus Pricing Card',
    summary: 'Design an accessible, responsive, interactive pricing card with tokens.',
    estimatedMinutes: 12,
    xpReward: 50,
    hook: "Welcome to the CSS3 Master Class Capstone! Put everything together—custom properties, box-sizing, Flexbox, relative/absolute badge positioning, and smooth hover motion—to craft a production-grade PupuPy Plus card.",
    conceptSections: [
      {
        heading: 'Capstone Requirements',
        paragraphs: [
          "1. Define `--brand: #1565C0` and `--gold: #FFD60A` inside `:root`.",
          "2. Make `.pricing-card` `position: relative` with `box-sizing: border-box` and smooth `transition: transform 200ms ease`.",
          "3. Pin `.popular-tag` using `position: absolute` at the top, and style `.buy-btn` with Flexbox centering.",
        ],
        callout: {
          type: 'tip',
          title: 'High Craft in Every Detail',
          content: 'Check contrast, rounded corners (`border-radius: 20px`), and clear visual hierarchy on the price figure.',
        },
      },
      {
        heading: 'Ready for JavaScript',
        paragraphs: [
          "With HTML structure and CSS3 visual craft mastered, Track 3 will teach you how to make buttons, forms, and quizzes truly alive!",
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'pricing_capstone.css',
      code: `:root { --brand: #1565C0; --gold: #FFD60A; }
.pricing-card {
  position: relative;
  box-sizing: border-box;
  border: 2px solid var(--brand);
  border-radius: 20px;
  padding: 24px;
  transition: transform 200ms ease;
}`,
      explanation: 'Combines variables, border-box, positioning, and transition in one cohesive component.',
    },
    tryIt: {
      prompt: 'Complete the PupuPy Plus pricing card passing all capstone CSS checks.',
      hint: 'Combine :root variables, position: relative + absolute tag, border-box, and transition.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'CSS3 Master Class Capstone Card',
      instructions: 'Use `:root` variables (`--brand`), `box-sizing: border-box`, `position: relative` on `.pricing-card`, `position: absolute` on `.popular-tag`, and `transition` on `.pricing-card`.',
      starterCode: `<style>
  :root {
    --brand: #1565C0;
    --gold: #FFD60A;
  }
  .pricing-card {
    max-width: 280px;
    padding: 24px;
    border-radius: 20px;
    border: 2px solid var(--brand);
  }
  .popular-tag {
    background: var(--gold);
    color: #0B2A5B;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 800;
  }
  .buy-btn {
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 10px;
    background: var(--brand);
    color: white;
    font-weight: 700;
  }
</style>
<div class="pricing-card">
  <span class="popular-tag">MOST POPULAR</span>
  <h3>1 Year Pass</h3>
  <p><strong>2,499 ETB</strong> / 365 days</p>
  <button class="buy-btn">Pay with Telebirr</button>
</div>`,
      solutionCode: `<style>
  :root {
    --brand: #1565C0;
    --gold: #FFD60A;
  }
  .pricing-card {
    position: relative;
    box-sizing: border-box;
    max-width: 280px;
    margin-top: 16px;
    padding: 24px;
    border-radius: 20px;
    border: 2px solid var(--brand);
    transition: transform 200ms ease;
  }
  .pricing-card:hover {
    transform: translateY(-4px);
  }
  .popular-tag {
    position: absolute;
    top: -12px;
    right: 16px;
    background: var(--gold);
    color: #0B2A5B;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 800;
  }
  .buy-btn {
    width: 100%;
    padding: 10px;
    border: none;
    border-radius: 10px;
    background: var(--brand);
    color: white;
    font-weight: 700;
  }
</style>
<div class="pricing-card">
  <span class="popular-tag">MOST POPULAR</span>
  <h3>1 Year Pass</h3>
  <p><strong>2,499 ETB</strong> / 365 days</p>
  <button class="buy-btn">Pay with Telebirr</button>
</div>`,
      hint: 'Add position: relative; box-sizing: border-box; transition: transform 200ms ease; on .pricing-card and position: absolute on .popular-tag.',
      tests: [
        { description: '.pricing-card uses relative + border-box', testCase: "win.getComputedStyle(doc.querySelector('.pricing-card')).position === 'relative' && win.getComputedStyle(doc.querySelector('.pricing-card')).boxSizing === 'border-box'" },
        { description: '.popular-tag uses position: absolute', testCase: "win.getComputedStyle(doc.querySelector('.popular-tag')).position === 'absolute'" },
        { description: 'Uses CSS variable --brand and transition', testCase: "doc.querySelector('style')?.textContent?.includes('var(--brand)') && win.getComputedStyle(doc.querySelector('.pricing-card')).transitionProperty.includes('transform')" },
      ],
    },
    keyTakeaways: [
      'Design systems combine custom properties, predictable box-sizing, positioned tags, and subtle transitions.',
      'You have completed Track 2: CSS3 & Modern Layouts!',
    ],
    quiz: {
      id: 'quiz_css_4_3_2',
      question: 'Which combination best scales a pricing card system cleanly across light and dark modes?',
      options: [
        'Inline styles on every card element',
        'Semantic CSS custom properties (`:root` / `.dark`) + `border-box` + GPU `transform` transitions',
        'Table layout with `colspan`',
        'Fixed pixel widths and `!important` overrides',
      ],
      correctIndex: 1,
      explanation: 'Semantic CSS variables with border-box and GPU transitions form the gold standard for modern UI components.',
    },
  },
};
