import { LessonContentItem } from '../../types/lesson';

export const EXPANDED_CSS_LESSONS: Record<string, LessonContentItem> = {
  'css-badge-card-activity': {
    id: 'les_css_1_4_1',
    slug: 'css-badge-card-activity',
    title: 'Activity: Styled Lesson Badge & Box Spacing',
    summary: 'Apply box-sizing: border-box, padding, rounded borders, and crisp color contrast to style a reusable card.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Clean spacing and comfortable padding separate pro interfaces from cramped HTML defaults. Let's style a lesson card using box-model fundamentals!",
    conceptSections: [
      {
        heading: 'Comfort Spacing with Padding & Border Radius',
        paragraphs: [
          'Adding `padding: 20px` creates breathing room inside a card so text never hugs its borders. `border-radius: 16px` softens sharp rectangular corners.',
          'Remember `box-sizing: border-box` so padding stays inside the element width rather than making cards overflow their container.',
        ],
        callout: {
          type: 'tip',
          title: 'Readable Color Contrast',
          content: 'Pair dark navy headings (#0B2A5B) on clean light backgrounds (#FFFFFF or #F8FAFC) for effortless contrast.',
        },
      },
      {
        heading: 'Reusing Utility Classes',
        paragraphs: [
          'Class selectors like `.lesson-card` and `.badge` let you apply consistent spacing across every card on the page.',
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'card.css',
      code: `.lesson-card {
  box-sizing: border-box;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid #cbd5e1;
  color: #0b2a5b;
}`,
      explanation: 'Applies box-sizing, inner padding, border radius, and crisp dark navy text.',
    },
    tryIt: {
      prompt: 'Style `.lesson-card` inside `<style>` with `box-sizing: border-box`, `padding: 20px`, and `border-radius: 16px`.',
      hint: 'Update the `.lesson-card` CSS block inside `<style>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Style a Box-Model Lesson Card',
      instructions: 'Add CSS inside `<style>` so `.lesson-card` has `box-sizing: border-box`, `padding: 20px`, and `border-radius: 16px`.',
      starterCode: `<style>
  .lesson-card {
    border: 1px solid #cbd5e1;
    background: #ffffff;
    /* Add box-sizing, padding, and border-radius */
  }
</style>
<div class="lesson-card">
  <h3>CSS Box Model</h3>
  <p>Clean padding keeps content balanced.</p>
</div>`,
      solutionCode: `<style>
  .lesson-card {
    box-sizing: border-box;
    padding: 20px;
    border-radius: 16px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
  }
</style>
<div class="lesson-card">
  <h3>CSS Box Model</h3>
  <p>Clean padding keeps content balanced.</p>
</div>`,
      hint: 'Add `box-sizing: border-box; padding: 20px; border-radius: 16px;` inside `.lesson-card`.',
      tests: [
        { description: 'Applies box-sizing: border-box', testCase: "win.getComputedStyle(doc.querySelector('.lesson-card')).boxSizing === 'border-box'" },
        { description: 'Applies 20px padding', testCase: "win.getComputedStyle(doc.querySelector('.lesson-card')).paddingTop === '20px'" },
        { description: 'Applies 16px border-radius', testCase: "win.getComputedStyle(doc.querySelector('.lesson-card')).borderTopLeftRadius === '16px'" },
      ],
    },
    keyTakeaways: [
      'Use `box-sizing: border-box` so padding and borders never inflate total width.',
      'Consistent card padding improves reading scannability immediately.',
      'Class selectors keep components modular and reusable.',
    ],
    quiz: {
      id: 'quiz_css_1_4_1',
      question: 'What happens to a 300px wide card with 20px padding when `box-sizing: border-box` is active?',
      options: [
        'Its total width expands to 340px',
        'Its total rendered width stays exactly 300px',
        'Padding is ignored completely',
        'Margins become negative',
      ],
      correctIndex: 1,
      explanation: 'With `box-sizing: border-box`, padding and borders stay included inside the declared 300px width.',
    },
  },

  'css-flexbox-pricing-row-activity': {
    id: 'les_css_2_4_1',
    slug: 'css-flexbox-pricing-row-activity',
    title: 'Activity: Flexbox Feature Row Alignment',
    summary: 'Align a multi-item feature bar vertically and horizontally using display: flex, gap, and align-items.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Trying to align icons next to prices with floats or inline-block hacks is painful. Flexbox solves horizontal alignment cleanly in 3 CSS lines!",
    conceptSections: [
      {
        heading: 'Spacing Flex Children with gap',
        paragraphs: [
          'Instead of juggling `margin-right` on every child and removing it on `:last-child`, set `display: flex; gap: 16px;` directly on the parent container.',
          'Pair `justify-content: space-between` and `align-items: center` to push labels and action buttons smoothly to opposite ends.',
        ],
        callout: {
          type: 'tip',
          title: 'Allow Safe Wrapping on Narrow Screens',
          content: 'Adding `flex-wrap: wrap` ensures items stack cleanly on narrow phones instead of overflowing horizontally.',
        },
      },
      {
        heading: 'Equal-Width Cards with flex: 1',
        paragraphs: [
          'Give direct children `flex: 1` when you want columns to share remaining space evenly across the row.',
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'flex-row.css',
      code: `.feature-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}`,
      explanation: 'Centers items vertically, spaces them evenly, and sets a 16px gap.',
    },
    tryIt: {
      prompt: 'Turn `.plan-row` into a Flexbox row with `display: flex`, `align-items: center`, `justify-content: space-between`, and `gap: 16px`.',
      hint: 'Add those 4 Flexbox properties to `.plan-row` inside `<style>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Align a Flexbox Pricing Row',
      instructions: 'Update `.plan-row` so it uses `display: flex`, `align-items: center`, `justify-content: space-between`, and `gap: 16px`.',
      starterCode: `<style>
  .plan-row {
    padding: 16px;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    /* Add Flexbox alignment properties */
  }
</style>
<div class="plan-row">
  <div>PupuPy Plus · Yearly</div>
  <strong>2,499 ETB</strong>
</div>`,
      solutionCode: `<style>
  .plan-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 16px;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
  }
</style>
<div class="plan-row">
  <div>PupuPy Plus · Yearly</div>
  <strong>2,499 ETB</strong>
</div>`,
      hint: 'Insert `display: flex; align-items: center; justify-content: space-between; gap: 16px;` inside `.plan-row`.',
      tests: [
        { description: 'Uses display: flex', testCase: "win.getComputedStyle(doc.querySelector('.plan-row')).display === 'flex'" },
        { description: 'Centers items on cross axis', testCase: "win.getComputedStyle(doc.querySelector('.plan-row')).alignItems === 'center'" },
        { description: 'Distributes items with space-between', testCase: "win.getComputedStyle(doc.querySelector('.plan-row')).justifyContent === 'space-between'" },
        { description: 'Sets 16px gap', testCase: "win.getComputedStyle(doc.querySelector('.plan-row')).gap === '16px' || win.getComputedStyle(doc.querySelector('.plan-row')).columnGap === '16px'" },
      ],
    },
    keyTakeaways: [
      '`display: flex` lays out direct children along a flexible row by default.',
      '`justify-content` controls the main axis, while `align-items` controls the cross axis.',
      '`gap` spaces children cleanly without negative margin tricks.',
    ],
    quiz: {
      id: 'quiz_css_2_4_1',
      question: 'Which Flexbox property controls the spacing directly between flex items?',
      options: ['item-space', 'gap', 'flex-pad', 'gutter-width'],
      correctIndex: 1,
      explanation: 'The `gap` property creates clean spacing strictly between adjacent flex items.',
    },
  },

  'css-grid-gallery-activity': {
    id: 'les_css_3_4_1',
    slug: 'css-grid-gallery-activity',
    title: 'Activity: Responsive Track Dashboard Grid',
    summary: 'Construct a 2-column CSS Grid dashboard layout with equal fr tracks and clean row/column gaps.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "When building course dashboards or analytics panels, 2-dimensional CSS Grid beats nesting dozens of Flexbox wrappers. Let's build a clean 2-column grid!",
    conceptSections: [
      {
        heading: 'Equal Fractional Columns with repeat()',
        paragraphs: [
          'Write `grid-template-columns: repeat(2, 1fr)` (or `repeat(3, 1fr)`) to divide available width cleanly into equal tracks.',
          'Add `gap: 16px` so rows and columns share identical visual rhythm.',
        ],
        callout: {
          type: 'note',
          title: 'Full-Width Spanning',
          content: 'Adding `grid-column: 1 / -1` lets a featured banner stretch cleanly from the very first grid line to the very last.',
        },
      },
      {
        heading: 'Clean Separation of Concerns',
        paragraphs: [
          'Keep grid structure strictly on the parent container while cards focus on internal spacing and borders.',
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'dashboard-grid.css',
      code: `.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}`,
      explanation: 'Creates a symmetric 2-column grid with uniform 16px gaps.',
    },
    tryIt: {
      prompt: 'Apply `display: grid`, `grid-template-columns: repeat(2, 1fr)`, and `gap: 16px` on `.stats-grid`, and span `.hero-stat` across `1 / -1`.',
      hint: 'Set `grid-column: 1 / -1` on `.hero-stat`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Create a 2-Column Grid with Featured Span',
      instructions: 'Style `.stats-grid` with `display: grid`, `grid-template-columns: repeat(2, 1fr)`, and `gap: 16px`. Make `.hero-stat` span both columns (`grid-column: 1 / -1`).',
      starterCode: `<style>
  .stats-grid {
    /* Add grid rules here */
  }
  .hero-stat {
    /* Span full width */
  }
  .stat {
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
  }
</style>
<div class="stats-grid">
  <div class="stat hero-stat">All 5 Tracks Active</div>
  <div class="stat">140+ Lessons</div>
  <div class="stat">20 Levels</div>
</div>`,
      solutionCode: `<style>
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .hero-stat {
    grid-column: 1 / -1;
  }
  .stat {
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
  }
</style>
<div class="stats-grid">
  <div class="stat hero-stat">All 5 Tracks Active</div>
  <div class="stat">140+ Lessons</div>
  <div class="stat">20 Levels</div>
</div>`,
      hint: 'Set `.stats-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }` and `.hero-stat { grid-column: 1 / -1; }`.',
      tests: [
        { description: 'Uses display: grid', testCase: "win.getComputedStyle(doc.querySelector('.stats-grid')).display === 'grid'" },
        { description: 'Applies 16px gap', testCase: "win.getComputedStyle(doc.querySelector('.stats-grid')).gap === '16px' || win.getComputedStyle(doc.querySelector('.stats-grid')).rowGap === '16px'" },
        { description: 'Hero card spans full row width', testCase: "doc.querySelector('.hero-stat').getBoundingClientRect().width > doc.querySelectorAll('.stat')[1].getBoundingClientRect().width * 1.5" },
      ],
    },
    keyTakeaways: [
      '`repeat(n, 1fr)` distributes available width equally across n columns.',
      '`grid-column: 1 / -1` spans a grid item across every column regardless of count.',
      'CSS Grid excels at 2-dimensional layouts with unified row and column gaps.',
    ],
    quiz: {
      id: 'quiz_css_3_4_1',
      question: 'What does `grid-column: 1 / -1` instruct a CSS Grid child to do?',
      options: [
        'Hide on mobile viewports',
        'Span from the first column line all the way to the last column line',
        'Align strictly to the right edge only',
        'Duplicate into two elements',
      ],
      correctIndex: 1,
      explanation: 'Negative line `-1` represents the end edge of the explicit grid, making `1 / -1` full-width.',
    },
  },

  'css-theme-tokens-activity': {
    id: 'les_css_4_4_1',
    slug: 'css-theme-tokens-activity',
    title: 'Activity: CSS Custom Properties & Hover Polish',
    summary: 'Define reusable :root color tokens and add smooth GPU-friendly button transitions.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Repeating `#1565C0` fifty times makes rebranding a nightmare. Custom properties turn palettes into single-source design tokens!",
    conceptSections: [
      {
        heading: 'Centralizing Palettes in `:root`',
        paragraphs: [
          'Declare tokens like `--brand-blue: #1565c0;` inside `:root`, then reference them anywhere with `var(--brand-blue)`.',
          'Combine custom properties with `transition: transform 0.2s ease, background-color 0.2s ease;` for crisp interactive feedback.',
        ],
        callout: {
          type: 'tip',
          title: 'Animate Transform, Not Layout',
          content: 'Hover shifts like `transform: translateY(-2px)` run smoothly on the GPU without forcing the browser to recalculate page geometry.',
        },
      },
      {
        heading: 'Fallback Values in `var()`',
        paragraphs: [
          'Pass a second argument like `var(--brand-blue, #1565c0)` when building reusable components to guard against missing tokens.',
        ],
      },
    ],
    example: {
      language: 'css',
      filename: 'tokens.css',
      code: `:root {
  --brand-primary: #1565c0;
}
.cta-btn {
  background: var(--brand-primary);
  color: #ffffff;
  transition: transform 0.2s ease;
}`,
      explanation: 'Defines a `:root` CSS variable and wires a smooth hover transition.',
    },
    tryIt: {
      prompt: 'Define `--brand-accent: #1565c0` in `:root` and apply `var(--brand-accent)` and `transition: transform 0.2s ease` to `.cta-btn`.',
      hint: 'Use `background-color: var(--brand-accent);` on `.cta-btn`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Wire CSS Variables & Hover Transition',
      instructions: 'Define `--brand-accent: #1565c0` in `:root`, style `.cta-btn` using `background-color: var(--brand-accent)`, and add `transition: transform 0.2s ease`.',
      starterCode: `<style>
  :root {
    /* Define --brand-accent */
  }
  .cta-btn {
    color: white;
    padding: 10px 18px;
    border: none;
    border-radius: 10px;
    /* Apply var(--brand-accent) and transition */
  }
</style>
<button class="cta-btn">Start Track</button>`,
      solutionCode: `<style>
  :root {
    --brand-accent: #1565c0;
  }
  .cta-btn {
    background-color: var(--brand-accent);
    color: white;
    padding: 10px 18px;
    border: none;
    border-radius: 10px;
    transition: transform 0.2s ease;
  }
</style>
<button class="cta-btn">Start Track</button>`,
      hint: 'Set `--brand-accent: #1565c0;` in `:root` and `background-color: var(--brand-accent); transition: transform 0.2s ease;` in `.cta-btn`.',
      tests: [
        { description: 'Defines --brand-accent in :root', testCase: "win.getComputedStyle(doc.documentElement).getPropertyValue('--brand-accent').trim().toLowerCase() === '#1565c0'" },
        { description: 'Applies var(--brand-accent) background', testCase: "win.getComputedStyle(doc.querySelector('.cta-btn')).backgroundColor === 'rgb(21, 101, 192)'" },
        { description: 'Includes smooth transition', testCase: "win.getComputedStyle(doc.querySelector('.cta-btn')).transitionDuration !== '0s'" },
      ],
    },
    keyTakeaways: [
      'Declare global design tokens inside `:root` so theme updates propagate instantly.',
      'Reference CSS custom properties with `var(--token-name)`.',
      'Prefer transitioning `transform` and `opacity` for smooth 60fps UI motion.',
    ],
    quiz: {
      id: 'quiz_css_4_4_1',
      question: 'Why are CSS custom properties (--var) better than hardcoding hex colors repeatedly?',
      options: [
        'They disable CSS specificity rules',
        'Updating one token in :root updates every component using it simultaneously',
        'They automatically generate HTML tags',
        'They only work in inline styles',
      ],
      correctIndex: 1,
      explanation: 'Centralizing tokens in `:root` lets you maintain consistent branding and light/dark themes from a single source.',
    },
  },
};
