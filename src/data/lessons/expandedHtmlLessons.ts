import { LessonContentItem } from '../../types/lesson';

export const EXPANDED_HTML_LESSONS: Record<string, LessonContentItem> = {
  'html-profile-card-activity': {
    id: 'les_html_1_4_1',
    slug: 'html-profile-card-activity',
    title: 'Activity: Semantic Student Bio Card',
    summary: 'Combine headings, paragraphs, an unordered skill list, and a profile link into one clean HTML card.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Every developer portfolio starts with a clear bio card. Let's combine everything from HTML Beginner into one crisp semantic profile component!",
    conceptSections: [
      {
        heading: 'Combining Structural Tags Cleanly',
        paragraphs: [
          'Good HTML groups related details logically: a primary <h2> name, a short <p> bio sentence, a <ul> list of 3 skills, and an <a> portfolio link.',
          'Avoid wrapping plain labels in empty <div> tags when semantic text tags convey exact meaning automatically.',
        ],
        callout: {
          type: 'tip',
          title: 'Clean List Discipline',
          content: 'Always wrap <li> items directly inside <ul> or <ol>—never leave bare <li> elements floating outside a list container.',
        },
      },
      {
        heading: 'Meaningful Link Labels',
        paragraphs: [
          'Avoid vague link copy like "Click here". Write descriptive anchor text such as "View GitHub Projects" so learners and screen readers know the destination immediately.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'bio-card.html',
      code: `<section class="bio-card">
  <h2>Mekdes Alemu</h2>
  <p>Frontend learner exploring HTML5 and Python automation in Addis Ababa.</p>
  <ul>
    <li>HTML5 Semantics</li>
    <li>CSS3 Layouts</li>
    <li>Python Basics</li>
  </ul>
  <a href="https://pupupy.dev">View Portfolio</a>
</section>`,
      explanation: 'Combines heading, bio paragraph, unordered list of 3 skills, and a clear link.',
    },
    tryIt: {
      prompt: 'Complete the student bio card so it includes an <h2> name, a <p> bio, a <ul> with 3 <li> skills, and an <a> link.',
      hint: 'Add a third <li> item inside <ul> and add <a href="https://pupupy.dev">View Projects</a>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build a Semantic Student Bio Card',
      instructions: 'Ensure your card contains an <h2> name, a <p> bio, a <ul> with at least 3 <li> items, and an <a> tag with a valid href.',
      starterCode: `<section class="bio-card">
  <h2>Dawit Bekele</h2>
  <p>Building my first web projects at PupuPy.</p>
  <ul>
    <li>HTML5 Tags</li>
    <li>Semantic Headings</li>
  </ul>
  <!-- Add a 3rd skill and portfolio <a> link -->
</section>`,
      solutionCode: `<section class="bio-card">
  <h2>Dawit Bekele</h2>
  <p>Building my first web projects at PupuPy.</p>
  <ul>
    <li>HTML5 Tags</li>
    <li>Semantic Headings</li>
    <li>Accessible Links</li>
  </ul>
  <a href="https://pupupy.dev">View My Projects</a>
</section>`,
      hint: 'Insert a third <li>...</li> inside <ul> and add <a href="https://pupupy.dev">View My Projects</a> below </ul>.',
      tests: [
        { description: 'Includes an <h2> heading', testCase: "!!doc.querySelector('h2') && doc.querySelector('h2').textContent.trim().length > 2" },
        { description: 'Includes at least 3 <li> skills inside <ul>', testCase: "doc.querySelectorAll('ul > li').length >= 3" },
        { description: 'Includes an <a> link with href', testCase: "!!doc.querySelector('a[href]') && doc.querySelector('a[href]').textContent.trim().length > 2" },
      ],
    },
    keyTakeaways: [
      'Nest <li> items directly inside <ul> or <ol> containers.',
      'Pair a clear heading, summary paragraph, list, and descriptive anchor inside a focused <section>.',
      'Always write meaningful anchor link text instead of generic phrases.',
    ],
    quiz: {
      id: 'quiz_html_1_4_1',
      question: 'Which HTML pattern correctly represents a list of 3 learner skills?',
      options: [
        'Three <p> tags prefixed with hyphens',
        'A <ul> container holding three <li> child items',
        'Three <li> tags placed directly inside a <div>',
        'A <span> tag with commas between skills',
      ],
      correctIndex: 1,
      explanation: 'Unordered lists require <li> items nested directly inside a <ul> parent element.',
    },
  },

  'html-event-schedule-table-activity': {
    id: 'les_html_2_4_1',
    slug: 'html-event-schedule-table-activity',
    title: 'Activity: Coding Bootcamp Schedule Grid',
    summary: 'Build an accessible semantic schedule table using <caption>, <thead>, <tbody>, and column scope attributes.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "Schedules, timetables, and ETB pricing matrices rely on clean HTML tables. Let's build a workshop timetable that screen readers can navigate effortlessly!",
    conceptSections: [
      {
        heading: 'Giving Tables Context with <caption> & <thead>',
        paragraphs: [
          'Every data table should open with a <caption> describing its dataset, followed by a <thead> row of <th scope="col"> headings.',
          'Separating header rows in <thead> from data rows in <tbody> helps browsers freeze headers cleanly on print or scroll.',
        ],
        callout: {
          type: 'note',
          title: 'Use scope="col" on Column Headers',
          content: 'Adding scope="col" to each <th> inside <thead> explicitly links column headers to every cell below them.',
        },
      },
      {
        heading: 'Matching Cell Counts Across Rows',
        paragraphs: [
          'Keep the same number of columns across <thead> and every <tr> inside <tbody> so layout geometry never breaks.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'schedule.html',
      code: `<table>
  <caption>Weekend Coding Bootcamp</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Topic</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Saturday</td>
      <td>Semantic HTML</td>
    </tr>
  </tbody>
</table>`,
      explanation: 'Combines <caption>, <thead> with scope="col", and clean <tbody> rows.',
    },
    tryIt: {
      prompt: 'Complete the coding workshop schedule table with a <caption>, two <th scope="col"> headers, and at least two <tbody> rows.',
      hint: 'Add <caption>Weekly Study Plan</caption> and a second <tr> inside <tbody>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build an Accessible Workshop Schedule',
      instructions: 'Create a <table> with a <caption>, <thead> containing at least 2 <th scope="col"> cells, and <tbody> with at least 2 <tr> rows.',
      starterCode: `<table>
  <!-- Add <caption> and <thead> with scope="col" headers -->
  <tbody>
    <tr>
      <td>Monday</td>
      <td>HTML Landmarks</td>
    </tr>
  </tbody>
</table>`,
      solutionCode: `<table>
  <caption>Weekly Study Plan</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Workshop</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Monday</td>
      <td>HTML Landmarks</td>
    </tr>
    <tr>
      <td>Wednesday</td>
      <td>Accessible Tables</td>
    </tr>
  </tbody>
</table>`,
      hint: 'Add <caption>Weekly Study Plan</caption>, <thead><tr><th scope="col">Day</th><th scope="col">Workshop</th></tr></thead>, and one more <tr> in <tbody>.',
      tests: [
        { description: 'Includes a non-empty <caption>', testCase: "(doc.querySelector('table > caption')?.textContent?.trim().length || 0) > 3" },
        { description: 'Includes >= 2 <th scope="col"> inside <thead>', testCase: "doc.querySelectorAll('thead th[scope=\"col\"]').length >= 2" },
        { description: 'Includes >= 2 data rows inside <tbody>', testCase: "doc.querySelectorAll('tbody tr').length >= 2" },
      ],
    },
    keyTakeaways: [
      'Always summarize table data with a semantic <caption>.',
      'Use <th scope="col"> inside <thead> so screen readers announce column titles.',
      'Group data records inside <tbody> for clean structure.',
    ],
    quiz: {
      id: 'quiz_html_2_4_1',
      question: 'Which element provides the accessible title of an HTML data table?',
      options: ['<title>', '<caption>', '<summary>', '<legend>'],
      correctIndex: 1,
      explanation: '<caption> placed as the first child of <table> provides the semantic title for the table.',
    },
  },

  'html-checkout-form-activity': {
    id: 'les_html_3_4_1',
    slug: 'html-checkout-form-activity',
    title: 'Activity: Telebirr Registration & Validation Form',
    summary: 'Assemble an accessible Ethiopian checkout form using <fieldset>, <legend>, label-input pairs, and native required guards.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "A checkout form with broken labels or missing phone validation loses real learners at payment time. Let's build a resilient Ethiopian payment intake form!",
    conceptSections: [
      {
        heading: 'Grouping Inputs with <fieldset> and <legend>',
        paragraphs: [
          'Wrap logically related form controls inside <fieldset> with a leading <legend> so keyboard and screen reader users hear section context automatically.',
          'Always match each <label for="..."> exactly to its input id, and use type="tel" and type="email" for smart mobile keyboards.',
        ],
        callout: {
          type: 'tip',
          title: 'Zero-JS Required Guards',
          content: 'Adding the `required` attribute prevents blank form submission right in the browser before a single line of JavaScript runs.',
        },
      },
      {
        heading: 'Descriptive Submit Buttons',
        paragraphs: [
          'Use `<button type="submit">` with clear action copy like "Verify Receipt" instead of generic "Submit".',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'telebirr-form.html',
      code: `<form>
  <fieldset>
    <legend>Payer Details</legend>
    <label for="payer">Full Name</label>
    <input id="payer" type="text" required />
    <label for="phone">Phone</label>
    <input id="phone" type="tel" required />
  </fieldset>
  <button type="submit">Verify Receipt</button>
</form>`,
      explanation: 'Pairs labels cleanly with inputs inside a semantic <fieldset> with native validation.',
    },
    tryIt: {
      prompt: 'Complete the Telebirr form with a <fieldset><legend>, paired <label>/<input required> for email and phone, and a submit <button>.',
      hint: 'Ensure both inputs have matching <label for="..."> attributes and the `required` attribute.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build a Validated Checkout Form',
      instructions: 'Inside <form>, include a <fieldset> with <legend>, a required type="tel" input paired with a <label>, a required type="email" input paired with a <label>, and a submit <button>.',
      starterCode: `<form>
  <fieldset>
    <legend>Telebirr Payment Details</legend>
    <label for="phone">Phone Number</label>
    <input id="phone" type="tel" />
    <!-- Add email label + required email input + submit button -->
  </fieldset>
</form>`,
      solutionCode: `<form>
  <fieldset>
    <legend>Telebirr Payment Details</legend>
    <label for="phone">Phone Number</label>
    <input id="phone" type="tel" required />
    <label for="email">Email Address</label>
    <input id="email" type="email" required />
  </fieldset>
  <button type="submit">Confirm Payment</button>
</form>`,
      hint: 'Add `required` to #phone, add `<label for="email">Email</label><input id="email" type="email" required />`, and `<button type="submit">Confirm Payment</button>`.',
      tests: [
        { description: 'Includes <fieldset> with <legend>', testCase: "!!doc.querySelector('form fieldset > legend')" },
        { description: 'Includes required phone input with label', testCase: "!!doc.querySelector('input[type=\"tel\"][required]') && !!doc.querySelector('label[for=\"' + (doc.querySelector('input[type=\"tel\"]').id || '') + '\"]')" },
        { description: 'Includes required email input with label', testCase: "!!doc.querySelector('input[type=\"email\"][required]') && !!doc.querySelector('label[for=\"' + (doc.querySelector('input[type=\"email\"]').id || '') + '\"]')" },
        { description: 'Includes a submit button', testCase: "!!doc.querySelector('button[type=\"submit\"]')" },
      ],
    },
    keyTakeaways: [
      'Group related inputs inside <fieldset> with a clear <legend>.',
      'Always connect `<label for="x">` to `<input id="x">`.',
      'Use `type="tel"`, `type="email"`, and `required` for mobile keyboards and instant validation.',
    ],
    quiz: {
      id: 'quiz_html_3_4_1',
      question: 'Which attribute triggers a numeric/phone keypad on mobile devices?',
      options: ['type="string"', 'type="tel"', 'role="phone"', 'mode="call"'],
      correctIndex: 1,
      explanation: 'Using `type="tel"` signals browsers to show a telephone keypad on mobile screens.',
    },
  },

  'html-a11y-audit-activity': {
    id: 'les_html_4_4_1',
    slug: 'html-a11y-audit-activity',
    title: 'Activity: Screen Reader & ARIA Audit Rescue',
    summary: 'Audit and repair common accessibility traps: clickable divs, missing alt text, and unlabeled icon buttons.',
    estimatedMinutes: 11,
    xpReward: 45,
    hook: "Real engineering teams get accessibility audit tickets every week! Can you spot and repair 4 critical WCAG barriers in a single messy HTML snippet?",
    conceptSections: [
      {
        heading: 'Replacing Clickable <div> Traps',
        paragraphs: [
          'A `<div>` with an onclick attribute cannot be activated cleanly with Tab or Enter keys. Replace interactive clickable boxes with real `<button type="button">` elements.',
          'Icon-only buttons (such as close `X` or menu icons) MUST carry a descriptive `aria-label` so screen readers never announce an unnamed button.',
        ],
        callout: {
          type: 'warning',
          title: 'Never Skip alt on Informative Images',
          content: 'If an <img> conveys meaning, provide clear `alt` text. If it is purely decorative, set `alt=""` explicitly so screen readers skip reading its filename.',
        },
      },
      {
        heading: 'Wrapping Content in <main>',
        paragraphs: [
          'Every document should wrap its core content inside one semantic `<main>` landmark so keyboard users can jump straight past navigation headers.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'accessible-card.html',
      code: `<main>
  <h1>Course Preview</h1>
  <img src="/badge.png" alt="Python Foundation Badge" />
  <button type="button" aria-label="Close modal">×</button>
</main>`,
      explanation: 'Uses <main> landmark, meaningful image alt attribute, and an aria-labeled native button.',
    },
    tryIt: {
      prompt: 'Rescue the broken markup: wrap everything in <main>, give the <img> meaningful alt text, and replace the clickable <div> with a <button type="button" aria-label="Bookmark lesson">.',
      hint: 'Replace `<div class="btn">★</div>` with `<button type="button" aria-label="Bookmark lesson">★</button>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Fix 3 WCAG Accessibility Defects',
      instructions: 'Wrap the content inside <main>, add a non-empty alt attribute to <img>, and replace the clickable <div class="fake-btn"> with a real <button type="button" aria-label="...">.',
      starterCode: `<div>
  <h1>Accessibility Audit</h1>
  <img src="track.png" />
  <div class="fake-btn">★</div>
</div>`,
      solutionCode: `<main>
  <h1>Accessibility Audit</h1>
  <img src="track.png" alt="HTML Track Badge" />
  <button type="button" aria-label="Bookmark track">★</button>
</main>`,
      hint: 'Change the outer <div> to <main>, add alt="HTML Track Badge" on <img>, and use <button type="button" aria-label="Bookmark track">★</button>.',
      tests: [
        { description: 'Uses semantic <main> landmark', testCase: "!!doc.querySelector('main h1')" },
        { description: 'Image includes non-empty alt text', testCase: "(doc.querySelector('img')?.getAttribute('alt')?.trim().length || 0) > 2" },
        { description: 'Replaces fake div button with native button + aria-label', testCase: "!doc.querySelector('.fake-btn') && !!doc.querySelector('button[type=\"button\"][aria-label]')" },
      ],
    },
    keyTakeaways: [
      'Use <main> to mark the primary content region of every page.',
      'Never use clickable <div> elements when a native <button> belongs.',
      'Provide clear alt text for informative images and aria-label for icon-only buttons.',
    ],
    quiz: {
      id: 'quiz_html_4_4_1',
      question: 'Why does a native <button> always outperform a clickable <div> for accessibility?',
      options: [
        'Because <div> elements cannot be styled with CSS',
        'Because <button> gives built-in keyboard focus, Enter/Space activation, and button semantics',
        'Because browsers disallow click events on <div> elements',
        'Because <button> loads fonts faster',
      ],
      correctIndex: 1,
      explanation: 'Native buttons automatically participate in keyboard Tab navigation and announce their interactive role to assistive technologies.',
    },
  },

  'html-recipe-outline-activity': {
    id: 'les_html_1_4_2',
    slug: 'html-recipe-outline-activity',
    title: 'Activity: Ordered Ethiopian Buna Ceremony Guide',
    summary: 'Combine numbered workflow steps (<ol>), nested unordered notes (<ul>), bold emphasis, and a quote block.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Instructions only work when sequential steps stay separated from optional checklist notes! Let's structure an Ethiopian Buna ceremony guide cleanly using nested HTML lists.",
    conceptSections: [
      {
        heading: 'Nesting Sub-Lists Properly Inside <li>',
        paragraphs: [
          'When an ordered step contains sub-bullets, always place the nested `<ul>...</ul>` *inside* the parent `<li>...</li>`, never directly between two `<li>` siblings.',
          'Use `<strong>` to highlight action verbs or temperatures and `<blockquote>` for cultural proverbs or quotes.',
        ],
        callout: {
          type: 'warning',
          title: 'Never Nest <ul> Directly Inside <ol>',
          content: 'The only valid direct children inside `<ol>` or `<ul>` are `<li>` elements. Always wrap nested sub-lists inside a parent `<li>`.',
        },
      },
      {
        heading: 'Emphasizing Cultural Notes with <blockquote>',
        paragraphs: [
          'Wrap memorable quotes inside `<blockquote>` so browsers indent and semantics mark them cleanly as citations.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'buna-guide.html',
      code: `<section>
  <h2>Ethiopian Coffee Ritual</h2>
  <ol>
    <li><strong>Wash</strong> green beans thoroughly.</li>
    <li><strong>Roast</strong> over embers:
      <ul>
        <li>Listen for first crack</li>
        <li>Enjoy the aroma</li>
      </ul>
    </li>
    <li><strong>Brew</strong> slowly in a clay jebena.</li>
  </ol>
  <blockquote>Coffee is our bread and conversation.</blockquote>
</section>`,
      explanation: 'Demonstrates valid nested <ul> inside <li>, bold steps, and a semantic blockquote.',
    },
    tryIt: {
      prompt: 'Build an Ethiopian Buna guide with an `<h2>`, an `<ol>` containing 3+ steps, a nested `<ul>` with 2+ items inside one `<li>`, and a `<blockquote>`.',
      hint: 'Place `<ul><li>...</li><li>...</li></ul>` before the closing `</li>` of Step 2.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Structure Nested Coffee Guide Lists',
      instructions: 'Include an `<h2>`, an `<ol>` with at least 3 top-level `<li>` steps, a nested `<ul>` inside an `<li>` with at least 2 `<li>` items, and a `<blockquote>`.',
      starterCode: `<section>
  <h2>Buna Ceremony Steps</h2>
  <ol>
    <li><strong>Wash</strong> the green coffee beans.</li>
    <li><strong>Roast</strong> over steady heat.
      <!-- Nest a <ul> with 2 items here -->
    </li>
  </ol>
  <!-- Add 3rd <ol> step and a <blockquote> -->
</section>`,
      solutionCode: `<section>
  <h2>Buna Ceremony Steps</h2>
  <ol>
    <li><strong>Wash</strong> the green coffee beans.</li>
    <li><strong>Roast</strong> over steady heat:
      <ul>
        <li>Stir continuously</li>
        <li>Share aroma around the room</li>
      </ul>
    </li>
    <li><strong>Simmer</strong> gently inside a clay jebena.</li>
  </ol>
  <blockquote>Buna tetu — come share a cup of coffee.</blockquote>
</section>`,
      hint: 'Keep `<ul>` nested inside the second `<li>`, add a third `<li>` inside `<ol>`, and finish with `<blockquote>...</blockquote>`.',
      tests: [
        { description: 'Includes an <h2> heading', testCase: "!!doc.querySelector('h2')" },
        { description: 'Has >= 3 top-level <ol> steps', testCase: "doc.querySelectorAll('ol > li').length >= 3" },
        { description: 'Has a nested <ul> with >= 2 items inside <li>', testCase: "doc.querySelectorAll('ol li ul li').length >= 2" },
        { description: 'Includes a <blockquote> note', testCase: "!!doc.querySelector('blockquote') && doc.querySelector('blockquote').textContent.trim().length > 4" },
      ],
    },
    keyTakeaways: [
      'Use `<ol>` whenever step sequence matters and `<ul>` for grouped sub-details.',
      'Nest inner lists strictly inside the parent `<li>` element.',
      'Use `<blockquote>` to mark quoted proverbs or callout citations semantically.',
    ],
    quiz: {
      id: 'quiz_html_1_4_2',
      question: 'Where must a nested `<ul>` sub-list be placed inside an `<ol>`?',
      options: [
        'Directly as a sibling between two `<li>` tags',
        'Before the opening `<ol>` tag',
        'Inside the parent `<li>` element before its closing `</li>` tag',
        'Inside an `<h1>` heading',
      ],
      correctIndex: 2,
      explanation: 'HTML lists only allow `<li>` direct children, so any sub-list must live inside a parent `<li>`.',
    },
  },

  'html-personal-links-hub': {
    id: 'les_html_1_5_1',
    slug: 'html-personal-links-hub',
    title: 'Project: Personal Linktree Hub Page',
    summary: 'Build a complete multi-link hub page opening safe external profiles with target="_blank" and rel="noopener".',
    estimatedMinutes: 11,
    xpReward: 45,
    hook: "Most link-in-bio pages are just bloated SaaS templates! With 20 lines of pure semantic HTML, you can publish a blazing-fast personal link hub you own forever.",
    conceptSections: [
      {
        heading: 'Safe External Links with rel="noopener"',
        paragraphs: [
          'Whenever an anchor link opens in a new browser tab (`target="_blank"`), always include `rel="noopener noreferrer"` so external pages never gain access to `window.opener`.',
          'Validate URLs with explicit `https://` prefixes so links resolve reliably across mobile browsers.',
        ],
        callout: {
          type: 'tip',
          title: 'Single <h1> Identity Anchor',
          content: 'Keep your creator name in one clear `<h1>` at the top, followed by a concise `<p>` tagline before the link list.',
        },
      },
      {
        heading: 'Grouping Profile Links in Lists',
        paragraphs: [
          'Wrapping profile anchors inside `<ul><li><a>...</a></li></ul>` makes keyboard tab order clean and lets CSS style button-like cards effortlessly later.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'links.html',
      code: `<section>
  <h1>Selamawit Tadesse</h1>
  <p>Full-stack learner &amp; open-source contributor in Addis.</p>
  <ul>
    <li><a href="https://github.com" target="_blank" rel="noopener">GitHub</a></li>
    <li><a href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a></li>
    <li><a href="https://pupupy.dev" target="_blank" rel="noopener">Portfolio</a></li>
  </ul>
</section>`,
      explanation: 'Presents a clean creator identity and 3 safe new-tab HTTPS profile links inside a list.',
    },
    tryIt: {
      prompt: 'Build your link hub containing an `<h1>` name, a `<p>` tagline, and a `<ul>` with 3 external links using `https://`, `target="_blank"`, and `rel="noopener"`.',
      hint: 'Wrap each `<a href="https://..." target="_blank" rel="noopener">...</a>` inside `<li>` inside `<ul>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build Personal Linktree Hub',
      instructions: 'Include an `<h1>` display name, a `<p>` bio, and a `<ul>` containing at least 3 `<li><a>` links with `https://`, `target="_blank"`, and `rel="noopener"`.',
      starterCode: `<section>
  <h1>Your Name</h1>
  <p>Web Developer &amp; Python Learner</p>
  <ul>
    <li><a href="https://github.com" target="_blank" rel="noopener">GitHub Profile</a></li>
    <!-- Add 2 more safe external profile links -->
  </ul>
</section>`,
      solutionCode: `<section>
  <h1>Yonas Girma</h1>
  <p>Web Developer &amp; Python Learner</p>
  <ul>
    <li><a href="https://github.com" target="_blank" rel="noopener">GitHub Profile</a></li>
    <li><a href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn Network</a></li>
    <li><a href="https://pupupy.dev" target="_blank" rel="noopener">PupuPy Portfolio</a></li>
  </ul>
</section>`,
      hint: 'Add two more `<li><a href="https://..." target="_blank" rel="noopener">...</a></li>` entries inside `<ul>`.',
      tests: [
        { description: 'Has a primary <h1> heading', testCase: "!!doc.querySelector('h1') && doc.querySelector('h1').textContent.trim().length > 2" },
        { description: 'Includes an introductory <p> tagline', testCase: "!!doc.querySelector('p') && doc.querySelector('p').textContent.trim().length > 4" },
        { description: 'Includes >= 3 safe HTTPS external links with noopener', testCase: "doc.querySelectorAll('ul > li > a[href^=\"https://\"][target=\"_blank\"][rel*=\"noopener\"]').length >= 3" },
      ],
    },
    keyTakeaways: [
      'Always pair `target="_blank"` with `rel="noopener"` on external hyperlinks.',
      'Use list items `<ul><li>` to organize navigation links semantically.',
      'Anchor every profile hub with a clear `<h1>` title and concise `<p>` intro.',
    ],
    quiz: {
      id: 'quiz_html_1_5_1',
      question: 'Why should `rel="noopener"` accompany `target="_blank"` on external links?',
      options: [
        'To force fonts to cache offline',
        'To prevent the opened tab from accessing the originating page via window.opener',
        'To convert anchors into buttons automatically',
        'To disable HTTPS redirects',
      ],
      correctIndex: 1,
      explanation: '`rel="noopener"` isolates the new tab process for security and protects `window.opener`.',
    },
  },

  'html-article-figure-activity': {
    id: 'les_html_2_4_2',
    slug: 'html-article-figure-activity',
    title: 'Activity: Tech Blog Article & Figure Layout',
    summary: 'Combine <article>, <header>, machine-readable <time datetime>, and paired <figure>/<figcaption> markup.',
    estimatedMinutes: 10,
    xpReward: 40,
    hook: "News portals and tech blogs rely on machine-readable dates and paired photo captions. Let's structure an editorial article that crawlers and readers love!",
    conceptSections: [
      {
        heading: 'Machine-Readable Dates with <time>',
        paragraphs: [
          'Wrap publication dates inside `<time datetime="2026-12-18">Dec 18, 2026</time>` so search engines read exact ISO timestamps while humans enjoy friendly phrasing.',
          'Place the `<header>` directly inside `<article>` to scope the article title and publish date together.',
        ],
        callout: {
          type: 'note',
          title: 'Captions Travel With Visuals',
          content: 'Pairing `<img>` and `<figcaption>` inside `<figure>` binds visual context to the diagram or photo cleanly.',
        },
      },
      {
        heading: 'Distinct Roles: alt vs figcaption',
        paragraphs: [
          '`alt` describes *what is inside the image* for screen readers; `<figcaption>` adds editorial commentary visible to everyone.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'blog-post.html',
      code: `<article>
  <header>
    <h2>Why Semantic HTML Scales</h2>
    <time datetime="2026-12-18">December 18, 2026</time>
  </header>
  <figure>
    <img src="architecture.png" alt="Diagram showing header, main, and footer sections" />
    <figcaption>Modern landmark structure improves maintainability.</figcaption>
  </figure>
  <p>Clean landmarks make refactoring painless.</p>
</article>`,
      explanation: 'Pairs scoped article header, ISO <time>, semantic <figure> image, and caption.',
    },
    tryIt: {
      prompt: 'Complete the `<article>` with a `<header>` holding `<h2>` and `<time datetime="...">`, plus a `<figure>` containing `<img alt="...">` and `<figcaption>`.',
      hint: 'Add `<time datetime="2026-12-18">...</time>` in `<header>` and wrap `<img>` + `<figcaption>` inside `<figure>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Assemble an Editorial Blog Article',
      instructions: 'Inside `<article>`, provide `<header>` with `<h2>` and `<time datetime="...">`, plus `<figure>` with `<img alt="...">` (meaningful alt) and non-empty `<figcaption>`.',
      starterCode: `<article>
  <header>
    <h2>Building Fast Web Apps</h2>
    <!-- Add <time datetime="..."> -->
  </header>
  <!-- Add <figure> with <img> alt and <figcaption> -->
  <p>Semantic layout keeps teams productive.</p>
</article>`,
      solutionCode: `<article>
  <header>
    <h2>Building Fast Web Apps</h2>
    <time datetime="2026-12-18">Dec 18, 2026</time>
  </header>
  <figure>
    <img src="landmarks.png" alt="Browser rendering a semantic HTML document outline" />
    <figcaption>Landmark tags clarify page regions instantly.</figcaption>
  </figure>
  <p>Semantic layout keeps teams productive.</p>
</article>`,
      hint: 'Add `<time datetime="2026-12-18">Dec 18, 2026</time>` in `<header>`, then `<figure><img src="..." alt="..." /><figcaption>...</figcaption></figure>`.',
      tests: [
        { description: 'Includes <header> with <h2> inside <article>', testCase: "!!doc.querySelector('article header h2')" },
        { description: 'Includes ISO <time datetime> inside <article>', testCase: "(doc.querySelector('article time[datetime]')?.getAttribute('datetime')?.length || 0) >= 4" },
        { description: 'Figure image has descriptive alt text', testCase: "(doc.querySelector('figure img')?.getAttribute('alt')?.trim().length || 0) > 3" },
        { description: 'Figure includes non-empty <figcaption>', testCase: "(doc.querySelector('figure figcaption')?.textContent?.trim().length || 0) > 4" },
      ],
    },
    keyTakeaways: [
      'Use `<time datetime="YYYY-MM-DD">` to provide unambiguous machine timestamps.',
      'Pair `<img>` inside `<figure>` with `<figcaption>` for editorial explanations.',
      'Keep `<header>` scoped cleanly inside `<article>` for syndicatable posts.',
    ],
    quiz: {
      id: 'quiz_html_2_4_2',
      question: 'Which HTML element pairs a photo or diagram directly with its visible caption?',
      options: ['<picture>', '<aside>', '<figure>', '<div>'],
      correctIndex: 2,
      explanation: '`<figure>` wraps self-contained visual content together with an optional `<figcaption>`.',
    },
  },

  'html-landing-skeleton-project': {
    id: 'les_html_2_5_1',
    slug: 'html-landing-skeleton-project',
    title: 'Project: Complete Semantic Course Landing Page',
    summary: 'Architect a full semantic page wireframe using <header>, <nav>, <main>, <section>, <aside>, and <footer>.',
    estimatedMinutes: 12,
    xpReward: 50,
    hook: "Can you inspect any top tech site and sketch its HTML5 landmark architecture before touching a single CSS property? Let's build one complete!",
    conceptSections: [
      {
        heading: 'The Complete 5-Landmark Page Skeleton',
        paragraphs: [
          'A complete multi-section web page wraps brand & `<nav>` in `<header>`, places hero `<section>` and supplementary `<aside>` tips inside `<main>`, and anchors copyright inside `<footer>`.',
          'Never nest `<main>` inside `<article>` or `<aside>`—`<main>` stands directly at document root level for primary content.',
        ],
        callout: {
          type: 'tip',
          title: 'Use <aside> for Related Callouts',
          content: 'Sidebars, pricing teasers, and study tips belong in `<aside>` so screen readers distinguish primary vs tangential info.',
        },
      },
      {
        heading: 'Clean Heading Progression',
        paragraphs: [
          'Place `<h1>` inside your hero `<section>` and reserve `<h2>` for sub-sections and sidebar callouts.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'landing-skeleton.html',
      code: `<header>
  <nav><a href="#tracks">Tracks</a></nav>
</header>
<main>
  <section>
    <h1>School of Pupu</h1>
    <p>Hands-on coding lessons.</p>
  </section>
  <aside>
    <h2>Quick Tip</h2>
    <p>Start Beginner free today.</p>
  </aside>
</main>
<footer>© 2026 PupuPy</footer>`,
      explanation: 'Combines top-level header/nav, main content + aside sidebar, and footer.',
    },
    tryIt: {
      prompt: 'Wire a full landing skeleton containing `<header><nav><a>`, `<main>` with `<section><h1>` and `<aside>`, and a `<footer>`.',
      hint: 'Verify `<nav>` sits inside `<header>`, and both `<section>` and `<aside>` sit inside `<main>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Architect Complete Landmark Skeleton',
      instructions: 'Create `<header>` with `<nav><a>`, `<main>` containing `<section><h1>` and `<aside>`, plus a closing `<footer>`.',
      starterCode: `<header>
  <nav><a href="#courses">Courses</a></nav>
</header>
<main>
  <section>
    <h1>Build Modern Websites</h1>
  </section>
  <!-- Add <aside> sidebar callout inside <main> -->
</main>
<!-- Add <footer> -->`,
      solutionCode: `<header>
  <nav><a href="#courses">Courses</a></nav>
</header>
<main>
  <section>
    <h1>Build Modern Websites</h1>
    <p>Step-by-step interactive curriculum.</p>
  </section>
  <aside>
    <h2>Beginner Free</h2>
    <p>No credit card needed.</p>
  </aside>
</main>
<footer>© 2026 PupuPy Coding School</footer>`,
      hint: 'Add `<aside><h2>...</h2><p>...</p></aside>` inside `<main>` and `<footer>...</footer>` below `</main>`.',
      tests: [
        { description: 'Header contains semantic <nav> link', testCase: "!!doc.querySelector('header nav a')" },
        { description: 'Main contains hero <section> with <h1>', testCase: "!!doc.querySelector('main section h1')" },
        { description: 'Main contains supplementary <aside>', testCase: "!!doc.querySelector('main aside')" },
        { description: 'Includes closing <footer> landmark', testCase: "!!doc.querySelector('footer') && doc.querySelector('footer').textContent.trim().length > 3" },
      ],
    },
    keyTakeaways: [
      'Every top-level document divides cleanly into `<header>`, `<main>`, and `<footer>`.',
      'Nest primary navigation links inside `<nav>` inside `<header>`.',
      'Use `<aside>` for related sidebars or secondary highlights.',
    ],
    quiz: {
      id: 'quiz_html_2_5_1',
      question: 'Which HTML5 landmark element represents supplementary content indirectly related to the main flow?',
      options: ['<section>', '<aside>', '<summary>', '<figure>'],
      correctIndex: 1,
      explanation: '`<aside>` marks sidebars, callout boxes, and related notes without cluttering the primary `<main>` narrative.',
    },
  },

  'html-media-faq-activity': {
    id: 'les_html_3_4_2',
    slug: 'html-media-faq-activity',
    title: 'Activity: Course Syllabus Accordion & Audio Player',
    summary: 'Build zero-JS collapsible FAQ toggles with <details>/<summary> alongside an accessible native <audio> player.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Do you really need React or JavaScript just to toggle an FAQ question? Modern HTML ships native accordions and media controls built straight into the browser!",
    conceptSections: [
      {
        heading: 'Zero-JS Accordions via <details> and <summary>',
        paragraphs: [
          'Wrapping a `<summary>` title and answer `<p>` inside `<details>` creates a keyboard-accessible toggle right out of the box—no click listeners required.',
          'Add the `open` attribute on `<details open>` when you want an item expanded initially.',
        ],
        callout: {
          type: 'tip',
          title: 'Always Provide controls on <audio>',
          content: 'Never omit the `controls` boolean attribute on `<audio>` or users have no way to play, pause, or scrub audio.',
        },
      },
      {
        heading: 'Fallback <source> Tags Inside Media',
        paragraphs: [
          'Using `<source src="..." type="audio/mpeg">` lets browsers negotiate supported codecs gracefully and falls back cleanly to descriptive inner text.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'syllabus-faq.html',
      code: `<section>
  <details open>
    <summary>How long is each lesson?</summary>
    <p>Every lesson runs 5 to 12 minutes with live exercises.</p>
  </details>
  <audio controls>
    <source src="welcome.mp3" type="audio/mpeg" />
    Audio intro unavailable.
  </audio>
</section>`,
      explanation: 'Combines an expanded native accordion with a native HTML5 audio player.',
    },
    tryIt: {
      prompt: 'Build 2 `<details><summary>` FAQ items and one `<audio controls>` element with a `<source src="..." type="audio/mpeg">` child.',
      hint: 'Add a second `<details><summary>...</summary><p>...</p></details>` block and `<audio controls><source src="intro.mp3" type="audio/mpeg" /></audio>`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Wire Native FAQ Accordions & Audio',
      instructions: 'Include at least 2 `<details>` elements (each with a `<summary>`) and an `<audio controls>` tag containing a `<source src="...">` child.',
      starterCode: `<section>
  <details>
    <summary>Are Beginner levels free?</summary>
    <p>Yes, every track opens Beginner lessons free.</p>
  </details>
  <!-- Add a 2nd <details><summary> and an <audio controls><source> -->
</section>`,
      solutionCode: `<section>
  <details>
    <summary>Are Beginner levels free?</summary>
    <p>Yes, every track opens Beginner lessons free.</p>
  </details>
  <details>
    <summary>Do I get interactive coding exercises?</summary>
    <p>Yes, every lesson runs live tests in the browser.</p>
  </details>
  <audio controls>
    <source src="welcome-intro.mp3" type="audio/mpeg" />
    Your browser does not support audio playback.
  </audio>
</section>`,
      hint: 'Ensure there are 2 `<details><summary>` pairs and `<audio controls><source src="welcome-intro.mp3" type="audio/mpeg" /></audio>`.',
      tests: [
        { description: 'Includes >= 2 <details><summary> FAQ blocks', testCase: "doc.querySelectorAll('details > summary').length >= 2" },
        { description: 'Includes native <audio> with controls', testCase: "!!doc.querySelector('audio[controls]')" },
        { description: 'Audio includes valid <source src>', testCase: "(doc.querySelector('audio source')?.getAttribute('src')?.length || 0) > 3" },
      ],
    },
    keyTakeaways: [
      '`<details>` and `<summary>` create accessible toggles without a single line of JavaScript.',
      'Always include `controls` on `<audio>` and `<video>` for user control.',
      'Provide `<source>` elements inside media tags for clean format negotiation.',
    ],
    quiz: {
      id: 'quiz_html_3_4_2',
      question: 'Which child element acts as the clickable toggle heading inside a `<details>` block?',
      options: ['<caption>', '<summary>', '<legend>', '<label>'],
      correctIndex: 1,
      explanation: '`<summary>` provides the always-visible clickable label that expands or collapses `<details>`.',
    },
  },

  'html-survey-form-project': {
    id: 'les_html_3_5_1',
    slug: 'html-survey-form-project',
    title: 'Project: Student Feedback & Track Enrollment Form',
    summary: 'Combine <select> dropdowns, radio groups, labeled <textarea>, and submit controls into a rich feedback form.',
    estimatedMinutes: 12,
    xpReward: 50,
    hook: "Great products listen to learners! Let's assemble a full multi-control feedback and enrollment form combining dropdowns, radio options, and textareas cleanly.",
    conceptSections: [
      {
        heading: 'Choosing Select Menus vs Radio Buttons',
        paragraphs: [
          'Use `<select>` with `<option>` items when choosing among 4+ compact items (such as Tracks or Ethiopian cities), and use radio buttons (`type="radio"` sharing the same `name`) when 2–3 choices benefit from instant scanning.',
          'Always attach a matching `<label for="...">` to `<textarea id="...">` so learners can click the question text to start typing.',
        ],
        callout: {
          type: 'note',
          title: 'Radio Groups Share One name',
          content: 'Giving every radio button in a group the exact same `name="pace"` ensures the browser allows selecting only one answer at a time.',
        },
      },
      {
        heading: 'Accessible Multi-Line Feedback',
        paragraphs: [
          'Set `rows="3"` and clear `placeholder` hints inside `<textarea>` so users anticipate how much detail to write.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'feedback-form.html',
      code: `<form>
  <label for="track">Favorite Track</label>
  <select id="track">
    <option value="html">HTML</option>
    <option value="css">CSS3</option>
    <option value="py">Python</option>
  </select>
  <fieldset>
    <legend>Study Pace</legend>
    <label><input type="radio" name="pace" value="daily" /> Daily</label>
    <label><input type="radio" name="pace" value="weekend" /> Weekend</label>
  </fieldset>
  <label for="notes">Feedback</label>
  <textarea id="notes" rows="3"></textarea>
  <button type="submit">Send Feedback</button>
</form>`,
      explanation: 'Demonstrates select dropdown, shared-name radio fieldset, labeled textarea, and submit button.',
    },
    tryIt: {
      prompt: 'Build a `<form>` featuring a `<select>` with 3+ `<option>`s, 2+ shared-`name` radio inputs, a labeled `<textarea>`, and `<button type="submit">`.',
      hint: 'Verify `<textarea id="notes">` matches `<label for="notes">` and radios share the same `name`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build Complete Enrollment Feedback Form',
      instructions: 'Inside `<form>`, include `<select>` with >= 3 `<option>` choices, >= 2 `<input type="radio" name="...">`, a `<textarea id="...">` paired with `<label for="...">`, and a submit button.',
      starterCode: `<form>
  <label for="track">Track</label>
  <select id="track">
    <option value="html">HTML Foundations</option>
    <option value="css3">CSS3 Layouts</option>
    <!-- Add 3rd option -->
  </select>
  <!-- Add 2 shared-name radio options, labeled textarea, and submit button -->
</form>`,
      solutionCode: `<form>
  <label for="track">Track</label>
  <select id="track">
    <option value="html">HTML Foundations</option>
    <option value="css3">CSS3 Layouts</option>
    <option value="python">Python Core</option>
  </select>
  <fieldset>
    <legend>Preferred Schedule</legend>
    <label><input type="radio" name="schedule" value="weekdays" /> Weekdays</label>
    <label><input type="radio" name="schedule" value="weekends" /> Weekends</label>
  </fieldset>
  <label for="comments">Your Comments</label>
  <textarea id="comments" rows="3"></textarea>
  <button type="submit">Submit Feedback</button>
</form>`,
      hint: 'Add a 3rd `<option>`, two `<input type="radio" name="schedule">`, `<label for="comments">` + `<textarea id="comments">`, and `<button type="submit">`.',
      tests: [
        { description: 'Select menu includes >= 3 <option> items', testCase: "doc.querySelectorAll('form select option').length >= 3" },
        { description: 'Includes >= 2 named radio buttons', testCase: "doc.querySelectorAll('form input[type=\"radio\"][name]').length >= 2" },
        { description: 'Textarea pairs cleanly with matching <label for>', testCase: "!!doc.querySelector('form textarea[id]') && !!doc.querySelector('label[for=\"' + doc.querySelector('form textarea[id]').id + '\"]')" },
        { description: 'Includes submit button', testCase: "!!doc.querySelector('form button[type=\"submit\"]')" },
      ],
    },
    keyTakeaways: [
      'Use `<select>` for compact dropdown lists and grouped `<input type="radio">` when scannable.',
      'Share an identical `name` attribute across radio choices to make them mutually exclusive.',
      'Always pair `<textarea>` with `<label for="...">` and `rows` sizing.',
    ],
    quiz: {
      id: 'quiz_html_3_5_1',
      question: 'What happens if two radio buttons inside the same form group have different `name` attributes?',
      options: [
        'Browsers refuse to render them',
        'Users can select both radio buttons simultaneously instead of choosing one',
        'They automatically convert into text inputs',
        'Form submission strips both values',
      ],
      correctIndex: 1,
      explanation: 'Sharing the exact same `name` attribute is how browsers bind radio buttons into a mutually exclusive single-choice group.',
    },
  },

  'html-seo-jsonld-activity': {
    id: 'les_html_4_4_2',
    slug: 'html-seo-jsonld-activity',
    title: 'Activity: Live Event Schema.org & Microdata Head',
    summary: 'Combine meta description, OpenGraph tags, and a machine-readable application/ld+json Schema.org Event snippet.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Ever noticed Google Search displaying event dates or star ratings right below page titles? That rich snippet magic comes from clean JSON-LD scripts embedded in HTML!",
    conceptSections: [
      {
        heading: 'Writing Valid Schema.org JSON-LD',
        paragraphs: [
          'Embed `<script type="application/ld+json">...</script>` containing strict valid JSON (double quotes on every key and string, no trailing commas) with `@context`, `@type`, and `name`.',
          'Pair structured JSON-LD with human-friendly `<meta name="description">` and `<meta property="og:title">` so both Googlebot and social sharing apps display rich previews.',
        ],
        callout: {
          type: 'warning',
          title: 'Strict JSON Rules Only',
          content: 'Trailing commas or single quotes inside `application/ld+json` break structured-data parsers silently—always double-check valid JSON.',
        },
      },
      {
        heading: 'Consistent Titles Across Channels',
        paragraphs: [
          'Keep your Event `name` and `og:title` aligned so search links and social cards deliver a consistent promise.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'event-schema.html',
      code: `<meta name="description" content="Join our Addis Ababa coding workshop." />
<meta property="og:title" content="Addis Dev Workshop 2026" />
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Addis Dev Workshop 2026"
}
</script>`,
      explanation: 'Combines SEO meta description, OpenGraph title, and valid Event JSON-LD.',
    },
    tryIt: {
      prompt: 'Complete the metadata block with `<meta name="description">`, `<meta property="og:title">`, and a `<script type="application/ld+json">` describing an `@type: "Event"` with a `name`.',
      hint: 'Verify valid JSON keys and double quotes inside `<script type="application/ld+json">`.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Author Valid Event Schema.org JSON-LD',
      instructions: 'Include `<meta name="description" content="...">`, `<meta property="og:title" content="...">`, and valid `<script type="application/ld+json">` JSON containing `"@type": "Event"` and a non-empty `"name"`.',
      starterCode: `<meta name="description" content="Live Ethiopian coding bootcamp session." />
<!-- Add <meta property="og:title"> and Event JSON-LD script -->`,
      solutionCode: `<meta name="description" content="Live Ethiopian coding bootcamp session for beginners." />
<meta property="og:title" content="PupuPy Addis Coding Workshop" />
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "PupuPy Addis Coding Workshop"
}
</script>`,
      hint: 'Add `<meta property="og:title" content="..." />` and `<script type="application/ld+json">{"@context":"https://schema.org","@type":"Event","name":"PupuPy Workshop"}</script>`.',
      tests: [
        { description: 'Includes meta description', testCase: "(doc.querySelector('meta[name=\"description\"]')?.getAttribute('content')?.length || 0) > 15" },
        { description: 'Includes OpenGraph og:title', testCase: "(doc.querySelector('meta[property=\"og:title\"]')?.getAttribute('content')?.length || 0) > 5" },
        { description: 'Contains valid JSON-LD Event object', testCase: "(() => { try { const s = doc.querySelector('script[type=\"application/ld+json\"]'); const data = JSON.parse(s.textContent); return data['@type'] === 'Event' && Boolean(data.name); } catch { return false; } })()" },
      ],
    },
    keyTakeaways: [
      'Embed `<script type="application/ld+json">` using strict double-quoted JSON syntax.',
      'Specify `@context: "https://schema.org"` and `@type` so crawlers identify entities cleanly.',
      'Align page descriptions, OpenGraph tags, and structured data across every landing page.',
    ],
    quiz: {
      id: 'quiz_html_4_4_2',
      question: 'Which script MIME type marks Schema.org JSON-LD structured data for search engines?',
      options: [
        'type="text/javascript"',
        'type="application/ld+json"',
        'type="text/schema"',
        'type="meta/json"',
      ],
      correctIndex: 1,
      explanation: 'Search crawlers parse `<script type="application/ld+json">` blocks specifically for Schema.org metadata.',
    },
  },

  'html-accessible-faq-modal-project': {
    id: 'les_html_4_5_1',
    slug: 'html-accessible-faq-modal-project',
    title: 'Project: WCAG Landmark Portal & Live Status Pattern',
    summary: 'Combine a keyboard skip-link, labeled navigation, aria-expanded toggle, and polite ARIA live region.',
    estimatedMinutes: 12,
    xpReward: 55,
    hook: "Senior accessibility audits look for 4 signature patterns: skip-to-content links, labeled nav regions, button state attributes, and live feedback announcements. Let's ship all four cleanly!",
    conceptSections: [
      {
        heading: 'Keyboard Skip Links & Labeled Regions',
        paragraphs: [
          'A skip link `<a href="#main-content">Skip to main content</a>` lets keyboard-only learners bypass repeated navigation menus immediately.',
          'Adding `aria-label="Primary"` on `<nav>` distinguishes primary header navigation from breadcrumb or footer `<nav>` landmarks.',
        ],
        callout: {
          type: 'tip',
          title: 'Polite Live Announcements',
          content: 'Setting `role="status"` and `aria-live="polite"` tells screen readers to speak progress updates gently when idle without interrupting.',
        },
      },
      {
        heading: 'Communicating Expanded UI State',
        paragraphs: [
          'Add `aria-expanded="false"` (or `"true"`) on disclosure trigger buttons so assistive tools always announce whether menus or filters are open.',
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'wcag-portal.html',
      code: `<a href="#main-content">Skip to main content</a>
<header>
  <nav aria-label="Primary">
    <a href="#tracks">Tracks</a>
  </nav>
</header>
<main id="main-content">
  <h1>Student Portal</h1>
  <button type="button" aria-expanded="false">Show Syllabus Filters</button>
  <div role="status" aria-live="polite">All beginner levels unlocked.</div>
</main>`,
      explanation: 'Integrates skip-link, labeled nav landmark, aria-expanded button, and polite live status.',
    },
    tryIt: {
      prompt: 'Build the accessible portal containing `<a href="#main-content">`, `<nav aria-label="...">`, `<main id="main-content">`, a `<button aria-expanded="...">`, and `<div role="status" aria-live="polite">`.',
      hint: 'Check exact matching `id="main-content"` on `<main>` and `aria-live="polite"` on the status container.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Assemble WCAG AA Portal Architecture',
      instructions: 'Include a skip link `<a href="#main-content">`, `<nav aria-label="...">`, `<main id="main-content">`, a `<button type="button" aria-expanded="false">`, and a `<div role="status" aria-live="polite">`.',
      starterCode: `<!-- Add skip link <a href="#main-content"> -->
<header>
  <nav>
    <a href="#lessons">Lessons</a>
  </nav>
</header>
<main>
  <h1>Accessible Portal</h1>
  <button type="button">Filter Topics</button>
  <div>Progress synced</div>
</main>`,
      solutionCode: `<a href="#main-content">Skip to main content</a>
<header>
  <nav aria-label="Primary navigation">
    <a href="#lessons">Lessons</a>
  </nav>
</header>
<main id="main-content">
  <h1>Accessible Portal</h1>
  <button type="button" aria-expanded="false">Filter Topics</button>
  <div role="status" aria-live="polite">Progress synced</div>
</main>`,
      hint: 'Add `<a href="#main-content">Skip</a>`, put `aria-label` on `<nav>`, `id="main-content"` on `<main>`, `aria-expanded="false"` on `<button>`, and `role="status" aria-live="polite"` on the status `<div>`.',
      tests: [
        { description: 'Includes skip link to #main-content', testCase: "!!doc.querySelector('a[href=\"#main-content\"]')" },
        { description: 'Navigation landmark carries aria-label', testCase: "!!doc.querySelector('nav[aria-label]')" },
        { description: 'Main region owns matching id="main-content"', testCase: "!!doc.querySelector('main#main-content')" },
        { description: 'Toggle button declares aria-expanded state', testCase: "!!doc.querySelector('button[aria-expanded]')" },
        { description: 'Status banner declares role="status" aria-live="polite"', testCase: "!!doc.querySelector('[role=\"status\"][aria-live=\"polite\"]')" },
      ],
    },
    keyTakeaways: [
      'Provide a `#main-content` skip link at the top of layouts for rapid keyboard navigation.',
      'Label distinct `<nav>` regions with `aria-label` when pages hold multiple menus.',
      'Use `aria-expanded` on toggles and `role="status" aria-live="polite"` for live updates.',
    ],
    quiz: {
      id: 'quiz_html_4_5_1',
      question: 'Why does adding `aria-live="polite"` on a status message improve screen reader UX?',
      options: [
        'It steals keyboard focus away from the active button mid-click',
        'It announces dynamic updates automatically as soon as the user finishes their current action',
        'It hides status text visually on mobile devices',
        'It turns static `<div>` elements into links',
      ],
      correctIndex: 1,
      explanation: '`aria-live="polite"` queues screen reader speech cleanly without jarring interruptions.',
    },
  },
};
