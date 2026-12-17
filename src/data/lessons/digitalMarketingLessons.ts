import { LessonContentItem } from '../../types/lesson';

export const DIGITAL_MARKETING_LESSONS: Record<string, LessonContentItem> = {
  // ============================================================================
  // LEVEL 1: BEGINNER (DIGITAL MARKETING FOUNDATIONS)
  // ============================================================================
  'digital-marketing-vs-traditional': {
    id: 'les_dm_1_1_1',
    slug: 'digital-marketing-vs-traditional',
    title: 'Owned, Earned & Paid Media Channels',
    summary:
      'Why measurable digital channels beat guesswork billboards and how the three media pillars work together.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "Renting a roadside billboard costs thousands of ETB, yet you have zero idea who actually looked up or bought because of it. Digital marketing replaces guesswork with measurable channels split across Owned, Earned, and Paid media!",
    conceptSections: [
      {
        heading: 'The Three Pillars: Owned, Earned & Paid',
        paragraphs: [
          'Owned media includes assets you control directly: your PupuPy website, blog posts, email list, and Telegram channel. Earned media is organic word-of-mouth—reviews, search rankings, and learner shares. Paid media is boosted reach you buy—search ads, TikTok placements, or sponsored creator posts.',
        ],
        callout: {
          type: 'tip',
          title: 'Build on Owned Land First',
          content:
            'Social algorithms change overnight. Always guide Paid and Earned traffic back to an Owned home like your landing page or email newsletter.',
        },
      },
      {
        heading: 'Why Digital Marketing Is Trackable',
        paragraphs: [
          'Every impression, click, signup, and ETB purchase carries a measurable signal. That lets small businesses iterate weekly instead of burning an annual budget blindly.',
        ],
        callout: {
          type: 'note',
          title: 'HTML Meets Marketing',
          content:
            'Notice how every Owned landing page starts with semantic HTML cards and clear calls to action!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'media-pillars.html',
      code: `<section aria-label="Media Mix">
  <h1>PupuPy Growth Channels</h1>
  <article data-channel="owned"><h2>Website & Email</h2><p>Full control over your audience relationship.</p></article>
  <article data-channel="earned"><h2>SEO & Shares</h2><p>Compounding trust from happy learners.</p></article>
  <article data-channel="paid"><h2>Social Ads</h2><p>Fast targeted reach measured in ETB.</p></article>
</section>`,
      explanation: 'Organizes Owned, Earned, and Paid channels cleanly using semantic HTML cards.',
    },
    tryIt: {
      prompt: 'Complete the semantic media showcase by adding the missing `<article data-channel="paid">` card with a heading.',
      hint: 'Add `<article data-channel="paid"><h2>Paid Media</h2></article>` inside the section.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Categorize the 3 Digital Media Pillars',
      instructions:
        'Ensure the `<section>` contains 3 `<article>` elements with `data-channel="owned"`, `data-channel="earned"`, and `data-channel="paid"`.',
      starterCode: `<section>
  <article data-channel="owned">
    <h2>Owned Media: Blog &amp; Email</h2>
  </article>
  <article data-channel="earned">
    <h2>Earned Media: Organic Shares</h2>
  </article>
  <!-- Add the paid channel article below -->
</section>`,
      solutionCode: `<section>
  <article data-channel="owned">
    <h2>Owned Media: Blog &amp; Email</h2>
  </article>
  <article data-channel="earned">
    <h2>Earned Media: Organic Shares</h2>
  </article>
  <article data-channel="paid">
    <h2>Paid Media: Targeted Ads</h2>
  </article>
</section>`,
      hint: 'Insert `<article data-channel="paid"><h2>Paid Media: Targeted Ads</h2></article>`.',
      tests: [
        {
          description: 'Contains Owned channel card',
          testCase: "!!doc.querySelector('article[data-channel=\"owned\"]')",
        },
        {
          description: 'Contains Earned channel card',
          testCase: "!!doc.querySelector('article[data-channel=\"earned\"]')",
        },
        {
          description: 'Contains Paid channel card with heading',
          testCase: "!!doc.querySelector('article[data-channel=\"paid\"] h2')",
        },
      ],
    },
    keyTakeaways: [
      'Owned media gives you long-term control (website, email, community).',
      'Earned media builds organic credibility through search and referrals.',
      'Paid media accelerates reach quickly when unit economics are healthy.',
    ],
    quiz: {
      id: 'quiz_dm_1_1_1',
      question: 'Which media category describes your company blog and subscriber email list?',
      options: ['Paid media', 'Earned media', 'Owned media', 'Billboard media'],
      correctIndex: 2,
      explanation: 'Owned media covers channels you fully control without paying a platform toll for each message.',
    },
  },

  'buyer-personas-and-icp': {
    id: 'les_dm_1_1_2',
    slug: 'buyer-personas-and-icp',
    title: 'Buyer Personas & Ideal Customer Profiles (ICP)',
    summary:
      'Defining real goals, objections, and budget triggers instead of marketing to "everyone".',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "When you try to sell to 'everyone on the internet', your message resonates with nobody! Crisp buyer personas reveal exact pain points, preferred channels, and purchasing triggers.",
    conceptSections: [
      {
        heading: 'Demographics vs Real Objections',
        paragraphs: [
          'Knowing a buyer is "22 years old in Addis Ababa" is only surface data. Effective personas capture what blocks them from buying today: limited mobile data, skepticism about certificate value, or needing Telebirr checkout instead of an international card.',
        ],
        callout: {
          type: 'warning',
          title: 'Avoid Fictional Fluff',
          content: 'Never invent fake persona hobbies. Base every persona field on real learner interviews and support questions.',
        },
      },
      {
        heading: 'Matching Offer Tier to Persona Need',
        paragraphs: [
          'Students exploring HTML start on a free tier; career switchers needing structured JS & Python projects gravitate toward the 1-Year PupuPy Plus pass.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'personaMatcher.js',
      code: `function recommendPlan(goal, monthlyBudgetETB) {
  if (goal === "career-switch" && monthlyBudgetETB >= 499) {
    return "PupuPy Plus";
  }
  return "Free Beginner Tier";
}`,
      explanation: 'Maps learner intent and ETB budget directly to the right product offer.',
    },
    tryIt: {
      prompt: 'Implement `classifyPersona(learner)` returning `"plus-ready"` or `"free-explorer"`.',
      hint: 'Check `learner.goal === "job-ready" && learner.budgetETB >= 499`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Match Buyer Personas to Offer Tiers',
      instructions:
        'Write `classifyPersona(learner)` taking `{ goal, budgetETB }`. Return `"plus-ready"` if `goal === "job-ready"` and `budgetETB >= 499`; otherwise return `"free-explorer"`.',
      starterCode: `function classifyPersona(learner) {
  // Return "plus-ready" or "free-explorer"
}`,
      solutionCode: `function classifyPersona(learner) {
  if (learner.goal === "job-ready" && learner.budgetETB >= 499) {
    return "plus-ready";
  }
  return "free-explorer";
}`,
      hint: 'Use `if (learner.goal === "job-ready" && learner.budgetETB >= 499) return "plus-ready";`.',
      tests: [
        {
          description: 'Routes job-ready learner with >= 499 ETB to plus-ready',
          testCase: 'classifyPersona({ goal: "job-ready", budgetETB: 500 }) === "plus-ready"',
        },
        {
          description: 'Routes hobby explorer to free-explorer',
          testCase: 'classifyPersona({ goal: "curious", budgetETB: 1000 }) === "free-explorer"',
        },
        {
          description: 'Routes low budget learner safely to free-explorer',
          testCase: 'classifyPersona({ goal: "job-ready", budgetETB: 200 }) === "free-explorer"',
        },
      ],
    },
    keyTakeaways: [
      'Marketing to "everyone" dilutes messaging; strong personas highlight concrete pain points.',
      'Always map persona objections (like payment method or time) directly to product proof.',
    ],
    quiz: {
      id: 'quiz_dm_1_1_2',
      question: 'Which detail makes a Buyer Persona most actionable for writing landing page copy?',
      options: [
        'Favorite breakfast food',
        'Specific objections, goals, and buying triggers',
        'Exact shoe size',
        'Zodiac sign',
      ],
      correctIndex: 1,
      explanation: 'Addressing real goals and objections removes hesitation right where visitors decide whether to sign up.',
    },
  },

  'marketing-funnel-tofu-mofu-bofu': {
    id: 'les_dm_1_2_1',
    slug: 'marketing-funnel-tofu-mofu-bofu',
    title: 'The Growth Funnel: TOFU, MOFU & BOFU Stages',
    summary:
      'Matching your message to awareness, consideration, and decision stages cleanly.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Asking a complete stranger to buy a 2,499 ETB annual plan on their very first visit is like proposing marriage on a first coffee! Great marketers guide learners smoothly through Top, Middle, and Bottom of Funnel stages.",
    conceptSections: [
      {
        heading: 'Three Funnel Stages Explained',
        paragraphs: [
          'TOFU (Top of Funnel) builds awareness with helpful free tutorials or short coding tips. MOFU (Middle of Funnel) deepens trust through interactive HTML/CSS lessons and email guides. BOFU (Bottom of Funnel) removes final friction with transparent ETB pricing, Telebirr checkout, and social proof.',
        ],
        callout: {
          type: 'tip',
          title: 'Find Your Leaky Step First',
          content: 'If 1,000 people visit (TOFU) and only 20 sign up (MOFU), fix your landing page clarity before spending more on ads.',
        },
      },
      {
        heading: 'Calculating Stage Conversion Rates',
        paragraphs: [
          'Conversion rate at any step is `(converted / entered) * 100`. Tracking each handoff shows precisely where growth stalls.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'funnelMath.js',
      code: `const visitors = 2000;
const freeSignups = 400;
const plusPaid = 40;
console.log("Visitor->Free:", (freeSignups / visitors) * 100 + "%");
console.log("Free->Plus:", (plusPaid / freeSignups) * 100 + "%");`,
      explanation: 'Breaks end-to-end funnel performance into stage-by-stage conversion percentages.',
    },
    tryIt: {
      prompt: 'Write `computeFunnelRates(visitors, signups, paid)` returning `{ visitorToSignupPct, signupToPaidPct }`.',
      hint: 'Return `0` safely when a denominator is `0`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Funnel Conversion Rate Analyzer',
      instructions:
        'Implement `computeFunnelRates(visitors, signups, paid)` returning `{ visitorToSignupPct, signupToPaidPct }` rounded to 1 decimal place (`Math.round(val * 10) / 10`). Guard against zero denominators.',
      starterCode: `function computeFunnelRates(visitors, signups, paid) {
  // Return { visitorToSignupPct, signupToPaidPct }
}`,
      solutionCode: `function computeFunnelRates(visitors, signups, paid) {
  const round1 = (n) => Math.round(n * 10) / 10;
  return {
    visitorToSignupPct: visitors > 0 ? round1((signups / visitors) * 100) : 0,
    signupToPaidPct: signups > 0 ? round1((paid / signups) * 100) : 0,
  };
}`,
      hint: 'Calculate `(signups / visitors) * 100` and `(paid / signups) * 100`, guarding against `0`.',
      tests: [
        {
          description: 'Calculates 20% and 10% for 1000 -> 200 -> 20',
          testCase:
            '(() => { const r = computeFunnelRates(1000, 200, 20); return r.visitorToSignupPct === 20 && r.signupToPaidPct === 10; })()',
        },
        {
          description: 'Handles zero visitors without NaN',
          testCase:
            '(() => { const r = computeFunnelRates(0, 0, 0); return r.visitorToSignupPct === 0 && r.signupToPaidPct === 0; })()',
        },
      ],
    },
    keyTakeaways: [
      'TOFU attracts awareness, MOFU nurtures evaluation, BOFU closes the decision.',
      'Fix leaky conversion steps before pouring more paid budget into the top.',
    ],
    quiz: {
      id: 'quiz_dm_1_2_1',
      question: 'Which asset belongs primarily in BOFU (Bottom of Funnel)?',
      options: [
        'A broad beginner blog article on what HTML is',
        'A transparent Telebirr pricing comparison and graduate testimonials',
        'An unbranded meme on social media',
        'A dictionary definition of programming',
      ],
      correctIndex: 1,
      explanation: 'BOFU addresses buying objections with pricing transparency, checkout trust, and outcome proof.',
    },
  },

  'value-propositions-and-hooks': {
    id: 'les_dm_1_2_2',
    slug: 'value-propositions-and-hooks',
    title: 'Crafting Value Propositions That Sell Outcomes',
    summary:
      'Turning dry feature lists into crisp outcomes customers instantly understand.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Nobody wakes up excited to buy '99 MDX objects with CodeMirror 6 integration'. They want to go from zero experience to shipping real websites and Python scripts! Sell the destination, not just the plumbing.",
    conceptSections: [
      {
        heading: 'The 5-Second Headline Formula',
        paragraphs: [
          'A stranger gives your page roughly 5 seconds. Pair a clear Outcome Headline (`<h1>`) with a specific Subheadline (`<p>`) stating WHO it is for and HOW it works.',
        ],
        callout: {
          type: 'warning',
          title: 'Ditch Clever Riddles',
          content: 'Clarity beats cleverness every time. Never force visitors to guess what your product actually does.',
        },
      },
      {
        heading: 'Feature vs Outcome Translation',
        paragraphs: [
          'Feature: "Sandboxed Pyodide Web Worker." Outcome: "Run real Python right in your browser—no setup or installs needed."',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'value-prop.html',
      code: `<header class="hero">
  <h1>Go From Zero Code to Building Real Web &amp; Python Apps</h1>
  <p class="subtitle">Bite-sized 5-minute interactive lessons in HTML, CSS, JS, Python, and Digital Marketing—built for Ethiopian and global learners.</p>
</header>`,
      explanation: 'Leads with tangible learner transformation plus a clear mechanism in `<p class="subtitle">`.',
    },
    tryIt: {
      prompt: 'Replace the vague placeholder headline and subtitle inside `<header class="hero">` with outcome-focused copy.',
      hint: 'Update `<h1>` to describe the concrete skill outcome and add `<p class="subtitle">...</p>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Rewrite a Vague Hero Into an Outcome Value Prop',
      instructions:
        'Update `<header class="hero">` so it has a clear outcome `<h1>` (at least 15 chars, not `"Welcome"`) and a `<p class="subtitle">` explaining who it helps.',
      starterCode: `<header class="hero">
  <h1>Welcome</h1>
  <!-- Add an outcome subtitle with class="subtitle" -->
</header>`,
      solutionCode: `<header class="hero">
  <h1>Launch Your First Web &amp; Marketing Career Step by Step</h1>
  <p class="subtitle">Practice HTML, Python, and growth analytics right in your browser in 5 minutes a day.</p>
</header>`,
      hint: 'Replace `Welcome` with a clear benefit headline and add `<p class="subtitle">...</p>`.',
      tests: [
        {
          description: 'Headline is clear and outcome-oriented (> 15 chars)',
          testCase:
            "(() => { const h = doc.querySelector('header.hero h1'); return !!h && h.textContent.trim().length > 15 && !/welcome/i.test(h.textContent); })()",
        },
        {
          description: 'Contains descriptive .subtitle paragraph',
          testCase:
            "(() => { const p = doc.querySelector('header.hero p.subtitle'); return !!p && p.textContent.trim().length > 20; })()",
        },
      ],
    },
    keyTakeaways: [
      'Translate internal technical features into customer outcomes.',
      'Pass the 5-second test: what is it, who is it for, and why care?',
    ],
    quiz: {
      id: 'quiz_dm_1_2_2',
      question: 'Which headline best passes the 5-second Value Proposition test?',
      options: [
        'Welcome to Our Innovative Platform',
        'Next-Gen Synergy Powered by Modern Architecture',
        'Master Web Development & Digital Marketing in 5-Minute Interactive Lessons',
        'Click Here to Explore Solutions',
      ],
      correctIndex: 2,
      explanation: 'It immediately tells visitors what they gain, how it works, and who it serves.',
    },
  },

  'above-the-fold-and-cta-design': {
    id: 'les_dm_1_3_1',
    slug: 'above-the-fold-and-cta-design',
    title: 'Above-the-Fold Clarity, Proof & Primary CTAs',
    summary:
      'Why one focused action button converts far better than five competing links.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Ever landed on a page with six flashing buttons shouting 'Learn More!', 'Download PDF!', 'Book Call!', 'Subscribe!'? Decision paralysis kills conversions. One crisp primary Call-to-Action (CTA) wins!",
    conceptSections: [
      {
        heading: 'Visual Hierarchy Above the Fold',
        paragraphs: [
          'Everything visible before scrolling—the "above-the-fold" screen—should hold three essentials: clear headline, concise social proof (e.g., "12,000+ lessons completed"), and one high-contrast primary CTA (`<a class="cta-primary">` or `<button>`).',
        ],
        callout: {
          type: 'tip',
          title: 'Action-Verb Button Copy',
          content: 'Replace passive words like "Submit" with specific value verbs like "Start Level 1 Free" or "Pay 499 ETB via Telebirr".',
        },
      },
      {
        heading: 'Micro-Trust Next to the Button',
        paragraphs: [
          'Placing a 1-line reassurance note right beneath the button ("No card required · Manual renewal") reduces click anxiety immediately.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'cta-block.html',
      code: `<section class="offer-hero">
  <h1>Build Real Skills Every Day</h1>
  <p class="social-proof">Trusted by 2,400+ Ethiopian developers &amp; marketers</p>
  <a href="#start" class="cta-primary">Start Learning Free</a>
</section>`,
      explanation: 'Pairs single primary action copy with immediate social proof.',
    },
    tryIt: {
      prompt: 'Build an `.offer-hero` block with `<h1>`, a `.social-proof` line, and a primary action `.cta-primary` button or link.',
      hint: 'Keep only one `.cta-primary` element so attention stays focused.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Design a Focused Above-the-Fold CTA Block',
      instructions:
        'Inside `<section class="offer-hero">`, include one `<h1>`, a `.social-proof` element showing trust metrics, and exactly one `<button class="cta-primary">` (or `<a>`) with specific action-oriented text.',
      starterCode: `<section class="offer-hero">
  <h1>Learn Digital Marketing &amp; Code</h1>
  <!-- Add .social-proof and a single .cta-primary button -->
</section>`,
      solutionCode: `<section class="offer-hero">
  <h1>Learn Digital Marketing &amp; Code</h1>
  <p class="social-proof">Joined by 3,500+ learners across Addis Ababa &amp; beyond</p>
  <button type="button" class="cta-primary">Start Free Beginner Track</button>
</section>`,
      hint: 'Add `<p class="social-proof">...</p>` and `<button type="button" class="cta-primary">Start Free Beginner Track</button>`.',
      tests: [
        {
          description: 'Has .social-proof trust indicator',
          testCase: "!!doc.querySelector('.offer-hero .social-proof')",
        },
        {
          description: 'Has exactly 1 focused .cta-primary action',
          testCase: "doc.querySelectorAll('.offer-hero .cta-primary').length === 1",
        },
        {
          description: 'CTA copy uses specific action verb (not generic Submit)',
          testCase:
            "(() => { const c = doc.querySelector('.cta-primary'); return !!c && c.textContent.trim().length >= 8 && !/^submit$/i.test(c.textContent.trim()); })()",
        },
      ],
    },
    keyTakeaways: [
      'Limit every hero section to one primary Call-to-Action.',
      'Back up CTA buttons with immediate social proof and reassurance copy.',
    ],
    quiz: {
      id: 'quiz_dm_1_3_1',
      question: 'Why does having 4 equally bright buttons side-by-side above the fold usually hurt signup rates?',
      options: [
        'Browsers block multiple buttons',
        'Competing choices cause decision paralysis and dilute visual hierarchy',
        'Search engines forbid buttons',
        'It makes fonts smaller',
      ],
      correctIndex: 1,
      explanation: 'Clear visual hierarchy funnels user attention toward one unambiguous next step.',
    },
  },

  'dm-landing-page-lab': {
    id: 'les_dm_1_3_2',
    slug: 'dm-landing-page-lab',
    title: 'Lab: PupuPy Workshop Offer Landing Hero',
    summary:
      'Build an interactive landing section featuring value headline, benefits, ETB pricing, and CTA.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "Let's combine everything from Beginner Level 1! Build a complete, styled landing offer card in HTML & CSS for PupuPy's Digital Marketing + Coding Bootpass.",
    conceptSections: [
      {
        heading: 'Putting Conversion Structure in Code',
        paragraphs: [
          'Your card needs a crisp `<h1>` outcome headline, an unordered list `<ul>` of 3 concrete benefits, visible `499 ETB` pricing clarity, and a primary CTA button.',
        ],
      },
      {
        heading: 'Readable Contrast & Spacing',
        paragraphs: [
          'Pair a navy `#0B2A5B` heading with dark slate body text and generous `padding` so mobile visitors scan effortlessly.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'workshop-hero.html',
      code: `<style>
  .card { max-width: 520px; padding: 24px; border-radius: 16px; border: 1px solid #cbd5e1; }
  .cta { background: #1565c0; color: #fff; padding: 10px 18px; border: none; border-radius: 10px; font-weight: 700; }
</style>`,
      explanation: 'Clean card layout keeping copy tight and action button distinct.',
    },
    tryIt: {
      prompt: 'Add the 3 benefit items (`<li>`), display `499 ETB`, and style `.cta-btn` with a solid blue background.',
      hint: 'Check that `ul li` has 3 items and text mentions `499 ETB`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'PupuPy Growth Pass Landing Offer Card',
      instructions:
        'Build `<section class="landing-card">` with `<style>` styling, an `<h1>` headline, a `<ul>` with at least 3 `<li>` benefit bullets, visible `499 ETB` pricing inside `.price-tag`, and `<button class="cta-btn">` with blue background.',
      starterCode: `<style>
  .landing-card { max-width: 520px; padding: 24px; border: 1px solid #cbd5e1; border-radius: 16px; }
  .cta-btn { color: #ffffff; padding: 10px 18px; border: 0; border-radius: 10px; font-weight: 700; }
</style>
<section class="landing-card">
  <h1>Master Code &amp; Digital Marketing</h1>
  <!-- Add <ul> with 3 <li> benefits, .price-tag showing 499 ETB, and .cta-btn -->
</section>`,
      solutionCode: `<style>
  .landing-card { max-width: 520px; padding: 24px; border: 1px solid #cbd5e1; border-radius: 16px; color: #0f172a; }
  .price-tag { font-size: 20px; font-weight: 800; color: #0b2a5b; margin: 12px 0; }
  .cta-btn { background: #1565c0; color: #ffffff; padding: 10px 18px; border: 0; border-radius: 10px; font-weight: 700; cursor: pointer; }
</style>
<section class="landing-card">
  <h1>Master Code &amp; Digital Marketing</h1>
  <ul>
    <li>20 progressive levels across Web, Python &amp; Growth</li>
    <li>Live in-browser sandboxes with automated checks</li>
    <li>Manual Telebirr pass renewal with zero auto-debit</li>
  </ul>
  <p class="price-tag">499 ETB / month</p>
  <button type="button" class="cta-btn">Unlock PupuPy Plus via Telebirr</button>
</section>`,
      hint: 'Add 3 `<li>` items inside `<ul>`, `<p class="price-tag">499 ETB / month</p>`, and set `background: #1565c0;` on `.cta-btn`.',
      tests: [
        {
          description: 'Lists at least 3 clear benefit bullets',
          testCase: "doc.querySelectorAll('.landing-card ul li').length >= 3",
        },
        {
          description: 'Displays transparent 499 ETB price tag',
          testCase:
            "(() => { const p = doc.querySelector('.price-tag'); return !!p && /499\\s*ETB/i.test(p.textContent); })()",
        },
        {
          description: 'Primary .cta-btn uses visible dark/blue fill contrast',
          testCase:
            "(() => { const btn = doc.querySelector('.cta-btn'); return !!btn && win.getComputedStyle(btn).backgroundColor !== 'rgba(0, 0, 0, 0)'; })()",
        },
      ],
    },
    keyTakeaways: [
      'Great landing cards combine outcome headline, scannable bullets, transparent pricing, and 1 CTA.',
      'Visual styling reinforces readability and trust.',
    ],
    quiz: {
      id: 'quiz_dm_1_3_2',
      question: 'Why show transparent pricing like "499 ETB / month" right near your CTA button?',
      options: [
        'It makes pages load slower',
        'It eliminates surprise-fee anxiety and qualifies ready buyers cleanly',
        'Search engines forbid hidden prices',
        'It increases bounce rates',
      ],
      correctIndex: 1,
      explanation: 'Clear pricing transparency builds immediate trust, especially with manual Telebirr pass renewals.',
    },
  },

  // ============================================================================
  // LEVEL 2: INTERMEDIATE (SEO & CONTENT STRATEGY)
  // ============================================================================
  'search-intent-and-keywords': {
    id: 'les_dm_2_1_1',
    slug: 'search-intent-and-keywords',
    title: 'Keyword Research & Search Intent Classification',
    summary:
      'Distinguishing informational guides from commercial comparisons and ready-to-buy queries.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Two people search Google: Person A types 'what is python used for', while Person B types 'best coding bootcamp Ethiopia pricing'. Targeting both with the exact same sales page fails both! Understanding Search Intent unlocks free organic traffic.",
    conceptSections: [
      {
        heading: 'The 3 Main Growth Intents',
        paragraphs: [
          'Informational queries ("how to", "what is", "guide") want free education (TOFU). Commercial queries ("best", "vs", "review") compare options (MOFU). Transactional queries ("buy", "price", "enroll", "etb") are ready to convert right now (BOFU).',
        ],
        callout: {
          type: 'tip',
          title: 'Match Page Format to Query Intent',
          content: 'Write helpful tutorials for informational keywords and focused pricing/offer pages for transactional keywords.',
        },
      },
      {
        heading: 'Long-Tail Keywords Win Early',
        paragraphs: [
          'Broad terms like "marketing" have huge competition. Specific long-tail queries like "learn python online ethiopia telebirr" have lower volume but much higher conversion intent!',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'intentClassifier.js',
      code: `function detectIntent(query) {
  const q = query.toLowerCase();
  if (/price|buy|enroll|etb/.test(q)) return "transactional";
  if (/best|vs|compare|review/.test(q)) return "commercial";
  return "informational";
}`,
      explanation: 'Categorizes search keywords by intent signal words so writers pick the right page template.',
    },
    tryIt: {
      prompt: 'Complete `classifyIntent(query)` to return `"transactional"`, `"commercial"`, or `"informational"`.',
      hint: 'Lowercase the query first and match transactional keywords before commercial/informational.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Classify Search Query Intent',
      instructions:
        'Implement `classifyIntent(query)`: return `"transactional"` if it contains `buy`, `price`, `enroll`, or `etb`; `"commercial"` if it contains `best`, `vs`, or `review`; otherwise `"informational"`.',
      starterCode: `function classifyIntent(query) {
  const q = query.toLowerCase();
  // Return "transactional", "commercial", or "informational"
}`,
      solutionCode: `function classifyIntent(query) {
  const q = query.toLowerCase();
  if (/(buy|price|enroll|etb)/.test(q)) return "transactional";
  if (/(best|vs|review)/.test(q)) return "commercial";
  return "informational";
}`,
      hint: 'Check transactional regex first, then commercial regex, then default to `"informational"`.',
      tests: [
        {
          description: 'Detects transactional buying intent',
          testCase: 'classifyIntent("PupuPy Plus price in ETB") === "transactional"',
        },
        {
          description: 'Detects commercial comparison intent',
          testCase: 'classifyIntent("best coding course vs self study") === "commercial"',
        },
        {
          description: 'Detects informational learning intent',
          testCase: 'classifyIntent("how does HTML flexbox work") === "informational"',
        },
      ],
    },
    keyTakeaways: [
      'Always inspect what Google ranks today before writing—the SERP reveals exact search intent.',
      'Target specific long-tail phrases early before chasing broad high-difficulty keywords.',
    ],
    quiz: {
      id: 'quiz_dm_2_1_1',
      question: 'Which query clearly signals Transactional search intent?',
      options: [
        'what is seo',
        'enroll python course telebirr price',
        'html vs markdown comparison',
        'history of the internet',
      ],
      correctIndex: 1,
      explanation: 'Words like "enroll" and "price" indicate a searcher ready to take action.',
    },
  },

  'on-page-seo-titles-meta': {
    id: 'les_dm_2_1_2',
    slug: 'on-page-seo-titles-meta',
    title: 'On-Page SEO: Titles, Meta Descriptions & Headings',
    summary:
      'Structuring search snippets and single-H1 outlines that both humans and crawlers love.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Your `<title>` tag and `<meta name=\"description\">` are your free billboard inside Google Search results! If they are generic or truncated mid-sentence, searchers scroll right past even if you rank #1.",
    conceptSections: [
      {
        heading: 'Title Tag & Meta Description Sweet Spots',
        paragraphs: [
          'Keep `<title>` crisp at roughly 30–60 characters with the primary keyword near the front. Keep `<meta name="description">` around 110–160 characters summarizing why clicking benefits the searcher.',
        ],
        callout: {
          type: 'warning',
          title: 'Only One Primary H1',
          content: 'Reserve `<h1>` for the main article headline, and nest subtopics cleanly under `<h2>` and `<h3>`.',
        },
      },
      {
        heading: 'Clean URL Slugs & Semantic Headings',
        paragraphs: [
          'Readable slugs like `/seo-titles-meta` beat `/page?id=9982` because both humans and crawlers immediately grasp the topic.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'seo-head.html',
      code: `<title>Learn Digital Marketing &amp; SEO | PupuPy</title>
<meta name="description" content="Master search intent, on-page SEO, and growth funnels in 5-minute interactive lessons at PupuPy." />
<main>
  <h1>Complete Beginner Guide to On-Page SEO</h1>
  <h2>Why Title Tags Drive Clicks</h2>
</main>`,
      explanation: 'Combines an under-60-char `<title>`, benefit-led `<meta name="description">`, and single `<h1>`.',
    },
    tryIt: {
      prompt: 'Add `<title>`, `<meta name="description">`, and one `<h1>` matching the SEO checklist.',
      hint: 'Keep title under 60 chars and meta description between 50 and 160 chars.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Optimize On-Page SEO Snippet & Heading Structure',
      instructions:
        'Provide a `<title>` (15–60 chars), a `<meta name="description" content="...">` (50–160 chars), and exactly one `<h1>` heading.',
      starterCode: `<!-- Add <title> and <meta name="description"> below -->
<main>
  <!-- Add single <h1> and an <h2> subheading -->
</main>`,
      solutionCode: `<title>On-Page SEO Guide for Beginners | PupuPy</title>
<meta name="description" content="Learn how to craft high-CTR title tags, meta descriptions, and semantic H1 outlines step by step." />
<main>
  <h1>Mastering On-Page SEO Basics</h1>
  <h2>Writing High-Click Title Tags</h2>
</main>`,
      hint: 'Include `<title>...</title>`, `<meta name="description" content="..." />`, and one `<h1>...</h1>`.',
      tests: [
        {
          description: 'Has <title> between 15 and 60 characters',
          testCase:
            "(() => { const t = doc.querySelector('title'); return !!t && t.textContent.trim().length >= 15 && t.textContent.trim().length <= 60; })()",
        },
        {
          description: 'Has meta description between 50 and 160 chars',
          testCase:
            "(() => { const m = doc.querySelector('meta[name=\"description\"]'); const c = m ? m.getAttribute('content') || '' : ''; return c.length >= 50 && c.length <= 160; })()",
        },
        {
          description: 'Page uses exactly one <h1> heading',
          testCase: "doc.querySelectorAll('h1').length === 1",
        },
      ],
    },
    keyTakeaways: [
      'Title tags (~30–60 chars) directly influence both relevance and click-through rate.',
      'Meta descriptions act as ad copy in organic search results.',
    ],
    quiz: {
      id: 'quiz_dm_2_1_2',
      question: 'Which `<meta>` tag controls the two-line summary shown beneath your link on Google Search?',
      options: [
        '<meta name="viewport">',
        '<meta name="description">',
        '<meta charset="UTF-8">',
        '<meta name="author">',
      ],
      correctIndex: 1,
      explanation: 'Search engines read `<meta name="description">` when generating result snippets.',
    },
  },

  'opengraph-social-previews': {
    id: 'les_dm_2_2_1',
    slug: 'opengraph-social-previews',
    title: 'OpenGraph Cards for Telegram, WhatsApp & X',
    summary:
      'Making every shared article look polished with rich titles, descriptions, and canonical links.',
    estimatedMinutes: 7,
    xpReward: 35,
    hook: "Ever pasted a link into Telegram or WhatsApp and watched a rich title, summary, and image preview pop up automatically? That magic comes from OpenGraph (`og:*`) meta tags!",
    conceptSections: [
      {
        heading: 'Essential OpenGraph & Canonical Tags',
        paragraphs: [
          'Platforms like Telegram, LinkedIn, Facebook, and WhatsApp read `property="og:title"`, `property="og:description"`, and `property="og:type"`. Meanwhile, `<link rel="canonical" href="...">` tells search engines which URL is the single official version so duplicate UTM links never split SEO authority.',
        ],
        callout: {
          type: 'note',
          title: 'Why Canonical Beats UTM Split',
          content: 'If 5 Telegram links point to `?utm_source=tg`, a canonical tag consolidates all ranking power onto the clean root URL!',
        },
      },
      {
        heading: 'Preview Testing Before You Publish',
        paragraphs: [
          'Always keep `og:title` under ~60 characters and `og:description` under ~140 characters so chat cards never chop your core benefit mid-word.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'social-cards.html',
      code: `<link rel="canonical" href="https://pupupy.app/tracks/digital-marketing" />
<meta property="og:title" content="Digital Marketing &amp; Growth Track | PupuPy" />
<meta property="og:description" content="Learn SEO, UTM tracking, and unit economics with interactive exercises." />
<meta property="og:type" content="website" />`,
      explanation: 'Ensures social chats render rich share cards while search engines consolidate authority.',
    },
    tryIt: {
      prompt: 'Add `<link rel="canonical">`, `og:title`, and `og:description` meta tags.',
      hint: 'Use `property="og:title"` and `property="og:description"` on `<meta>` elements.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Configure Rich Social Share & Canonical Metadata',
      instructions:
        'Add `<link rel="canonical" href="https://...">`, `<meta property="og:title" content="...">`, and `<meta property="og:description" content="...">`.',
      starterCode: `<link rel="canonical" href="https://pupupy.app/digital-marketing" />
<!-- Add og:title and og:description meta tags below -->
`,
      solutionCode: `<link rel="canonical" href="https://pupupy.app/digital-marketing" />
<meta property="og:title" content="Digital Marketing Course | PupuPy" />
<meta property="og:description" content="Interactive lessons covering SEO, paid ads, and growth analytics." />`,
      hint: 'Insert `<meta property="og:title" content="..." />` and `<meta property="og:description" content="..." />`.',
      tests: [
        {
          description: 'Has valid HTTPS canonical link',
          testCase:
            "(() => { const c = doc.querySelector('link[rel=\"canonical\"]'); return !!c && /^https:\\/\\//.test(c.getAttribute('href') || ''); })()",
        },
        {
          description: 'Includes og:title meta tag',
          testCase:
            "(() => { const m = doc.querySelector('meta[property=\"og:title\"]'); return !!m && (m.getAttribute('content') || '').length > 5; })()",
        },
        {
          description: 'Includes og:description meta tag',
          testCase:
            "(() => { const m = doc.querySelector('meta[property=\"og:description\"]'); return !!m && (m.getAttribute('content') || '').length > 10; })()",
        },
      ],
    },
    keyTakeaways: [
      'OpenGraph (`og:*`) controls how your brand appears inside social feeds and messaging apps.',
      'Canonical URLs protect organic rankings when campaigns append tracking parameters.',
    ],
    quiz: {
      id: 'quiz_dm_2_2_1',
      question: 'Why add `<link rel="canonical" href="...">` to marketing landing pages?',
      options: [
        'To hide pages from Google',
        'To tell search engines the authoritative URL when query parameters (like UTMs) create URL variants',
        'To compress images automatically',
        'To change page background colors',
      ],
      correctIndex: 1,
      explanation: 'Canonical tags prevent duplicate-URL dilution across UTM-tagged campaign links.',
    },
  },

  'schema-org-structured-data': {
    id: 'les_dm_2_2_2',
    slug: 'schema-org-structured-data',
    title: 'Schema.org JSON-LD for Rich Search Results',
    summary:
      'Giving search engines machine-readable course ratings, pricing, and FAQs.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Ever wondered why some Google listings display course providers, star ratings, or FAQ dropdowns right inside search results? Those pages speak Google's native vocabulary: Schema.org JSON-LD!",
    conceptSections: [
      {
        heading: 'Speak Machine-Readable JSON-LD',
        paragraphs: [
          'Instead of forcing search bots to guess whether "PupuPy Digital Marketing" is a recipe, a movie, or a course, place `<script type="application/ld+json">` in your document describing `"@context": "https://schema.org"` and `"@type": "Course"`.',
        ],
        callout: {
          type: 'warning',
          title: 'Strict JSON Syntax Rules',
          content: 'No trailing commas and always use double quotes (`"`) inside JSON-LD, otherwise crawlers silently ignore the block!',
        },
      },
      {
        heading: 'Common Schema Entities for Schools & Products',
        paragraphs: [
          'Pair `@type: "Course"` for tracks with `provider: { "@type": "Organization", "name": "PupuPy" }` so search crawlers link courses directly to your brand.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'course-schema.html',
      code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Digital Marketing & Growth",
  "provider": { "@type": "Organization", "name": "PupuPy" }
}
</script>`,
      explanation: 'Valid Schema.org Course payload embedded cleanly with `application/ld+json`.',
    },
    tryIt: {
      prompt: 'Embed a valid `<script type="application/ld+json">` block with `@type` set to `"Course"` and a `"name"` field.',
      hint: 'Verify there are no trailing commas inside the JSON object.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Author Valid Schema.org Course JSON-LD',
      instructions:
        'Create a `<script type="application/ld+json">` element containing valid JSON with `"@context": "https://schema.org"`, `"@type": "Course"`, and a `"name"` string.',
      starterCode: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "",
  "name": ""
}
</script>`,
      solutionCode: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Digital Marketing & Growth",
  "provider": {
    "@type": "Organization",
    "name": "PupuPy"
  }
}
</script>`,
      hint: 'Set `"@type": "Course"` and give `"name"` a non-empty string like `"Digital Marketing & Growth"`.',
      tests: [
        {
          description: 'Has valid JSON-LD script block',
          testCase:
            "(() => { const s = doc.querySelector('script[type=\"application/ld+json\"]'); if (!s) return false; try { JSON.parse(s.textContent); return true; } catch { return false; } })()",
        },
        {
          description: 'Defines @type as Course with non-empty name',
          testCase:
            "(() => { const s = doc.querySelector('script[type=\"application/ld+json\"]'); const d = JSON.parse(s.textContent); return d['@type'] === 'Course' && typeof d.name === 'string' && d.name.trim().length > 3; })()",
        },
      ],
    },
    keyTakeaways: [
      'JSON-LD (`application/ld+json`) helps search engines unlock rich snippets cleanly.',
      'Always validate JSON syntax—one trailing comma invalidates the entire block.',
    ],
    quiz: {
      id: 'quiz_dm_2_2_2',
      question: 'Which `<script>` `type` attribute tells Google a block contains Schema.org JSON-LD structured data?',
      options: ['text/javascript', 'application/ld+json', 'text/css', 'module'],
      correctIndex: 1,
      explanation: '`application/ld+json` is the standard format recommended for Schema.org structured metadata.',
    },
  },

  'content-pillars-and-repurposing': {
    id: 'les_dm_2_3_1',
    slug: 'content-pillars-and-repurposing',
    title: 'Topic Clusters & 1-to-5 Content Repurposing',
    summary:
      'Multiplying reach across blog, Telegram, short video, and email without burning out.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Top growth teams do NOT invent 30 brand-new ideas every month. They publish 1 deeply researched Pillar Guide—then slice it into 5 native formats across Telegram, TikTok, X, and Email!",
    conceptSections: [
      {
        heading: 'Hub-and-Spoke Topic Clusters',
        paragraphs: [
          'A Pillar Page covers a broad topic (like "Digital Marketing in Ethiopia"), while Cluster Lessons cover subtopics ("SEO", "Telebirr Checkout CRO", "UTM Tracking") and link back cleanly to the pillar.',
        ],
        callout: {
          type: 'tip',
          title: 'The 1-to-5 Repurposing Matrix',
          content: 'One deep guide becomes: (1) an SEO blog post, (2) a Telegram checklist, (3) a 45-second TikTok hook, (4) a LinkedIn carousel, and (5) a newsletter summary.',
        },
      },
      {
        heading: 'Consistent Native Hooks Per Channel',
        paragraphs: [
          'Adapt the opening hook to match channel expectations: searchers want clear step-by-step answers, while short-video viewers need visual tension in the first 3 seconds.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'repurposePlan.js',
      code: `function expandPillar(topic) {
  return ["seo-guide", "telegram-tip", "short-video"].map(
    (channel) => ({ channel, title: \`\${topic} (\${channel})\` })
  );
}`,
      explanation: 'Turns one core pillar topic into structured multi-channel distribution tasks.',
    },
    tryIt: {
      prompt: 'Write `buildDistributionPlan(topic, channels)` returning one formatted asset object per channel.',
      hint: 'Map each channel string to `{ channel, headline: `${topic} — ${channel}` }`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: '1-to-N Content Repurposing Planner',
      instructions:
        'Implement `buildDistributionPlan(topic, channels)` that returns an array of objects `{ channel, headline }` where `headline` includes both `topic` and `channel`.',
      starterCode: `function buildDistributionPlan(topic, channels) {
  // Map channels array into [{ channel, headline }]
}`,
      solutionCode: `function buildDistributionPlan(topic, channels) {
  return channels.map((channel) => ({
    channel,
    headline: \`\${topic} — \${channel}\`,
  }));
}`,
      hint: 'Use `channels.map((channel) => ({ channel, headline: `${topic} — ${channel}` }))`.',
      tests: [
        {
          description: 'Creates one asset per channel',
          testCase:
            'buildDistributionPlan("SEO Guide", ["blog", "telegram", "email"]).length === 3',
        },
        {
          description: 'Includes topic and channel in each headline',
          testCase:
            '(() => { const res = buildDistributionPlan("UTM Rules", ["telegram"]); return res[0].channel === "telegram" && res[0].headline.includes("UTM Rules"); })()',
        },
      ],
    },
    keyTakeaways: [
      'Link Cluster articles back to a central Pillar page to build topical authority.',
      'Repurpose great ideas across channels rather than starting from zero daily.',
    ],
    quiz: {
      id: 'quiz_dm_2_3_1',
      question: 'What is the main benefit of a Topic Cluster (Pillar + Spokes) SEO structure?',
      options: [
        'It duplicates identical text on every page',
        'Internal linking signals deep topical authority across interconnected subtopics',
        'It disables mobile responsiveness',
        'It removes the need for titles',
      ],
      correctIndex: 1,
      explanation: 'Pillar-and-cluster internal links help search engines understand expertise across an entire subject.',
    },
  },

  'seo-audit-checker-lab': {
    id: 'les_dm_2_3_2',
    slug: 'seo-audit-checker-lab',
    title: 'Lab: Automated On-Page SEO Snippet Auditor',
    summary:
      'Build a validator checking SEO title length, description window, and keyword presence.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Growth engineers don't audit 50 blog posts manually—they write lightweight SEO validators to catch missing meta tags before content ever goes live!",
    conceptSections: [
      {
        heading: 'Codifying SEO Quality Rules',
        paragraphs: [
          'Our pre-publish SEO gate checks three rules: `title` length between 30 and 60 chars, `description` length between 110 and 160 chars, and `title` containing the target `keyword` (case-insensitive).',
        ],
      },
      {
        heading: 'Actionable Validation Messages',
        paragraphs: [
          'Instead of returning a mystery `false`, return a clear list of human-readable fixes so writers can patch issues before hitting publish.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'seoAuditor.js',
      code: `const titleOk = title.length >= 30 && title.length <= 60;
const descOk = description.length >= 110 && description.length <= 160;`,
      explanation: 'Simple range assertions prevent truncated headlines and empty search snippets.',
    },
    tryIt: {
      prompt: 'Implement `auditSeoPage({ title, description, keyword })` returning `{ passed, issues }`.',
      hint: 'Push a clear message into `issues` for each failing check and set `passed: issues.length === 0`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Build an Automated On-Page SEO Validator',
      instructions:
        'Write `auditSeoPage({ title, description, keyword })` returning `{ passed, issues }`. Check: (1) `title.length` is 30..60, (2) `description.length` is 110..160, (3) `title.toLowerCase().includes(keyword.toLowerCase())`.',
      starterCode: `function auditSeoPage({ title, description, keyword }) {
  const issues = [];
  // Validate title length, description length, and keyword match
  return { passed: issues.length === 0, issues };
}`,
      solutionCode: `function auditSeoPage({ title, description, keyword }) {
  const issues = [];
  if (title.length < 30 || title.length > 60) {
    issues.push("Title should be 30-60 characters");
  }
  if (description.length < 110 || description.length > 160) {
    issues.push("Description should be 110-160 characters");
  }
  if (!title.toLowerCase().includes(keyword.toLowerCase())) {
    issues.push("Title missing primary keyword");
  }
  return { passed: issues.length === 0, issues };
}`,
      hint: 'Push descriptive strings into `issues` whenever a constraint fails.',
      tests: [
        {
          description: 'Passes a properly tuned SEO page',
          testCase:
            'auditSeoPage({ title: "Learn Digital Marketing & SEO Step by Step", description: "Master keyword research, conversion funnels, UTM campaign links, and unit economics with interactive PupuPy lessons today.", keyword: "digital marketing" }).passed === true',
        },
        {
          description: 'Flags short titles and missing keywords',
          testCase:
            '(() => { const r = auditSeoPage({ title: "Home", description: "Short", keyword: "python" }); return r.passed === false && r.issues.length === 3; })()',
        },
      ],
    },
    keyTakeaways: [
      'Automating pre-publish SEO checks eliminates forgotten descriptions and truncated headlines.',
      'Combining engineering logic with marketing craft unlocks scalable organic growth.',
    ],
    quiz: {
      id: 'quiz_dm_2_3_2',
      question: 'Why verify that your primary target keyword appears inside the page `<title>`?',
      options: [
        'It makes CSS animations faster',
        'It reinforces relevance immediately to both search crawlers and human searchers',
        'It is required for Telebirr webhooks',
        'It hides the H1 tag',
      ],
      correctIndex: 1,
      explanation: 'Matching the searcher query in the `<title>` boosts both relevance signals and click-through rate.',
    },
  },

  // ============================================================================
  // LEVEL 3: ADVANCED (PAID ADS, SOCIAL & EMAIL FUNNELS)
  // ============================================================================
  'paid-ads-targeting-and-auctions': {
    id: 'les_dm_3_1_1',
    slug: 'paid-ads-targeting-and-auctions',
    title: 'Ad Auctions, Quality Score & Audience Targeting',
    summary:
      'Why higher relevance lowers your cost per click even against bigger ad budgets.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Think the richest advertiser always wins #1 on Google or Meta Ads? Not true! Platforms multiply your Max Bid by your Quality/Relevance Score—so a sharp, relevant ad often pays LESS per click than a clumsy giant!",
    conceptSections: [
      {
        heading: 'Effective Ad Rank Formula',
        paragraphs: [
          'In search and social auctions, `Ad Rank = Max Bid * Quality Score` (1–10). A relevant ad with Quality Score `9` bidding `10 ETB` achieves Ad Rank `90`, beating a sloppy competitor bidding `15 ETB` with Quality Score `4` (`60`)!',
        ],
        callout: {
          type: 'tip',
          title: 'Message-Match Raises Quality Score',
          content: 'If your ad promises "Free Python Lessons", land clicks directly on the Python Beginner lesson—never a generic homepage!',
        },
      },
      {
        heading: 'Tight Audience Segmentation',
        paragraphs: [
          'Separate broad cold prospecting campaigns from warm retargeting audiences so creative angles match how familiar each viewer already is with PupuPy.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'adAuction.js',
      code: `function computeAdRank(bidETB, qualityScore) {
  return bidETB * qualityScore;
}
console.log("PupuPy:", computeAdRank(10, 9), "Competitor:", computeAdRank(15, 4));`,
      explanation: 'Demonstrates why ad relevance directly saves acquisition budget.',
    },
    tryIt: {
      prompt: 'Write `pickAuctionWinner(ads)` given `[{ name, bidETB, qualityScore }]` returning the winning ad `name`.',
      hint: 'Compute `bidETB * qualityScore` for each ad and return the `name` with the highest Ad Rank.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Simulate an Ad Relevance Auction',
      instructions:
        'Implement `pickAuctionWinner(ads)` taking an array of `{ name, bidETB, qualityScore }` and returning the `name` of the ad with the highest `bidETB * qualityScore`.',
      starterCode: `function pickAuctionWinner(ads) {
  // Return winning ad name
}`,
      solutionCode: `function pickAuctionWinner(ads) {
  let best = ads[0];
  for (const ad of ads) {
    if (ad.bidETB * ad.qualityScore > best.bidETB * best.qualityScore) {
      best = ad;
    }
  }
  return best.name;
}`,
      hint: 'Track the ad object with maximum `ad.bidETB * ad.qualityScore` and return `best.name`.',
      tests: [
        {
          description: 'Higher quality score beats higher raw bid',
          testCase:
            'pickAuctionWinner([{ name: "SloppyBigBid", bidETB: 20, qualityScore: 3 }, { name: "RelevantPupuPy", bidETB: 10, qualityScore: 9 }]) === "RelevantPupuPy"',
        },
        {
          description: 'Selects highest rank across 3 contenders',
          testCase:
            'pickAuctionWinner([{ name: "A", bidETB: 5, qualityScore: 5 }, { name: "B", bidETB: 12, qualityScore: 8 }, { name: "C", bidETB: 14, qualityScore: 4 }]) === "B"',
        },
      ],
    },
    keyTakeaways: [
      'Ad platforms reward high relevance and landing-page message match with lower click costs.',
      'Never scale ad spend on weak creative—fix Quality Score first.',
    ],
    quiz: {
      id: 'quiz_dm_3_1_1',
      question: 'How can a smaller startup beat a higher-bidding competitor in a digital ad auction?',
      options: [
        'By disabling landing page links',
        'By achieving a substantially higher Quality/Relevance Score and CTR',
        'By making the headline 300 words long',
        'By sending all traffic to a 404 page',
      ],
      correctIndex: 1,
      explanation: 'Ad Rank factors in Quality Score, meaning relevant ads win better placement at lower cost.',
    },
  },

  'pas-and-aida-ad-copy': {
    id: 'les_dm_3_1_2',
    slug: 'pas-and-aida-ad-copy',
    title: 'High-CTR Ad Copywriting: AIDA & PAS Formulas',
    summary:
      'Writing thumb-stopping hooks, clear problem agitation, and crisp action prompts.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "People scroll social feeds at thumb speed—you have under 2 seconds to earn a pause. Copywriters rely on two battle-tested structures: AIDA and PAS!",
    conceptSections: [
      {
        heading: 'AIDA vs PAS Explained',
        paragraphs: [
          'AIDA stands for Attention, Interest, Desire, Action. PAS stands for Problem, Agitate, Solution—great for short TikTok/Instagram captions where naming a frustration immediately hooks the right reader.',
        ],
        callout: {
          type: 'warning',
          title: 'Respect Platform Character Limits',
          content: 'Google and Meta truncate headlines over 30–40 characters on mobile phones. Always check character counts before launching!',
        },
      },
      {
        heading: 'Specificity Outperforms Adjectives',
        paragraphs: [
          'Replace empty praise like "amazing coding platform" with concrete proof: "Build 20 real projects in HTML, Python & Digital Marketing."',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'pasCopy.js',
      code: `const ad = {
  problem: "Stuck watching 4-hour coding videos without writing a line?",
  agitate: "Passive watching fades fast when interviews ask you to code live.",
  solution: "Practice in 5-minute interactive PupuPy sandboxes—start free!",
};`,
      explanation: 'Follows Problem -> Agitate -> Solution with crisp mobile-friendly pacing.',
    },
    tryIt: {
      prompt: 'Write `formatSearchAd({ headline, body, cta })` validating `headline <= 30` chars and `body <= 90` chars.',
      hint: 'Return `{ valid: true, formatted }` or `{ valid: false, error }` cleanly.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Validate & Format Responsive Search Ad Copy',
      instructions:
        'Write `formatSearchAd({ headline, body, cta })`. Return `{ valid: true, preview: `${headline} — ${body} [${cta}]` }` if `headline.length > 0 && headline.length <= 30` and `body.length > 0 && body.length <= 90` and `cta.length > 0`; otherwise return `{ valid: false, preview: "" }`.',
      starterCode: `function formatSearchAd({ headline, body, cta }) {
  // Enforce headline <= 30 and body <= 90
}`,
      solutionCode: `function formatSearchAd({ headline, body, cta }) {
  const ok =
    headline.trim().length > 0 &&
    headline.trim().length <= 30 &&
    body.trim().length > 0 &&
    body.trim().length <= 90 &&
    cta.trim().length > 0;
  if (!ok) return { valid: false, preview: "" };
  return {
    valid: true,
    preview: \`\${headline.trim()} — \${body.trim()} [\${cta.trim()}]\`,
  };
}`,
      hint: 'Check length bounds after `.trim()` and return `{ valid, preview }`.',
      tests: [
        {
          description: 'Accepts concise search ad within 30/90 char limits',
          testCase:
            'formatSearchAd({ headline: "Learn Code & SEO Today", body: "Master HTML, Python & Digital Marketing in 5-minute browser labs.", cta: "Start Free" }).valid === true',
        },
        {
          description: 'Rejects oversized headline > 30 characters',
          testCase:
            'formatSearchAd({ headline: "This Headline Is Far Too Long For A Search Placement", body: "Short body text.", cta: "Go" }).valid === false',
        },
      ],
    },
    keyTakeaways: [
      'PAS (Problem-Agitate-Solution) hooks frustrated learners quickly.',
      'Enforce platform headline and description character limits so key value never clips.',
    ],
    quiz: {
      id: 'quiz_dm_3_1_2',
      question: 'What does the "A" in AIDA stand for at the start of an advertisement?',
      options: ['Algorithm', 'Attention', 'Accounting', 'Automation'],
      correctIndex: 1,
      explanation: 'AIDA flows Attention -> Interest -> Desire -> Action.',
    },
  },

  'utm-parameters-and-tracking': {
    id: 'les_dm_3_2_1',
    slug: 'utm-parameters-and-tracking',
    title: 'UTM Parameters: Measuring Every Click Accurately',
    summary:
      'Standardizing utm_source, utm_medium, and utm_campaign across social and Telegram.',
    estimatedMinutes: 8,
    xpReward: 40,
    hook: "You shared your PupuPy link on Telegram, TikTok, and your email newsletter—and 80 people signed up! Without UTM tags, analytics lumps them together as 'Direct / Unknown' so you never know which channel earned the signups!",
    conceptSections: [
      {
        heading: 'The 3 Required UTM Tags',
        paragraphs: [
          '`utm_source` identifies WHERE traffic came from (`telegram`, `tiktok`, `newsletter`). `utm_medium` identifies HOW (`social`, `cpc`, `email`). `utm_campaign` names WHY (`plus_launch_q4`).',
        ],
        callout: {
          type: 'warning',
          title: 'Always Lowercase & No Spaces!',
          content: 'Analytics treats `Telegram` and `telegram` as two separate rows! Always normalize tags to lowercase with underscores or hyphens.',
        },
      },
      {
        heading: 'Never Use UTMs on Internal Links',
        paragraphs: [
          'Only tag external incoming links (ads, social posts, emails). Adding UTMs to buttons inside your own website overwrites the visitor’s real acquisition source!',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'utmUrl.js',
      code: `const url = new URL("https://pupupy.app/pricing");
url.searchParams.set("utm_source", "telegram");
url.searchParams.set("utm_medium", "social");
url.searchParams.set("utm_campaign", "launch_2026");
console.log(url.toString());`,
      explanation: 'Uses standard `URL` & `searchParams` so query strings never break existing `?` params.',
    },
    tryIt: {
      prompt: 'Write `buildUtmUrl(baseUrl, { source, medium, campaign })` returning the formatted lowercase URL.',
      hint: 'Normalize values with `.trim().toLowerCase().replace(/\\s+/g, "_")`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Build a Normalized UTM Link Generator',
      instructions:
        'Implement `buildUtmUrl(baseUrl, { source, medium, campaign })` using `new URL(baseUrl)` and setting lowercase snake_case `utm_source`, `utm_medium`, and `utm_campaign` params.',
      starterCode: `function buildUtmUrl(baseUrl, { source, medium, campaign }) {
  const clean = (s) => s.trim().toLowerCase().replace(/\\s+/g, "_");
  // Build and return URL string with utm_source, utm_medium, utm_campaign
}`,
      solutionCode: `function buildUtmUrl(baseUrl, { source, medium, campaign }) {
  const clean = (s) => s.trim().toLowerCase().replace(/\\s+/g, "_");
  const u = new URL(baseUrl);
  u.searchParams.set("utm_source", clean(source));
  u.searchParams.set("utm_medium", clean(medium));
  u.searchParams.set("utm_campaign", clean(campaign));
  return u.toString();
}`,
      hint: 'Create `const u = new URL(baseUrl)`, set the 3 `utm_*` params using `clean(...)`, and return `u.toString()`.',
      tests: [
        {
          description: 'Appends normalized lowercase UTM parameters',
          testCase:
            'buildUtmUrl("https://pupupy.app/", { source: "Telegram", medium: "Social Post", campaign: "Launch Q4" }) === "https://pupupy.app/?utm_source=telegram&utm_medium=social_post&utm_campaign=launch_q4"',
        },
        {
          description: 'Preserves existing query parameters safely',
          testCase:
            'buildUtmUrl("https://pupupy.app/?lang=am", { source: "email", medium: "drip", campaign: "welcome" }).includes("lang=am&utm_source=email")',
        },
      ],
    },
    keyTakeaways: [
      'Always tag outbound links with consistent lowercase `utm_source`, `utm_medium`, and `utm_campaign`.',
      'Use `URL.searchParams` rather than manual string concatenation to avoid malformed `?` or `&` bugs.',
    ],
    quiz: {
      id: 'quiz_dm_3_2_1',
      question: 'Which UTM parameter identifies the specific platform sending the click (e.g., `telegram` or `google`)?',
      options: ['utm_medium', 'utm_source', 'utm_campaign', 'utm_term'],
      correctIndex: 1,
      explanation: '`utm_source` names the traffic origin platform, while `utm_medium` describes the channel type (`social`, `cpc`, `email`).',
    },
  },

  'email-drip-and-deliverability': {
    id: 'les_dm_3_2_2',
    slug: 'email-drip-and-deliverability',
    title: 'Lifecycle Email Drips, Open Rates & Segmentation',
    summary:
      'Measuring open rate vs CTOR and sending welcome sequences that actually get read.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Email remains one of the highest-ROI Owned channels because nobody controls your inbox reach with an ad algorithm! Yet blasting identical promotions to every signup destroys open rates.",
    conceptSections: [
      {
        heading: 'Open Rate vs Click-to-Open Rate (CTOR)',
        paragraphs: [
          'Open Rate = `(uniqueOpens / delivered) * 100` (measures Subject Line curiosity). CTOR = `(uniqueClicks / uniqueOpens) * 100` (measures whether your Email Body & CTA delivered on the subject line!).',
        ],
        callout: {
          type: 'tip',
          title: 'Send Triggered Welcome Drips',
          content: 'Day 0: Send quick-start Lesson 1 link. Day 3: Share a success story. Day 7: Invite free learners to upgrade cleanly via Telebirr.',
        },
      },
      {
        heading: 'Protect Sender Reputation',
        paragraphs: [
          'Regularly prune inactive unengaged addresses and keep every email focused on one clear topic so inbox providers trust your domain.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'emailMetrics.js',
      code: `const openRate = (420 / 1000) * 100; // 42%
const ctor = (84 / 420) * 100; // 20%`,
      explanation: 'Separates subject-line pull (Open Rate) from email-content persuasiveness (CTOR).',
    },
    tryIt: {
      prompt: 'Write `analyzeEmailCampaign({ delivered, opens, clicks })` computing `openRatePct` and `ctorPct`.',
      hint: 'Round to 1 decimal place and return `0` safely if denominator is `0`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Email Open Rate & CTOR Calculator',
      instructions:
        'Implement `analyzeEmailCampaign({ delivered, opens, clicks })` returning `{ openRatePct, ctorPct }` rounded to 1 decimal place.',
      starterCode: `function analyzeEmailCampaign({ delivered, opens, clicks }) {
  // Return { openRatePct, ctorPct }
}`,
      solutionCode: `function analyzeEmailCampaign({ delivered, opens, clicks }) {
  const round1 = (n) => Math.round(n * 10) / 10;
  return {
    openRatePct: delivered > 0 ? round1((opens / delivered) * 100) : 0,
    ctorPct: opens > 0 ? round1((clicks / opens) * 100) : 0,
  };
}`,
      hint: 'CTOR divides `clicks` by `opens`, NOT `delivered`!',
      tests: [
        {
          description: 'Computes 40% Open Rate and 25% CTOR',
          testCase:
            '(() => { const r = analyzeEmailCampaign({ delivered: 1000, opens: 400, clicks: 100 }); return r.openRatePct === 40 && r.ctorPct === 25; })()',
        },
        {
          description: 'Handles zero opens cleanly',
          testCase:
            '(() => { const r = analyzeEmailCampaign({ delivered: 500, opens: 0, clicks: 0 }); return r.openRatePct === 0 && r.ctorPct === 0; })()',
        },
      ],
    },
    keyTakeaways: [
      'Subject lines earn opens; relevant inside content earns Click-to-Open Rate (CTOR).',
      'Segment learners by progress state so paid reminders never annoy active Plus members.',
    ],
    quiz: {
      id: 'quiz_dm_3_2_2',
      question: 'If an email has a high 48% Open Rate but a tiny 2% CTOR, what needs fixing first?',
      options: [
        'The email body copy and CTA offer relevance',
        'The sender domain DNS alone',
        'Adding 50 unrelated links',
        'Sending twice as fast at 3am',
      ],
      correctIndex: 0,
      explanation: 'High opens show the subject line worked, while low CTOR means the email body/CTA failed to motivate clicks.',
    },
  },

  'conversion-rate-optimization': {
    id: 'les_dm_3_3_1',
    slug: 'conversion-rate-optimization',
    title: 'CRO: Removing Friction From Signup & Checkout Flows',
    summary:
      'Eliminating unnecessary fields and adding transparent ETB pricing clarity.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Doubling your traffic costs money every month. Doubling your checkout conversion rate from 2% to 4% doubles revenue from the EXACT same traffic for free! That superpower is Conversion Rate Optimization (CRO).",
    conceptSections: [
      {
        heading: 'Every Extra Form Field Costs Drop-Off',
        paragraphs: [
          'Ask only for fields strictly needed to complete checkout (e.g., Plan Selection + Telebirr Phone/Email). Move optional survey questions AFTER payment confirmation.',
        ],
        callout: {
          type: 'tip',
          title: 'Put Reassurance Right Inside the Form',
          content: 'Labels, clear ETB totals, and explicit `required` HTML validation prevent silent form frustration.',
        },
      },
      {
        heading: 'Match Input Types to Mobile Keyboards',
        paragraphs: [
          'Using `type="tel"` for Telebirr phone numbers triggers the numeric keypad instantly on phones—eliminating tiny-keyboard typos.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'frictionless-checkout.html',
      code: `<form class="checkout-card">
  <h2>Complete Your 499 ETB Plus Pass</h2>
  <label for="phone">Telebirr Mobile Number</label>
  <input id="phone" type="tel" required placeholder="09XXXXXXXX" />
  <button type="submit">Pay 499 ETB via Telebirr</button>
</form>`,
      explanation: 'Minimal 1-field checkout paired with clear price and proper `<label>` accessibility.',
    },
    tryIt: {
      prompt: 'Streamline the checkout form so it has a `<label for="phone">`, `<input id="phone" type="tel" required>`, and clear ETB CTA.',
      hint: 'Ensure `type="tel"` and `required` are set on `#phone` and wrap in `<form class="cro-checkout">`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Optimize a Frictionless Telebirr Checkout Form',
      instructions:
        'Inside `<form class="cro-checkout">`, include a `<label for="phone">` paired with `<input id="phone" type="tel" required />`, an `.order-summary` showing `499 ETB`, and a submit `<button>` mentioning Telebirr.',
      starterCode: `<form class="cro-checkout">
  <h2>PupuPy Plus Express Checkout</h2>
  <div class="order-summary">1 Month Pass · 499 ETB</div>
  <!-- Add accessible phone label + required tel input + submit button -->
</form>`,
      solutionCode: `<form class="cro-checkout">
  <h2>PupuPy Plus Express Checkout</h2>
  <div class="order-summary">1 Month Pass · 499 ETB</div>
  <label for="phone">Telebirr Mobile Number</label>
  <input id="phone" type="tel" required placeholder="0911000000" />
  <button type="submit">Confirm 499 ETB with Telebirr</button>
</form>`,
      hint: 'Add `<label for="phone">...</label>`, `<input id="phone" type="tel" required />`, and `<button type="submit">...Telebirr...</button>`.',
      tests: [
        {
          description: 'Pairs label[for="phone"] with input#phone',
          testCase:
            "!!doc.querySelector('.cro-checkout label[for=\"phone\"]') && !!doc.querySelector('.cro-checkout input#phone')",
        },
        {
          description: 'Input uses mobile-friendly type="tel" and required',
          testCase:
            "(() => { const inp = doc.querySelector('input#phone'); return !!inp && inp.type === 'tel' && inp.required; })()",
        },
        {
          description: 'Submit button clearly names Telebirr',
          testCase:
            "(() => { const b = doc.querySelector('.cro-checkout button[type=\"submit\"]'); return !!b && /telebirr/i.test(b.textContent); })()",
        },
      ],
    },
    keyTakeaways: [
      'Cutting unnecessary form fields raises completion rate immediately.',
      'Reiterate total ETB price and payment method right inside the checkout button.',
    ],
    quiz: {
      id: 'quiz_dm_3_3_1',
      question: 'Which change most reliably improves mobile checkout Conversion Rate (CRO)?',
      options: [
        'Adding 8 optional demographic fields before payment',
        'Removing unnecessary fields and displaying clear ETB total on the submit button',
        'Hiding the total price until after submission',
        'Using tiny 8px font sizes',
      ],
      correctIndex: 1,
      explanation: 'Reducing cognitive load and input friction directly increases completed checkouts.',
    },
  },

  'utm-and-funnel-builder-lab': {
    id: 'les_dm_3_3_2',
    slug: 'utm-and-funnel-builder-lab',
    title: 'Lab: Campaign UTM Generator & Validator',
    summary:
      'Build a clean normalized UTM URL generator preventing casing typos and spaces.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "One team writes `utm_source=Telegram`, another writes `utm_source=tg`, and a third puts spaces in the campaign name. Clean marketing teams enforce a single automated link builder!",
    conceptSections: [
      {
        heading: 'Enforcing Campaign Governance in Code',
        paragraphs: [
          'Combine allowed channel validation (`["telegram", "tiktok", "email", "google"]`) with automatic URL encoding so every campaign link works seamlessly across analytics dashboards.',
        ],
      },
      {
        heading: 'Failing Loudly on Invalid Tags',
        paragraphs: [
          'Throwing a clear error whenever someone types `"twiter"` instead of an approved source catches broken campaign URLs before ad money goes out the door.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'campaignValidator.js',
      code: `const ALLOWED = new Set(["telegram", "tiktok", "email", "google"]);`,
      explanation: 'Rejects typo sources before broken campaign links reach ads or emails.',
    },
    tryIt: {
      prompt: 'Implement `createCampaignLink(url, source, medium, campaign)` validating allowed sources and building a clean UTM URL.',
      hint: 'Throw an `Error("Unsupported utm_source")` when normalized source is not in `["telegram", "tiktok", "email", "google"]`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'Governed Multi-Channel UTM Builder',
      instructions:
        'Write `createCampaignLink(url, source, medium, campaign)`. Normalize all tags to lowercase snake_case. If `source` is not one of `telegram`, `tiktok`, `email`, `google`, throw an Error. Otherwise return the formatted URL string.',
      starterCode: `function createCampaignLink(url, source, medium, campaign) {
  const allowedSources = ["telegram", "tiktok", "email", "google"];
  // Validate source and return normalized UTM URL
}`,
      solutionCode: `function createCampaignLink(url, source, medium, campaign) {
  const allowedSources = ["telegram", "tiktok", "email", "google"];
  const norm = (v) => v.trim().toLowerCase().replace(/\\s+/g, "_");
  const cleanSource = norm(source);
  if (!allowedSources.includes(cleanSource)) {
    throw new Error("Unsupported utm_source: " + source);
  }
  const parsed = new URL(url);
  parsed.searchParams.set("utm_source", cleanSource);
  parsed.searchParams.set("utm_medium", norm(medium));
  parsed.searchParams.set("utm_campaign", norm(campaign));
  return parsed.toString();
}`,
      hint: 'Check `allowedSources.includes(cleanSource)` and throw an Error if invalid.',
      tests: [
        {
          description: 'Generates clean URL for allowed TikTok source',
          testCase:
            'createCampaignLink("https://pupupy.app/school", "TikTok", "Paid Video", "Plus Promo") === "https://pupupy.app/school?utm_source=tiktok&utm_medium=paid_video&utm_campaign=plus_promo"',
        },
        {
          description: 'Rejects typo source with an Error',
          testCase:
            '(() => { try { createCampaignLink("https://pupupy.app", "twiter", "social", "test"); return false; } catch { return true; } })()',
        },
      ],
    },
    keyTakeaways: [
      'Enforced source whitelists stop messy fragmented reports.',
      'Advanced growth marketers combine creative hooks with clean data hygiene.',
    ],
    quiz: {
      id: 'quiz_dm_3_3_2',
      question: 'Why enforce an allowed list of `utm_source` values in a marketing link generator?',
      options: [
        'To prevent typos like "tg" vs "Telegram" from fragmenting campaign analytics',
        'To block all mobile visitors',
        'To turn off browser caching',
        'To shorten HTML tags',
      ],
      correctIndex: 0,
      explanation: 'Strict naming governance keeps attribution dashboards unified and reliable.',
    },
  },

  // ============================================================================
  // LEVEL 4: MASTER CLASS (GROWTH ANALYTICS, ATTRIBUTION & CAPSTONE)
  // ============================================================================
  'ctr-cpc-cpa-and-roas': {
    id: 'les_dm_4_1_1',
    slug: 'ctr-cpc-cpa-and-roas',
    title: 'Ad Math Mastery: CTR, CPC, CPA & ROAS in ETB',
    summary: 'Separating vanity clicks from profitable return on ad spend.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "A campaign got 10,000 likes and 500 clicks—awesome, right? Not if it spent 8,000 ETB and generated only 2,499 ETB in revenue! Master Class growth marketers evaluate every campaign by CPA and ROAS.",
    conceptSections: [
      {
        heading: 'The 4 Essential Ad Formulas',
        paragraphs: [
          'CTR (%) = `(clicks / impressions) * 100`. CPC (ETB) = `spend / clicks`. CPA (Cost Per Acquisition, ETB) = `spend / conversions`. ROAS (Return on Ad Spend) = `revenue / spend`.',
        ],
        callout: {
          type: 'tip',
          title: 'ROAS Rule of Thumb',
          content: 'A ROAS of `1.0` merely breaks even on ad spend before costs. Aim for `3.0+` or pair lower ROAS with strong retention!',
        },
      },
      {
        heading: 'Diagnosing Funnel Bottlenecks With Metrics',
        paragraphs: [
          'Low CTR points to weak ad creative or poor targeting; healthy CTR paired with high CPA points to landing-page or checkout friction.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'ad_metrics.py',
      code: `spend = 5000
revenue = 15000
roas = round(revenue / spend, 2)
print(f"ROAS: {roas}x")`,
      explanation: '15,000 ETB earned on 5,000 ETB spent yields a strong 3.0x ROAS.',
    },
    tryIt: {
      prompt: 'Write Python `calc_ad_metrics(impressions, clicks, spend_etb, conversions, revenue_etb)` returning rounded metrics.',
      hint: 'Return dict keys `ctr_pct`, `cpc_etb`, `cpa_etb`, `roas` rounded to 2 decimals.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Compute Core Paid Ad Metrics in Python',
      instructions:
        'Write `def calc_ad_metrics(impressions, clicks, spend_etb, conversions, revenue_etb) -> dict:` returning `ctr_pct`, `cpc_etb`, `cpa_etb`, and `roas` (each rounded with `round(..., 2)`, returning `0.0` if a divisor is `0`).',
      starterCode: `def calc_ad_metrics(impressions, clicks, spend_etb, conversions, revenue_etb) -> dict:
    # Return {"ctr_pct": ..., "cpc_etb": ..., "cpa_etb": ..., "roas": ...}
    pass`,
      solutionCode: `def calc_ad_metrics(impressions, clicks, spend_etb, conversions, revenue_etb) -> dict:
    ctr = round((clicks / impressions) * 100, 2) if impressions > 0 else 0.0
    cpc = round(spend_etb / clicks, 2) if clicks > 0 else 0.0
    cpa = round(spend_etb / conversions, 2) if conversions > 0 else 0.0
    roas = round(revenue_etb / spend_etb, 2) if spend_etb > 0 else 0.0
    return {
        "ctr_pct": ctr,
        "cpc_etb": cpc,
        "cpa_etb": cpa,
        "roas": roas,
    }`,
      hint: 'Divide safely using conditional expressions (`if ... > 0 else 0.0`) and `round(..., 2)`.',
      tests: [
        {
          description: 'Calculates CTR, CPC, CPA, and ROAS accurately',
          testCase:
            'assert calc_ad_metrics(10000, 250, 5000, 10, 20000) == {"ctr_pct": 2.5, "cpc_etb": 20.0, "cpa_etb": 500.0, "roas": 4.0}',
        },
        {
          description: 'Handles zero conversions without ZeroDivisionError',
          testCase:
            'assert calc_ad_metrics(1000, 50, 1000, 0, 0) == {"ctr_pct": 5.0, "cpc_etb": 20.0, "cpa_etb": 0.0, "roas": 0.0}',
        },
      ],
    },
    keyTakeaways: [
      'Clicks measure curiosity (CTR); CPA and ROAS measure business profitability.',
      'Always track revenue in ETB against ad spend to evaluate true channel efficiency.',
    ],
    quiz: {
      id: 'quiz_dm_4_1_1',
      question: 'If you spend 4,000 ETB on ads and generate 12,000 ETB in PupuPy Plus sales, what is your ROAS?',
      options: ['0.33x', '3.0x', '4.0x', '8,000x'],
      correctIndex: 1,
      explanation: 'ROAS = Revenue / Ad Spend = 12,000 / 4,000 = 3.0x.',
    },
  },

  'cac-ltv-and-payback': {
    id: 'les_dm_4_1_2',
    slug: 'cac-ltv-and-payback',
    title: 'Unit Economics: LTV, CAC Ratio & Payback Period',
    summary:
      'Knowing how much you can profitably spend in ETB to acquire each Plus learner.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Can a school profitably pay 600 ETB in ads to acquire a subscriber paying 499 ETB/month? YES—if the average learner renews for 4+ months! Understanding LTV vs CAC tells you when to accelerate growth safely.",
    conceptSections: [
      {
        heading: 'LTV:CAC Ratio & Payback Months',
        paragraphs: [
          'Customer Lifetime Value (`LTV`) = `monthly_price * avg_months * gross_margin`. Healthy SaaS/EdTech businesses aim for `LTV / CAC >= 3.0` and Payback (`CAC / (monthly_price * gross_margin)`) under 6 months.',
        ],
        callout: {
          type: 'warning',
          title: 'Never Ignore Gross Margin',
          content: 'Compute LTV on net profit after payment/hosting fees, not raw top-line revenue alone.',
        },
      },
      {
        heading: 'Why Payback Speed Matters',
        paragraphs: [
          'Shorter CAC payback returns spent ETB cash quickly so you can reinvest profits into the next month of campaigns without running out of working capital.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'unit_economics.py',
      code: `ltv = 499 * 6 * 0.85
cac = 700
print("LTV:CAC =", round(ltv / cac, 2))`,
      explanation: 'Evaluates net lifetime margin relative to customer acquisition cost.',
    },
    tryIt: {
      prompt: 'Write `evaluate_unit_economics(monthly_etb, avg_months, gross_margin, cac_etb)` returning `ltv`, `ltv_cac_ratio`, and `healthy` (`ratio >= 3.0`).',
      hint: 'Multiply `monthly_etb * avg_months * gross_margin` for `ltv`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Model SaaS/EdTech Unit Economics in Python',
      instructions:
        'Write `def evaluate_unit_economics(monthly_etb, avg_months, gross_margin, cac_etb) -> dict:` returning `{"ltv": float, "ltv_cac_ratio": float, "healthy": bool}` where `healthy` is `True` when `ltv_cac_ratio >= 3.0`. Round floats to 2 decimal places.',
      starterCode: `def evaluate_unit_economics(monthly_etb, avg_months, gross_margin, cac_etb) -> dict:
    # Compute ltv, ltv_cac_ratio, and healthy (>= 3.0)
    pass`,
      solutionCode: `def evaluate_unit_economics(monthly_etb, avg_months, gross_margin, cac_etb) -> dict:
    ltv = round(monthly_etb * avg_months * gross_margin, 2)
    ratio = round(ltv / cac_etb, 2) if cac_etb > 0 else 0.0
    return {
        "ltv": ltv,
        "ltv_cac_ratio": ratio,
        "healthy": ratio >= 3.0,
    }`,
      hint: 'Round both `ltv` and `ltv_cac_ratio` to 2 decimal places.',
      tests: [
        {
          description: 'Flags 3.0+ LTV:CAC ratio as healthy',
          testCase:
            'res = evaluate_unit_economics(500, 6, 0.8, 600); assert res == {"ltv": 2400.0, "ltv_cac_ratio": 4.0, "healthy": True}',
        },
        {
          description: 'Flags < 3.0 ratio as unhealthy',
          testCase:
            'res = evaluate_unit_economics(500, 2, 0.8, 600); assert res["healthy"] is False and res["ltv_cac_ratio"] == 1.33',
        },
      ],
    },
    keyTakeaways: [
      'Target an LTV:CAC ratio of 3:1 or higher for sustainable growth.',
      'Increasing retention months raises LTV without paying a single extra Birr for ads.',
    ],
    quiz: {
      id: 'quiz_dm_4_1_2',
      question: 'Which benchmark generally signals healthy unit economics for an online subscription business?',
      options: ['LTV:CAC >= 3:1', 'LTV:CAC = 0.5:1', 'CAC higher than LTV', 'Zero gross margin'],
      correctIndex: 0,
      explanation: 'At 3:1 or higher, customer lifetime margin comfortably repays acquisition and operating costs.',
    },
  },

  'ab-testing-and-conversion-lift': {
    id: 'les_dm_4_2_1',
    slug: 'ab-testing-and-conversion-lift',
    title: 'A/B Testing Hypotheses & Conversion Lift Math',
    summary:
      'Testing one variable at a time and computing percentage lift without premature calls.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "You changed the headline, the button color, AND the price on the same day—and signups rose 12%! Wait… which change actually caused the win? Disciplined A/B testing isolates one hypothesis at a time.",
    conceptSections: [
      {
        heading: 'Designing Clean Experiments',
        paragraphs: [
          'Split visitors randomly: Variant A (Control) sees the original page; Variant B (Challenger) tests ONE clear change. Relative Lift (%) = `((rateB - rateA) / rateA) * 100`.',
        ],
        callout: {
          type: 'warning',
          title: 'Beware Tiny Sample Sizes!',
          content: 'Seeing 2 conversions out of 5 visitors is statistical noise, not proof. Wait until minimum sample size (e.g., >= 100 visitors per variant) before shipping a winner.',
        },
      },
      {
        heading: 'Logging Failed Hypotheses Builds Team Intelligence',
        paragraphs: [
          'Even losing variants teach valuable lessons about buyer objections when only one variable changed at a time.',
        ],
      },
    ],
    example: {
      language: 'javascript',
      filename: 'abLift.js',
      code: `const rateA = 20 / 500; // 4.0%
const rateB = 26 / 500; // 5.2%
const liftPct = ((rateB - rateA) / rateA) * 100; // +30% relative lift`,
      explanation: 'Computes true relative improvement between challenger and control conversion rates.',
    },
    tryIt: {
      prompt: 'Implement `evaluateAbTest(control, variant)` calculating conversion rates, relative lift, and `hasMinSample`.',
      hint: 'Require `control.visitors >= 100 && variant.visitors >= 100` for `hasMinSample`.',
    },
    exercise: {
      language: 'JAVASCRIPT',
      title: 'A/B Experiment Lift & Sample Guard',
      instructions:
        'Write `evaluateAbTest(control, variant)` where each object has `{ visitors, conversions }`. Return `{ controlRatePct, variantRatePct, relativeLiftPct, hasMinSample }` rounded to 1 decimal place (`hasMinSample` true when both have `>= 100` visitors).',
      starterCode: `function evaluateAbTest(control, variant) {
  // Return { controlRatePct, variantRatePct, relativeLiftPct, hasMinSample }
}`,
      solutionCode: `function evaluateAbTest(control, variant) {
  const r1 = (n) => Math.round(n * 10) / 10;
  const rateA = control.visitors > 0 ? control.conversions / control.visitors : 0;
  const rateB = variant.visitors > 0 ? variant.conversions / variant.visitors : 0;
  const lift = rateA > 0 ? ((rateB - rateA) / rateA) * 100 : 0;
  return {
    controlRatePct: r1(rateA * 100),
    variantRatePct: r1(rateB * 100),
    relativeLiftPct: r1(lift),
    hasMinSample: control.visitors >= 100 && variant.visitors >= 100,
  };
}`,
      hint: 'Relative lift compares `(rateB - rateA) / rateA * 100`.',
      tests: [
        {
          description: 'Computes +25% relative lift cleanly with valid sample',
          testCase:
            '(() => { const res = evaluateAbTest({ visitors: 500, conversions: 20 }, { visitors: 500, conversions: 25 }); return res.controlRatePct === 4 && res.variantRatePct === 5 && res.relativeLiftPct === 25 && res.hasMinSample === true; })()',
        },
        {
          description: 'Flags under-sampled experiment',
          testCase:
            'evaluateAbTest({ visitors: 25, conversions: 2 }, { visitors: 25, conversions: 4 }).hasMinSample === false',
        },
      ],
    },
    keyTakeaways: [
      'Isolate one hypothesis per A/B test so learnings remain crystal clear.',
      'Never declare an A/B winner on tiny sample noise.',
    ],
    quiz: {
      id: 'quiz_dm_4_2_1',
      question: 'Why test only one primary variable per A/B experiment?',
      options: [
        'Browsers crash on two changes',
        'So you know with confidence which change actually caused the conversion difference',
        'Because CSS only allows one class',
        'To lower ad quality scores',
      ],
      correctIndex: 1,
      explanation: 'Changing multiple elements simultaneously makes it impossible to isolate what drove lift or drop.',
    },
  },

  'marketing-attribution-models': {
    id: 'les_dm_4_2_2',
    slug: 'marketing-attribution-models',
    title: 'First-Touch, Last-Touch & Linear Attribution',
    summary:
      'How attributing 100% to the final click undervalues awareness content.',
    estimatedMinutes: 9,
    xpReward: 45,
    hook: "A student discovers PupuPy via a TikTok clip (Day 1), reads an SEO guide (Day 4), clicks a Telegram promo (Day 7), and buys! Last-Touch attribution gives Telegram 100% credit—tricking you into cutting TikTok & SEO!",
    conceptSections: [
      {
        heading: 'Comparing Attribution Models',
        paragraphs: [
          'Last-Touch credits only the final channel before purchase. First-Touch credits only discovery. Linear Multi-Touch splits revenue credit equally across every touchpoint (`revenue / len(touchpoints)`), honoring the whole journey!',
        ],
      },
      {
        heading: 'Pairing Attribution With Incrementality',
        paragraphs: [
          'Even linear models rely on recorded clicks—pair attribution dashboards with geographic or pause tests when scaling major budgets.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'attribution.py',
      code: `journey = ["tiktok", "seo", "telegram"]
share = 2499 / len(journey) # 833.0 ETB each`,
      explanation: 'Equal fractional attribution reveals how discovery and nurture channels work together.',
    },
    tryIt: {
      prompt: 'Implement `linear_attribution(journeys)` aggregating total ETB credit per channel.',
      hint: 'For each `{"touchpoints": [...], "revenue_etb": ...}`, divide revenue evenly across touchpoints.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Implement Linear Multi-Touch Attribution in Python',
      instructions:
        'Write `def linear_attribution(journeys: list[dict]) -> dict:` where each item has `{"touchpoints": list[str], "revenue_etb": float}`. Split each conversion’s `revenue_etb` equally across its `touchpoints`, summing rounded (2 decimals) credit per channel.',
      starterCode: `def linear_attribution(journeys: list[dict]) -> dict:
    # Return {channel_name: total_attributed_etb}
    pass`,
      solutionCode: `def linear_attribution(journeys: list[dict]) -> dict:
    totals = {}
    for j in journeys:
        touches = j.get("touchpoints") or []
        if not touches:
            continue
        credit = j["revenue_etb"] / len(touches)
        for ch in touches:
            totals[ch] = totals.get(ch, 0.0) + credit
    return {k: round(v, 2) for k, v in totals.items()}`,
      hint: 'Accumulate `j["revenue_etb"] / len(touches)` into a dictionary keyed by channel, then round each value.',
      tests: [
        {
          description: 'Splits revenue equally across touchpoints and sums duplicates',
          testCase:
            'res = linear_attribution([{"touchpoints": ["tiktok", "seo"], "revenue_etb": 1000}, {"touchpoints": ["seo", "email"], "revenue_etb": 500}]); assert res == {"tiktok": 500.0, "seo": 750.0, "email": 250.0}',
        },
        {
          description: 'Safely skips empty touchpoint journeys',
          testCase:
            'assert linear_attribution([{"touchpoints": [], "revenue_etb": 500}]) == {}',
        },
      ],
    },
    keyTakeaways: [
      'Last-Touch attribution systematically undervalues TOFU discovery channels.',
      'Linear multi-touch attribution distributes conversion credit across the real customer journey.',
    ],
    quiz: {
      id: 'quiz_dm_4_2_2',
      question: 'Why can relying solely on Last-Touch attribution distort your marketing budget?',
      options: [
        'It undervalues discovery channels (like SEO or TikTok) that introduced buyers first',
        'It divides revenue evenly across all steps',
        'It overcounts email unsubscribes',
        'It doubles checkout fees',
      ],
      correctIndex: 0,
      explanation: 'Last-Touch gives zero credit to awareness channels that started the buyer journey.',
    },
  },

  'cohort-retention-and-churn': {
    id: 'les_dm_4_3_1',
    slug: 'cohort-retention-and-churn',
    title: 'Cohort Retention Curves & Churn Diagnostics',
    summary:
      'Why leaky retention kills paid growth and how to spot drop-off weeks early.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Acquiring 1,000 new learners means nothing if 900 quit before Week 2! Cohort retention curves track what percentage of each signup batch stays active over time.",
    conceptSections: [
      {
        heading: 'Retention Rate & Monthly Churn',
        paragraphs: [
          'Cohort Retention (%) = `(active_in_period / initial_cohort_size) * 100`. Monthly Churn Rate (%) = `(lost_subscribers / starting_subscribers) * 100`. Flattening that retention curve early compounds every marketing dollar!',
        ],
      },
      {
        heading: 'Fixing Week-1 Activation Before Scaling Ads',
        paragraphs: [
          'If Week-1 drop-off is steep, improve first-lesson onboarding and quick wins before pouring more ETB into top-of-funnel ads.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'cohort_curve.py',
      code: `cohort = [200, 120, 90, 84]
rates = [round((n / cohort[0]) * 100, 1) for n in cohort] # [100.0, 60.0, 45.0, 42.0]`,
      explanation: 'Converts raw active user counts into comparable percentage curves.',
    },
    tryIt: {
      prompt: 'Write Python `cohort_retention_curve(counts)` converting raw periodic active counts into rounded retention percentages.',
      hint: 'Use `counts[0]` as the baseline `100.0%`; return `[]` if empty or `counts[0] <= 0`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Compute Cohort Retention Curve Percentages',
      instructions:
        'Implement `def cohort_retention_curve(counts: list[int]) -> list[float]:` converting active counts per period (`[week0, week1, week2, ...]`) into retention percentages rounded to 1 decimal place relative to `counts[0]`. Return `[]` if empty or `counts[0] <= 0`.',
      starterCode: `def cohort_retention_curve(counts: list[int]) -> list[float]:
    # Return percentage retention curve relative to counts[0]
    pass`,
      solutionCode: `def cohort_retention_curve(counts: list[int]) -> list[float]:
    if not counts or counts[0] <= 0:
        return []
    base = counts[0]
    return [round((c / base) * 100, 1) for c in counts]`,
      hint: 'Divide each count by `counts[0]` * 100 and round to 1 decimal.',
      tests: [
        {
          description: 'Computes clean percentage curve',
          testCase:
            'assert cohort_retention_curve([200, 110, 80, 74]) == [100.0, 55.0, 40.0, 37.0]',
        },
        {
          description: 'Handles empty list safely',
          testCase: 'assert cohort_retention_curve([]) == []',
        },
      ],
    },
    keyTakeaways: [
      'Retention determines whether LTV justifies Paid Customer Acquisition Cost.',
      'Percentage cohort curves let you compare small early batches fairly against big launch batches.',
    ],
    quiz: {
      id: 'quiz_dm_4_3_1',
      question: 'If 250 learners start in January and 100 remain active in February, what is Week/Month-1 retention?',
      options: ['25%', '40%', '60%', '150%'],
      correctIndex: 1,
      explanation: 'Retention = 100 / 250 = 40%.',
    },
  },

  'dm-capstone-campaign-roi': {
    id: 'les_dm_4_3_2',
    slug: 'dm-capstone-campaign-roi',
    title: 'Capstone: Multi-Channel Launch ROI & Budget Allocator',
    summary:
      'Parse campaign telemetry JSON, compute ROAS/CPA in ETB, and rank top growth channels.',
    estimatedMinutes: 12,
    xpReward: 60,
    hook: "Graduation time! As PupuPy's Lead Growth Engineer, parse raw multi-channel campaign telemetry in JSON, compute total spend, total revenue, overall ROAS, identify the top ROI channel, and flag unprofitable campaigns for review!",
    conceptSections: [
      {
        heading: 'Executive Campaign Summary Spec',
        paragraphs: [
          'Input JSON is a list of campaign dicts: `{"channel": "telegram", "spend_etb": 3000, "revenue_etb": 12000, "conversions": 15}`. Compute each campaign’s ROAS (`revenue_etb / spend_etb`) and aggregate totals cleanly.',
        ],
        callout: {
          type: 'note',
          title: 'Full-Stack Growth Mastery',
          content: 'Passing this capstone proves you can bridge HTML/SEO, JS instrumentation, marketing strategy, and Python unit economics!',
        },
      },
      {
        heading: 'Reallocating Underperforming Spend Safely',
        paragraphs: [
          'Automatically flagging campaigns below a 1.5x ROAS floor keeps teams focused on trimming waste and scaling proven growth engines.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'roi_allocator.py',
      code: `import json
rows = json.loads(raw_json)
best = max(rows, key=lambda r: r["revenue_etb"] / r["spend_etb"])`,
      explanation: 'Ranks campaigns directly by efficiency ratio (`ROAS`) regardless of budget size.',
    },
    tryIt: {
      prompt: 'Complete `evaluate_marketing_campaigns(raw_json)` returning the executive ETB ROI summary.',
      hint: 'Handle empty arrays cleanly (`top_channel: None`, totals `0`, `overall_roas: 0.0`, `underperforming: []`).',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Digital Marketing Master Class Capstone Pipeline',
      instructions:
        'Write `def evaluate_marketing_campaigns(raw_json: str) -> dict:` parsing JSON list of `{"channel": str, "spend_etb": float, "revenue_etb": float, "conversions": int}`. Return `{"total_spend_etb": float, "total_revenue_etb": float, "overall_roas": float, "top_channel": str|None, "underperforming": list[str]}` where `underperforming` lists channels with `ROAS < 1.5` (sorted alphabetically) and `top_channel` is highest ROAS.',
      starterCode: `import json

def evaluate_marketing_campaigns(raw_json: str) -> dict:
    # Parse raw_json and return executive summary dict
    pass`,
      solutionCode: `import json

def evaluate_marketing_campaigns(raw_json: str) -> dict:
    campaigns = json.loads(raw_json)
    if not campaigns:
        return {
            "total_spend_etb": 0.0,
            "total_revenue_etb": 0.0,
            "overall_roas": 0.0,
            "top_channel": None,
            "underperforming": [],
        }

    total_spend = round(sum(c["spend_etb"] for c in campaigns), 2)
    total_rev = round(sum(c["revenue_etb"] for c in campaigns), 2)
    overall_roas = round(total_rev / total_spend, 2) if total_spend > 0 else 0.0

    def roas(c):
        return (c["revenue_etb"] / c["spend_etb"]) if c["spend_etb"] > 0 else 0.0

    best = max(campaigns, key=lambda c: (roas(c), c["revenue_etb"]))
    weak = sorted(c["channel"] for c in campaigns if roas(c) < 1.5)

    return {
        "total_spend_etb": float(total_spend),
        "total_revenue_etb": float(total_rev),
        "overall_roas": overall_roas,
        "top_channel": best["channel"],
        "underperforming": weak,
    }`,
      hint: 'Compute `roas(c) = c["revenue_etb"] / c["spend_etb"]` to pick `top_channel` and collect channels with `roas < 1.5`.',
      tests: [
        {
          description: 'Ranks top ROAS channel and flags underperforming < 1.5x campaigns',
          testCase:
            'payload = \'[{"channel": "telegram", "spend_etb": 2000, "revenue_etb": 8000, "conversions": 10}, {"channel": "tiktok", "spend_etb": 3000, "revenue_etb": 3600, "conversions": 4}, {"channel": "display", "spend_etb": 1000, "revenue_etb": 900, "conversions": 1}]\'\nres = evaluate_marketing_campaigns(payload)\nassert res == {"total_spend_etb": 6000.0, "total_revenue_etb": 12500.0, "overall_roas": 2.08, "top_channel": "telegram", "underperforming": ["display", "tiktok"]}',
        },
        {
          description: 'Handles empty campaign array gracefully',
          testCase:
            'assert evaluate_marketing_campaigns("[]") == {"total_spend_etb": 0.0, "total_revenue_etb": 0.0, "overall_roas": 0.0, "top_channel": None, "underperforming": []}',
        },
      ],
    },
    keyTakeaways: [
      'Reallocate budget out of sub-1.5x channels into proven high-ROAS drivers.',
      'Combining marketing intuition with code-driven analytics gives you an unbeatable edge.',
    ],
    quiz: {
      id: 'quiz_dm_4_3_2',
      question: 'Channel A spent 2,000 ETB to earn 8,000 ETB (4.0x ROAS). Channel B spent 10,000 ETB to earn 11,000 ETB (1.1x ROAS). Which should receive extra growth budget first?',
      options: [
        'Channel B because raw revenue is larger',
        'Channel A because its capital efficiency (ROAS) is 4.0x vs 1.1x',
        'Pause both channels',
        'Double Channel B spend immediately',
      ],
      correctIndex: 1,
      explanation: 'Capital should scale into the highest-efficiency channels before expanding borderline 1.1x spend.',
    },
  },
};
