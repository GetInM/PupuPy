import { LessonContentItem } from '../../types/lesson';

export const EXPANDED_PYTHON_LESSONS: Record<string, LessonContentItem> = {
  'python-etb-receipt-formatter-activity': {
    id: 'les_py_1_4_1',
    slug: 'python-etb-receipt-formatter-activity',
    title: 'Activity: Format ETB Invoice Summary',
    summary: 'Practice f-strings, arithmetic, and loops to generate a clean Ethiopian Birr payment summary in Python.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Clean formatting makes receipts human-friendly! Let's calculate cart totals with loops and format crisp Ethiopian Birr totals using Python f-strings.",
    conceptSections: [
      {
        heading: 'Formatting Currency Cleanly with f-Strings',
        paragraphs: [
          'Using `f"{amount:,.2f} ETB"` formats numbers cleanly with comma separators and two decimal places automatically.',
          'Accumulating a `for price in prices:` loop computes subtotals cleanly in 3 readable lines.',
        ],
        callout: {
          type: 'tip',
          title: 'Built-In sum() Helper',
          content: 'Python provides `sum(prices)` right out of the box when you just want the total of numeric lists.',
        },
      },
      {
        heading: 'Integer vs Float Totals',
        paragraphs: [
          'Notice how `int` quantities stay exact when adding ETB integer amounts.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'invoice.py',
      code: `items = [499, 250]
total_etb = sum(items)
label = f"Total: {total_etb} ETB"
print(label)`,
      explanation: 'Computes the list sum and formats an f-string invoice summary.',
    },
    tryIt: {
      prompt: 'Define `format_invoice(name, amounts)` returning `f"{name}: {sum(amounts)} ETB"`.',
      hint: 'Compute `total = sum(amounts)` and return `f"{name}: {total} ETB"`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Build format_invoice(name, amounts)',
      instructions: 'Define `format_invoice(name, amounts)` that sums `amounts` and returns the formatted string `"{name}: {total} ETB"`.',
      starterCode: `def format_invoice(name, amounts):
    # Compute total and return f-string
    return ""`,
      solutionCode: `def format_invoice(name, amounts):
    total = sum(amounts)
    return f"{name}: {total} ETB"`,
      hint: 'Write `total = sum(amounts)` then `return f"{name}: {total} ETB"`.',
      tests: [
        { description: 'Formats multi-item ETB invoice', testCase: "assert format_invoice('Hana', [499, 101]) == 'Hana: 600 ETB'" },
        { description: 'Handles empty amounts list cleanly', testCase: "assert format_invoice('Abebe', []) == 'Abebe: 0 ETB'" },
      ],
    },
    keyTakeaways: [
      'Use `sum()` or a `for` accumulator to compute numeric totals.',
      'Prefix strings with `f"..."` to interpolate expressions cleanly.',
      'Keep formatting logic inside pure reusable Python functions.',
    ],
    quiz: {
      id: 'quiz_py_1_4_1',
      question: 'What does `f"{150 + 50} ETB"` evaluate to in Python?',
      options: ['"150 + 50 ETB"', '"200 ETB"', 'TypeError', '"f200 ETB"'],
      correctIndex: 1,
      explanation: 'Expressions inside curly braces of an f-string are evaluated first and converted to text.',
    },
  },

  'python-tag-dedup-activity': {
    id: 'les_py_2_4_1',
    slug: 'python-tag-dedup-activity',
    title: 'Activity: Tag Deduplicator & Word Counter',
    summary: 'Combine Python sets, dictionaries, and comprehensions to clean duplicate course tags and count occurrences.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "User-submitted tags often arrive messy: uppercase, whitespace, and duplicates! Let's clean and count tags cleanly using Python sets and dicts.",
    conceptSections: [
      {
        heading: 'Normalizing Strings Inside Comprehensions',
        paragraphs: [
          'Write `[t.strip().lower() for t in tags if t.strip()]` to strip whitespace, lowercase text, and ignore blank entries in a single line.',
          'Wrap the result in `set(...)` or `sorted(set(...))` to keep only unique tags in alphabetical order.',
        ],
        callout: {
          type: 'note',
          title: 'Safe Counting with dict.get()',
          content: 'Write `counts[tag] = counts.get(tag, 0) + 1` to count frequencies without raising a `KeyError`.',
        },
      },
      {
        heading: 'Sorted Unique Outputs',
        paragraphs: [
          'Converting a `set` via `sorted(...)` returns a deterministic list ready for JSON APIs or UI chips.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'tags.py',
      code: `raw = [" Python ", "html", "python", "CSS"]
unique_sorted = sorted({t.strip().lower() for t in raw if t.strip()})
print(unique_sorted)`,
      explanation: 'Strips whitespace, lowercases, removes duplicates via set comprehension, and sorts alphabetically.',
    },
    tryIt: {
      prompt: 'Write `clean_unique_tags(tags)` returning a sorted list of unique lowercase trimmed non-empty tags.',
      hint: 'Return `sorted({t.strip().lower() for t in tags if t.strip()})`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Clean & Deduplicate Course Tags',
      instructions: 'Implement `clean_unique_tags(tags)` returning a sorted list of unique non-empty trimmed lowercase tags.',
      starterCode: `def clean_unique_tags(tags):
    # Clean whitespace/casing, deduplicate, and return sorted list
    return []`,
      solutionCode: `def clean_unique_tags(tags):
    return sorted({t.strip().lower() for t in tags if t.strip()})`,
      hint: 'Use a set comprehension `{t.strip().lower() for t in tags if t.strip()}` wrapped in `sorted(...)`.',
      tests: [
        { description: 'Deduplicates casing & whitespace and sorts', testCase: "assert clean_unique_tags([' Python ', 'HTML', 'python', '  ']) == ['html', 'python']" },
        { description: 'Handles empty list', testCase: "assert clean_unique_tags([]) == []" },
      ],
    },
    keyTakeaways: [
      'Normalize whitespace and case before deduplicating strings.',
      'Set comprehensions `{...}` remove duplicates automatically.',
      'Wrap sets in `sorted(...)` whenever predictable ordering matters.',
    ],
    quiz: {
      id: 'quiz_py_2_4_1',
      question: 'Which Python expression removes duplicates from a list AND guarantees alphabetical order?',
      options: ['list(tags)', 'set(tags)', 'sorted(set(tags))', 'tuple(tags)'],
      correctIndex: 2,
      explanation: '`set(tags)` eliminates duplicates and `sorted(...)` returns a deterministically sorted list.',
    },
  },

  'python-course-badge-class-activity': {
    id: 'les_py_3_4_1',
    slug: 'python-course-badge-class-activity',
    title: 'Activity: StudentProgress Class & XP Guard',
    summary: 'Design an OOP class with validation guards, custom ValueError raises, and clean instance methods.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "Can a malicious bug subtract -500 XP from a student's score? Let's guard state mutations inside a real Python OOP class!",
    conceptSections: [
      {
        heading: 'Enforcing Invariants Inside Methods',
        paragraphs: [
          'Instead of letting external code mutate attributes blindly, expose an `.award_xp(points)` method that raises `ValueError` whenever `points <= 0`.',
          'Track completed lesson IDs in a `set` or deduplicated list so repeating a lesson review stays clean.',
        ],
        callout: {
          type: 'warning',
          title: 'Never Use Mutable Defaults in __init__',
          content: 'Always initialize `self.completed = set()` inside `__init__`, never as a default parameter `completed=set()`.',
        },
      },
      {
        heading: 'Readable String Representation',
        paragraphs: [
          'Add helpful methods like `level_rank()` returning learner rank strings dynamically.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'progress_model.py',
      code: `class StudentProgress:
    def __init__(self, name):
        self.name = name
        self.xp = 0

    def award_xp(self, amount):
        if amount <= 0:
            raise ValueError("XP amount must be positive")
        self.xp += amount`,
      explanation: 'Encapsulates learner XP state and rejects non-positive updates.',
    },
    tryIt: {
      prompt: 'Build `StudentProgress(name)` with `xp = 0`, `award_xp(amount)` raising `ValueError` if `amount <= 0`, and `has_plus_rank()` returning `True` when `xp >= 100`.',
      hint: 'Check `if amount <= 0: raise ValueError("Positive XP required")` before adding to `self.xp`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Build Guarded StudentProgress Class',
      instructions: 'Create class `StudentProgress` with `__init__(self, name)` setting `self.xp = 0`, `award_xp(self, amount)` raising `ValueError` if `amount <= 0`, and `has_badge(self)` returning `self.xp >= 100`.',
      starterCode: `class StudentProgress:
    def __init__(self, name):
        self.name = name
        self.xp = 0

    def award_xp(self, amount):
        pass

    def has_badge(self):
        return False`,
      solutionCode: `class StudentProgress:
    def __init__(self, name):
        self.name = name
        self.xp = 0

    def award_xp(self, amount):
        if amount <= 0:
            raise ValueError("XP must be positive")
        self.xp += amount

    def has_badge(self):
        return self.xp >= 100`,
      hint: 'Raise `ValueError` when `amount <= 0`, add `amount` to `self.xp`, and return `self.xp >= 100` in `has_badge()`.',
      tests: [
        { description: 'Accumulates positive XP and detects badge milestone', testCase: "s = StudentProgress('Sara'); s.award_xp(60); assert not s.has_badge(); s.award_xp(50); assert s.xp == 110 and s.has_badge()" },
        { description: 'Raises ValueError for zero or negative XP', testCase: "s2 = StudentProgress('Test')\ntry:\n    s2.award_xp(-10)\n    assert False, 'Expected ValueError'\nexcept ValueError:\n    assert True" },
      ],
    },
    keyTakeaways: [
      'Protect object state by validating inputs inside class methods.',
      'Raise `ValueError` clearly when business rules are violated.',
      'Compute derived states like `has_badge()` dynamically from `self.xp`.',
    ],
    quiz: {
      id: 'quiz_py_3_4_1',
      question: 'Which Python built-in exception should you raise when a function receives an invalid numeric argument like `-50` XP?',
      options: ['SyntaxError', 'ValueError', 'ImportError', 'StopIteration'],
      correctIndex: 1,
      explanation: '`ValueError` signals that an argument has the right type (e.g. int) but an invalid domain value.',
    },
  },

  'python-json-telemetry-activity': {
    id: 'les_py_4_4_1',
    slug: 'python-json-telemetry-activity',
    title: 'Activity: JSON Completion Report Builder',
    summary: 'Parse raw JSON event logs with json.loads(), filter completed lessons, and summarize learner XP totals.',
    estimatedMinutes: 10,
    xpReward: 50,
    hook: "Web APIs speak JSON! Let's build a Python telemetry analyzer that parses raw JSON event logs and generates a clean completion summary.",
    conceptSections: [
      {
        heading: 'Deserializing JSON Safely',
        paragraphs: [
          'Call `json.loads(payload)` to convert raw JSON text into native Python lists and dictionaries.',
          'Once parsed, list comprehensions and `sum()` process hundreds of records cleanly.',
        ],
        callout: {
          type: 'tip',
          title: 'Defensive `.get()` Access',
          content: 'Always read optional fields using `ev.get("xp", 0)` so partial event records never crash your pipeline.',
        },
      },
      {
        heading: 'Serializing Clean Summary JSON',
        paragraphs: [
          'Return a Python dictionary—or call `json.dumps(summary)`—so downstream dashboards can consume your analytics effortlessly.',
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'telemetry.py',
      code: `import json

def count_completed(raw_json):
    events = json.loads(raw_json)
    return sum(1 for e in events if e.get("completed") is True)`,
      explanation: 'Parses JSON string and counts records marked as completed.',
    },
    tryIt: {
      prompt: 'Implement `summarize_telemetry(raw_json)` using `json.loads` to return `{"completed_count": ..., "total_xp": ...}` for completed events.',
      hint: 'Filter `[e for e in events if e.get("completed")]` then compute count and `sum(e.get("xp", 0) for e in done)`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Build JSON Telemetry Summary Pipeline',
      instructions: 'Write `summarize_telemetry(raw_json)` parsing `raw_json` with `json.loads` and returning `{"completed_count": n, "total_xp": xp}` counting only events where `completed` is `True`.',
      starterCode: `import json

def summarize_telemetry(raw_json):
    # Parse raw_json and summarize completed events
    return {"completed_count": 0, "total_xp": 0}`,
      solutionCode: `import json

def summarize_telemetry(raw_json):
    events = json.loads(raw_json)
    done = [e for e in events if e.get("completed") is True]
    return {
        "completed_count": len(done),
        "total_xp": sum(e.get("xp", 0) for e in done),
    }`,
      hint: 'Parse `events = json.loads(raw_json)`, filter `e.get("completed") is True`, and sum `e.get("xp", 0)`.',
      tests: [
        { description: 'Summarizes completed events accurately', testCase: "assert summarize_telemetry('[{\"completed\":true,\"xp\":25},{\"completed\":false,\"xp\":30},{\"completed\":true,\"xp\":40}]') == {'completed_count': 2, 'total_xp': 65}" },
        { description: 'Handles empty JSON array', testCase: "assert summarize_telemetry('[]') == {'completed_count': 0, 'total_xp': 0}" },
      ],
    },
    keyTakeaways: [
      '`json.loads()` parses JSON strings into Python dicts and lists.',
      'Use `.get(key, default)` when reading API telemetry records.',
      'Combine comprehensions and `sum()` to build crisp analytics summaries.',
    ],
    quiz: {
      id: 'quiz_py_4_4_1',
      question: 'Which Python function parses a raw JSON text string into native Python lists or dictionaries?',
      options: ['json.dumps()', 'json.loads()', 'json.stringify()', 'json.parse()'],
      correctIndex: 1,
      explanation: '`json.loads()` ("load string") deserializes a JSON string into Python objects.',
    },
  },
};
