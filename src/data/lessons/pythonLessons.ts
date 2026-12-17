import { LessonContentItem } from '../../types/lesson';

export const PYTHON_LESSONS: Record<string, LessonContentItem> = {
  // ============================================================================
  // LEVEL 1: BEGINNER (PRO)
  // ============================================================================
  'python-print-and-indentation': {
    id: 'les_py_1_1_1',
    slug: 'python-print-and-indentation',
    title: 'Hello Python: print() & The Indentation Rule',
    summary: 'Why Python uses clean whitespace instead of curly braces.',
    estimatedMinutes: 6,
    xpReward: 30,
    hook: "Say goodbye to semicolons and curly braces! Python was designed so that reading code feels like reading plain English—and PupuPy runs real Python right inside your browser via a sandboxed Web Worker!",
    conceptSections: [
      {
        heading: 'Your First `print()` Output',
        paragraphs: [
          "To display text or numbers in Python, call `print(\"Hello PupuPy!\")`. You do not need a semicolon at the end of lines.",
        ],
        callout: {
          type: 'note',
          title: 'Indentation Is Syntax in Python',
          content: 'Python groups code inside `if` blocks, loops, and functions using consistent 4-space indentation instead of `{ ... }`. Never mix tabs and spaces!',
        },
      },
      {
        heading: 'Comments with `#`',
        paragraphs: [
          "Start helpful notes with `#`. Python ignores everything after `#` on that line.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'hello.py',
      code: `# Welcome to Python Beginner
print("Selam, Python!")
if True:
    print("Clean 4-space indentation works!")`,
      explanation: 'Prints strings cleanly and demonstrates indented code block structure.',
    },
    tryIt: {
      prompt: 'Define `greeting = "Hello Python"` and print it using `print(greeting)`.',
      hint: 'greeting = "Hello Python"\nprint(greeting)',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Print Your First Python Message',
      instructions: 'Create a variable `greeting = "Hello PupuPy"` and print it with `print(greeting)`.',
      starterCode: `# Assign greeting and print it
greeting = ""
`,
      solutionCode: `greeting = "Hello PupuPy"
print(greeting)`,
      hint: 'Set greeting = "Hello PupuPy" and call print(greeting).',
      tests: [
        { description: 'greeting equals "Hello PupuPy"', testCase: "assert greeting == 'Hello PupuPy'" },
      ],
    },
    keyTakeaways: [
      'Use `print(...)` to output values to the console.',
      'Python uses 4-space indentation to group blocks instead of curly braces.',
      'Comments start with `#`.',
    ],
    quiz: {
      id: 'quiz_py_1_1_1',
      question: 'How does Python mark which lines belong inside an `if` block or function body?',
      options: [
        'Curly braces { }',
        'Consistent indentation (usually 4 spaces)',
        'Semicolons ;',
        'begin and end keywords',
      ],
      correctIndex: 1,
      explanation: 'Python uses consistent whitespace indentation to define code blocks.',
    },
  },

  'python-variables-and-fstrings': {
    id: 'les_py_1_1_2',
    slug: 'python-variables-and-fstrings',
    title: 'Variables, Numbers & Expressive f-Strings',
    summary: 'Formatting dynamic messages cleanly with f"Hello {name}!".',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "No `let` or `const` needed! In Python, simply write `xp = 50` and `name = 'Hana'`. Want to combine them cleanly? Prefix any string with `f` and drop `{variables}` straight inside!",
    conceptSections: [
      {
        heading: 'Clean `snake_case` & Dynamic Types',
        paragraphs: [
          "Python convention names multi-word variables in lowercase with underscores: `daily_streak = 5`, `pass_price_etb = 499`.",
          "Division `/` always produces a float (`5 / 2 == 2.5`), while floor division `//` drops decimals (`5 // 2 == 2`).",
        ],
        callout: {
          type: 'tip',
          title: 'f-Strings Format Decimals Too!',
          content: 'Write `f"{amount:.2f} ETB"` to format floats cleanly to two decimal places!',
        },
      },
      {
        heading: 'Booleans Are Capitalized in Python!',
        paragraphs: [
          "Notice Python writes `True` and `False` with a capital first letter (unlike lowercase `true`/`false` in JavaScript).",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'fstrings.py',
      code: `learner = "Abebe"
xp = 150
badge = f"{learner} has {xp} XP!"
print(badge)`,
      explanation: 'Embeds Python variables inside an f-string cleanly.',
    },
    tryIt: {
      prompt: 'Create `summary = f"{track}: {levels} levels"` using variables `track = "Python"` and `levels = 4`.',
      hint: 'summary = f"{track}: {levels} levels"',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Format an f-String Badge',
      instructions: 'Set `track = "Python"`, `levels = 4`, and `summary` using an f-string to produce `"Python has 4 levels"`.',
      starterCode: `track = "Python"
levels = 4
summary = ""
`,
      solutionCode: `track = "Python"
levels = 4
summary = f"{track} has {levels} levels"
print(summary)`,
      hint: 'Assign summary = f"{track} has {levels} levels".',
      tests: [
        { description: 'summary equals "Python has 4 levels"', testCase: "assert summary == 'Python has 4 levels'" },
      ],
    },
    keyTakeaways: [
      'Python variables use `snake_case` without `let` or `const` keywords.',
      'Booleans are capitalized: `True` and `False`.',
      'f-strings (`f"..."`) format variables and expressions cleanly.',
    ],
    quiz: {
      id: 'quiz_py_1_1_2',
      question: 'What does `7 // 2` evaluate to in Python?',
      options: ['3.5', '3', '4', '1'],
      correctIndex: 1,
      explanation: '`//` performs integer floor division, returning `3`.',
    },
  },

  'python-if-elif-else': {
    id: 'les_py_1_2_1',
    slug: 'python-if-elif-else',
    title: 'Branching Logic: if, elif, and else',
    summary: 'Evaluating quiz pass marks and ETB discount tiers cleanly.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "Python turns `else if` into one crisp word: `elif`, and swaps `&&` / `||` / `!` for plain English words `and`, `or`, `not`!",
    conceptSections: [
      {
        heading: 'Readable English Operators',
        paragraphs: [
          "Check multiple conditions cleanly: `if score >= 90: ... elif score >= 70: ... else: ...`. Remember the colon `:` at the end of every branch line!",
        ],
        callout: {
          type: 'warning',
          title: 'Do Not Forget the Colon (:)',
          content: 'Every `if`, `elif`, `else`, `for`, `while`, and `def` line in Python MUST end with a colon `:`!',
        },
      },
      {
        heading: 'Chained Comparisons!',
        paragraphs: [
          "In Python, you can even write math-style bounds like `if 0 <= score <= 100:` directly!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'grade.py',
      code: `def evaluate_quiz(score):
    if score >= 70:
        return "PASSED"
    return "RETRY"`,
      explanation: 'Checks quiz pass threshold cleanly using `if` and `:`.',
    },
    tryIt: {
      prompt: 'Write `classify_tier(global_order, has_plus)` returning `"UNLOCKED"` or `"LOCKED"`.',
      hint: 'if global_order <= 2 or has_plus: return "UNLOCKED"',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Python Access Gate Logic',
      instructions: 'Write `def access_status(global_order, has_plus):` returning `"UNLOCKED"` if `global_order <= 2 or has_plus` is True, otherwise `"LOCKED"`.',
      starterCode: `def access_status(global_order, has_plus):
    # Return "UNLOCKED" or "LOCKED"
    pass
`,
      solutionCode: `def access_status(global_order, has_plus):
    if global_order <= 2 or has_plus:
        return "UNLOCKED"
    return "LOCKED"`,
      hint: 'Use `if global_order <= 2 or has_plus:` and remember indentation + colons.',
      tests: [
        { description: 'Free level 1 unlocked', testCase: "assert access_status(1, False) == 'UNLOCKED'" },
        { description: 'Pro level 5 locked without Plus', testCase: "assert access_status(5, False) == 'LOCKED'" },
        { description: 'Pro level 5 unlocked with Plus', testCase: "assert access_status(5, True) == 'UNLOCKED'" },
      ],
    },
    keyTakeaways: [
      'Use `if`, `elif`, `else` ending with `:` and 4-space indentation.',
      'Combine booleans with plain English `and`, `or`, `not`.',
    ],
    quiz: {
      id: 'quiz_py_1_2_1',
      question: 'Which logical keywords replace JavaScript `&&` and `||` in Python?',
      options: ['and / or', '& / |', 'all / any', 'both / either'],
      correctIndex: 0,
      explanation: 'Python uses readable `and`, `or`, and `not` operators.',
    },
  },

  'python-strings-and-slicing': {
    id: 'les_py_1_2_2',
    slug: 'python-strings-and-slicing',
    title: 'String Methods & Pythonic Slicing [start:end]',
    summary: 'Cleaning messy text with .strip(), .lower(), .split(), and slice indexing.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Real-world user inputs arrive messy: extra spaces, mixed capital letters, trailing newlines. Python's `.strip()`, `.lower()`, and `[start:end]` slicing clean them effortlessly!",
    conceptSections: [
      {
        heading: 'Slicing Without Off-By-One Stress',
        paragraphs: [
          "`text[0:4]` grabs characters 0, 1, 2, 3 (stopping BEFORE index 4). `text[-4:]` grabs the last 4 characters! `text[::-1]` reverses a string cleanly.",
        ],
        callout: {
          type: 'tip',
          title: 'Strings Are Immutable',
          content: 'Methods like `s.strip()` and `s.lower()` return a NEW clean string—remember to store the result (`clean = s.strip().lower()`).',
        },
      },
      {
        heading: 'Splitting & Joining Words',
        paragraphs: [
          "`words = sentence.split()` splits on whitespace into a list; `'-'.join(words)` glues them into a URL slug!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'slugify.py',
      code: `raw = "  Python Basics  "
slug = "-".join(raw.strip().lower().split())
print(slug)  # "python-basics"`,
      explanation: 'Chains `.strip()`, `.lower()`, `.split()`, and `.join()` to craft a clean URL slug.',
    },
    tryIt: {
      prompt: 'Write `make_slug(title)` converting `"  Hello World  "` into `"hello-world"`.',
      hint: 'return "-".join(title.strip().lower().split())',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Lesson URL Slug Generator',
      instructions: 'Write `def make_slug(title):` that strips outer whitespace, lowercases, and joins words with `"-"`.',
      starterCode: `def make_slug(title):
    # Clean and join with "-"
    pass
`,
      solutionCode: `def make_slug(title):
    return "-".join(title.strip().lower().split())`,
      hint: 'Return "-".join(title.strip().lower().split()).',
      tests: [
        { description: 'Converts "  Python Loops  " to "python-loops"', testCase: "assert make_slug('  Python Loops  ') == 'python-loops'" },
        { description: 'Handles extra internal spaces cleanly', testCase: "assert make_slug('HTML   Basics') == 'html-basics'" },
      ],
    },
    keyTakeaways: [
      'Slicing `s[start:stop]` includes `start` and excludes `stop`.',
      'Chain `.strip().lower().split()` to normalize messy user input.',
    ],
    quiz: {
      id: 'quiz_py_1_2_2',
      question: 'Given `word = "PupuPy"`, what does `word[-2:]` evaluate to?',
      options: ['"Pu"', '"Py"', '"up"', '"yP"'],
      correctIndex: 1,
      explanation: 'Negative index `-2` starts 2 characters from the end, slicing `"Py"`.',
    },
  },

  'python-for-loops-and-range': {
    id: 'les_py_1_3_1',
    slug: 'python-for-loops-and-range',
    title: 'For Loops, range() & Accumulator Patterns',
    summary: 'Summing series, generating multiplication tables, and counting items.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Forget `for (let i = 0; i < n; i++)`! Python `for` loops read like poetry: `for item in items:` or `for step in range(1, 6):`.",
    conceptSections: [
      {
        heading: 'How `range(start, stop)` Works',
        paragraphs: [
          "`range(5)` yields `0, 1, 2, 3, 4`. `range(1, 6)` yields `1, 2, 3, 4, 5` (inclusive start, exclusive stop). Add a third step argument like `range(0, 10, 2)` for even numbers!",
        ],
        callout: {
          type: 'tip',
          title: 'Get Both Index and Item with `enumerate()`',
          content: 'Write `for idx, title in enumerate(lessons, start=1):` instead of managing manual counter variables!',
        },
      },
      {
        heading: 'Built-In `sum()` Power',
        paragraphs: [
          "Python even includes `sum(range(1, n + 1))` right out of the box—though understanding accumulator loops builds strong algorithmic thinking!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'loops.py',
      code: `total_xp = 0
for lesson_num in range(1, 5):
    total_xp += 25
print(total_xp)  # 100`,
      explanation: 'Loops 4 times (`1, 2, 3, 4`) accumulating 25 XP each step.',
    },
    tryIt: {
      prompt: 'Write `sum_evens(n)` summing all even numbers from `2` up to `n` inclusive.',
      hint: 'Use `range(2, n + 1, 2)` inside a loop or `sum()`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Sum Even Numbers with range()',
      instructions: 'Write `def sum_evens(n):` returning the sum of all even integers from `2` up to `n` inclusive.',
      starterCode: `def sum_evens(n):
    total = 0
    # Loop over even numbers up to n
    return total
`,
      solutionCode: `def sum_evens(n):
    total = 0
    for num in range(2, n + 1, 2):
        total += num
    return total`,
      hint: 'Loop `for num in range(2, n + 1, 2): total += num`.',
      tests: [
        { description: 'sum_evens(6) == 12 (2+4+6)', testCase: "assert sum_evens(6) == 12" },
        { description: 'sum_evens(7) == 12', testCase: "assert sum_evens(7) == 12" },
        { description: 'sum_evens(1) == 0', testCase: "assert sum_evens(1) == 0" },
      ],
    },
    keyTakeaways: [
      '`range(start, stop, step)` generates integer sequences lazily without wasting memory.',
      'Use `enumerate(items)` whenever you need both index and item.',
    ],
    quiz: {
      id: 'quiz_py_1_3_1',
      question: 'Which values does `list(range(1, 5))` produce?',
      options: ['[0, 1, 2, 3, 4, 5]', '[1, 2, 3, 4]', '[1, 2, 3, 4, 5]', '[0, 1, 2, 3, 4]'],
      correctIndex: 1,
      explanation: '`range(1, 5)` starts at 1 and stops right before 5: `[1, 2, 3, 4]`.',
    },
  },

  'python-while-break-continue': {
    id: 'les_py_1_3_2',
    slug: 'python-while-break-continue',
    title: 'While Loops, break & continue Control',
    summary: 'Repeating until a condition is met and exiting safely.',
    estimatedMinutes: 7,
    xpReward: 30,
    hook: "When you don't know ahead of time how many attempts a learner needs before passing a quiz, a `while` loop keeps retrying until success—with `break` and `continue` steering execution!",
    conceptSections: [
      {
        heading: 'Using `break` and `continue` Clearly',
        paragraphs: [
          "`continue` skips the rest of the current iteration and jumps to the next pass. `break` exits the enclosing loop immediately!",
        ],
        callout: {
          type: 'warning',
          title: 'Guard Against Infinite While Loops',
          content: 'Always verify that every branch inside a `while` loop either updates the condition variable or hits `break`!',
        },
      },
      {
        heading: 'Practical Early Exit',
        paragraphs: [
          "Stopping a search the moment you find a target (`break`) avoids scanning thousands of unneeded items.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'while_loop.py',
      code: `attempts = 0
while attempts < 3:
    attempts += 1
    if attempts == 2:
        break
print("Stopped at:", attempts)`,
      explanation: 'Demonstrates safe bounded while iteration with early `break`.',
    },
    tryIt: {
      prompt: 'Write `count_steps(target)` counting doublings from `1` until `>= target`.',
      hint: 'Start val = 1, steps = 0; while val < target: val *= 2; steps += 1.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Bounded While-Loop Doubling',
      instructions: 'Write `def doublings_needed(target):` starting `val = 1` and `steps = 0`, doubling `val` while `val < target`, and returning `steps`.',
      starterCode: `def doublings_needed(target):
    val = 1
    steps = 0
    # Loop while val < target
    return steps
`,
      solutionCode: `def doublings_needed(target):
    val = 1
    steps = 0
    while val < target:
        val *= 2
        steps += 1
    return steps`,
      hint: 'Inside while val < target:, run val *= 2 and steps += 1.',
      tests: [
        { description: 'target 1 => 0 steps', testCase: "assert doublings_needed(1) == 0" },
        { description: 'target 8 => 3 steps (1->2->4->8)', testCase: "assert doublings_needed(8) == 3" },
        { description: 'target 10 => 4 steps (1->2->4->8->16)', testCase: "assert doublings_needed(10) == 4" },
      ],
    },
    keyTakeaways: [
      '`while` loops repeat as long as a condition stays `True`.',
      '`continue` skips to the next iteration; `break` exits the loop entirely.',
    ],
    quiz: {
      id: 'quiz_py_1_3_2',
      question: 'Which keyword skips the remaining lines of the current loop pass and jumps directly to the next iteration?',
      options: ['skip', 'pass', 'continue', 'break'],
      correctIndex: 2,
      explanation: '`continue` jumps immediately to the next loop iteration without exiting the loop.',
    },
  },

  // ============================================================================
  // LEVEL 2: INTERMEDIATE (PRO)
  // ============================================================================
  'python-lists-and-methods': {
    id: 'les_py_2_1_1',
    slug: 'python-lists-and-methods',
    title: 'Lists: append(), pop(), sort() & Negative Indexing',
    summary: 'Accessing the last element with [-1] and managing ordered collections.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Python lists (`['HTML', 'CSS3', 'JS']`) are dynamic powerhouses—you can grab the last item with `tracks[-1]` without measuring `len(tracks) - 1`!",
    conceptSections: [
      {
        heading: 'Mutating vs Non-Mutating Sort',
        paragraphs: [
          "Careful! `items.sort()` mutates the list IN PLACE and returns `None`! Use `sorted(items)` whenever you want a brand-new sorted list without disturbing the original.",
        ],
        callout: {
          type: 'warning',
          title: 'The `items = items.sort()` Trap',
          content: 'Because `.sort()` returns `None`, writing `nums = nums.sort()` accidentally erases your list! Use `nums = sorted(nums)` instead.',
        },
      },
      {
        heading: 'Negative Indexing & `len()`',
        paragraphs: [
          "`items[-1]` accesses the last item, `items[-2]` the second-to-last, and `len(items)` returns item count.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'lists.py',
      code: `scores = [75, 92, 60]
top_two = sorted(scores, reverse=True)[:2]
print(top_two)  # [92, 75]`,
      explanation: 'Uses `sorted(..., reverse=True)` without mutating the original `scores` list.',
    },
    tryIt: {
      prompt: 'Write `top_scores(scores, k)` returning the `k` highest scores sorted descending without mutating input.',
      hint: 'return sorted(scores, reverse=True)[:k]',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Non-Mutating Top-K Scorer',
      instructions: 'Write `def top_k(scores, k):` returning the highest `k` numbers in descending order WITHOUT modifying the caller’s `scores` list.',
      starterCode: `def top_k(scores, k):
    # Return top k descending without mutating scores
    pass
`,
      solutionCode: `def top_k(scores, k):
    return sorted(scores, reverse=True)[:k]`,
      hint: 'Use sorted(scores, reverse=True)[:k].',
      tests: [
        { description: 'Returns top 2 scores descending', testCase: "assert top_k([40, 95, 70, 88], 2) == [95, 88]" },
        { description: 'Preserves original list intact', testCase: "nums = [3, 1, 2]\ntop_k(nums, 2)\nassert nums == [3, 1, 2]" },
      ],
    },
    keyTakeaways: [
      'Use `items[-1]` for fast access to the end of a list.',
      'Prefer `sorted(items)` over `items.sort()` when keeping original order intact.',
    ],
    quiz: {
      id: 'quiz_py_2_1_1',
      question: 'What does `nums = [3, 1, 2].sort()` assign to `nums`?',
      options: ['[1, 2, 3]', '[3, 2, 1]', 'None', '3'],
      correctIndex: 2,
      explanation: 'In-place `.sort()` mutates the list and returns `None`; use `sorted(...)` to return a new sorted list.',
    },
  },

  'python-tuples-and-sets': {
    id: 'les_py_2_1_2',
    slug: 'python-tuples-and-sets',
    title: 'Tuples (Immutable) & Sets (Unique Fast Lookup)',
    summary: 'Deduplicating student IDs in O(1) time with sets and unpacking tuples.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Need to check if a user ID already claimed an XP bonus among 100,000 students? Searching a `list` scans item by item; checking a `set` takes ONE instant step!",
    conceptSections: [
      {
        heading: 'Tuples: Fixed Unchangeable Coordinates',
        paragraphs: [
          "Written with parentheses `(x, y)`, tuples protect fixed pairs like coordinates or RGB colors from accidental edits, and unpack cleanly: `track, level = ('html', 1)`.",
        ],
        callout: {
          type: 'note',
          title: 'Single-Item Tuple Comma',
          content: 'A 1-item tuple requires a trailing comma `(42,)`—otherwise `(42)` is just the integer `42`!',
        },
      },
      {
        heading: 'Sets: Deduplication & `in` Speed',
        paragraphs: [
          "`unique = set(raw_list)` eliminates duplicates automatically, and `item in unique` runs in O(1) hash-table time.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'sets_tuples.py',
      code: `completed = ["l1", "l2", "l1", "l3"]
unique_count = len(set(completed))
print(unique_count)  # 3`,
      explanation: 'Converts list to `set` to deduplicate in one step.',
    },
    tryIt: {
      prompt: 'Write `unique_sorted(items)` returning sorted unique elements.',
      hint: 'return sorted(set(items))',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Fast Deduplication with Sets',
      instructions: 'Write `def common_items(a, b):` returning a sorted list of elements present in BOTH `a` and `b` without duplicates.',
      starterCode: `def common_items(a, b):
    # Use set intersection (&) and sorted()
    pass
`,
      solutionCode: `def common_items(a, b):
    return sorted(set(a) & set(b))`,
      hint: 'Use `set(a) & set(b)` and wrap with `sorted(...)`.',
      tests: [
        { description: 'Finds sorted common tags', testCase: "assert common_items(['py', 'js', 'py'], ['html', 'py', 'js']) == ['js', 'py']" },
        { description: 'Handles disjoint lists', testCase: "assert common_items([1, 2], [3, 4]) == []" },
      ],
    },
    keyTakeaways: [
      'Tuples `(a, b)` are immutable ordered collections great for fixed pairs and unpacking.',
      'Sets `{1, 2, 3}` enforce uniqueness and provide instant `O(1)` membership lookup (`in`).',
    ],
    quiz: {
      id: 'quiz_py_2_1_2',
      question: 'Which Python data structure automatically removes duplicates and offers O(1) `x in collection` lookup?',
      options: ['list', 'tuple', 'set', 'string'],
      correctIndex: 2,
      explanation: 'Sets store unique hashable elements with constant-time membership checks.',
    },
  },

  'python-dictionaries': {
    id: 'les_py_2_2_1',
    slug: 'python-dictionaries',
    title: 'Dictionaries: Keys, Values & Safe .get() Access',
    summary: 'Modeling learner profiles and avoiding KeyError crashes.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Looking up a missing key with `user['bio']` crashes your entire Python script with a `KeyError`! Using `user.get('bio', '')` returns a safe default every single time.",
    conceptSections: [
      {
        heading: 'Safe Lookups with `.get(key, default)`',
        paragraphs: [
          "Dictionaries map keys to values: `prices = {'MONTHLY': 499, 'YEARLY': 2499}`.",
          "Instead of risking `prices['VIP']`, call `prices.get('VIP', 0)`! Loop over key-value pairs cleanly with `for key, val in prices.items():`.",
        ],
        callout: {
          type: 'tip',
          title: 'Counting Frequencies Safely',
          content: '`counts[k] = counts.get(k, 0) + 1` increments counters in one clean line without KeyErrors!',
        },
      },
      {
        heading: 'Updating & Merging Dictionaries',
        paragraphs: [
          "In Python 3.9+, `merged = defaults | overrides` merges two dicts cleanly into a new dictionary!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'dicts.py',
      code: `plans = {"MONTHLY": 499, "YEARLY": 2499}
price = plans.get("LIFETIME", 4999)
for name, etb in plans.items():
    print(f"{name}: {etb} ETB")`,
      explanation: 'Reads safely with `.get()` and iterates pairs via `.items()`.',
    },
    tryIt: {
      prompt: 'Write `count_words(words)` returning a dict of `{ word: frequency }`.',
      hint: 'Use counts[w] = counts.get(w, 0) + 1 inside a loop.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Frequency Counter Dictionary',
      instructions: 'Write `def count_items(items):` returning a dictionary mapping each unique item to how many times it appears.',
      starterCode: `def count_items(items):
    counts = {}
    # Count frequencies safely using .get()
    return counts
`,
      solutionCode: `def count_items(items):
    counts = {}
    for item in items:
        counts[item] = counts.get(item, 0) + 1
    return counts`,
      hint: 'Loop `for item in items:` and set `counts[item] = counts.get(item, 0) + 1`.',
      tests: [
        { description: 'Counts track occurrences accurately', testCase: "assert count_items(['html', 'py', 'html']) == {'html': 2, 'py': 1}" },
        { description: 'Empty list returns empty dict', testCase: "assert count_items([]) == {}" },
      ],
    },
    keyTakeaways: [
      'Use `d.get(key, default)` instead of `d[key]` when a key might be absent.',
      'Iterate over key-value pairs using `for k, v in d.items():`.',
    ],
    quiz: {
      id: 'quiz_py_2_2_1',
      question: 'What happens if you call `d.get("missing", 0)` when `"missing"` is not in dictionary `d`?',
      options: [
        'It raises a KeyError',
        'It returns 0 without crashing',
        'It adds "missing": 0 to `d` permanently',
        'It returns False',
      ],
      correctIndex: 1,
      explanation: '`.get(key, default)` safely returns the fallback value without modifying the dict or raising an error.',
    },
  },

  'python-list-comprehensions': {
    id: 'les_py_2_2_2',
    slug: 'python-list-comprehensions',
    title: 'Pythonic List & Dict Comprehensions',
    summary: 'Transforming and filtering lists in a single clean, readable line.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Instead of creating an empty list, writing a 4-line `for` loop, and calling `.append()`, Python lets you write `[x * 2 for x in nums if x > 0]`—combining map AND filter into one crystal-clear expression!",
    conceptSections: [
      {
        heading: 'Anatomy: `[transform for item in iterable if condition]`',
        paragraphs: [
          "Think of a comprehension as three parts: WHAT to output (`item.upper()`), WHERE to loop (`for item in items`), and optional FILTER (`if len(item) > 2`).",
        ],
        callout: {
          type: 'warning',
          title: 'Keep Comprehensions Readable',
          content: 'If a comprehension needs 3 nested `for` loops, write a regular `for` loop instead—readability always wins!',
        },
      },
      {
        heading: 'Dict Comprehensions Too!',
        paragraphs: [
          "`{u['id']: u['xp'] for u in users}` builds lookup dictionaries in a single clean expression.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'comprehensions.py',
      code: `xp_list = [10, 25, 50, 15]
high_xp = [x for x in xp_list if x >= 25]
print(high_xp)  # [25, 50]`,
      explanation: 'Filters scores >= 25 in one concise expression.',
    },
    tryIt: {
      prompt: 'Use a list comprehension to square only positive numbers from `nums`.',
      hint: '[n * n for n in nums if n > 0]',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Filter & Transform via List Comprehension',
      instructions: 'Write `def passed_names(students):` taking a list of `{"name": ..., "score": ...}` dicts and returning uppercase names of students with `score >= 70`.',
      starterCode: `def passed_names(students):
    # Return [s["name"].upper() for ... if ...]
    pass
`,
      solutionCode: `def passed_names(students):
    return [s["name"].upper() for s in students if s["score"] >= 70]`,
      hint: 'Return [s["name"].upper() for s in students if s["score"] >= 70].',
      tests: [
        { description: 'Filters >= 70 and uppercases names', testCase: "assert passed_names([{'name': 'hana', 'score': 85}, {'name': 'bekele', 'score': 50}]) == ['HANA']" },
      ],
    },
    keyTakeaways: [
      'List comprehensions combine mapping and filtering: `[expr for x in seq if cond]`.',
      'Use dict comprehensions `{k: v for ...}` to build lookup tables cleanly.',
    ],
    quiz: {
      id: 'quiz_py_2_2_2',
      question: 'What does `[n * 2 for n in [1, 2, 3, 4] if n % 2 == 0]` evaluate to?',
      options: ['[2, 4]', '[4, 8]', '[2, 4, 6, 8]', '[1, 2]'],
      correctIndex: 1,
      explanation: 'The `if n % 2 == 0` filter keeps `2` and `4`, then `n * 2` transforms them into `[4, 8]`.',
    },
  },

  'python-def-and-type-hints': {
    id: 'les_py_2_3_1',
    slug: 'python-def-and-type-hints',
    title: 'Defining Functions, Docstrings & Type Hints',
    summary: 'Writing self-documenting Python functions with return values.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Professional Python code uses optional Type Hints (`def calc_xp(lessons: int) -> int:`) and clear docstrings so teammates know instantly what inputs go in and what outputs come out!",
    conceptSections: [
      {
        heading: 'Clean Signatures & Type Annotations',
        paragraphs: [
          "Type hints like `name: str` and `-> bool` do not restrict runtime execution, but catch bugs early in editors and document function contracts clearly.",
        ],
        callout: {
          type: 'tip',
          title: 'Docstrings First Line',
          content: 'Put a triple-quoted string `"""Summarize what the function returns."""` right beneath `def`!',
        },
      },
      {
        heading: 'Returning Multiple Values via Tuple',
        paragraphs: [
          "`return min_val, max_val` automatically packs a tuple callers can unpack cleanly: `lo, hi = bounds(nums)`!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'typed_fn.py',
      code: `def is_passing(correct: int, total: int, mark: int = 70) -> bool:
    """Return True if rounded percentage meets pass mark."""
    if total <= 0:
        return False
    return round((correct / total) * 100) >= mark`,
      explanation: 'Annotates parameter types, return type, default pass mark, and docstring.',
    },
    tryIt: {
      prompt: 'Write `def min_max(nums: list[int]) -> tuple[int, int]:` returning `(min(nums), max(nums))`.',
      hint: 'Return (min(nums), max(nums)) when non-empty.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Type-Hinted Quiz Grader',
      instructions: 'Write `def grade_quiz(correct: int, total: int) -> tuple[int, bool]:` returning `(score_percent, passed)` where `passed` is `score_percent >= 70` (`(0, False)` if `total <= 0`).',
      starterCode: `def grade_quiz(correct: int, total: int) -> tuple[int, bool]:
    # Return (score_percent, passed)
    pass
`,
      solutionCode: `def grade_quiz(correct: int, total: int) -> tuple[int, bool]:
    """Compute rounded score percentage and pass boolean."""
    if total <= 0:
        return 0, False
    pct = round((correct / total) * 100)
    return pct, pct >= 70`,
      hint: 'Return (pct, pct >= 70) after guarding total <= 0.',
      tests: [
        { description: '4/5 passes with (80, True)', testCase: "assert grade_quiz(4, 5) == (80, True)" },
        { description: '2/5 fails with (40, False)', testCase: "assert grade_quiz(2, 5) == (40, False)" },
        { description: '0 total safely returns (0, False)', testCase: "assert grade_quiz(0, 0) == (0, False)" },
      ],
    },
    keyTakeaways: [
      'Use type hints (`x: int -> str`) and triple-quoted docstrings for clear function contracts.',
      'Return multiple values cleanly as tuples (`return a, b`).',
    ],
    quiz: {
      id: 'quiz_py_2_3_1',
      question: 'In `def greet(name: str) -> str:`, what does `-> str` specify?',
      options: [
        'A type hint indicating the function returns a string',
        'A runtime exception if a number is returned',
        'A syntax loop',
        'String concatenation',
      ],
      correctIndex: 0,
      explanation: '`-> str` annotates the expected return type for documentation and static analysis tools.',
    },
  },

  'python-default-args-and-kwargs': {
    id: 'les_py_2_3_2',
    slug: 'python-default-args-and-kwargs',
    title: 'Default Parameters, *args & **kwargs',
    summary: 'Avoiding the mutable default argument trap and accepting flexible parameters.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Famous Python interview trap: NEVER write `def add_item(item, box=[])`! That empty list `[]` is created ONCE when Python loads the file and gets shared across every future function call!",
    conceptSections: [
      {
        heading: 'The Safe `None` Default Pattern',
        paragraphs: [
          "Always write `def add_item(item, box=None):` and inside do `if box is None: box = []` so every call receives a fresh independent list!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Put `[]` or `{}` as a Default Parameter',
          content: 'Mutable default arguments persist mutations across separate function calls—always default to `None`!',
        },
      },
      {
        heading: 'Variadic `*args` & `**kwargs`',
        paragraphs: [
          "`*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dictionary.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'safe_defaults.py',
      code: `def enroll(student, badges=None):
    if badges is None:
        badges = []
    badges.append(student)
    return badges`,
      explanation: 'Creates a fresh list per call when `badges` is omitted.',
    },
    tryIt: {
      prompt: 'Write `sum_all(*args)` returning the sum of any number of positional numbers.',
      hint: 'return sum(args)',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Safe Default List & *args Sum',
      instructions: 'Write `def append_badge(badge, existing=None):` safely using `None` default (never mutating a shared default `[]`) AND `def sum_xp(*points):` returning total XP.',
      starterCode: `def append_badge(badge, existing=None):
    # Avoid mutable default trap!
    pass

def sum_xp(*points):
    pass
`,
      solutionCode: `def append_badge(badge, existing=None):
    if existing is None:
        existing = []
    result = list(existing)
    result.append(badge)
    return result

def sum_xp(*points):
    return sum(points)`,
      hint: 'Check `if existing is None: existing = []`, copy and append, and use `sum(points)` in `sum_xp`.',
      tests: [
        { description: 'Separate calls do not leak shared list state', testCase: "assert append_badge('A') == ['A']\nassert append_badge('B') == ['B']" },
        { description: 'sum_xp sums arbitrary positional arguments', testCase: "assert sum_xp(25, 25, 50) == 100 and sum_xp() == 0" },
      ],
    },
    keyTakeaways: [
      'Never use mutable `[]` or `{}` as default argument values—use `None` instead.',
      '`*args` captures variable positional arguments as a tuple; `**kwargs` captures keyword arguments as a dict.',
    ],
    quiz: {
      id: 'quiz_py_2_3_2',
      question: 'Why is `def log_tag(tag, tags=[]):` dangerous in Python?',
      options: [
        'Lists cannot be passed to functions',
        'The default list `[]` is created once at definition time and shared across all calls',
        'Python forbids default arguments',
        'It converts tags into a tuple',
      ],
      correctIndex: 1,
      explanation: 'Python evaluates default parameter values once at function definition; mutable defaults leak across calls.',
    },
  },

  // ============================================================================
  // LEVEL 3: ADVANCED (PRO)
  // ============================================================================
  'python-classes-and-init': {
    id: 'les_py_3_1_1',
    slug: 'python-classes-and-init',
    title: 'Classes, Objects & The self Parameter',
    summary: 'Modeling real-world entities like Learner and CourseTrack cleanly.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "When apps grow beyond simple scripts, grouping data AND the behavior that operates on that data into a `class` keeps everything organized—like a blueprint for every `Learner` or `Course`!",
    conceptSections: [
      {
        heading: '`__init__` & `self` Explained Simply',
        paragraphs: [
          "A `class` is the blueprint; creating `hana = Learner('Hana')` builds an instance! Python automatically calls `__init__(self, ...)` to initialize its attributes, passing the new instance itself as `self`.",
        ],
        callout: {
          type: 'note',
          title: 'Always Include `self` as First Method Parameter',
          content: 'Instance methods inside a class always receive `self` as their first parameter so they can read/update `self.xp`.',
        },
      },
      {
        heading: 'Instance Attributes vs Class Attributes',
        paragraphs: [
          "Store per-user values on `self.name` inside `__init__`, not on the class body where every instance would share them!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'learner_class.py',
      code: `class Learner:
    def __init__(self, name):
        self.name = name
        self.xp = 0

    def add_xp(self, amount):
        self.xp += amount`,
      explanation: 'Defines a `Learner` blueprint with `name`, `xp`, and an `.add_xp()` method.',
    },
    tryIt: {
      prompt: 'Add a `complete_lesson(self, xp)` method that increments `self.xp` and returns the new total.',
      hint: 'Inside Learner, check amount > 0 and add to self.xp.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Build a Learner Profile Class',
      instructions: 'Define `class Learner:` with `__init__(self, name, xp=0)` and method `earn_xp(self, pts)` that adds positive `pts` to `self.xp` and returns `self.xp`.',
      starterCode: `class Learner:
    def __init__(self, name, xp=0):
        # Store self.name and self.xp
        pass

    def earn_xp(self, pts):
        pass
`,
      solutionCode: `class Learner:
    def __init__(self, name, xp=0):
        self.name = name
        self.xp = xp

    def earn_xp(self, pts):
        if pts > 0:
            self.xp += pts
        return self.xp`,
      hint: 'Assign self.name = name and self.xp = xp in __init__, then increment self.xp in earn_xp.',
      tests: [
        { description: 'Initializes name and default xp=0', testCase: "u = Learner('Dawit')\nassert u.name == 'Dawit' and u.xp == 0" },
        { description: 'earn_xp increments and ignores negative values', testCase: "u = Learner('Dawit', 10)\nassert u.earn_xp(25) == 35\nassert u.earn_xp(-5) == 35" },
      ],
    },
    keyTakeaways: [
      '`__init__(self, ...)` initializes each new object instance.',
      '`self` refers to the specific object instance whose method was called.',
    ],
    quiz: {
      id: 'quiz_py_3_1_1',
      question: 'What is the purpose of `__init__` inside a Python class?',
      options: [
        'It deletes an object from memory',
        'It initializes a newly created instance’s attributes right upon instantiation',
        'It imports external modules',
        'It converts classes into dictionaries',
      ],
      correctIndex: 1,
      explanation: '`__init__` runs automatically when creating a new class instance to set up initial state.',
    },
  },

  'python-inheritance-and-dunder': {
    id: 'les_py_3_1_2',
    slug: 'python-inheritance-and-dunder',
    title: 'Inheritance, super() & __str__ / __repr__',
    summary: 'Sharing base behavior across subclasses and formatting objects nicely.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "What happens when you `print(learner)` in Python? By default you get `<Learner object at 0x7f...>`! Implementing `__str__` makes objects print human-friendly summaries, while `super()` lets subclasses inherit cleanly.",
    conceptSections: [
      {
        heading: 'Extending Classes with `super()`',
        paragraphs: [
          "A `PlusLearner(Learner)` subclass inherits every method from `Learner`, calling `super().__init__(name, xp)` first before adding `self.plan = plan`.",
        ],
        callout: {
          type: 'tip',
          title: 'Human vs Developer Strings',
          content: '`__str__` controls readable `print(obj)` output; `__repr__` gives an unambiguous debug representation in consoles.',
        },
      },
      {
        heading: 'Polymorphism in Action',
        paragraphs: [
          "Subclasses can override a shared method like `can_access(level)` with specialized logic cleanly.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'inheritance.py',
      code: `class User:
    def __init__(self, name):
        self.name = name
    def __str__(self):
        return f"User({self.name})"

class PlusMember(User):
    def __init__(self, name, plan):
        super().__init__(name)
        self.plan = plan`,
      explanation: 'Uses `super().__init__` to reuse parent setup and `__str__` for clean formatting.',
    },
    tryIt: {
      prompt: 'Create `PlusMember(Member)` calling `super().__init__(name)` and implementing `__str__`.',
      hint: 'def __str__(self): return f"{self.name} ({self.plan})"',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Subclass with super() & __str__',
      instructions: 'Given `Member`, create `class PlusMember(Member):` accepting `(name, plan)`, calling `super().__init__(name)`, storing `self.plan`, and returning `f"{self.name} - {self.plan}"` from `__str__`.',
      starterCode: `class Member:
    def __init__(self, name):
        self.name = name

class PlusMember(Member):
    # Call super().__init__(name) and define __str__
    pass
`,
      solutionCode: `class Member:
    def __init__(self, name):
        self.name = name

class PlusMember(Member):
    def __init__(self, name, plan):
        super().__init__(name)
        self.plan = plan

    def __str__(self):
        return f"{self.name} - {self.plan}"`,
      hint: 'Call super().__init__(name), store self.plan = plan, and define __str__.',
      tests: [
        { description: 'Inherits Member and sets plan', testCase: "m = PlusMember('Selam', 'YEARLY')\nassert isinstance(m, Member) and m.name == 'Selam' and m.plan == 'YEARLY'" },
        { description: 'str(m) returns formatted summary', testCase: "m = PlusMember('Selam', 'YEARLY')\nassert str(m) == 'Selam - YEARLY'" },
      ],
    },
    keyTakeaways: [
      'Call `super().__init__(...)` inside subclass constructors to run parent initialization.',
      'Implement `__str__` to customize `print(obj)` and `str(obj)` output.',
    ],
    quiz: {
      id: 'quiz_py_3_1_2',
      question: 'Which dunder method controls what `str(obj)` and `print(obj)` display?',
      options: ['__init__', '__str__', '__call__', '__len__'],
      correctIndex: 1,
      explanation: '`__str__` returns the user-friendly string representation of an object.',
    },
  },

  'python-try-except-raise': {
    id: 'les_py_3_2_1',
    slug: 'python-try-except-raise',
    title: 'try / except / else / finally & Custom Raises',
    summary: 'Catching specific exceptions without swallowing unexpected bugs.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Catching a bare `except:` hides typos and real bugs! Always catch SPECIFIC exceptions like `ValueError` or `ZeroDivisionError`, and `raise ValueError(...)` early when inputs violate rules.",
    conceptSections: [
      {
        heading: 'Catch Specific Exceptions Only',
        paragraphs: [
          "Converting `'abc'` with `int('abc')` raises `ValueError`. Dividing by 0 raises `ZeroDivisionError`. Handling `except ValueError:` gracefully recovers without hiding unrelated crashes!",
        ],
        callout: {
          type: 'warning',
          title: 'Never Write Bare `except: pass`',
          content: 'Silently swallowing every error makes debugging impossible! Catch explicit exception classes.',
        },
      },
      {
        heading: 'Raising Guard Errors Early',
        paragraphs: [
          "`if amount <= 0: raise ValueError('Amount must be positive')` stops invalid states immediately.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'exceptions.py',
      code: `def parse_etb(raw):
    try:
        val = int(raw)
        if val <= 0:
            raise ValueError("Must be positive")
        return val
    except ValueError:
        return None`,
      explanation: 'Converts string safely and catches invalid integer or negative values.',
    },
    tryIt: {
      prompt: 'Write `safe_divide(a, b)` returning `None` on `ZeroDivisionError` and `a / b` otherwise.',
      hint: 'Wrap return a / b inside try: ... except ZeroDivisionError: return None.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Specific Exception Guard',
      instructions: 'Write `def safe_percent(part, whole):` returning `round((part / whole) * 100)`, catching `ZeroDivisionError` and `TypeError` to return `0`.',
      starterCode: `def safe_percent(part, whole):
    # Catch ZeroDivisionError and TypeError
    pass
`,
      solutionCode: `def safe_percent(part, whole):
    try:
        return round((part / whole) * 100)
    except (ZeroDivisionError, TypeError):
        return 0`,
      hint: 'Use `except (ZeroDivisionError, TypeError): return 0`.',
      tests: [
        { description: 'Computes valid percentage', testCase: "assert safe_percent(3, 4) == 75" },
        { description: 'Handles zero denominator cleanly', testCase: "assert safe_percent(5, 0) == 0" },
        { description: 'Handles invalid non-numeric input cleanly', testCase: "assert safe_percent('bad', 4) == 0" },
      ],
    },
    keyTakeaways: [
      'Always catch explicit exception types (`except ValueError:`) rather than bare `except:`.',
      'Use `raise ValueError(...)` to enforce invalid-input boundaries loudly.',
    ],
    quiz: {
      id: 'quiz_py_3_2_1',
      question: 'Why is a bare `except:` block considered bad practice in Python?',
      options: [
        'It slows down math operations',
        'It catches and hides unexpected bugs and system signals indiscriminately',
        'Python 3 removed the except keyword',
        'It runs even when no error occurs',
      ],
      correctIndex: 1,
      explanation: 'Catching all exceptions blindly masks genuine bugs; always catch specific exception classes.',
    },
  },

  'python-stdlib-datetime-math': {
    id: 'les_py_3_2_2',
    slug: 'python-stdlib-datetime-math',
    title: 'Standard Library Gems: datetime, math & collections',
    summary: 'Using Counter, defaultdict, and datetime for dates and frequencies.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Python arrives 'batteries included'! Need to count item frequencies, compute expiration dates 365 days ahead, or calculate square roots? Everything is built right into the standard library.",
    conceptSections: [
      {
        heading: '`collections.Counter` & `datetime.timedelta`',
        paragraphs: [
          "`Counter(['html', 'py', 'html']).most_common(1)` ranks top items in one line! `datetime.now() + timedelta(days=30)` computes exact pass expiry dates safely across leap years and month lengths!",
        ],
        callout: {
          type: 'tip',
          title: 'Never Do Calendar Math by Hand',
          content: 'Always use `datetime` + `timedelta(days=30)` instead of manually adding months or 86,400 seconds!',
        },
      },
      {
        heading: '`math` Constants & Rounding',
        paragraphs: [
          "`math.ceil`, `math.floor`, and `math.sqrt` handle numeric precision cleanly.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'stdlib_demo.py',
      code: `from collections import Counter
from datetime import date, timedelta

expiry = date(2026, 1, 1) + timedelta(days=30)
top = Counter(["MONTHLY", "YEARLY", "YEARLY"]).most_common(1)[0]
print(expiry.isoformat(), top)`,
      explanation: 'Demonstrates safe date addition with `timedelta` and fast frequency tallying with `Counter`.',
    },
    tryIt: {
      prompt: 'Use `collections.Counter` to find the single most frequent item in a list.',
      hint: 'Counter(items).most_common(1)[0][0]',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Stdlib Expiry & Top Track Finder',
      instructions: 'Import `Counter` from `collections` and `date, timedelta` from `datetime`. Write `add_days(iso_date, days)` returning new ISO string, and `most_frequent(items)` returning the top item.',
      starterCode: `from collections import Counter
from datetime import date, timedelta

def add_days(iso_date: str, days: int) -> str:
    pass

def most_frequent(items: list):
    pass
`,
      solutionCode: `from collections import Counter
from datetime import date, timedelta

def add_days(iso_date: str, days: int) -> str:
    start = date.fromisoformat(iso_date)
    return (start + timedelta(days=days)).isoformat()

def most_frequent(items: list):
    if not items:
        return None
    return Counter(items).most_common(1)[0][0]`,
      hint: 'Use date.fromisoformat(iso_date) + timedelta(days=days) and Counter(items).most_common(1)[0][0].',
      tests: [
        { description: 'Adds 30 days accurately across Jan -> Jan 31', testCase: "assert add_days('2026-01-01', 30) == '2026-01-31'" },
        { description: 'Finds most frequent item', testCase: "assert most_frequent(['py', 'html', 'py']) == 'py'" },
      ],
    },
    keyTakeaways: [
      '`datetime` + `timedelta` handle calendar arithmetic reliably.',
      '`collections.Counter` computes frequency counts and `.most_common(n)` effortlessly.',
    ],
    quiz: {
      id: 'quiz_py_3_2_2',
      question: 'Which standard-library class calculates calendar date offsets like adding 365 days accurately?',
      options: ['time.sleep', 'datetime.timedelta', 'math.ceil', 'collections.deque'],
      correctIndex: 1,
      explanation: '`timedelta(days=365)` performs accurate calendar date arithmetic when added to `date` or `datetime`.',
    },
  },

  'python-dataclasses': {
    id: 'les_py_3_3_1',
    slug: 'python-dataclasses',
    title: 'Modern Python @dataclass Boilerplate Reduction',
    summary: 'Generating __init__, __repr__, and equality automatically.',
    estimatedMinutes: 8,
    xpReward: 35,
    hook: "Tired of writing `self.x = x` five times inside every data class? Decorate a class with `@dataclass`, list its typed fields, and Python generates `__init__`, `__repr__`, and `==` comparison automatically!",
    conceptSections: [
      {
        heading: 'Clean Data Models with `@dataclass`',
        paragraphs: [
          "Import `from dataclasses import dataclass`. Compare two dataclass instances with `a == b` and Python checks their field values automatically instead of memory addresses!",
        ],
        callout: {
          type: 'tip',
          title: 'Use `field(default_factory=list)` for Lists',
          content: 'For list fields in a dataclass, write `badges: list[str] = field(default_factory=list)` to avoid mutable default bugs!',
        },
      },
      {
        heading: 'Frozen Immutable Models',
        paragraphs: [
          "`@dataclass(frozen=True)` locks fields read-only after creation—great for financial Transaction records!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'models.py',
      code: `from dataclasses import dataclass

@dataclass(frozen=True)
class PassPlan:
    code: str
    amount_etb: int
    days: int`,
      explanation: 'Creates an immutable PassPlan model with automatic constructor, equality, and string formatting.',
    },
    tryIt: {
      prompt: 'Define a `@dataclass` called `LessonItem` with `slug: str` and `xp: int = 25`.',
      hint: '@dataclass\nclass LessonItem:\n    slug: str\n    xp: int = 25',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Immutable Transaction Dataclass',
      instructions: 'Create a `@dataclass(frozen=True)` named `PaymentRecord` with `tx_ref: str`, `amount_etb: int`, and `currency: str = "ETB"`.',
      starterCode: `from dataclasses import dataclass

# Define PaymentRecord dataclass
`,
      solutionCode: `from dataclasses import dataclass

@dataclass(frozen=True)
class PaymentRecord:
    tx_ref: str
    amount_etb: int
    currency: str = "ETB"`,
      hint: 'Use @dataclass(frozen=True) above class PaymentRecord with the 3 typed fields.',
      tests: [
        { description: 'Default currency is ETB and equality works', testCase: "a = PaymentRecord('TX1', 499)\nb = PaymentRecord('TX1', 499)\nassert a == b and a.currency == 'ETB'" },
      ],
    },
    keyTakeaways: [
      '`@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__`.',
      'Pass `frozen=True` for immutable records and `field(default_factory=list)` for mutable defaults.',
    ],
    quiz: {
      id: 'quiz_py_3_3_1',
      question: 'Which `@dataclass` parameter makes instances immutable after creation?',
      options: ['readonly=True', 'const=True', 'frozen=True', 'locked=True'],
      correctIndex: 2,
      explanation: '`@dataclass(frozen=True)` raises `FrozenInstanceError` if any field is modified after creation.',
    },
  },

  'python-oop-wallet-lab': {
    id: 'les_py_3_3_2',
    slug: 'python-oop-wallet-lab',
    title: 'Lab: ETB Digital Wallet Class with Ledger',
    summary: 'Implement deposit, withdraw, balance guards, and transaction history.',
    estimatedMinutes: 11,
    xpReward: 45,
    hook: "Let's bring OOP, exceptions, and state invariants together by building a digital ETB Wallet class that guards against negative deposits and overdraft withdrawals!",
    conceptSections: [
      {
        heading: 'Protecting Financial Invariants',
        paragraphs: [
          "1. `deposit(amount)` must reject `amount <= 0` with `ValueError`.",
          "2. `withdraw(amount)` must reject `amount <= 0` OR `amount > self.balance` with `ValueError`.",
          "3. Every valid operation appends a record to `self.ledger`.",
        ],
        callout: {
          type: 'warning',
          title: 'Never Mutate Balance on Invalid Requests',
          content: 'Validate inputs BEFORE changing `self.balance` or appending to `self.ledger` so failed calls leave state atomic!',
        },
      },
      {
        heading: 'Clean Ledger History',
        paragraphs: [
          "Return a shallow copy `list(self.ledger)` from a helper if callers inspect history.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'wallet.py',
      code: `class ETBWallet:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.ledger = []`,
      explanation: 'Initializes wallet owner, starting ETB balance, and empty audit ledger.',
    },
    tryIt: {
      prompt: 'Implement `deposit` and `withdraw` with `ValueError` guards on `ETBWallet`.',
      hint: 'Check <= 0 and > self.balance before updating self.balance.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Python Advanced Lab: ETB Wallet',
      instructions: 'Implement `ETBWallet(owner, balance=0)` with `deposit(amount)` and `withdraw(amount)` raising `ValueError` on `amount <= 0` or overdraft, updating `self.balance`, and logging tuples `("DEPOSIT"|"WITHDRAW", amount)` in `self.ledger`.',
      starterCode: `class ETBWallet:
    def __init__(self, owner: str, balance: int = 0):
        self.owner = owner
        self.balance = balance
        self.ledger = []

    def deposit(self, amount: int) -> int:
        pass

    def withdraw(self, amount: int) -> int:
        pass
`,
      solutionCode: `class ETBWallet:
    def __init__(self, owner: str, balance: int = 0):
        self.owner = owner
        self.balance = balance
        self.ledger = []

    def deposit(self, amount: int) -> int:
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self.balance += amount
        self.ledger.append(("DEPOSIT", amount))
        return self.balance

    def withdraw(self, amount: int) -> int:
        if amount <= 0:
            raise ValueError("Withdrawal must be positive")
        if amount > self.balance:
            raise ValueError("Insufficient ETB balance")
        self.balance -= amount
        self.ledger.append(("WITHDRAW", amount))
        return self.balance`,
      hint: 'Raise ValueError on invalid amounts/overdraft before modifying balance or ledger.',
      tests: [
        { description: 'Deposits and withdraws update balance and ledger', testCase: "w = ETBWallet('Abebe', 500)\nassert w.deposit(500) == 1000\nassert w.withdraw(499) == 501\nassert len(w.ledger) == 2" },
        { description: 'Overdraft raises ValueError without modifying balance', testCase: "w = ETBWallet('Abebe', 100)\ntry:\n    w.withdraw(200)\n    assert False\nexcept ValueError:\n    assert w.balance == 100" },
      ],
    },
    keyTakeaways: [
      'Validate invariants and raise `ValueError` BEFORE mutating state.',
      'Audit ledgers record chronological operations alongside balances.',
    ],
    quiz: {
      id: 'quiz_py_3_3_2',
      question: 'Why must overdraft checks happen BEFORE subtracting from `self.balance`?',
      options: [
        'To make Python run faster',
        'So a failed transaction never leaves the wallet in a corrupted negative balance state',
        'Because Python cannot subtract large numbers',
        'To clear the ledger automatically',
      ],
      correctIndex: 1,
      explanation: 'Validating preconditions before mutating state guarantees atomic, consistent balances.',
    },
  },

  // ============================================================================
  // LEVEL 4: MASTER CLASS (PRO)
  // ============================================================================
  'python-json-and-serialization': {
    id: 'les_py_4_1_1',
    slug: 'python-json-and-serialization',
    title: 'Parsing & Serializing JSON Payloads',
    summary: 'Converting between API JSON strings and Python dictionaries with json.loads/dumps.',
    estimatedMinutes: 8,
    xpReward: 40,
    hook: "Every modern API webhook—including Telebirr payment notifications—speaks JSON! Python's built-in `json` module converts raw JSON strings into clean dictionaries and back in two functions.",
    conceptSections: [
      {
        heading: '`json.loads()` vs `json.dumps()`',
        paragraphs: [
          "Think `s` = String! `json.loads(text)` loads a JSON String into a Python dict/list. `json.dumps(obj)` dumps a Python dict/list back into a JSON String.",
        ],
        callout: {
          type: 'warning',
          title: 'Handle Malformed JSON Gracefully',
          content: 'Parsing invalid JSON raises `json.JSONDecodeError`—catch it cleanly when validating external webhook payloads!',
        },
      },
      {
        heading: 'Deterministic JSON Signing',
        paragraphs: [
          "Pass `sort_keys=True` inside `json.dumps(data, sort_keys=True)` whenever generating deterministic hashes or signatures!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'json_demo.py',
      code: `import json

raw = '{"outTradeNo": "PP_101", "totalAmount": 2499}'
payload = json.loads(raw)
print(payload["totalAmount"])`,
      explanation: 'Parses raw JSON payload string into a Python dictionary.',
    },
    tryIt: {
      prompt: 'Write `parse_tx_amount(raw_json)` returning `totalAmount` or `None` on invalid JSON.',
      hint: 'Wrap json.loads(raw_json) in try/except json.JSONDecodeError.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Webhook JSON Payload Parser',
      instructions: 'Import `json` and write `def extract_tx(raw_json):` returning `(data["outTradeNo"], data["amount"])` when valid JSON has both keys, or `None` on `JSONDecodeError` / missing keys.',
      starterCode: `import json

def extract_tx(raw_json: str):
    # Safely parse JSON and extract keys
    pass
`,
      solutionCode: `import json

def extract_tx(raw_json: str):
    try:
        data = json.loads(raw_json)
        if isinstance(data, dict) and "outTradeNo" in data and "amount" in data:
            return (data["outTradeNo"], data["amount"])
        return None
    except (json.JSONDecodeError, TypeError):
        return None`,
      hint: 'Use try/except json.JSONDecodeError and verify keys exist in data.',
      tests: [
        { description: 'Extracts valid outTradeNo and amount', testCase: "assert extract_tx('{\"outTradeNo\": \"TB1\", \"amount\": 499}') == ('TB1', 499)" },
        { description: 'Returns None on malformed JSON', testCase: "assert extract_tx('{bad json') is None" },
      ],
    },
    keyTakeaways: [
      '`json.loads(str)` parses a JSON string into Python dicts/lists; `json.dumps(obj)` serializes back to string.',
      'Always handle `json.JSONDecodeError` on external input.',
    ],
    quiz: {
      id: 'quiz_py_4_1_1',
      question: 'Which function converts a JSON-formatted string into a Python dictionary?',
      options: ['json.parse()', 'json.loads()', 'json.dumps()', 'json.read()'],
      correctIndex: 1,
      explanation: '`json.loads()` ("load string") parses JSON text into native Python data structures.',
    },
  },

  'python-csv-and-aggregation': {
    id: 'les_py_4_1_2',
    slug: 'python-csv-and-aggregation',
    title: 'CSV Parsing & Grouping Metrics with Pure Python',
    summary: 'Reading tabular datasets with csv.DictReader and computing group summaries.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Before reaching for heavy external data libraries, Python's built-in `csv.DictReader` + `io.StringIO` parses spreadsheet exports cleanly and lets you aggregate totals per track in pure Python!",
    conceptSections: [
      {
        heading: 'Streaming CSV Strings with `csv.DictReader`',
        paragraphs: [
          "`DictReader(io.StringIO(csv_text))` automatically reads the header row and yields every subsequent row as a clean dictionary keyed by column name!",
          "Remember all CSV values read in as STRINGS—always convert numbers with `int(row['xp'])` or `float(...)` before summing.",
        ],
        callout: {
          type: 'tip',
          title: 'Works Seamlessly Inside Pyodide',
          content: 'Because `io.StringIO` operates purely in RAM, parsing CSV strings works cleanly inside browser Web Workers!',
        },
      },
      {
        heading: 'Group-By Aggregation',
        paragraphs: [
          "Aggregate totals per category using `totals[track] = totals.get(track, 0) + int(row['xp'])`.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'csv_agg.py',
      code: `import csv, io

data = "track,xp\\nhtml,25\\npython,40\\nhtml,30"
totals = {}
for row in csv.DictReader(io.StringIO(data)):
    t = row["track"]
    totals[t] = totals.get(t, 0) + int(row["xp"])`,
      explanation: 'Parses inline CSV text and aggregates XP totals grouped by `track`.',
    },
    tryIt: {
      prompt: 'Write `sum_xp_by_track(csv_text)` returning `{ track: total_xp }`.',
      hint: 'Use csv.DictReader(io.StringIO(csv_text)) and convert row["xp"] with int().',
    },
    exercise: {
      language: 'PYTHON',
      title: 'CSV Track XP Aggregator',
      instructions: 'Write `def sum_xp_by_track(csv_text: str) -> dict[str, int]:` parsing CSV rows (`track,xp`) with `csv.DictReader` and returning summed integer XP per track.',
      starterCode: `import csv
import io

def sum_xp_by_track(csv_text: str) -> dict[str, int]:
    # Parse with csv.DictReader(io.StringIO(csv_text))
    pass
`,
      solutionCode: `import csv
import io

def sum_xp_by_track(csv_text: str) -> dict[str, int]:
    totals: dict[str, int] = {}
    reader = csv.DictReader(io.StringIO(csv_text.strip()))
    for row in reader:
        track = row["track"].strip()
        totals[track] = totals.get(track, 0) + int(row["xp"])
    return totals`,
      hint: 'Wrap csv_text with io.StringIO and accumulate int(row["xp"]) by row["track"].',
      tests: [
        { description: 'Aggregates multi-row CSV accurately', testCase: "sample = 'track,xp\\nhtml,25\\npy,40\\nhtml,35'\nassert sum_xp_by_track(sample) == {'html': 60, 'py': 40}" },
      ],
    },
    keyTakeaways: [
      '`csv.DictReader` turns CSV header rows into clean dictionary keys.',
      'Convert numeric CSV string fields explicitly with `int()` or `float()`.',
    ],
    quiz: {
      id: 'quiz_py_4_1_2',
      question: 'What data type are numeric values when first yielded by `csv.DictReader`?',
      options: ['int', 'float', 'str (strings)', 'bool'],
      correctIndex: 2,
      explanation: 'CSV readers return all cell values as strings (`str`); parse numbers explicitly with `int()` or `float()`.',
    },
  },

  'python-decorators-and-generators': {
    id: 'les_py_4_2_1',
    slug: 'python-decorators-and-generators',
    title: 'Decorators (@wrapper) & Lazy Generators (yield)',
    summary: 'Wrapping functions cleanly and streaming large sequences without RAM spikes.',
    estimatedMinutes: 10,
    xpReward: 45,
    hook: "How do frameworks like Flask and FastAPI turn `@app.route('/lessons')` into a live API route? With Decorators! And how do you stream 10 million rows on tiny RAM? With `yield` Generators!",
    conceptSections: [
      {
        heading: 'Functions Wrapping Functions (`@decorator`)',
        paragraphs: [
          "A decorator is a function taking a function `fn` and returning a wrapped function that runs extra logic before/after `fn(*args, **kwargs)`. Use `@functools.wraps(fn)` to preserve metadata.",
        ],
        callout: {
          type: 'tip',
          title: 'Lazy Generators Save Memory',
          content: 'Replacing `return big_list` with `yield item` pauses execution after each item and resumes on demand—using O(1) memory!',
        },
      },
      {
        heading: 'Generator Expressions',
        paragraphs: [
          "`sum(x * x for x in range(1000000))` computes lazily without ever allocating a million-item list!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'gen_dec.py',
      code: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(3)))  # [3, 2, 1]`,
      explanation: 'Yields countdown numbers lazily one step at a time.',
    },
    tryIt: {
      prompt: 'Write a generator `even_gen(limit)` yielding even numbers `2, 4, ..., limit`.',
      hint: 'Loop `for n in range(2, limit + 1, 2): yield n`.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Lazy Generator & Call Counter Decorator',
      instructions: 'Write a generator `def fib_gen(count):` yielding `count` Fibonacci numbers starting from `0, 1, 1, 2...`.',
      starterCode: `def fib_gen(count: int):
    # Yield count Fibonacci numbers lazily
    pass
`,
      solutionCode: `def fib_gen(count: int):
    a, b = 0, 1
    for _ in range(count):
        yield a
        a, b = b, a + b`,
      hint: 'Initialize a, b = 0, 1, yield a inside a range(count) loop, then update a, b = b, a + b.',
      tests: [
        { description: 'Produces first 6 Fibonacci numbers', testCase: "assert list(fib_gen(6)) == [0, 1, 1, 2, 3, 5]" },
        { description: 'Handles count 0 cleanly', testCase: "assert list(fib_gen(0)) == []" },
      ],
    },
    keyTakeaways: [
      'Generators use `yield` to produce values lazily one at a time in O(1) memory.',
      'Decorators wrap existing functions cleanly using `@decorator` syntax.',
    ],
    quiz: {
      id: 'quiz_py_4_2_1',
      question: 'What distinguishes a Python Generator function from a regular function?',
      options: [
        'It uses the `yield` keyword instead of returning a full list all at once',
        'It must be declared with `async def`',
        'It cannot accept parameters',
        'It stores every result in a global array',
      ],
      correctIndex: 0,
      explanation: 'Using `yield` pauses and resumes function state lazily on each iteration.',
    },
  },

  'python-regex-automation': {
    id: 'les_py_4_2_2',
    slug: 'python-regex-automation',
    title: 'Automating Text Extraction with re (Regex)',
    summary: 'Validating Ethiopian phone numbers and extracting structured tokens.',
    estimatedMinutes: 9,
    xpReward: 40,
    hook: "Need to verify 500 phone numbers or pull every `#hashtag` or `PP_12345` transaction ID out of server logs? Python's `re` module automates text extraction cleanly!",
    conceptSections: [
      {
        heading: 'Raw Strings `r"..."` & Anchors `^` / `$`',
        paragraphs: [
          "Always prefix regex patterns with `r\"...\"` so Python does not interpret backslashes! Always anchor validation checks with `^` (start) and `$` (end), or use `re.fullmatch(pattern, text)`!",
        ],
        callout: {
          type: 'warning',
          title: 'Use `re.fullmatch()` for Validation',
          content: '`re.match()` only checks the START of a string—meaning `"0911223344abc"` would pass unless you anchor with `$` or use `re.fullmatch()`!',
        },
      },
      {
        heading: 'Extracting Tokens with `re.findall()`',
        paragraphs: [
          "`re.findall(r'PP_[A-Z0-9]+', log_line)` pulls every matching transaction ID cleanly into a list.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'regex_demo.py',
      code: `import re

is_valid = bool(re.fullmatch(r"09\\d{8}", "0911223344"))
refs = re.findall(r"PP_\\d+", "Paid PP_101 and PP_202")`,
      explanation: 'Validates exact 10-digit Ethiopian phone format and extracts reference IDs.',
    },
    tryIt: {
      prompt: 'Write `is_ethio_mobile(phone)` validating `09` or `07` followed by 8 digits.',
      hint: 'bool(re.fullmatch(r"0[79]\\d{8}", phone.strip()))',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Phone Validator & Log Ref Extractor',
      instructions: 'Import `re`. Write `is_ethio_mobile(s)` returning True for `09` or `07` followed by exactly 8 digits, and `extract_refs(text)` returning all `PP_\\d+` matches.',
      starterCode: `import re

def is_ethio_mobile(s: str) -> bool:
    pass

def extract_refs(text: str) -> list[str]:
    pass
`,
      solutionCode: `import re

def is_ethio_mobile(s: str) -> bool:
    return bool(re.fullmatch(r"0[79]\\d{8}", str(s).strip()))

def extract_refs(text: str) -> list[str]:
    return re.findall(r"PP_\\d+", text)`,
      hint: 'Use re.fullmatch(r"0[79]\\d{8}", ...) and re.findall(r"PP_\\d+", text).',
      tests: [
        { description: 'Accepts 09 and 07 10-digit numbers', testCase: "assert is_ethio_mobile('0911223344') and is_ethio_mobile('0712345678')" },
        { description: 'Rejects trailing junk characters', testCase: "assert not is_ethio_mobile('0911223344xyz')" },
        { description: 'Extracts all PP_ references', testCase: "assert extract_refs('TX PP_102 ok; retry PP_998') == ['PP_102', 'PP_998']" },
      ],
    },
    keyTakeaways: [
      'Prefix regex patterns with raw strings `r"..."`.',
      'Use `re.fullmatch()` for strict validation and `re.findall()` for extraction.',
    ],
    quiz: {
      id: 'quiz_py_4_2_2',
      question: 'Which `re` function verifies that the ENTIRE string matches a pattern (preventing trailing invalid characters)?',
      options: ['re.search()', 're.match()', 're.fullmatch()', 're.split()'],
      correctIndex: 2,
      explanation: '`re.fullmatch()` matches only if the pattern spans from start to end of the whole string.',
    },
  },

  'python-unit-testing-assert': {
    id: 'les_py_4_3_1',
    slug: 'python-unit-testing-assert',
    title: 'Defensive Coding with assert & Edge-Case Tests',
    summary: 'Proving your Python algorithms behave accurately under edge cases.',
    estimatedMinutes: 8,
    xpReward: 40,
    hook: "Real engineers don't guess if their code works—they write fast, deterministic edge-case tests checking empty lists, zeros, ties, and negative inputs!",
    conceptSections: [
      {
        heading: 'Thinking in Edge Cases',
        paragraphs: [
          "Every time you build a function, test four boundaries: empty input (`[]`), single item (`[x]`), normal case, and invalid/negative input.",
        ],
        callout: {
          type: 'tip',
          title: 'Write Assertions with Helpful Messages',
          content: '`assert total == 100, f"Expected 100, got {total}"` tells you immediately why a test failed!',
        },
      },
      {
        heading: 'Pure Functions Make Testing Effortless',
        paragraphs: [
          "Keep business rules decoupled from I/O and print statements so automated suites can test them directly.",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'test_rules.py',
      code: `def calc_avg(nums):
    if not nums:
        return 0.0
    return sum(nums) / len(nums)

assert calc_avg([]) == 0.0
assert calc_avg([80, 100]) == 90.0`,
      explanation: 'Tests both the empty edge case and standard average.',
    },
    tryIt: {
      prompt: 'Write `safe_median(nums)` handling empty lists (`0`), odd lengths, and even lengths.',
      hint: 'Sort a copy first, then pick middle item or average of middle two.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Edge-Case Proof Median Helper',
      instructions: 'Write `def safe_median(nums: list[float]) -> float:` returning `0.0` if empty, middle element if odd length, or average of two middle elements if even length (without mutating `nums`).',
      starterCode: `def safe_median(nums: list[float]) -> float:
    # Handle empty, odd, and even lengths cleanly
    pass
`,
      solutionCode: `def safe_median(nums: list[float]) -> float:
    if not nums:
        return 0.0
    s = sorted(nums)
    mid = len(s) // 2
    if len(s) % 2 == 1:
        return float(s[mid])
    return (s[mid - 1] + s[mid]) / 2.0`,
      hint: 'Sort with sorted(nums), check len(s) % 2 == 1, and handle empty input.',
      tests: [
        { description: 'Handles empty list => 0.0', testCase: "assert safe_median([]) == 0.0" },
        { description: 'Handles odd length [10, 5, 20] => 10.0', testCase: "assert safe_median([10, 5, 20]) == 10.0" },
        { description: 'Handles even length [10, 20, 30, 40] => 25.0', testCase: "assert safe_median([10, 20, 30, 40]) == 25.0" },
      ],
    },
    keyTakeaways: [
      'Always test empty inputs, boundary values, odd/even lengths, and error cases.',
      'Descriptive `assert cond, msg` messages pinpoint failures quickly.',
    ],
    quiz: {
      id: 'quiz_py_4_3_1',
      question: 'Which set of inputs represents high-value boundary cases to unit-test on list functions?',
      options: [
        'Only lists with 5 items',
        'Empty list [], 1-item list [x], duplicate values, and unsorted order',
        'Only negative numbers',
        'Strings longer than 50 characters',
      ],
      correctIndex: 1,
      explanation: 'Empty, single-item, duplicate, and unsorted inputs expose most off-by-one and assumption bugs.',
    },
  },

  'python-capstone-analytics-pipeline': {
    id: 'les_py_4_3_2',
    slug: 'python-capstone-analytics-pipeline',
    title: 'Capstone: School Leaderboard & XP Report Pipeline',
    summary: 'Parse student records, rank top learners, and output summary metrics.',
    estimatedMinutes: 12,
    xpReward: 60,
    hook: "Congratulations on reaching the final milestone of PupuPy's entire 16-level progressive curriculum! Build an end-to-end Python analytics pipeline parsing learner records, filtering active Plus passes, and ranking the School of Pupu leaderboard!",
    conceptSections: [
      {
        heading: 'Pipeline Architecture',
        paragraphs: [
          "1. Parse JSON string of learner dicts: `[{\"name\": \"Hana\", \"xp\": 340, \"plus\": True}, ...]`.",
          "2. Sort descending by `xp` (tie-breaking alphabetically by `name`!).",
          "3. Return summary dict `{ 'top_learner': ..., 'total_xp': ..., 'plus_count': ... }`.",
        ],
        callout: {
          type: 'tip',
          title: 'Multi-Key Sorting in Python',
          content: 'Sort descending by XP and ascending by name in one line: `key=lambda r: (-r["xp"], r["name"])`!',
        },
      },
      {
        heading: 'Graduation Achievement',
        paragraphs: [
          "Passing this capstone completes all 4 progressive tracks across HTML, CSS3, JavaScript, and Python!",
        ],
      },
    ],
    example: {
      language: 'python',
      filename: 'leaderboard.py',
      code: `import json

def build_report(raw_json: str) -> dict:
    records = json.loads(raw_json)
    ranked = sorted(records, key=lambda r: (-r["xp"], r["name"]))
    return {
        "top_learner": ranked[0]["name"] if ranked else None,
        "total_xp": sum(r["xp"] for r in ranked),
        "plus_count": sum(1 for r in ranked if r.get("plus")),
    }`,
      explanation: 'Combines JSON parsing, multi-key sorting, generator sums, and summary reporting.',
    },
    tryIt: {
      prompt: 'Complete `generate_leaderboard_report(raw_json)` passing all graduation pipeline tests.',
      hint: 'Use json.loads, sorted(..., key=lambda r: (-r["xp"], r["name"])), and sum generators.',
    },
    exercise: {
      language: 'PYTHON',
      title: 'Python Master Class Capstone Pipeline',
      instructions: 'Write `def generate_leaderboard_report(raw_json: str) -> dict:` returning `{"top_learner": str|None, "total_xp": int, "plus_count": int, "ranked_names": list[str]}` sorted by highest `xp` (tie-break alphabetically by `name`).',
      starterCode: `import json

def generate_leaderboard_report(raw_json: str) -> dict:
    # Parse JSON, rank by (-xp, name), and build report dict
    pass
`,
      solutionCode: `import json

def generate_leaderboard_report(raw_json: str) -> dict:
    records = json.loads(raw_json)
    if not records:
        return {"top_learner": None, "total_xp": 0, "plus_count": 0, "ranked_names": []}
    ranked = sorted(records, key=lambda r: (-r["xp"], r["name"]))
    return {
        "top_learner": ranked[0]["name"],
        "total_xp": sum(r["xp"] for r in ranked),
        "plus_count": sum(1 for r in ranked if r.get("plus")),
        "ranked_names": [r["name"] for r in ranked],
    }`,
      hint: 'Sort with key=lambda r: (-r["xp"], r["name"]) and handle empty list cleanly.',
      tests: [
        { description: 'Ranks learners by XP with alphabetical tie-breaker', testCase: "payload = '[{\"name\":\"Zed\",\"xp\":200,\"plus\":false},{\"name\":\"Abebe\",\"xp\":200,\"plus\":true},{\"name\":\"Hana\",\"xp\":350,\"plus\":true}]'\nrep = generate_leaderboard_report(payload)\nassert rep['top_learner'] == 'Hana'\nassert rep['total_xp'] == 750\nassert rep['plus_count'] == 2\nassert rep['ranked_names'] == ['Hana', 'Abebe', 'Zed']" },
        { description: 'Handles empty dataset gracefully', testCase: "assert generate_leaderboard_report('[]') == {'top_learner': None, 'total_xp': 0, 'plus_count': 0, 'ranked_names': []}" },
      ],
    },
    keyTakeaways: [
      'Use tuple sort keys `(-r["xp"], r["name"])` for multi-criteria sorting.',
      'Combine JSON parsing, comprehensions, and edge-case guards for reliable Python pipelines.',
    ],
    quiz: {
      id: 'quiz_py_4_3_2',
      question: 'What does `sorted(users, key=lambda u: (-u["xp"], u["name"]))` sort by?',
      options: [
        'Lowest XP first',
        'Highest XP first, breaking XP ties alphabetically by name',
        'Alphabetically by name only',
        'Random order',
      ],
      correctIndex: 1,
      explanation: 'Negating `-u["xp"]` sorts XP descending while `u["name"]` breaks ties ascending A-Z.',
    },
  },
};
