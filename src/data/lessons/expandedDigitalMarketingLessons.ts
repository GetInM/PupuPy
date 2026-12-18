import { LessonContentItem } from '../../types/lesson';

export const EXPANDED_DM_LESSONS: Record<string, LessonContentItem> = {
  'dm-offer-matrix-activity': {
    id: 'les_dm_1_4_1',
    slug: 'dm-offer-matrix-activity',
    title: 'Activity: Persona & Offer Comparison Matrix',
    summary: 'Structure a crisp semantic tier comparison highlighting Free Beginner vs PupuPy Plus outcomes.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Shoppers hate guessing what separates Free from Paid! Let's build an outcome-focused tier matrix that clarifies value in under 5 seconds.",
    conceptSections: [
      {
        heading: 'Outcome-First Offer Positioning',
        paragraphs: [
          'Instead of vague labels like "Basic" vs "Pro", tie every tier to the buyer persona goal: Free unlocks Beginner fundamentals; Plus unlocks all 20 levels and graduation certificates.',
          'Mark each tier clearly with `data-tier` attributes so analytics scripts can track plan clicks effortlessly.',
        ],
        callout: {
          type: 'tip',
          title: 'Show Transparent Local Currency',
          content: 'Displaying clear ETB pricing upfront builds immediate trust and reduces abandoned checkouts.',
        },
      },
      {
        heading: 'One Recommended Anchor',
        paragraphs: [
          'Highlight one best-value pass visually so decision fatigue never stalls signups.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'offer-matrix.html',
      code: `<section aria-label="Plan Comparison">
  <article data-tier="free">
    <h2>Beginner Free</h2>
    <p>4 Beginner levels · 0 ETB</p>
  </article>
  <article data-tier="plus">
    <h2>PupuPy Plus</h2>
    <p>All 20 levels &amp; certificates · 499 ETB</p>
  </article>
</section>`,
      explanation: 'Presents clear Free vs Plus outcomes with semantic data-tier hooks.',
    },
    tryIt: {
      prompt: 'Complete the comparison matrix so both `data-tier="free"` and `data-tier="plus"` cards include an `<h2>` title and a `<p>` ETB price summary.',
      hint: 'Add `<article data-tier="plus"><h2>PupuPy Plus</h2><p>All 20 levels · 499 ETB</p></article>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build a Free vs Plus Offer Matrix',
      instructions: 'Include 2 `<article>` cards (`data-tier="free"` and `data-tier="plus"`), each containing an `<h2>` heading and a `<p>` mentioning ETB pricing.',
      starterCode: `<section>
  <article data-tier="free">
    <h2>Beginner Free</h2>
    <p>Unlock all Beginner tracks · 0 ETB</p>
  </article>
  <!-- Add data-tier="plus" article below -->
</section>`,
      solutionCode: `<section>
  <article data-tier="free">
    <h2>Beginner Free</h2>
    <p>Unlock all Beginner tracks · 0 ETB</p>
  </article>
  <article data-tier="plus">
    <h2>PupuPy Plus</h2>
    <p>All 20 levels &amp; certificates · 499 ETB</p>
  </article>
</section>`,
      hint: 'Add `<article data-tier="plus"><h2>PupuPy Plus</h2><p>All 20 levels · 499 ETB</p></article>`.',
      tests: [
        { description: 'Includes Free tier card with heading', testCase: "!!doc.querySelector('article[data-tier=\"free\"] h2')" },
        { description: 'Includes Plus tier card with heading', testCase: "!!doc.querySelector('article[data-tier=\"plus\"] h2')" },
        { description: 'Plus card displays ETB pricing', testCase: "doc.querySelector('article[data-tier=\"plus\"] p')?.textContent?.toUpperCase().includes('ETB')" },
      ],
    },
    keyTakeaways: [
      'Anchor every tier around clear learner outcomes, not dry feature jargon.',
      'Transparent ETB pricing accelerates high-intent checkout conversions.',
      'Semantic `data-tier` attributes prepare pages cleanly for analytics tracking.',
    ],
    quiz: {
      id: 'quiz_dm_1_4_1',
      question: 'Why should comparison matrices state prices transparently in local currency (ETB)?',
      options: [
        'To reduce buyer uncertainty and prevent checkout drop-off surprises',
        'To hide Free tier availability',
        'Because CSS requires ETB units',
        'To prevent search engines from indexing the page',
      ],
      correctIndex: 0,
      explanation: 'Clear local pricing builds immediate trust and removes conversion hesitation.',
    },
  },

  'dm-meta-head-activity': {
    id: 'les_dm_2_4_1',
    slug: 'dm-meta-head-activity',
    title: 'Activity: OpenGraph & Canonical Head Builder',
    summary: 'Assemble complete on-page SEO meta description, canonical URL, and OpenGraph social share tags.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "When someone shares your coding course on Telegram or LinkedIn, a missing `og:title` makes the link look broken! Let's wire complete SEO + OpenGraph metadata.",
    conceptSections: [
      {
        heading: 'Preventing Duplicate URLs with Canonical Links',
        paragraphs: [
          'Campaign links add `?utm_source=...` parameters. `<link rel="canonical" href="..." />` tells search engines which clean URL deserves ranking credit.',
          'Always pair `<meta name="description" ...>` with `<meta property="og:title" ...>` and `<meta property="og:description" ...>`.',
        ],
        callout: {
          type: 'tip',
          title: 'Snippet Length Sweet Spot',
          content: 'Keep meta descriptions around 120–155 characters so Google never truncates your core call to action.',
        },
      },
      {
        heading: 'Validating Meta Markup',
        paragraphs: [
          'Double-check `name="description"` vs `property="og:title"` attribute names so social crawlers parse every card accurately.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'seo-head.html',
      code: `<head>
  <title>Learn Python in Ethiopia | PupuPy</title>
  <meta name="description" content="Master Python step-by-step with in-browser Pyodide labs." />
  <link rel="canonical" href="https://pupupy.dev/tracks/python" />
  <meta property="og:title" content="Learn Python in Ethiopia | PupuPy" />
  <meta property="og:description" content="Master Python step-by-step with in-browser Pyodide labs." />
</head>`,
      explanation: 'Combines title, meta description, canonical link, and OpenGraph preview properties.',
    },
    tryIt: {
      prompt: 'Add `<meta name="description">`, `<link rel="canonical">`, and `<meta property="og:title">` inside `<div id="seo-meta">` (or head).',
      hint: 'Ensure all 3 meta/link elements include non-empty `content` or `href` attributes.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Wire SEO Canonical & OpenGraph Metadata',
      instructions: 'Add `<meta name="description" content="...">`, `<link rel="canonical" href="https://pupupy.dev/school" />`, and `<meta property="og:title" content="...">`.',
      starterCode: `<div id="seo-meta">
  <meta name="description" content="Interactive coding school in Ethiopia." />
  <!-- Add canonical link and og:title meta tag -->
</div>`,
      solutionCode: `<div id="seo-meta">
  <meta name="description" content="Interactive coding school in Ethiopia." />
  <link rel="canonical" href="https://pupupy.dev/school" />
  <meta property="og:title" content="PupuPy Interactive Coding School" />
</div>`,
      hint: 'Insert `<link rel="canonical" href="https://pupupy.dev/school" />` and `<meta property="og:title" content="PupuPy Interactive Coding School" />`.',
      tests: [
        { description: 'Includes meta description', testCase: "(doc.querySelector('meta[name=\"description\"]')?.getAttribute('content')?.length || 0) > 10" },
        { description: 'Includes canonical link', testCase: "(doc.querySelector('link[rel=\"canonical\"]')?.getAttribute('href')?.startsWith('https://')) === true" },
        { description: 'Includes OpenGraph og:title', testCase: "(doc.querySelector('meta[property=\"og:title\"]')?.getAttribute('content')?.length || 0) > 5" },
      ],
    },
    keyTakeaways: [
      'Canonical tags consolidate SEO authority when tracking URLs append query parameters.',
      'OpenGraph (`og:title`, `og:description`) controls social messaging previews on Telegram and LinkedIn.',
      'Write concise human-readable meta descriptions to improve search click-through rates.',
    ],
    quiz: {
      id: 'quiz_dm_2_4_1',
      question: 'Which HTML element prevents UTM query parameters from creating duplicate search engine pages?',
      options: ['<meta name="robots">', '<link rel="canonical">', '<meta property="og:type">', '<a rel="nofollow">'],
      correctIndex: 1,
      explanation: '`<link rel="canonical">` specifies the authoritative URL search crawlers should index.',
    },
  },

  'dm-funnel-dropoff-activity': {
    id: 'les_dm_3_4_1',
    slug: 'dm-funnel-dropoff-activity',
    title: 'Activity: Funnel Conversion Drop-Off Diagnostic',
    summary: 'Compute step-by-step funnel conversion rates and pinpoint the biggest bottleneck stage in JavaScript.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Suppose 1,000 people visit your landing page, 250 start signup, and 50 complete Telebirr checkout. Which stage leaks the most growth? Let's diagnose it with code!",
    conceptSections: [
      {
        heading: 'Calculating Stage Conversion Rates',
        paragraphs: [
          'Overall conversion rate equals `(paid / visits) * 100`. Stage-to-stage conversion equals `(signups / visits) * 100` and `(paid / signups) * 100`.',
          'Fixing the lowest conversion stage yields far higher ROI than blindly buying more top-of-funnel ad clicks.',
        ],
        callout: {
          type: 'note',
          title: 'Safe Percentage Rounding',
          content: 'Round conversion rates cleanly to 1 decimal place (`Math.round(rate * 10) / 10`) when reporting dashboard metrics.',
        },
      },
      {
        heading: 'Guarding Zero Traffic',
        paragraphs: [
          'Always return `0` when a funnel denominator equals zero.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'funnel.js',
      code: `function diagnoseFunnel(visits, signups, paid) {
  const signupRate = visits > 0 ? Math.round((signups / visits) * 1000) / 10 : 0;
  const checkoutRate = signups > 0 ? Math.round((paid / signups) * 1000) / 10 : 0;
  return { signupRate, checkoutRate };
}`,
      explanation: 'Computes landing-to-signup and signup-to-paid conversion rates safely.',
    },
    tryIt: {
      prompt: 'Implement `diagnoseFunnel(visits, signups, paid)` returning `{ overallConversionPct, bottleneck }` (`"SIGNUP"` if `signups/visits < paid/signups`, else `"CHECKOUT"`).',
      hint: 'Compare `visitToSignup` vs `signupToPaid` ratios to identify the weakest stage.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Build diagnoseFunnel(visits, signups, paid)',
      instructions: 'Implement `diagnoseFunnel(visits, signups, paid)` returning `{ overallPct, bottleneck }`, where `overallPct` is `(paid / visits) * 100` rounded to 1 decimal, and `bottleneck` is `"SIGNUP"` when `(signups / visits) < (paid / signups)`, otherwise `"CHECKOUT"`.',
      starterCode: `function diagnoseFunnel(visits, signups, paid) {
  if (visits <= 0 || signups <= 0) {
    return { overallPct: 0, bottleneck: 'SIGNUP' };
  }
  // Compute overallPct and bottleneck ('SIGNUP' | 'CHECKOUT')
}`,
      solutionCode: `function diagnoseFunnel(visits, signups, paid) {
  if (visits <= 0 || signups <= 0) {
    return { overallPct: 0, bottleneck: 'SIGNUP' };
  }
  const overallPct = Math.round((paid / visits) * 1000) / 10;
  const visitToSignup = signups / visits;
  const signupToPaid = paid / signups;
  const bottleneck = visitToSignup < signupToPaid ? 'SIGNUP' : 'CHECKOUT';
  return { overallPct, bottleneck };
}`,
      hint: 'Compute `Math.round((paid / visits) * 1000) / 10` for `overallPct` and compare `signups / visits` against `paid / signups`.',
      tests: [
        { description: 'Identifies CHECKOUT bottleneck when 1000 -> 400 -> 40', testCase: "JSON.stringify(diagnoseFunnel(1000, 400, 40)) === JSON.stringify({ overallPct: 4, bottleneck: 'CHECKOUT' })" },
        { description: 'Identifies SIGNUP bottleneck when 1000 -> 100 -> 50', testCase: "JSON.stringify(diagnoseFunnel(1000, 100, 50)) === JSON.stringify({ overallPct: 5, bottleneck: 'SIGNUP' })" },
        { description: 'Handles zero visits cleanly', testCase: "JSON.stringify(diagnoseFunnel(0, 0, 0)) === JSON.stringify({ overallPct: 0, bottleneck: 'SIGNUP' })" },
      ],
    },
    keyTakeaways: [
      'Break funnels into step-by-step ratios so you fix leaks before scaling ad spend.',
      'Guarding zero denominators prevents `NaN` in analytics dashboards.',
      'Overall conversion multiplies every stage rate along the journey.',
    ],
    quiz: {
      id: 'quiz_dm_3_4_1',
      question: 'If 2,000 visitors reach a page, 200 start signup (10%), and 100 pay (50%), which stage is the bigger conversion bottleneck?',
      options: [
        'Landing-to-Signup (10%)',
        'Signup-to-Paid (50%)',
        'Both are identical',
        'Paid ad impression count',
      ],
      correctIndex: 0,
      explanation: '90% of visitors drop off before even starting signup (10% conversion), making that the weakest stage.',
    },
  },

  'dm-ltv-budget-cap-activity': {
    id: 'les_dm_4_4_1',
    slug: 'dm-ltv-budget-cap-activity',
    title: 'Activity: Max Allowable CAC & Payback Calculator',
    summary: 'Calculate safe customer acquisition cost caps in ETB and LTV:CAC health checks in JavaScript.',
    estimatedMinutes: 10,
    xpReward: 50,
    hook: "Scaling ad spend blindly when Customer Acquisition Cost exceeds Lifetime Value burns cash fast! Let's encode healthy SaaS/EdTech unit economics in JavaScript.",
    conceptSections: [
      {
        heading: 'The 3:1 LTV:CAC Benchmark',
        paragraphs: [
          'Healthy subscription growth targets an `LTV / CAC` ratio of at least `3.0`, meaning each customer generates 3x what it cost to acquire them.',
          'Therefore `maxCacETB = Math.round(ltvETB / 3)` gives marketers a hard ETB bidding ceiling.',
        ],
        callout: {
          type: 'tip',
          title: 'Factor Gross Margin First',
          content: 'If gross margin is 80%, base LTV on gross profit rather than raw top-line revenue.',
        },
      },
      {
        heading: 'Payback Period Check',
        paragraphs: [
          'Calculate payback months as `cacETB / monthlyGrossProfitETB` to make sure cash returns fast enough to reinvest.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'unitEconomics.js',
      code: `function maxAllowableCac(ltvETB, targetRatio = 3) {
  if (ltvETB <= 0 || targetRatio <= 0) return 0;
  return Math.round(ltvETB / targetRatio);
}`,
      explanation: 'Computes maximum sustainable acquisition spend in ETB for a target LTV:CAC ratio.',
    },
    tryIt: {
      prompt: 'Write `evaluateUnitEconomics(ltvETB, cacETB)` returning `{ ratio, maxCacETB, healthy }` where `healthy` is `ratio >= 3`.',
      hint: 'Compute `ratio = Math.round((ltvETB / cacETB) * 10) / 10` and `maxCacETB = Math.round(ltvETB / 3)`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Evaluate LTV:CAC Unit Economics in ETB',
      instructions: 'Write `evaluateUnitEconomics(ltvETB, cacETB)` returning `{ ratio, maxCacETB, healthy }`, where `ratio` is `ltvETB / cacETB` rounded to 1 decimal, `maxCacETB` is `Math.round(ltvETB / 3)`, and `healthy` is `ratio >= 3`. Handle `cacETB <= 0` safely.',
      starterCode: `function evaluateUnitEconomics(ltvETB, cacETB) {
  // Return { ratio, maxCacETB, healthy }
}`,
      solutionCode: `function evaluateUnitEconomics(ltvETB, cacETB) {
  const maxCacETB = ltvETB > 0 ? Math.round(ltvETB / 3) : 0;
  if (cacETB <= 0 || ltvETB <= 0) {
    return { ratio: 0, maxCacETB, healthy: false };
  }
  const ratio = Math.round((ltvETB / cacETB) * 10) / 10;
  return { ratio, maxCacETB, healthy: ratio >= 3 };
}`,
      hint: 'Compute `maxCacETB = Math.round(ltvETB / 3)`, `ratio = Math.round((ltvETB / cacETB) * 10) / 10`, and `healthy: ratio >= 3`.',
      tests: [
        { description: 'Marks 2400 ETB LTV / 600 ETB CAC as healthy 4x ratio', testCase: "JSON.stringify(evaluateUnitEconomics(2400, 600)) === JSON.stringify({ ratio: 4, maxCacETB: 800, healthy: true })" },
        { description: 'Flags 1500 ETB LTV / 1000 ETB CAC as unhealthy 1.5x ratio', testCase: "JSON.stringify(evaluateUnitEconomics(1500, 1000)) === JSON.stringify({ ratio: 1.5, maxCacETB: 500, healthy: false })" },
        { description: 'Handles zero CAC safely', testCase: "JSON.stringify(evaluateUnitEconomics(2400, 0)) === JSON.stringify({ ratio: 0, maxCacETB: 800, healthy: false })" },
      ],
    },
    keyTakeaways: [
      'Divide target LTV by 3 to establish your sustainable ETB acquisition cost ceiling.',
      'An LTV:CAC ratio below 3 signals pricing, retention, or ad-targeting inefficiencies.',
      'Encoding unit economics in code keeps campaign scaling disciplined.',
    ],
    quiz: {
      id: 'quiz_dm_4_4_1',
      question: 'If a PupuPy Plus subscriber generates 2,400 ETB in lifetime gross profit, what is the max CAC to preserve a healthy 3:1 LTV:CAC ratio?',
      options: ['2,400 ETB', '1,200 ETB', '800 ETB', '400 ETB'],
      correctIndex: 2,
      explanation: 'Dividing 2,400 ETB by 3 equals 800 ETB max allowable CAC.',
    },
  },
};
