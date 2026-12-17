import { LessonContentItem } from '../../types/lesson';

export const HTML_LESSONS: Record<string, LessonContentItem> = {
  // ============================================================================
  // LEVEL 1: BEGINNER (FREE)
  // ============================================================================
  'what-is-html': {
    id: 'les_html_1_1_1',
    slug: 'what-is-html',
    title: 'What Is HTML Really?',
    summary: 'The skeleton of every website on Earth. Discover how tags enclose ideas and structure documents.',
    estimatedMinutes: 6,
    xpReward: 25,
    hook: "Imagine walking into an unfurnished house. There is no paint on the walls, no rugs, and no electricity yet—just the wooden studs, steel beams, and concrete foundation. In the world of websites, that raw architectural foundation is HTML (HyperText Markup Language). Without it, CSS has nothing to paint, and JavaScript has nothing to move.",
    conceptSections: [
      {
        heading: 'Tags: The Brackets That Label Your Thoughts',
        paragraphs: [
          "HTML isn't a programming language with math and loops; it is a markup language. Its only job is to wrap regular human words inside special labels called 'tags' so the web browser knows what each word actually represents.",
          "When you write plain text, a computer has no idea if a line is a company name, a recipe step, or a privacy warning. By wrapping text in tags, you tell the browser: 'Hey, this line is a top-level headline!', or 'This block is a paragraph!'",
        ],
        callout: {
          type: 'note',
          title: 'HyperText & Markup Defined',
          content: "'HyperText' means text that links to other pages (hyperlinks). 'Markup' means annotating regular text with structural tags that browsers interpret rather than display raw.",
        },
      },
      {
        heading: 'How Browsers Read Your HTML Files',
        paragraphs: [
          "When you open Chrome, Safari, or Firefox and visit a web address, your browser downloads a plain text file ending in .html. It reads through the file from top to bottom, stripping out the angle brackets and transforming your tags into visual elements on the screen.",
          "Because HTML is plain text, you can write it on any device—even a basic text editor or phone. But the browser enforces strict structural conventions to ensure people with slow internet or assistive screen readers can still read every word.",
        ],
        callout: {
          type: 'tip',
          title: 'The Inspector Is Your Best Friend',
          content: 'You can right-click any element on any webpage right now and click "Inspect". You will see the live HTML structure holding that exact button or image in place!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'index.html',
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>My First Webpage</title>
  </head>
  <body>
    <h1>Welcome to PupuPy School of Code!</h1>
    <p>We are learning HTML one bite-sized lesson at a time.</p>
  </body>
</html>`,
      explanation:
        '<!DOCTYPE html> tells modern browsers to run in HTML5 standard mode. <html> wraps the entire document, <head> holds page metadata, and <body> holds everything visible to visitors.',
    },
    tryIt: {
      prompt: 'Create a simple webpage greeting with one <h1> headline and one <p> paragraph inside the live editor below.',
      hint: 'Wrap your main title in <h1>...</h1> and your sentence in <p>...</p>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build Your First HTML Greeting',
      instructions: 'Add an <h1> heading containing "Hello PupuPy" and a <p> paragraph describing what you want to build.',
      starterCode: `<!-- Write your HTML inside the body -->
<h1></h1>
<p>I am learning to build websites.</p>`,
      solutionCode: `<h1>Hello PupuPy</h1>
<p>I am learning to build interactive websites step by step.</p>`,
      hint: 'Type "Hello PupuPy" between the <h1> and </h1> tags.',
      tests: [
        { description: 'Includes an <h1> element', testCase: "!!doc.querySelector('h1')" },
        { description: '<h1> includes "Hello PupuPy"', testCase: "doc.querySelector('h1')?.textContent?.toLowerCase().includes('hello pupupy')" },
        { description: 'Includes a non-empty <p> paragraph', testCase: "(doc.querySelector('p')?.textContent?.trim().length || 0) > 5" },
      ],
    },
    keyTakeaways: [
      'HTML stands for HyperText Markup Language and provides the structural skeleton of the web.',
      'HTML is not a programming language; it is a markup system that categorizes plain text into semantic elements.',
      'Browsers read HTML from top to bottom and convert markup tags into visual blocks.',
      'All visible content that human users interact with lives inside the <body> tag.',
    ],
    quiz: {
      id: 'quiz_html_1_1_1',
      question: 'What is the primary role of HTML on a website?',
      options: [
        'To style colors, fonts, and responsive layout grids',
        'To provide the content structure and semantic skeleton of the page',
        'To handle database queries and server authentication',
        'To execute mathematical algorithms in the cloud',
      ],
      correctIndex: 1,
      explanation:
        'HTML provides the structure and content hierarchy of the page. Visual styling belongs to CSS, while dynamic logic belongs to JavaScript and backend languages like Python.',
    },
  },

  'your-first-tag': {
    id: 'les_html_1_1_2',
    slug: 'your-first-tag',
    title: 'Your First Opening and Closing Tag',
    summary: 'Why HTML tags travel in pairs and how to avoid the runaway element trap.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "Have you ever left a quotation mark open in a text message, making everything that followed look like it was spoken by someone else? In HTML, forgetting to close a tag is even more dramatic: you might accidentally turn your entire website into a giant bold headline!",
    conceptSections: [
      {
        heading: 'Anatomy of an HTML Element',
        paragraphs: [
          "Most HTML elements are built from three parts: an opening tag, the inner content, and a closing tag. Together, all three parts are called an 'Element'.",
          "An opening tag starts with a less-than sign (<), the tag name, and a greater-than sign (>). A closing tag looks identical, but has a forward slash (/) right before the tag name.",
        ],
        callout: {
          type: 'warning',
          title: 'The Forward Slash Rule',
          content: 'The forward slash (/) goes in the CLOSING tag only (e.g. </p>). Putting a slash in the opening tag will confuse the browser parser.',
        },
      },
      {
        heading: 'Void Elements: The Solitary Lone Wolves',
        paragraphs: [
          "While 95% of HTML tags travel in pairs with an opening and closing tag, a small group of tags stand alone. These are called 'Void Elements' (or self-closing tags).",
          "Examples include <br> for a single line break, <hr> for a horizontal divider line, and <img> for embedding an image. Because they cannot contain inner text words, they do not have a closing counterpart.",
        ],
        callout: {
          type: 'tip',
          title: 'Modern HTML5 Syntax',
          content: 'In modern HTML5, you can write <br> or <br />. Both are valid, though clean <br> and <hr> are the recommended standard.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'tags_anatomy.html',
      code: `<p>This is a paragraph with an opening and closing tag.</p>
<hr>
<p>Learning code is <em>incredibly</em> rewarding.</p>`,
      explanation: 'Notice how <p> opens and </p> closes the paragraph. Inside the second paragraph, <em> opens and closes cleanly before the paragraph ends.',
    },
    tryIt: {
      prompt: 'Fix the unclosed tags and add an <hr> divider between two paragraphs.',
      hint: 'Every <p> needs a matching </p>, and <hr> does not need a closing tag.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Fix Nesting & Add a Void Element',
      instructions: 'Create two <p> paragraphs separated by an <hr> horizontal line, with an <em> tag properly nested inside the second paragraph.',
      starterCode: `<p>First line of thought.
<p>Second line is <em>very important.</p>`,
      solutionCode: `<p>First line of thought.</p>
<hr>
<p>Second line is <em>very</em> important.</p>`,
      hint: 'Close the first </p>, place <hr>, and close </em> before </p>.',
      tests: [
        { description: 'Contains at least 2 <p> elements', testCase: "doc.querySelectorAll('p').length >= 2" },
        { description: 'Includes an <hr> void element', testCase: "!!doc.querySelector('hr')" },
        { description: 'Includes an <em> inside a <p>', testCase: "!!doc.querySelector('p em')" },
      ],
    },
    keyTakeaways: [
      'An HTML element consists of an opening tag (<p>), inner content, and a closing tag (</p>).',
      'The closing tag always includes a forward slash (/) before the tag name.',
      'Void elements like <hr>, <br>, and <img> never take a closing tag.',
      'Always close nested tags in reverse order: first opened, last closed.',
    ],
    quiz: {
      id: 'quiz_html_1_1_2',
      question: 'Which of the following tags is an HTML void element that does NOT require a closing tag?',
      options: ['<p>', '<h1>', '<hr>', '<div>'],
      correctIndex: 2,
      explanation: '<hr> represents a thematic break (horizontal rule) and is a void element.',
    },
  },

  'headings-and-hierarchy': {
    id: 'les_html_1_1_3',
    slug: 'headings-and-hierarchy',
    title: 'The Headline Rule: h1 to h6',
    summary: 'Structuring thoughts like a newspaper editor. The cardinal rule of only one h1 per page.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "Pick up any newspaper or magazine. What catches your eye first? The massive front-page headline! Beneath that, you see section titles, and under those, smaller subsection subheadings. Headings give readers a mental roadmap before they read a single sentence.",
    conceptSections: [
      {
        heading: 'The 6 Levels of Heading Power',
        paragraphs: [
          "HTML gives you six levels of headings: <h1> through <h6>. <h1> is the most important heading on the page, while <h6> is the smallest subsection detail.",
          "Here is the golden rule: Never use a heading tag just because you want big text! Headings indicate semantic hierarchy, not visual font size.",
        ],
        callout: {
          type: 'warning',
          title: 'The Single <h1> Cardinal Rule',
          content: 'Every web page should have exactly ONE <h1> tag representing the page topic. Multiple <h1> tags confuse search crawlers and screen readers.',
        },
      },
      {
        heading: 'Never Skip Heading Levels',
        paragraphs: [
          "Think of headings like an outline in a school essay. Start with <h1> for the title, <h2> for major chapters, and <h3> for subsections inside a chapter.",
          "Never jump directly from an <h1> to an <h4> just because you want smaller text—that breaks screen reader outline navigation.",
        ],
        callout: {
          type: 'tip',
          title: 'Screen Reader Navigation',
          content: 'Blind users frequently press the "H" key to jump from heading to heading. Clean hierarchy lets them scan pages in seconds!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'article_outline.html',
      code: `<h1>The History of Coffee in Ethiopia</h1>
<h2>Discovery in Kaffa</h2>
<h3>The Dancing Goats</h3>
<p>Legend tells of Kaldi noticing energetic goats near wild coffee berries.</p>
<h2>Modern Coffee Ceremonies</h2>
<p>The traditional Buna ritual brings neighbors together in conversation.</p>`,
      explanation: 'Notice the strict step-down hierarchy: one h1 for the entire page, h2 for major chapters, and h3 for sub-topics.',
    },
    tryIt: {
      prompt: 'Build a clean recipe outline with one <h1>, two <h2> sections, and one <h3> subsection.',
      hint: 'Use <h1> for the recipe name, <h2> for Ingredients and Steps, and <h3> for a prep note.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Structure a Clean Heading Hierarchy',
      instructions: 'Create exactly one <h1>, at least two <h2> headings, and one <h3> subheading.',
      starterCode: `<h1>Ethiopian Buna Guide</h1>
<!-- Add two h2 sections and one h3 subsection -->`,
      solutionCode: `<h1>Ethiopian Buna Guide</h1>
<h2>Ingredients</h2>
<h3>Roasting Equipment</h3>
<h2>Brewing Steps</h2>`,
      hint: 'Make sure there is only one <h1> element and at least two <h2> elements.',
      tests: [
        { description: 'Has exactly 1 <h1> element', testCase: "doc.querySelectorAll('h1').length === 1" },
        { description: 'Has at least 2 <h2> elements', testCase: "doc.querySelectorAll('h2').length >= 2" },
        { description: 'Has at least 1 <h3> element', testCase: "doc.querySelectorAll('h3').length >= 1" },
      ],
    },
    keyTakeaways: [
      'HTML provides 6 heading levels from <h1> (highest importance) to <h6> (lowest).',
      'A page should have exactly one <h1> element stating its main theme.',
      'Headings define document structure, not visual font size.',
      'Never skip levels (do not jump from <h1> straight to <h3>).',
    ],
    quiz: {
      id: 'quiz_html_1_1_3',
      question: 'Why should a web page ideally have only one <h1> element?',
      options: [
        'Browsers crash if two <h1> tags load together',
        'It tells search engines and screen readers the single primary topic of the page',
        'CSS cannot style more than one <h1> tag',
        '<h1> tags use extra server bandwidth',
      ],
      correctIndex: 1,
      explanation: 'A single <h1> defines the main topic of the document for SEO and screen reader accessibility.',
    },
  },

  'paragraphs-and-emphasis': {
    id: 'les_html_1_2_1',
    slug: 'paragraphs-and-emphasis',
    title: 'Paragraphs, Strong Text, and Emphasis',
    summary: 'The difference between styling with words and styling with meaning.',
    estimatedMinutes: 6,
    xpReward: 25,
    hook: "In a conversation, we raise our voice or pause to stress a word. On a webpage, bold and italics do more than decorate—<strong> and <em> carry real semantic urgency.",
    conceptSections: [
      {
        heading: 'Paragraph Flow & Whitespace Collapsing',
        paragraphs: [
          "The <p> tag creates a self-contained block of text with breathing space above and below. Even if you hit Enter ten times inside an HTML file, browsers collapse extra spaces into a single space.",
          "To separate ideas cleanly, wrap each thought in its own <p> element instead of piling up <br> tags.",
        ],
        callout: {
          type: 'note',
          title: 'HTML Collapses Extra Whitespace',
          content: 'Browsers ignore extra spaces and line breaks in source code so developers can indent cleanly without breaking page layout.',
        },
      },
      {
        heading: 'Semantic Emphasis: <strong> & <em> vs <b> & <i>',
        paragraphs: [
          "Use <strong> when text carries serious importance or urgency (browsers render it bold, and screen readers stress it). Use <em> for vocal stress or subtle emphasis (rendered italic).",
          "Avoid using <b> or <i> simply for styling—leave visual decoration to CSS!",
        ],
        callout: {
          type: 'tip',
          title: 'Accessible Writing',
          content: 'Screen readers change pitch and tone when encountering <strong> and <em>, giving blind users the same emotional cues sighted readers get.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'emphasis.html',
      code: `<p><strong>Warning:</strong> Never share your Telebirr PIN with anyone.</p>
<p>Practice coding <em>every single day</em> for just 15 minutes.</p>`,
      explanation: '<strong> marks critical warning text while <em> highlights conversational vocal emphasis.',
    },
    tryIt: {
      prompt: 'Write a paragraph using both <strong> for a key word and <em> for emphasis.',
      hint: 'Wrap one word in <strong>...</strong> and another phrase in <em>...</em>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Semantic Inline Emphasis',
      instructions: 'Inside a <p> tag, highlight an important word with <strong> and an emphasized word with <em>.',
      starterCode: `<p>Consistency matters more than speed when learning Python.</p>`,
      solutionCode: `<p><strong>Consistency</strong> matters more than <em>speed</em> when learning Python.</p>`,
      hint: 'Wrap "Consistency" in <strong> and "speed" in <em>.',
      tests: [
        { description: 'Contains a <p> tag', testCase: "!!doc.querySelector('p')" },
        { description: 'Uses <strong> inside <p>', testCase: "!!doc.querySelector('p strong')" },
        { description: 'Uses <em> inside <p>', testCase: "!!doc.querySelector('p em')" },
      ],
    },
    keyTakeaways: [
      'Browsers collapse multiple spaces and newlines into single spaces inside <p> tags.',
      'Use <strong> for high-importance or urgent statements.',
      'Use <em> for conversational stress and vocal emphasis.',
    ],
    quiz: {
      id: 'quiz_html_1_2_1',
      question: 'Which tag communicates strong semantic importance rather than pure visual bolding?',
      options: ['<bold>', '<strong>', '<big>', '<mark>'],
      correctIndex: 1,
      explanation: '<strong> conveys semantic urgency to both browsers and assistive screen readers.',
    },
  },

  'anchor-tags-and-urls': {
    id: 'les_html_1_2_2',
    slug: 'anchor-tags-and-urls',
    title: 'The Magic Anchor Tag: href Attributes',
    summary: 'Connect pages with internal anchors, relative paths, and external hyperlinks.',
    estimatedMinutes: 9,
    xpReward: 30,
    hook: "Without links, every webpage would be a lonely desert island. The <a> (anchor) tag is the bridge that invented the World Wide Web.",
    conceptSections: [
      {
        heading: 'Attributes: Giving Tags Extra Instructions',
        paragraphs: [
          "An anchor tag <a> by itself does nothing until you attach an attribute called href (Hypertext Reference). Attributes always live inside the opening tag as key=\"value\" pairs.",
          "The text placed between <a> and </a> becomes the clickable link label.",
        ],
        callout: {
          type: 'tip',
          title: 'Write Meaningful Link Text',
          content: 'Never write "Click here". Instead write descriptive labels like "Explore Python Curriculum" so screen reader users know where the link leads.',
        },
      },
      {
        heading: 'External URLs, Relative Paths & New Tabs',
        paragraphs: [
          "External links start with https://. Relative links point to files inside your own website like /tracks/python. Adding target=\"_blank\" with rel=\"noopener noreferrer\" safely opens external links in a new tab.",
        ],
        callout: {
          type: 'warning',
          title: 'Always Include https:// for External Sites',
          content: 'Writing href="google.com" without https:// makes the browser look for a local folder named google.com on your server!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'links.html',
      code: `<p>Ready to practice? <a href="https://pupupy.dev" target="_blank" rel="noopener noreferrer">Visit PupuPy School</a>.</p>
<p>Jump straight to <a href="#takeaways">Key Takeaways</a> below.</p>`,
      explanation: 'The first link points externally with safe rel attributes; the second jumps to an element id on the same page.',
    },
    tryIt: {
      prompt: 'Create an anchor tag pointing to https://developer.mozilla.org with descriptive link text.',
      hint: '<a href="https://developer.mozilla.org">MDN Web Docs</a>',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Create Safe External & Internal Links',
      instructions: 'Add an <a> tag with an https:// href and descriptive text (at least 4 characters).',
      starterCode: `<p>Learn more at <!-- add your <a> tag here -->.</p>`,
      solutionCode: `<p>Learn more at <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN Web Docs</a>.</p>`,
      hint: 'Set href="https://developer.mozilla.org" on an <a> tag.',
      tests: [
        { description: 'Includes an <a> tag', testCase: "!!doc.querySelector('a')" },
        { description: 'href starts with https://', testCase: "doc.querySelector('a')?.getAttribute('href')?.startsWith('https://')" },
        { description: 'Link text is descriptive (> 3 chars)', testCase: "(doc.querySelector('a')?.textContent?.trim().length || 0) > 3" },
      ],
    },
    keyTakeaways: [
      'Attributes live inside the opening tag as name="value" pairs.',
      'The href attribute defines the destination of an <a> anchor link.',
      'Always write descriptive link text instead of generic "click here" labels.',
    ],
    quiz: {
      id: 'quiz_html_1_2_2',
      question: 'Which attribute specifies the destination address of an <a> link?',
      options: ['src', 'link', 'href', 'url'],
      correctIndex: 2,
      explanation: 'href (Hypertext Reference) tells the browser where the anchor link points.',
    },
  },

  'unordered-lists': {
    id: 'les_html_1_3_1',
    slug: 'unordered-lists',
    title: 'Unordered Lists: Bullet Points That Group Ideas',
    summary: 'Grouping non-sequential items and styling them cleanly.',
    estimatedMinutes: 6,
    xpReward: 25,
    hook: "Think of a grocery shopping list: milk, injera, berbere, coffee beans. Does the order matter? Not at all—you just need every item grouped neatly together. That is an Unordered List (<ul>).",
    conceptSections: [
      {
        heading: 'The Parent-Child Contract: <ul> and <li>',
        paragraphs: [
          "An unordered list starts with <ul> and contains one or more <li> (List Item) children inside it. Every single item in the bulleted list must be wrapped in its own <li>.",
          "Never place plain text or <p> tags directly inside a <ul> without an <li> wrapper—screen readers rely on <li> count to announce 'List of 4 items'.",
        ],
        callout: {
          type: 'warning',
          title: 'Only <li> Allowed Directly Inside <ul>',
          content: 'Direct children of <ul> or <ol> must always be <li> elements. You can put headings, links, or paragraphs inside an <li>, never loose outside it.',
        },
      },
      {
        heading: 'Real-World Uses Beyond Bullet Points',
        paragraphs: [
          "Almost every website navigation bar you see—even horizontal menus—is actually a <ul> list under the hood! CSS removes the bullet dots and lines the <li> items up horizontally.",
        ],
        callout: {
          type: 'tip',
          title: 'Navigation Menus',
          content: 'Wrapping navigation links in <nav><ul><li><a>...</a></li></ul></nav> is an industry-standard accessibility best practice.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'skills_list.html',
      code: `<h2>Core Web Skills</h2>
<ul>
  <li>HTML5 Structure</li>
  <li>CSS3 Modern Layouts</li>
  <li>JavaScript Interactivity</li>
</ul>`,
      explanation: '<ul> groups three related <li> items without implying an order.',
    },
    tryIt: {
      prompt: 'Create an unordered list <ul> of 3 coding languages or tools you want to master.',
      hint: 'Wrap three <li>...</li> items inside <ul>...</ul>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build a Bullet List',
      instructions: 'Create a <ul> containing at least 3 <li> items.',
      starterCode: `<ul>
  <li>HTML</li>
</ul>`,
      solutionCode: `<ul>
  <li>HTML</li>
  <li>CSS3</li>
  <li>Python</li>
</ul>`,
      hint: 'Add two more <li>...</li> lines inside the <ul>.',
      tests: [
        { description: 'Contains a <ul> element', testCase: "!!doc.querySelector('ul')" },
        { description: 'Contains at least 3 <li> items', testCase: "doc.querySelectorAll('ul > li').length >= 3" },
      ],
    },
    keyTakeaways: [
      'Use <ul> for collections of items where sequence does not matter.',
      'Direct children of <ul> must always be <li> elements.',
      'Navigation bars use <ul> lists styled horizontally with CSS.',
    ],
    quiz: {
      id: 'quiz_html_1_3_1',
      question: 'Which HTML element must be the direct child of a <ul> element?',
      options: ['<p>', '<item>', '<li>', '<ul>'],
      correctIndex: 2,
      explanation: 'Every item inside <ul> or <ol> must be wrapped inside an <li> (List Item) tag.',
    },
  },

  'ordered-lists-and-nesting': {
    id: 'les_html_1_3_2',
    slug: 'ordered-lists-and-nesting',
    title: 'Ordered Lists & Nested Multi-Level Outlines',
    summary: 'Sequential steps, start numbers, and nesting sub-lists within parent list items.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "When baking bread or deploying code, order matters! Putting the server live before testing is a recipe for disaster. When steps must happen in sequence, switch from <ul> to <ol> (Ordered List).",
    conceptSections: [
      {
        heading: 'Numbered Workflows with <ol>',
        paragraphs: [
          "An <ol> works just like <ul>, except the browser automatically numbers each <li> from 1, 2, 3 upward. You can even customize the starting number using start=\"5\" or reverse it with reversed.",
        ],
        callout: {
          type: 'note',
          title: 'Automatic Re-Numbering',
          content: 'If you insert a new step in the middle of an <ol>, browsers automatically re-number every item below it.',
        },
      },
      {
        heading: 'Nesting Sub-Lists Correctly',
        paragraphs: [
          "Want sub-bullets inside step 2? Place the nested <ul> INSIDE the parent <li> before its closing </li> tag, not floating between two <li> items.",
        ],
        callout: {
          type: 'warning',
          title: 'Keep Nested Lists Inside <li>',
          content: 'Always put nested <ul> or <ol> blocks inside an <li> element so HTML remains valid.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'steps.html',
      code: `<ol>
  <li>Plan your webpage layout</li>
  <li>Write semantic HTML
    <ul>
      <li>Add header and main</li>
      <li>Include accessible headings</li>
    </ul>
  </li>
  <li>Style with CSS3</li>
</ol>`,
      explanation: 'The nested <ul> lives neatly inside the second <li> before </li> closes.',
    },
    tryIt: {
      prompt: 'Build a 2-step ordered list <ol> where one step contains a nested <ul> sub-list.',
      hint: 'Place <ul><li>...</li></ul> right before the closing </li> of one step.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Ordered Steps with a Nested Sub-list',
      instructions: 'Create an <ol> with at least 2 <li> items, and nest a <ul> inside one of those <li> items.',
      starterCode: `<ol>
  <li>Step One</li>
  <li>Step Two</li>
</ol>`,
      solutionCode: `<ol>
  <li>Step One</li>
  <li>Step Two
    <ul>
      <li>Sub-task A</li>
    </ul>
  </li>
</ol>`,
      hint: 'Put a <ul><li>...</li></ul> inside the second <li> element.',
      tests: [
        { description: 'Contains an <ol>', testCase: "!!doc.querySelector('ol')" },
        { description: 'Has at least 2 top-level steps', testCase: "doc.querySelectorAll('ol > li').length >= 2" },
        { description: 'Nests a <ul> inside an <ol> <li>', testCase: "!!doc.querySelector('ol > li > ul > li')" },
      ],
    },
    keyTakeaways: [
      'Use <ol> when sequence or ranking matters.',
      'Browsers number <ol> items automatically and support start and reversed attributes.',
      'Nested sub-lists must always sit inside a parent <li> element.',
    ],
    quiz: {
      id: 'quiz_html_1_3_2',
      question: 'Where should a nested sub-list (<ul>) be placed inside an ordered list (<ol>)?',
      options: [
        'Directly between two <li> tags',
        'Inside the parent <li> element before its closing </li>',
        'Before the <ol> opening tag',
        'Inside the <head> element',
      ],
      correctIndex: 1,
      explanation: 'In valid HTML, nested lists must always be children of an enclosing <li> element.',
    },
  },

  // ============================================================================
  // LEVEL 2: INTERMEDIATE (FREE)
  // ============================================================================
  'why-semantics-matter': {
    id: 'les_html_2_1_1',
    slug: 'why-semantics-matter',
    title: 'The Great "Div Soup" Epidemic',
    summary: 'Why replacing divs with semantic landmarks improves accessibility and SEO.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "Imagine moving into a house where every cardboard box is labeled 'Stuff'. Good luck finding your toothbrush! Early websites suffered from 'Div Soup'—wrapping headers, menus, footers, and articles in meaningless <div> boxes.",
    conceptSections: [
      {
        heading: 'What Semantic HTML Gives You for Free',
        paragraphs: [
          "Semantic tags describe their meaning to both the browser and the developer. Instead of <div id=\"top\"> and <div id=\"bottom\">, HTML5 gives us <header>, <nav>, <main>, <article>, <aside>, and <footer>.",
          "Search engines rank well-structured semantic pages higher, and screen readers let blind visitors jump straight to <main> content without listening to 20 navigation links first.",
        ],
        callout: {
          type: 'tip',
          title: 'Reader Mode Magic',
          content: 'Have you noticed Safari or Firefox "Reader View" strips away ads and clutter? It relies directly on <main> and <article> semantic tags!',
        },
      },
      {
        heading: 'When Is <div> Still Appropriate?',
        paragraphs: [
          "<div> is still totally valid—just reserve it as a last resort purely for visual layout grouping (like wrapping two cards in a CSS Flexbox row) when no semantic tag fits.",
        ],
        callout: {
          type: 'note',
          title: 'Rule of Thumb',
          content: 'Always ask: "Is there a specific HTML5 tag for what this content IS?" If yes, use it instead of <div>.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'semantic.html',
      code: `<header>
  <h1>PupuPy Blog</h1>
</header>
<main>
  <article>
    <h2>Why Semantics Win</h2>
    <p>Meaningful tags make websites accessible and future-proof.</p>
  </article>
</main>
<footer>
  <p>Copyright PupuPy School</p>
</footer>`,
      explanation: 'Every major section uses an explicit HTML5 landmark instead of generic <div> boxes.',
    },
    tryIt: {
      prompt: 'Replace the generic <div> soup below with <header>, <main>, and <footer>.',
      hint: 'Change <div class="top"> to <header>, <div class="content"> to <main>, and <div class="bottom"> to <footer>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Eliminate Div Soup',
      instructions: 'Replace the three generic <div> tags with semantic <header>, <main>, and <footer> elements.',
      starterCode: `<div class="top"><h1>My Site</h1></div>
<div class="content"><p>Welcome!</p></div>
<div class="bottom"><p>Footer</p></div>`,
      solutionCode: `<header><h1>My Site</h1></header>
<main><p>Welcome!</p></main>
<footer><p>Footer</p></footer>`,
      hint: 'Use <header>, <main>, and <footer> instead of the three <div> wrappers.',
      tests: [
        { description: 'Uses <header>', testCase: "!!doc.querySelector('header')" },
        { description: 'Uses <main>', testCase: "!!doc.querySelector('main')" },
        { description: 'Uses <footer>', testCase: "!!doc.querySelector('footer')" },
        { description: 'Zero <div> soup left', testCase: "doc.querySelectorAll('div').length === 0" },
      ],
    },
    keyTakeaways: [
      'Semantic HTML communicates content meaning to browsers, screen readers, and search engines.',
      'Avoid "div soup" by choosing <header>, <main>, <article>, and <footer> first.',
      'Reserve <div> strictly for styling wrappers when no semantic element applies.',
    ],
    quiz: {
      id: 'quiz_html_2_1_1',
      question: 'Why are semantic HTML tags preferred over generic <div> tags for page regions?',
      options: [
        '<div> tags cannot be styled with CSS',
        'Semantic tags describe content meaning for screen readers and search engines',
        'Semantic tags automatically load faster over HTTPS',
        '<div> tags are deprecated in HTML5',
      ],
      correctIndex: 1,
      explanation: 'Semantic elements enable assistive technology landmark navigation and give search crawlers clear page structure.',
    },
  },

  'header-nav-main-landmarks': {
    id: 'les_html_2_1_2',
    slug: 'header-nav-main-landmarks',
    title: 'The Holy Trinity: header, nav, and main',
    summary: 'Anatomy of modern top-level page boundaries.',
    estimatedMinutes: 8,
    xpReward: 25,
    hook: "Every great building has a clear entrance lobby, directional signs, and the main hall. On the web, those three landmarks are <header>, <nav>, and <main>.",
    conceptSections: [
      {
        heading: 'Using <header> and <nav> Properly',
        paragraphs: [
          "<header> holds introductory content—typically your logo, site name, or hero banner. <nav> wraps major navigation blocks (header menus, pagination, table of contents).",
          "You do not need <nav> around every single link in a paragraph; save it for primary site navigation.",
        ],
        callout: {
          type: 'tip',
          title: 'Multiple Headers Allowed',
          content: 'While a page should have only ONE <main>, you can safely place a <header> inside both the top of the page and inside individual <article> cards!',
        },
      },
      {
        heading: 'The One and Only <main>',
        paragraphs: [
          "<main> wraps the unique central content of that specific page—excluding repeated sidebars, navbars, and footers. There must never be more than one visible <main> on a page.",
        ],
        callout: {
          type: 'warning',
          title: 'Never Nest <main> Inside <header> or <footer>',
          content: '<main> is a top-level landmark and must never appear as a child of header, nav, footer, or article.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'landmarks.html',
      code: `<header>
  <span>PupuPy</span>
  <nav>
    <a href="#tracks">Tracks</a>
    <a href="#pricing">Pricing</a>
  </nav>
</header>
<main>
  <h1>School of Pupu</h1>
  <p>Start learning interactively today.</p>
</main>`,
      explanation: '<header> contains branding and the primary <nav>, while <main> isolates the unique page body.',
    },
    tryIt: {
      prompt: 'Build a page layout with a <header> containing a <nav> with two links, followed by a <main> section.',
      hint: 'Place <nav> with two <a> links inside <header>, then put <main> below it.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Wire Top-Level Landmarks',
      instructions: 'Create a <header> with a nested <nav> containing at least 2 <a> links, plus one <main> containing an <h1>.',
      starterCode: `<header>
  <!-- Add nav with 2 links -->
</header>
<main>
  <!-- Add h1 -->
</main>`,
      solutionCode: `<header>
  <nav>
    <a href="#school">School</a>
    <a href="#plus">Plus</a>
  </nav>
</header>
<main>
  <h1>Welcome Learner</h1>
</main>`,
      hint: 'Put <nav><a href="...">...</a><a href="...">...</a></nav> inside <header> and <h1>...</h1> inside <main>.',
      tests: [
        { description: '<nav> is inside <header>', testCase: "!!doc.querySelector('header nav')" },
        { description: 'At least 2 links in <nav>', testCase: "doc.querySelectorAll('header nav a').length >= 2" },
        { description: '<main> contains an <h1>', testCase: "!!doc.querySelector('main h1')" },
      ],
    },
    keyTakeaways: [
      '<header> holds introductory branding and top-level controls.',
      '<nav> identifies major navigation menus for quick landmark skipping.',
      'Each page should contain exactly one visible <main> wrapping its primary content.',
    ],
    quiz: {
      id: 'quiz_html_2_1_2',
      question: 'How many visible <main> landmarks should exist on a single HTML page?',
      options: ['Zero', 'Exactly one', 'One per chapter', 'Unlimited'],
      correctIndex: 1,
      explanation: 'A page should have only one visible <main> landmark containing its central, unique content.',
    },
  },

  'articles-and-sections': {
    id: 'les_html_2_1_3',
    slug: 'articles-and-sections',
    title: 'Article vs Section: The Ultimate Clarification',
    summary: 'Self-contained syndicatable cards vs thematic document groupings.',
    estimatedMinutes: 9,
    xpReward: 30,
    hook: "Even experienced web developers pause for a second when choosing between <article> and <section>. Let's settle the confusion once and for all with a simple newspaper test!",
    conceptSections: [
      {
        heading: 'The Syndication Test for <article>',
        paragraphs: [
          "Ask yourself: 'If I cut this block out and pasted it onto another website or RSS feed, would it still make complete sense on its own?' If YES, use <article>!",
          "Examples include blog posts, social media posts, product cards, and forum comments.",
        ],
        callout: {
          type: 'tip',
          title: 'Articles Can Nest Sections',
          content: 'A long news <article> often contains multiple thematic <section> chapters inside it—and a <section> called "Latest News" can contain multiple <article> cards!',
        },
      },
      {
        heading: 'Thematic Grouping with <section>',
        paragraphs: [
          "<section> groups related content inside a larger document—like 'Pricing Plans', 'Testimonials', or 'Chapter 1'. Almost every <section> should start with a heading (<h2>–<h6>).",
        ],
        callout: {
          type: 'note',
          title: 'Not Just for Styling',
          content: 'If a group only needs a background color or CSS Grid wrapper without a logical heading/theme, use a <div> instead of <section>.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'blog.html',
      code: `<section>
  <h2>Featured Tutorials</h2>
  <article>
    <h3>Getting Started with Python</h3>
    <p>Run Python directly in your browser using Pyodide.</p>
  </article>
</section>`,
      explanation: 'The <section> groups the "Featured Tutorials" area, while <article> wraps a standalone tutorial card.',
    },
    tryIt: {
      prompt: 'Create a <section> with an <h2> heading that wraps two standalone <article> cards.',
      hint: 'Put one <h2> and two <article> blocks inside <section>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Group Articles Inside a Section',
      instructions: 'Create a <section> with an <h2> title and at least two <article> cards, each containing an <h3> and a <p>.',
      starterCode: `<section>
  <h2>Latest Lessons</h2>
</section>`,
      solutionCode: `<section>
  <h2>Latest Lessons</h2>
  <article>
    <h3>HTML Semantics</h3>
    <p>Learn clean landmark structure.</p>
  </article>
  <article>
    <h3>CSS Flexbox</h3>
    <p>Align rows and columns effortlessly.</p>
  </article>
</section>`,
      hint: 'Add two <article> elements inside the <section>, each with <h3> and <p>.',
      tests: [
        { description: '<section> has an <h2> heading', testCase: "!!doc.querySelector('section > h2')" },
        { description: 'Contains at least 2 <article> cards', testCase: "doc.querySelectorAll('section article').length >= 2" },
        { description: 'Each article has an <h3>', testCase: "doc.querySelectorAll('section article h3').length >= 2" },
      ],
    },
    keyTakeaways: [
      'Use <article> for standalone, self-contained, reusable content items.',
      'Use <section> for thematic groupings within a document, typically paired with a heading.',
      '<section> can contain <article>s, and an <article> can contain <section>s.',
    ],
    quiz: {
      id: 'quiz_html_2_1_3',
      question: 'Which element best wraps a standalone blog post card that makes sense even outside its current page?',
      options: ['<div>', '<article>', '<aside>', '<span>'],
      correctIndex: 1,
      explanation: '<article> represents self-contained, independently distributable content.',
    },
  },

  'img-tag-and-alt-text': {
    id: 'les_html_2_2_1',
    slug: 'img-tag-and-alt-text',
    title: 'The img Tag & Writing Compassionate Alt Text',
    summary: 'How blind learners experience images and how to describe visual context accurately.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "A picture is worth a thousand words—unless the Wi-Fi drops or a visitor uses a screen reader. Without proper alt text, an image becomes an awkward silence or broken icon.",
    conceptSections: [
      {
        heading: 'Anatomy of an Accessible <img>',
        paragraphs: [
          "<img> is a void element that requires two attributes: src (the image URL) and alt (the text alternative).",
          "Good alt text describes what is happening in the photo concisely, without starting with 'Image of' or 'Picture of' (screen readers already announce 'graphic').",
        ],
        callout: {
          type: 'tip',
          title: 'Decorative Images Need alt=""',
          content: 'If an icon is purely decorative (like a swirl beside a heading), pass an empty alt="" so screen readers skip it politely instead of reading a messy filename!',
        },
      },
      {
        heading: 'Preventing Layout Shift with width & height',
        paragraphs: [
          "Always specify intrinsic width and height attributes when known so the browser reserves the exact rectangle before the image finishes downloading.",
        ],
        callout: {
          type: 'warning',
          title: 'Never Omit the alt Attribute',
          content: 'Omitting alt completely forces screen readers to read out raw file paths like "photo_final_v2_8821.jpg"!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'media.html',
      code: `<img
  src="https://picsum.photos/seed/pupupy/400/220"
  alt="Laptop showing HTML code beside a steaming cup of Ethiopian coffee"
  width="400"
  height="220"
>`,
      explanation: 'Provides src, descriptive alt text, and intrinsic width/height attributes.',
    },
    tryIt: {
      prompt: 'Add an <img> element with a valid src, descriptive alt text (> 8 chars), and width attribute.',
      hint: '<img src="https://picsum.photos/seed/code/300/180" alt="Developer desk setup" width="300">',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Image Embedding',
      instructions: 'Create an <img> tag with src, descriptive alt text (at least 10 characters), and a width attribute.',
      starterCode: `<!-- Add an accessible <img> element below -->
`,
      solutionCode: `<img src="https://picsum.photos/seed/coding/360/200" alt="Student practicing code on a modern laptop" width="360" height="200">`,
      hint: 'Include src="...", alt="..." with >= 10 characters, and width="360".',
      tests: [
        { description: 'Includes an <img> tag', testCase: "!!doc.querySelector('img')" },
        { description: 'Has non-empty src attribute', testCase: "(doc.querySelector('img')?.getAttribute('src')?.length || 0) > 5" },
        { description: 'Has descriptive alt (>= 10 chars)', testCase: "(doc.querySelector('img')?.getAttribute('alt')?.trim().length || 0) >= 10" },
      ],
    },
    keyTakeaways: [
      '<img> is a void element requiring both src and alt attributes.',
      'Write concise, descriptive alt text without saying "Image of...".',
      'Use empty alt="" for purely decorative graphics.',
    ],
    quiz: {
      id: 'quiz_html_2_2_1',
      question: 'What should you set as the alt attribute on a purely decorative background flourish image?',
      options: [
        'Omit the alt attribute entirely',
        'alt="" (empty string)',
        'alt="decorative-image.png"',
        'alt="spacer"',
      ],
      correctIndex: 1,
      explanation: 'An empty alt="" tells assistive technology to ignore the decorative graphic silently.',
    },
  },

  'figure-and-figcaption': {
    id: 'les_html_2_2_2',
    slug: 'figure-and-figcaption',
    title: 'Editorial Presentation: figure and figcaption',
    summary: 'Connecting illustrations to descriptive captions in semantic pairs.',
    estimatedMinutes: 6,
    xpReward: 25,
    hook: "In textbooks and articles, diagrams rarely sit alone—they have captions beneath them explaining what you're looking at. HTML gives us <figure> and <figcaption> to bind media and caption together permanently.",
    conceptSections: [
      {
        heading: 'Binding Media & Captions',
        paragraphs: [
          "<figure> wraps self-contained visual content—an image, diagram, chart, or even a code snippet. <figcaption> sits inside <figure> (either first or last) to explain it.",
          "Remember: alt text describes WHAT is in the photo for someone who cannot see it; <figcaption> gives editorial context for everyone.",
        ],
        callout: {
          type: 'note',
          title: 'Alt vs Figcaption',
          content: 'Do not copy-paste the exact same text into both alt and figcaption—hearing the same sentence twice is frustrating for screen reader users.',
        },
      },
      {
        heading: 'Self-Contained Mobility',
        paragraphs: [
          "Anything wrapped in <figure> should be clear even if moved to a sidebar or appendix.",
        ],
        callout: {
          type: 'tip',
          title: 'Works for Code & Quotes Too',
          content: '<figure> is not limited to images—you can wrap a <pre> code listing or <blockquote> inside <figure> with a <figcaption> citation.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'figure.html',
      code: `<figure>
  <img src="https://picsum.photos/seed/addis/400/200" alt="Modern skyline buildings in Addis Ababa at dusk">
  <figcaption>Figure 1: Growing tech hubs across East Africa.</figcaption>
</figure>`,
      explanation: 'The alt text describes the visual skyline, while figcaption adds article context.',
    },
    tryIt: {
      prompt: 'Wrap an <img> and a <figcaption> inside a <figure> element.',
      hint: '<figure><img ...><figcaption>...</figcaption></figure>',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Pair an Image with a Semantic Caption',
      instructions: 'Wrap an <img> and a <figcaption> inside a <figure> element.',
      starterCode: `<img src="https://picsum.photos/seed/tech/320/180" alt="Code editor on dark screen">`,
      solutionCode: `<figure>
  <img src="https://picsum.photos/seed/tech/320/180" alt="Code editor on dark screen">
  <figcaption>Figure 1: Live coding playground environment.</figcaption>
</figure>`,
      hint: 'Place both <img> and <figcaption> inside <figure>...</figure>.',
      tests: [
        { description: 'Uses <figure>', testCase: "!!doc.querySelector('figure')" },
        { description: 'Contains <img> inside <figure>', testCase: "!!doc.querySelector('figure img')" },
        { description: 'Contains <figcaption> inside <figure>', testCase: "!!doc.querySelector('figure figcaption')" },
      ],
    },
    keyTakeaways: [
      'Use <figure> to wrap self-contained images, diagrams, or code examples.',
      'Pair <figcaption> inside <figure> to attach a visible editorial caption.',
      'Keep alt text descriptive of the visual and figcaption contextual.',
    ],
    quiz: {
      id: 'quiz_html_2_2_2',
      question: 'How does <figcaption> differ from an image alt attribute?',
      options: [
        'figcaption is visible to all readers as an editorial caption; alt is the visual replacement text',
        'alt is displayed beneath the image by default',
        'figcaption only works inside tables',
        'They are identical aliases',
      ],
      correctIndex: 0,
      explanation: 'alt replaces the image visually/aurally when unseen, whereas figcaption provides visible editorial context.',
    },
  },

  'table-basics': {
    id: 'les_html_2_3_1',
    slug: 'table-basics',
    title: 'Rows, Headers, and Data Cells',
    summary: 'Organizing football standings or pricing tiers cleanly.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Back in the 1990s, people abused HTML tables to position sidebars and headers. Today we use CSS Grid for page layout—and keep <table> strictly for true tabular spreadsheets, schedules, and comparison matrices!",
    conceptSections: [
      {
        heading: 'The Row-First Grid: <table>, <tr>, <th>, <td>',
        paragraphs: [
          "HTML tables are built row by row. Each row is a <tr> (Table Row). Inside a header row, use <th> (Table Header) for bold, semantic column titles. Inside data rows, use <td> (Table Data).",
          "Group header rows inside <thead> and data rows inside <tbody> for clean semantic separation.",
        ],
        callout: {
          type: 'warning',
          title: 'Never Use Tables for Page Layout',
          content: 'Tables force screen readers to announce "Row 2, Column 1". Save tables strictly for tabular data!',
        },
      },
      {
        heading: 'Keeping Columns Aligned',
        paragraphs: [
          "Every <tr> should have the same number of cells so columns line up cleanly across rows.",
        ],
        callout: {
          type: 'tip',
          title: 'Comparison Pricing Tables',
          content: 'Comparing PupuPy Monthly, Yearly, and Lifetime pass features is a classic real-world use case for an HTML table.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'plans_table.html',
      code: `<table>
  <thead>
    <tr>
      <th>Plan</th>
      <th>Price (ETB)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1 Month Pass</td>
      <td>499 ETB</td>
    </tr>
    <tr>
      <td>1 Year Pass</td>
      <td>2,499 ETB</td>
    </tr>
  </tbody>
</table>`,
      explanation: '<thead> groups header cells (<th>), while <tbody> holds data rows (<td>).',
    },
    tryIt: {
      prompt: 'Build a 2-column table with a <thead> header row and two <tbody> data rows.',
      hint: 'Use <table><thead><tr><th>...</th><th>...</th></tr></thead><tbody>...</tbody></table>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Construct a Structured Data Table',
      instructions: 'Build a <table> with <thead> (containing <th> headers) and <tbody> (containing at least 2 <tr> data rows with <td> cells).',
      starterCode: `<table>
  <thead>
    <tr>
      <th>Track</th>
      <th>Levels</th>
    </tr>
  </thead>
  <tbody>
    <!-- Add 2 rows -->
  </tbody>
</table>`,
      solutionCode: `<table>
  <thead>
    <tr>
      <th>Track</th>
      <th>Levels</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML</td>
      <td>4 Levels</td>
    </tr>
    <tr>
      <td>Python</td>
      <td>4 Levels</td>
    </tr>
  </tbody>
</table>`,
      hint: 'Add two <tr><td>...</td><td>...</td></tr> rows inside <tbody>.',
      tests: [
        { description: 'Uses <thead> with <th> cells', testCase: "doc.querySelectorAll('table thead th').length >= 2" },
        { description: 'Uses <tbody> with at least 2 rows', testCase: "doc.querySelectorAll('table tbody tr').length >= 2" },
        { description: 'Data rows use <td> cells', testCase: "doc.querySelectorAll('table tbody td').length >= 4" },
      ],
    },
    keyTakeaways: [
      'Tables are strictly for tabular data, never page layout.',
      'Wrap header rows in <thead> with <th> and body rows in <tbody> with <td>.',
      'Every row (<tr>) should maintain matching cell counts.',
    ],
    quiz: {
      id: 'quiz_html_2_3_1',
      question: 'Which tag defines a header cell inside a table row?',
      options: ['<td>', '<thead>', '<th>', '<head>'],
      correctIndex: 2,
      explanation: '<th> stands for Table Header cell and signals column or row labels to browsers and screen readers.',
    },
  },

  'accessible-table-summaries': {
    id: 'les_html_2_3_2',
    slug: 'accessible-table-summaries',
    title: 'Accessible Tables: caption and scope="col"',
    summary: 'Ensuring screen readers can announce row and column relationships.',
    estimatedMinutes: 7,
    xpReward: 25,
    hook: "Imagine listening to someone read numbers out loud: '499, 30 days, 2,499, 365 days.' Without knowing which column each number belongs to, the data is gibberish! That's why <caption> and scope matter.",
    conceptSections: [
      {
        heading: 'Naming Your Table with <caption>',
        paragraphs: [
          "The <caption> element must be the very first child inside <table>. It acts like a title for the entire table, helping users decide whether to read the table at all.",
        ],
        callout: {
          type: 'note',
          title: 'First Child Rule',
          content: 'Always place <caption> immediately after the opening <table> tag, before <thead>.',
        },
      },
      {
        heading: 'Binding Headers with scope="col" and scope="row"',
        paragraphs: [
          "Adding scope=\"col\" to column <th> elements tells screen readers: 'This header applies to every cell directly below it.' Adding scope=\"row\" on row headers binds the horizontal row.",
        ],
        callout: {
          type: 'tip',
          title: 'Instant Clarity',
          content: 'With scope="col", navigating to a cell announces "Price: 499 ETB" automatically!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'accessible_table.html',
      code: `<table>
  <caption>PupuPy Tuition Passes</caption>
  <thead>
    <tr>
      <th scope="col">Pass</th>
      <th scope="col">Duration</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Monthly</th>
      <td>30 Days</td>
    </tr>
  </tbody>
</table>`,
      explanation: '<caption> names the table and scope="col"/"row" explicitly link headers to cells.',
    },
    tryIt: {
      prompt: 'Add a <caption> and scope="col" attributes to the table headers below.',
      hint: 'Put <caption>...</caption> right after <table> and add scope="col" to each <th>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Make a Table Screen-Reader Ready',
      instructions: 'Add a <caption> inside <table> and add scope="col" to at least two <th> elements.',
      starterCode: `<table>
  <thead>
    <tr>
      <th>Course</th>
      <th>XP</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML Beginner</td>
      <td>180 XP</td>
    </tr>
  </tbody>
</table>`,
      solutionCode: `<table>
  <caption>Course XP Summary</caption>
  <thead>
    <tr>
      <th scope="col">Course</th>
      <th scope="col">XP</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML Beginner</td>
      <td>180 XP</td>
    </tr>
  </tbody>
</table>`,
      hint: 'Place <caption>Title</caption> right inside <table> and add scope="col" to both <th> tags.',
      tests: [
        { description: 'Includes a <caption> inside <table>', testCase: "!!doc.querySelector('table > caption')" },
        { description: 'At least 2 <th> tags have scope="col"', testCase: "doc.querySelectorAll('th[scope=\"col\"]').length >= 2" },
      ],
    },
    keyTakeaways: [
      '<caption> is the first child inside <table> and serves as the table title.',
      'Use scope="col" on column headers and scope="row" on row headers.',
    ],
    quiz: {
      id: 'quiz_html_2_3_2',
      question: 'Which attribute explicitly declares that a <th> applies to the vertical column beneath it?',
      options: ['col="true"', 'scope="col"', 'headers="down"', 'axis="y"'],
      correctIndex: 1,
      explanation: 'scope="col" instructs browsers and screen readers that the header labels the entire column.',
    },
  },

  // ============================================================================
  // LEVEL 3: ADVANCED (PRO)
  // ============================================================================
  'form-and-label-pairing': {
    id: 'les_html_3_1_1',
    slug: 'form-and-label-pairing',
    title: 'Forms & The Sacred Label-Input Bond',
    summary: 'Why clicking a label should always focus its matching input via for/id attributes.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Ever tried tapping a tiny checkbox on your phone and missed three times? When a <label> is properly paired with its <input>, clicking or tapping ANYWHERE on the text label activates the input automatically!",
    conceptSections: [
      {
        heading: 'The for & id Handshake',
        paragraphs: [
          "Every form control needs a visible <label>. To bind them permanently, give the <input> a unique id=\"...\" and give the <label> a matching for=\"...\" attribute.",
          "Also give every input a name=\"...\" attribute so the browser knows what key to attach when submitting the form!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Use placeholder as a Replacement for <label>',
          content: 'Placeholder text disappears the moment the user starts typing, harming memory and failing accessibility checks.',
        },
      },
      {
        heading: 'Buttons Inside Forms',
        paragraphs: [
          "Always specify type=\"submit\" on your main submit button and type=\"button\" on secondary action buttons so pressing Enter submits the expected action.",
        ],
        callout: {
          type: 'tip',
          title: 'Larger Touch Targets',
          content: 'Properly linked labels expand clickable target zones on mobile screens automatically.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'signup_form.html',
      code: `<form>
  <label for="learner-name">Full Name</label>
  <input id="learner-name" name="name" type="text" placeholder="Abebe Bikila">
  <button type="submit">Enroll</button>
</form>`,
      explanation: 'for="learner-name" matches id="learner-name", linking the label and input.',
    },
    tryIt: {
      prompt: 'Pair a <label> and <input> inside a <form> using matching for and id attributes, plus a submit <button>.',
      hint: 'Match <label for="email"> and <input id="email">.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Build an Accessible Label-Input Pair',
      instructions: 'Inside a <form>, connect a <label> to an <input> using matching for and id attributes, and add a <button type="submit">.',
      starterCode: `<form>
  <label>Email</label>
  <input type="email" name="email">
  <button>Join</button>
</form>`,
      solutionCode: `<form>
  <label for="user-email">Email</label>
  <input id="user-email" type="email" name="email">
  <button type="submit">Join</button>
</form>`,
      hint: 'Add for="user-email" on <label>, id="user-email" on <input>, and type="submit" on <button>.',
      tests: [
        { description: 'Form wraps label and input', testCase: "!!doc.querySelector('form label') && !!doc.querySelector('form input')" },
        { description: 'label[for] matches input[id]', testCase: "(() => { const lbl = doc.querySelector('form label'); const f = lbl?.getAttribute('for'); return !!f && !!doc.getElementById(f); })()" },
        { description: 'Has button[type="submit"]', testCase: "!!doc.querySelector('form button[type=\"submit\"]')" },
      ],
    },
    keyTakeaways: [
      'Always connect <label for="x"> to <input id="x">.',
      'Never replace <label> with placeholder text.',
      'Include name attributes on inputs and explicit type="submit" on submission buttons.',
    ],
    quiz: {
      id: 'quiz_html_3_1_1',
      question: 'Which pair of attributes binds a <label> to an <input>?',
      options: [
        'name on label and class on input',
        'for on label and id on input',
        'target on label and ref on input',
        'title on label and name on input',
      ],
      correctIndex: 1,
      explanation: 'The label\'s `for` attribute must match the input\'s unique `id` attribute.',
    },
  },

  'input-types-in-action': {
    id: 'les_html_3_1_2',
    slug: 'input-types-in-action',
    title: 'Smart Input Types: email, tel, number, and date',
    summary: 'Triggering the right mobile keyboard and built-in format hints automatically.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Nothing slows down a mobile shopper like trying to type a Telebirr phone number on a full QWERTY letter keyboard! HTML5 input types automatically pop up the exact keypad your learner needs.",
    conceptSections: [
      {
        heading: 'Choosing Specialized Input Types',
        paragraphs: [
          "Instead of making everything type=\"text\", use type=\"email\" (puts @ right on the mobile keyboard), type=\"tel\" (brings up the numeric dialpad for phone numbers), type=\"number\" (numeric stepper), and type=\"password\" (masks sensitive secrets).",
        ],
        callout: {
          type: 'tip',
          title: 'Better UX with inputmode',
          content: 'Pairing type="tel" for Ethiopian mobile numbers (09XXXXXXXX) pops up the big digit keypad instantly on iOS and Android!',
        },
      },
      {
        heading: 'Autocomplete Attributes',
        paragraphs: [
          "Adding autocomplete=\"email\" or autocomplete=\"tel\" helps browsers fill saved credentials accurately in a single tap.",
        ],
        callout: {
          type: 'note',
          title: 'Progressive Enhancement',
          content: 'If an old browser does not recognize a specialized type like type="date", it gracefully falls back to a standard text box without crashing.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'telebirr_inputs.html',
      code: `<form>
  <label for="phone">Telebirr Number</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="0911223344">
  <label for="qty">Months</label>
  <input id="qty" name="months" type="number" min="1" max="12" value="1">
</form>`,
      explanation: 'type="tel" triggers a phone pad while type="number" enforces numeric bounds.',
    },
    tryIt: {
      prompt: 'Create a checkout snippet with one type="tel" input and one type="email" input.',
      hint: 'Use <input type="tel"> and <input type="email"> with labels.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Telebirr Smart Input Form',
      instructions: 'Add an <input type="tel"> for phone number and an <input type="email"> for receipt delivery.',
      starterCode: `<form>
  <label for="tb-phone">Phone</label>
  <input id="tb-phone" type="text">
</form>`,
      solutionCode: `<form>
  <label for="tb-phone">Phone</label>
  <input id="tb-phone" type="tel" name="phone">
  <label for="tb-email">Receipt Email</label>
  <input id="tb-email" type="email" name="email">
</form>`,
      hint: 'Change type="text" to type="tel" and add a second <input type="email">.',
      tests: [
        { description: 'Includes input[type="tel"]', testCase: "!!doc.querySelector('input[type=\"tel\"]')" },
        { description: 'Includes input[type="email"]', testCase: "!!doc.querySelector('input[type=\"email\"]')" },
      ],
    },
    keyTakeaways: [
      'Use type="email", type="tel", type="number", and type="password" for tailored mobile keyboards.',
      'Add autocomplete hints to speed up sign-up and checkout flows.',
    ],
    quiz: {
      id: 'quiz_html_3_1_2',
      question: 'Which input type opens a numeric phone keypad on mobile devices for Telebirr numbers?',
      options: ['type="string"', 'type="tel"', 'type="phone"', 'type="digits"'],
      correctIndex: 1,
      explanation: 'type="tel" triggers the telephone keypad without stripping leading zeros like 09...',
    },
  },

  'fieldset-radio-and-select': {
    id: 'les_html_3_2_1',
    slug: 'fieldset-radio-and-select',
    title: 'Fieldsets, Radios, Checkboxes & Dropdowns',
    summary: 'Choosing the best control for single-select vs multi-select answers.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "Ever clicked two radio buttons and both stayed selected? Or wondered whether to use checkboxes or a dropdown? Grouping choices properly makes forms intuitive and accessible.",
    conceptSections: [
      {
        heading: 'Grouping Radios with Shared `name` & `<fieldset>`',
        paragraphs: [
          "Radio buttons (type=\"radio\") let users pick ONE option from a group. To make them mutually exclusive, every radio in the group MUST share the exact same name attribute!",
          "Wrap related radios or checkboxes inside a <fieldset> with a <legend> title so screen readers announce the question before each option.",
        ],
        callout: {
          type: 'warning',
          title: 'Same Name = Mutually Exclusive',
          content: 'If two radio inputs have different `name` attributes, the browser lets users select both at once!',
        },
      },
      {
        heading: 'Checkboxes vs <select> Dropdowns',
        paragraphs: [
          "Use checkboxes (type=\"checkbox\") when users can pick multiple items or toggle a single agreement. Use <select> with <option> tags when choosing 1 item from 5+ choices like countries or plans.",
        ],
        callout: {
          type: 'tip',
          title: 'Pre-selecting Options',
          content: 'Use `checked` on radios/checkboxes and `selected` on <option> to define sensible defaults.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'plan_choice.html',
      code: `<fieldset>
  <legend>Choose Your PupuPy Pass</legend>
  <label><input type="radio" name="plan" value="MONTHLY"> Monthly (499 ETB)</label>
  <label><input type="radio" name="plan" value="YEARLY" checked> Yearly (2,499 ETB)</label>
</fieldset>`,
      explanation: 'Both radio inputs share name="plan" inside a semantic <fieldset> with a <legend>.',
    },
    tryIt: {
      prompt: 'Build a <fieldset> with a <legend> and two radio inputs sharing the same name.',
      hint: 'Give both <input type="radio"> tags name="track".',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Radio Group',
      instructions: 'Create a <fieldset> containing a <legend> and at least 2 <input type="radio"> inputs sharing the same name attribute.',
      starterCode: `<fieldset>
  <legend>Favorite Track</legend>
</fieldset>`,
      solutionCode: `<fieldset>
  <legend>Favorite Track</legend>
  <label><input type="radio" name="track" value="html" checked> HTML</label>
  <label><input type="radio" name="track" value="python"> Python</label>
</fieldset>`,
      hint: 'Add two <input type="radio" name="track"> inside the <fieldset>.',
      tests: [
        { description: 'Uses <fieldset> with <legend>', testCase: "!!doc.querySelector('fieldset > legend')" },
        { description: 'At least 2 radio inputs', testCase: "doc.querySelectorAll('fieldset input[type=\"radio\"]').length >= 2" },
        { description: 'Radios share the same name attribute', testCase: "(() => { const r = Array.from(doc.querySelectorAll('fieldset input[type=\"radio\"]')); return r.length >= 2 && !!r[0].getAttribute('name') && r.every(x => x.getAttribute('name') === r[0].getAttribute('name')); })()" },
      ],
    },
    keyTakeaways: [
      'Wrap grouped radio buttons and checkboxes in <fieldset> + <legend>.',
      'Radio buttons only act as a single-choice group when they share the exact same name attribute.',
      'Use <select> + <option> when presenting longer single-choice lists.',
    ],
    quiz: {
      id: 'quiz_html_3_2_1',
      question: 'What makes two <input type="radio"> controls mutually exclusive (selecting one deselects the other)?',
      options: [
        'Giving them the same id attribute',
        'Giving them the same name attribute',
        'Putting them inside a <div>',
        'Giving them matching placeholder attributes',
      ],
      correctIndex: 1,
      explanation: 'Browsers group radio buttons into a mutually exclusive set based on matching `name` attributes.',
    },
  },

  'html5-form-validation': {
    id: 'les_html_3_2_2',
    slug: 'html5-form-validation',
    title: 'Zero-JS Validation: required, pattern, and min/max',
    summary: 'Letting the browser guard empty or malformed submissions automatically.',
    estimatedMinutes: 8,
    xpReward: 30,
    hook: "Before writing a single line of JavaScript, HTML5 gives you built-in security guards that stop blank submissions and malformed formats right in the browser!",
    conceptSections: [
      {
        heading: 'Built-in Constraint Attributes',
        paragraphs: [
          "Adding `required` blocks submission until filled. `minlength` and `maxlength` enforce text bounds, while `min` and `max` clamp numbers.",
          "For strict formats—like Ethiopian phone numbers starting with 09—you can attach a regex `pattern=\"09[0-9]{8}\"`!",
        ],
        callout: {
          type: 'warning',
          title: 'Always Validate Server-Side Too',
          content: 'Client-side HTML validation gives instant friendly feedback, but attackers can bypass HTML—always re-validate inputs on the server!',
        },
      },
      {
        heading: 'Providing Helpful `title` Hints',
        paragraphs: [
          "Whenever you use a `pattern`, always add a `title` attribute explaining the expected format (e.g. title=\"Enter 10 digits starting with 09\"). Browsers display that hint automatically on mismatch.",
        ],
        callout: {
          type: 'tip',
          title: 'Instant UX Wins',
          content: 'Native HTML5 validation works even if JavaScript fails to load on slow networks.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'validated_form.html',
      code: `<form>
  <label for="mobile">Telebirr Mobile (09...)</label>
  <input id="mobile" type="tel" required pattern="09[0-9]{8}" title="10 digits starting with 09">
  <button type="submit">Verify</button>
</form>`,
      explanation: 'Enforces non-empty 10-digit numbers starting with 09 with zero JavaScript.',
    },
    tryIt: {
      prompt: 'Add required and minlength="3" to a username input inside a form.',
      hint: '<input id="name" type="text" required minlength="3">',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Zero-JS Form Validation',
      instructions: 'Add an <input> inside a <form> with `required` and either `minlength` or `pattern`.',
      starterCode: `<form>
  <label for="username">Username</label>
  <input id="username" type="text" name="username">
  <button type="submit">Save</button>
</form>`,
      solutionCode: `<form>
  <label for="username">Username</label>
  <input id="username" type="text" name="username" required minlength="3">
  <button type="submit">Save</button>
</form>`,
      hint: 'Add `required` and `minlength="3"` attributes to the input tag.',
      tests: [
        { description: 'Input has required attribute', testCase: "!!doc.querySelector('form input[required]')" },
        { description: 'Input enforces minlength or pattern', testCase: "!!doc.querySelector('form input[minlength], form input[pattern]')" },
      ],
    },
    keyTakeaways: [
      'Use required, minlength, maxlength, min, max, and pattern for instant native validation.',
      'Pair pattern with a clear title message so users understand format errors.',
      'Never rely on HTML validation alone for security—always validate again on the backend.',
    ],
    quiz: {
      id: 'quiz_html_3_2_2',
      question: 'Which HTML attribute enforces a regular expression format check on an <input>?',
      options: ['regex', 'match', 'pattern', 'validate'],
      correctIndex: 2,
      explanation: 'The `pattern` attribute validates the input text against a regex prior to form submission.',
    },
  },

  'audio-video-and-tracks': {
    id: 'les_html_3_3_1',
    slug: 'audio-video-and-tracks',
    title: 'Native Audio, Video & Closed Captions',
    summary: 'Using controls, multiple source fallbacks, and accessible WebVTT subtitles.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "Years ago, watching video online required unstable browser plugins like Flash. Modern HTML5 plays crisp video and audio natively with built-in play bars and subtitle tracks.",
    conceptSections: [
      {
        heading: 'The <video> and <audio> Elements',
        paragraphs: [
          "Always add the `controls` attribute so visitors can play, pause, and adjust volume! Avoid `autoplay` with sound, as modern browsers block noisy autoplay automatically.",
          "Include nested `<source>` tags for fallback formats (like WebM and MP4) plus fallback text inside the element.",
        ],
        callout: {
          type: 'tip',
          title: 'Subtitles with <track>',
          content: 'Nest <track kind="captions" src="en.vtt" srclang="en" label="English"> inside <video> so deaf or quiet-room learners can read along!',
        },
      },
      {
        heading: 'Responsive Media Sizing',
        paragraphs: [
          "Set `preload=\"metadata\"` on large videos so browsers only fetch duration and dimensions before the learner clicks Play, saving mobile data!",
        ],
        callout: {
          type: 'note',
          title: 'Data Friendly',
          content: 'preload="metadata" avoids downloading megabytes of video until the user explicitly hits play.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'lesson_player.html',
      code: `<video controls preload="metadata" width="360">
  <source src="intro.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
  Your browser does not support HTML5 video.
</video>`,
      explanation: 'Provides native player controls, lazy metadata preloading, fallback source, and captions.',
    },
    tryIt: {
      prompt: 'Create an <audio> or <video> element with `controls` and a nested <source> tag.',
      hint: '<audio controls><source src="clip.mp3" type="audio/mpeg"></audio>',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Native Media Tag',
      instructions: 'Add a <video> or <audio> element with the `controls` attribute and at least one <source> child.',
      starterCode: `<!-- Add your <video controls> or <audio controls> element -->
`,
      solutionCode: `<audio controls preload="metadata">
  <source src="welcome.mp3" type="audio/mpeg">
  Audio playback is unsupported in this browser.
</audio>`,
      hint: 'Use <audio controls><source src="welcome.mp3" type="audio/mpeg"></audio>.',
      tests: [
        { description: 'Includes audio or video with controls', testCase: "!!doc.querySelector('audio[controls], video[controls]')" },
        { description: 'Includes a <source> element', testCase: "!!doc.querySelector('audio source, video source')" },
      ],
    },
    keyTakeaways: [
      'Always include `controls` on <video> and <audio> elements.',
      'Use `preload="metadata"` to conserve mobile data until the user presses Play.',
      'Attach `<track kind="captions">` for accessible video subtitles.',
    ],
    quiz: {
      id: 'quiz_html_3_3_1',
      question: 'Which attribute ensures users see play, pause, and volume buttons on a <video> element?',
      options: ['player', 'controls', 'ui', 'buttons'],
      correctIndex: 1,
      explanation: 'Without the `controls` boolean attribute, the browser renders video with no user playback UI.',
    },
  },

  'sandboxed-iframes-and-details': {
    id: 'les_html_3_3_2',
    slug: 'sandboxed-iframes-and-details',
    title: 'Sandboxed Iframes & Native Accordions (<details>)',
    summary: 'How interactive coding sandboxes isolate code and how <details> creates FAQ toggles.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Ever wondered how coding schools like PupuPy run untrusted HTML and JavaScript safely inside your browser without letting it hijack the rest of the page? The secret is the sandboxed <iframe>!",
    conceptSections: [
      {
        heading: 'Zero-Trust Isolation with `sandbox`',
        paragraphs: [
          "An <iframe> embeds a separate mini-webpage inside your page. Adding the `sandbox` attribute locks down permissions: blocking popups, forms, and scripts unless explicitly allowed.",
          "Also give every iframe a `title` attribute so screen readers announce what the embedded frame contains.",
        ],
        callout: {
          type: 'warning',
          title: 'Never Combine allow-scripts + allow-same-origin on Untrusted Code',
          content: 'If untrusted code shares the same origin AND can run scripts, it could remove its own sandbox! Keep them isolated.',
        },
      },
      {
        heading: 'Zero-JS Accordions with <details> & <summary>',
        paragraphs: [
          "Need an expandable Hint box or FAQ? HTML gives you <details> and <summary> right out of the box—no JavaScript required!",
        ],
        callout: {
          type: 'tip',
          title: 'Built-in Keyboard Accessibility',
          content: '<details> handles Enter/Space key toggling and screen reader expanded state automatically!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'hint_accordion.html',
      code: `<details>
  <summary>Show Coding Hint</summary>
  <p>Remember to add a descriptive title attribute on your iframe!</p>
</details>`,
      explanation: 'Clicking <summary> toggles the inner paragraph open and closed with zero JS.',
    },
    tryIt: {
      prompt: 'Build a native FAQ accordion using <details> and <summary>.',
      hint: '<details><summary>Question?</summary><p>Answer!</p></details>',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Zero-JS Expandable Hint Box',
      instructions: 'Create a <details> element containing a <summary> heading and a <p> answer inside.',
      starterCode: `<!-- Create a <details> disclosure widget -->
`,
      solutionCode: `<details>
  <summary>How does sandboxed preview work?</summary>
  <p>It isolates embedded code inside an iframe with strict permissions.</p>
</details>`,
      hint: 'Wrap <summary>...</summary> and <p>...</p> inside <details>...</details>.',
      tests: [
        { description: 'Uses <details>', testCase: "!!doc.querySelector('details')" },
        { description: 'Has <summary> inside <details>', testCase: "!!doc.querySelector('details > summary')" },
        { description: 'Has answer content inside <details>', testCase: "!!doc.querySelector('details > p')" },
      ],
    },
    keyTakeaways: [
      'Use `sandbox` and `title` on <iframe> elements to isolate embedded content safely.',
      '<details> and <summary> create accessible interactive accordions with zero JavaScript.',
    ],
    quiz: {
      id: 'quiz_html_3_3_2',
      question: 'Which native HTML element pair creates an accessible expand/collapse FAQ toggle without JavaScript?',
      options: [
        '<accordion> and <title>',
        '<details> and <summary>',
        '<toggle> and <label>',
        '<dialog> and <caption>',
      ],
      correctIndex: 1,
      explanation: '<details> paired with <summary> creates a native keyboard-accessible disclosure widget.',
    },
  },

  // ============================================================================
  // LEVEL 4: MASTER CLASS (PRO)
  // ============================================================================
  'first-rule-of-aria': {
    id: 'les_html_4_1_1',
    slug: 'first-rule-of-aria',
    title: 'The First Rule of ARIA & Native Buttons',
    summary: 'Why a real <button> beats a clickable <div> every single time.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "One of the most common mistakes in modern web apps is turning a <div> into a button with an onClick handler. Suddenly keyboard users can't tab to it, press Enter, or even know it's clickable!",
    conceptSections: [
      {
        heading: 'The First Rule of ARIA',
        paragraphs: [
          "The official W3C specification states: 'If you can use a native HTML element like <button> or <input> with the behavior already built in, do NOT repurpose a generic element with ARIA.'",
          "A native <button> gives you focusability (Tab key), Enter/Space activation, disabled states, and screen reader announcement out of the box.",
        ],
        callout: {
          type: 'warning',
          title: 'Clickable <div> Trap',
          content: 'Never write <div onClick={...}> for actions. Use <button type="button"> for UI actions and <a href="..."> for navigation.',
        },
      },
      {
        heading: 'Buttons vs Links: The Clean Split',
        paragraphs: [
          "Simple rule: Links (<a href>) go somewhere (URLs, anchors); Buttons (<button>) do something (open a modal, submit a quiz, toggle theme).",
        ],
        callout: {
          type: 'tip',
          title: 'Keyboard Test',
          content: 'Try navigating your finished webpage using ONLY the Tab, Shift+Tab, and Enter keys. Every interactive action should work smoothly!',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'native_controls.html',
      code: `<nav>
  <a href="/pricing">View Plus Plans</a>
  <button type="button">Toggle Dark Mode</button>
</nav>`,
      explanation: 'Navigation uses <a> with href while in-page UI actions use <button type="button">.',
    },
    tryIt: {
      prompt: 'Convert the broken clickable <div> into an accessible native <button type="button">.',
      hint: 'Replace <div class="btn"> with <button type="button">.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Fix Non-Semantic Interactive Controls',
      instructions: 'Replace the clickable <div> with a proper <button type="button"> and include one navigation <a href="...">.',
      starterCode: `<div class="btn">Mark Complete</div>
<div class="link">Back to School</div>`,
      solutionCode: `<button type="button">Mark Complete</button>
<a href="#school">Back to School</a>`,
      hint: 'Use <button type="button"> for "Mark Complete" and <a href="#school"> for "Back to School".',
      tests: [
        { description: 'Uses native <button type="button">', testCase: "!!doc.querySelector('button[type=\"button\"]')" },
        { description: 'Uses native <a href>', testCase: "!!doc.querySelector('a[href]')" },
        { description: 'No leftover <div> controls', testCase: "doc.querySelectorAll('div').length === 0" },
      ],
    },
    keyTakeaways: [
      'Always prefer native <button> and <a href> over ARIA-patched <div> elements.',
      'Links go somewhere (URLs); buttons perform actions (submit, toggle, open).',
      'Native buttons automatically support Tab focus, Enter, and Spacebar activation.',
    ],
    quiz: {
      id: 'quiz_html_4_1_1',
      question: 'According to the First Rule of ARIA, what should you use instead of `<div role="button" tabindex="0">`?',
      options: [
        '<span role="button">',
        'A native <button> element',
        '<a href="#">',
        '<input type="text">',
      ],
      correctIndex: 1,
      explanation: 'Always prefer native semantic HTML (<button>) over adding ARIA roles to generic <div> tags.',
    },
  },

  'aria-labels-and-live-regions': {
    id: 'les_html_4_1_2',
    slug: 'aria-labels-and-live-regions',
    title: 'aria-label, aria-expanded & Live Announcements',
    summary: 'Making icon buttons and dynamic status updates crystal clear to assistive tech.',
    estimatedMinutes: 9,
    xpReward: 35,
    hook: "What does a screen reader say when it lands on a close button that only displays an 'X' icon SVG? Often 'button, unlabeled'! Let's give icon buttons and live status banners clear voices.",
    conceptSections: [
      {
        heading: 'Naming Icon-Only Controls with aria-label',
        paragraphs: [
          "Whenever a button contains only an icon (like a magnifying glass, hamburger menu, or close X), add `aria-label=\"Close dialog\"` so blind learners hear a clear action name.",
          "For toggleable menus or accordions, add `aria-expanded=\"false\"` (or \"true\" when open) so assistive tech announces whether the menu is collapsed or expanded.",
        ],
        callout: {
          type: 'tip',
          title: 'Put aria-hidden="true" on Decorative Icons',
          content: 'When an icon sits beside visible text (like a trash icon next to "Delete"), add aria-hidden="true" to the SVG so it isn\'t announced awkwardly.',
        },
      },
      {
        heading: 'Live Regions: `aria-live="polite"`',
        paragraphs: [
          "When code tests pass or a payment confirms without reloading the page, adding `aria-live=\"polite\"` or `role=\"status\"` tells screen readers to announce the new status nicely when the user pauses.",
        ],
        callout: {
          type: 'note',
          title: 'Polite vs Assertive',
          content: 'Use aria-live="polite" for standard confirmations; save role="alert" for urgent error messages.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'aria_patterns.html',
      code: `<button type="button" aria-label="Close menu" aria-expanded="false">✕</button>
<div role="status" aria-live="polite">Lesson saved! +25 XP earned.</div>`,
      explanation: 'Gives the icon-only button an accessible label and announces status updates politely.',
    },
    tryIt: {
      prompt: 'Add an icon button with aria-label and a live status region using role="status" or aria-live="polite".',
      hint: '<button type="button" aria-label="Run code">▶</button><div aria-live="polite">Ready</div>',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Accessible Icon Button & Status Banner',
      instructions: 'Create a <button> with an `aria-label` attribute and a status element with `aria-live="polite"`.',
      starterCode: `<button type="button">✕</button>
<div>Ready to test</div>`,
      solutionCode: `<button type="button" aria-label="Close sidebar">✕</button>
<div role="status" aria-live="polite">Ready to test</div>`,
      hint: 'Add aria-label="Close sidebar" to the button and aria-live="polite" to the status div.',
      tests: [
        { description: 'Button has non-empty aria-label', testCase: "(doc.querySelector('button[aria-label]')?.getAttribute('aria-label')?.trim().length || 0) >= 3" },
        { description: 'Includes aria-live="polite" status element', testCase: "!!doc.querySelector('[aria-live=\"polite\"]')" },
      ],
    },
    keyTakeaways: [
      'Every icon-only button MUST have a descriptive `aria-label`.',
      'Use `aria-expanded` on buttons that toggle drawers, dropdowns, or menus.',
      'Use `aria-live="polite"` or `role="status"` to announce dynamic updates cleanly.',
    ],
    quiz: {
      id: 'quiz_html_4_1_2',
      question: 'Why should an icon-only close button (`✕`) include an `aria-label` attribute?',
      options: [
        'It makes the SVG icon render sharper on Retina screens',
        'It gives screen readers a clear spoken name instead of saying "unlabeled button"',
        'It automatically closes modals when clicked',
        'It hides the button on mobile viewports',
      ],
      correctIndex: 1,
      explanation: 'aria-label provides the accessible name read aloud by assistive technology when visible text is absent.',
    },
  },

  'meta-viewport-and-seo': {
    id: 'les_html_4_2_1',
    slug: 'meta-viewport-and-seo',
    title: 'Viewport, Description & Canonical Meta Tags',
    summary: 'Controlling mobile scaling and crafting crisp search engine snippets.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "The `<head>` of an HTML document is invisible on the canvas, yet it controls how Google ranks your page and whether mobile phones shrink your text into tiny unreadable ants!",
    conceptSections: [
      {
        heading: 'The Essential Mobile Viewport Tag',
        paragraphs: [
          "Without `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">`, mobile browsers pretend your site is 980px wide and zoom way out.",
          "Never add `user-scalable=no` or `maximum-scale=1`—that blocks low-vision readers from zooming in!",
        ],
        callout: {
          type: 'warning',
          title: 'Respect User Zoom',
          content: 'Disabling pinch-to-zoom with user-scalable=no fails WCAG accessibility audits.',
        },
      },
      {
        heading: 'Search Snippets & Canonical URLs',
        paragraphs: [
          "A concise `<title>` (50–60 chars) and `<meta name=\"description\">` (~140 chars) power your headline and summary in Google search results. `<link rel=\"canonical\">` prevents duplicate URL penalties.",
        ],
        callout: {
          type: 'tip',
          title: 'Every Page Needs a Unique Title',
          content: 'Avoid naming every route "Home" — use descriptive titles like "Python Loops · PupuPy School".',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'head_seo.html',
      code: `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PupuPy - Interactive Coding School</title>
<meta name="description" content="Learn HTML, CSS3, JS, and Python step by step.">
<link rel="canonical" href="https://pupupy.dev/school">`,
      explanation: 'Configures UTF-8 encoding, mobile viewport width, search snippet, and canonical URL.',
    },
    tryIt: {
      prompt: 'Add a <meta name="description"> and <link rel="canonical"> element.',
      hint: 'Use name="description" and content="..." inside <meta>.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'SEO Meta & Viewport Setup',
      instructions: 'Add a `<meta name="viewport" content="width=device-width, initial-scale=1.0">` and a `<meta name="description">` with a summary.',
      starterCode: `<!-- Add viewport and description meta tags -->
<h1>SEO Head Demo</h1>`,
      solutionCode: `<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Learn modern HTML, CSS3, JavaScript, and Python on PupuPy.">
<h1>SEO Head Demo</h1>`,
      hint: 'Include both <meta name="viewport" ...> and <meta name="description" content="...">. ',
      tests: [
        { description: 'Includes meta[name="viewport"]', testCase: "!!doc.querySelector('meta[name=\"viewport\"]')" },
        { description: 'Includes meta[name="description"]', testCase: "(doc.querySelector('meta[name=\"description\"]')?.getAttribute('content')?.length || 0) >= 10" },
      ],
    },
    keyTakeaways: [
      'Always include viewport width=device-width, initial-scale=1.0 without blocking zoom.',
      'Craft unique <title> and <meta name="description"> tags for every page.',
      'Use <link rel="canonical"> to declare the official URL for search engines.',
    ],
    quiz: {
      id: 'quiz_html_4_2_1',
      question: 'Why should you avoid adding `user-scalable=no` inside the viewport meta tag?',
      options: [
        'It breaks CSS Grid layouts',
        'It prevents low-vision users from zooming in on text',
        'It disables JavaScript event listeners',
        'It forces desktop browsers into mobile mode',
      ],
      correctIndex: 1,
      explanation: 'Blocking user zoom harms accessibility for learners with low vision who need larger text.',
    },
  },

  'opengraph-and-json-ld': {
    id: 'les_html_4_2_2',
    slug: 'opengraph-and-json-ld',
    title: 'OpenGraph Share Cards & Schema.org Basics',
    summary: 'Controlling how your site looks when shared on Telegram, X, and LinkedIn.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "When you paste a link into Telegram or LinkedIn, a rich preview card pops up with an image, bold title, and summary. That card comes straight from OpenGraph (`og:`) meta tags inside your HTML `<head>`!",
    conceptSections: [
      {
        heading: 'OpenGraph Properties',
        paragraphs: [
          "The essential OpenGraph tags are `og:title`, `og:description`, `og:type`, and `og:image`. Notice that OpenGraph uses `property=\"og:...\"` instead of `name=\"...\"`!",
        ],
        callout: {
          type: 'note',
          title: 'Use Absolute HTTPS URLs for og:image',
          content: 'Social crawlers cannot resolve relative paths like "/banner.png" — always supply a full https:// URL for og:image.',
        },
      },
      {
        heading: 'Structured Data with JSON-LD',
        paragraphs: [
          "Search engines read `<script type=\"application/ld+json\">` blocks using Schema.org vocabulary (like `Course` or `Organization`) to display rich ratings and curriculum details.",
        ],
        callout: {
          type: 'tip',
          title: 'Separate Data from Presentation',
          content: 'JSON-LD lives cleanly inside a script block without cluttering visible page HTML.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'social_cards.html',
      code: `<meta property="og:title" content="PupuPy - Interactive Coding School">
<meta property="og:description" content="Master HTML, CSS3, JS & Python step by step.">
<meta property="og:type" content="website">
<meta property="og:image" content="https://pupupy.dev/og-cover.png">`,
      explanation: 'Defines rich Telegram/WhatsApp/LinkedIn link preview metadata.',
    },
    tryIt: {
      prompt: 'Add og:title, og:description, and og:type meta tags using the property attribute.',
      hint: '<meta property="og:title" content="My App">',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Add OpenGraph Social Tags',
      instructions: 'Add `<meta property="og:title">` and `<meta property="og:description">` tags.',
      starterCode: `<!-- Add OpenGraph tags -->
<p>Social preview configured.</p>`,
      solutionCode: `<meta property="og:title" content="PupuPy Coding School">
<meta property="og:description" content="Interactive lessons in HTML, CSS3, JavaScript, and Python.">
<p>Social preview configured.</p>`,
      hint: 'Remember OpenGraph uses property="og:title" and property="og:description".',
      tests: [
        { description: 'Includes meta[property="og:title"]', testCase: "!!doc.querySelector('meta[property=\"og:title\"]')" },
        { description: 'Includes meta[property="og:description"]', testCase: "!!doc.querySelector('meta[property=\"og:description\"]')" },
      ],
    },
    keyTakeaways: [
      'OpenGraph meta tags use `property="og:..."` to power link share cards.',
      'Always provide a full absolute HTTPS URL for `og:image`.',
      'Schema.org JSON-LD describes structured entities like courses and organizations to search engines.',
    ],
    quiz: {
      id: 'quiz_html_4_2_2',
      question: 'Which attribute name do OpenGraph meta tags use instead of `name`?',
      options: ['og', 'property', 'rel', 'schema'],
      correctIndex: 1,
      explanation: 'OpenGraph tags use `property="og:title"`, `property="og:description"`, etc.',
    },
  },

  'performance-and-lazy-loading': {
    id: 'les_html_4_3_1',
    slug: 'performance-and-lazy-loading',
    title: 'Lazy Loading Images & Preconnecting Fonts',
    summary: 'Saving mobile data and boosting Core Web Vitals using pure HTML attributes.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "A long blog post might have 15 photos below the fold. Downloading all 15 photos immediately slows down the very first headline on mobile data. With one tiny HTML attribute, browsers wait until the user scrolls near an image!",
    conceptSections: [
      {
        heading: 'Native `loading="lazy"` & `decoding="async"`',
        paragraphs: [
          "Adding `loading=\"lazy\"` on below-the-fold `<img>` elements tells the browser to defer downloading them until needed.",
          "IMPORTANT: Never put `loading=\"lazy\"` on your main top hero image above the fold! Hero images should load immediately.",
        ],
        callout: {
          type: 'warning',
          title: 'Keep Hero Images Eager',
          content: 'Lazy-loading your top hero banner harms Largest Contentful Paint (LCP). Use loading="lazy" strictly for images further down the page.',
        },
      },
      {
        heading: 'Resource Hints: `rel="preconnect"`',
        paragraphs: [
          "Adding `<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">` starts the DNS/TLS handshake early before the font file is requested.",
        ],
        callout: {
          type: 'tip',
          title: 'Zero JavaScript Cost',
          content: 'Native HTML attributes like loading="lazy" require zero third-party JS libraries.',
        },
      },
    ],
    example: {
      language: 'html',
      filename: 'perf.html',
      code: `<link rel="preconnect" href="https://fonts.googleapis.com">
<img src="https://picsum.photos/seed/chart/400/200" alt="Progress ring chart" loading="lazy" decoding="async" width="400" height="200">`,
      explanation: 'Preconnects external font domains early and lazy-loads below-the-fold images.',
    },
    tryIt: {
      prompt: 'Add loading="lazy" and width/height attributes to an <img> element.',
      hint: '<img src="..." alt="..." loading="lazy" width="300" height="180">',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'Optimize Below-the-Fold Image',
      instructions: 'Configure the <img> tag with `loading="lazy"`, descriptive `alt` text, and `width`/`height` attributes.',
      starterCode: `<img src="https://picsum.photos/seed/perf/320/180" alt="Dashboard illustration">`,
      solutionCode: `<img src="https://picsum.photos/seed/perf/320/180" alt="Dashboard illustration" loading="lazy" decoding="async" width="320" height="180">`,
      hint: 'Add loading="lazy", width="320", and height="180".',
      tests: [
        { description: 'Uses loading="lazy"', testCase: "doc.querySelector('img')?.getAttribute('loading') === 'lazy'" },
        { description: 'Defines width and height', testCase: "!!doc.querySelector('img[width][height]')" },
      ],
    },
    keyTakeaways: [
      'Use `loading="lazy"` on below-the-fold images to save bandwidth and speed up initial load.',
      'Never lazy-load your top hero image.',
      'Provide `width` and `height` attributes to prevent jarring layout shifts.',
    ],
    quiz: {
      id: 'quiz_html_4_3_1',
      question: 'Which image should NOT have `loading="lazy"`?',
      options: [
        'Footer partner logos',
        'Images inside section 4 of a long tutorial',
        'The primary top hero banner visible immediately on load',
        'Gallery thumbnails at the bottom of the page',
      ],
      correctIndex: 2,
      explanation: 'Above-the-fold hero images should load eagerly so the page appears complete immediately.',
    },
  },

  'html-capstone-portfolio': {
    id: 'les_html_4_3_2',
    slug: 'html-capstone-portfolio',
    title: 'Capstone: Accessible Ethiopian Tech Event Page',
    summary: 'Build a complete single-file semantic event showcase with registration form.',
    estimatedMinutes: 12,
    xpReward: 50,
    hook: "Congratulations on reaching the HTML Master Class Capstone! Let's bring everything together—landmarks, headings, media figures, data tables, and validated forms—into one rock-solid, accessible webpage.",
    conceptSections: [
      {
        heading: 'Capstone Architecture Checklist',
        paragraphs: [
          "1. Wrap your title and navigation in `<header>` + `<nav>`.",
          "2. Wrap the primary showcase inside `<main>` with a single `<h1>` and logical `<h2>` sections.",
          "3. Include an accessible `<figure>` schedule or preview, plus a validated registration `<form>` with paired `<label>` elements.",
        ],
        callout: {
          type: 'tip',
          title: 'Built Without a Line of CSS Yet',
          content: 'Notice how readable a pure semantic HTML page already is—that proves your structure is solid before styling begins!',
        },
      },
      {
        heading: 'Graduating to CSS3',
        paragraphs: [
          "Once all tests pass here, you are ready to paint and arrange your structure in Track 2: CSS3 & Modern Layouts!",
        ],
      },
    ],
    example: {
      language: 'html',
      filename: 'addis_dev_summit.html',
      code: `<header>
  <h1>Addis Code Summit 2026</h1>
  <nav><a href="#register">Register</a></nav>
</header>
<main>
  <section id="about">
    <h2>Workshops</h2>
    <p>Hands-on HTML, CSS3, JS, and Python tracks.</p>
  </section>
  <section id="register">
    <h2>Reserve Your Seat</h2>
    <form>
      <label for="attendee">Full Name</label>
      <input id="attendee" type="text" required>
      <button type="submit">Confirm Seat</button>
    </form>
  </section>
</main>
<footer><p>Hosted by PupuPy Community</p></footer>`,
      explanation: 'Combines landmarks, semantic headings, navigation, and validated registration form.',
    },
    tryIt: {
      prompt: 'Complete the Addis Code Summit capstone page passing all 4 semantic & accessibility checks.',
      hint: 'Make sure <header>, <main> (with 1 <h1> and >=2 <section>s), a <form> with linked <label>, and <footer> are present.',
    },
    exercise: {
      language: 'HTML_CSS',
      title: 'HTML Master Class Capstone Project',
      instructions: 'Build an event page with <header>, <main> (1 <h1>, 2 <section> blocks), a validated <form> with a linked <label>, and <footer>.',
      starterCode: `<header>
  <h1>Addis Code Summit</h1>
</header>
<main>
  <!-- Add two sections, including one with a validated registration form -->
</main>
<!-- Add footer -->`,
      solutionCode: `<header>
  <h1>Addis Code Summit</h1>
  <nav><a href="#register">Register</a></nav>
</header>
<main>
  <section>
    <h2>About the Event</h2>
    <p>Learn modern web development and Python automation together.</p>
  </section>
  <section id="register">
    <h2>Register Now</h2>
    <form>
      <label for="reg-email">Email Address</label>
      <input id="reg-email" type="email" required>
      <button type="submit">Register</button>
    </form>
  </section>
</main>
<footer>
  <p>PupuPy School of Code</p>
</footer>`,
      hint: 'Ensure <header>, <main>, 2 <section> tags, a <form> with linked label/required input, and <footer> exist.',
      tests: [
        { description: 'Uses <header>, <main>, and <footer>', testCase: "!!doc.querySelector('header') && !!doc.querySelector('main') && !!doc.querySelector('footer')" },
        { description: 'Has exactly 1 <h1> and >= 2 <section> blocks', testCase: "doc.querySelectorAll('h1').length === 1 && doc.querySelectorAll('main section').length >= 2" },
        { description: 'Form has linked <label> and required input', testCase: "(() => { const f = doc.querySelector('form label')?.getAttribute('for'); return !!f && !!doc.getElementById(f) && !!doc.querySelector('form input[required]'); })()" },
        { description: 'Has submit button', testCase: "!!doc.querySelector('form button[type=\"submit\"]')" },
      ],
    },
    keyTakeaways: [
      'Great web apps start with rock-solid semantic landmarks before styling.',
      'Accessibility, SEO, and validation work naturally when native elements are chosen properly.',
      'You have completed the full HTML Foundations track architecture!',
    ],
    quiz: {
      id: 'quiz_html_4_3_2',
      question: 'Which checklist item best verifies a clean HTML capstone before moving to CSS?',
      options: [
        'Every element is wrapped in a <div>',
        'One <h1>, clear <header>/<main>/<footer> landmarks, and label-paired form inputs',
        'Inline style attributes on every tag',
        'All buttons replaced by <span> tags',
      ],
      correctIndex: 1,
      explanation: 'Clear landmarks, single <h1> hierarchy, and accessible labeled controls form the ideal HTML foundation.',
    },
  },
};
