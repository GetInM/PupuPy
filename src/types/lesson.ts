import { ExerciseLanguage } from './schema';

export interface MiniQuizData {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExerciseTestSpec {
  description: string;
  /**
   * Assertion evaluated against the live sandbox:
   * - For HTML_CSS: JS predicate executed inside sandboxed iframe receiving (doc, win), e.g. "!!doc.querySelector('h1')"
   * - For JAVASCRIPT: JS code appended in sandbox returning truthy/falsy or asserting console/exports
   * - For PYTHON: Python assertion statement appended after learner script, e.g. "assert greet('Abebe') == 'Hello, Abebe!'"
   */
  testCase: string;
}

export interface LessonExerciseSpec {
  language: ExerciseLanguage;
  title: string;
  instructions: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  tests: ExerciseTestSpec[];
}

export interface LessonContentItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  xpReward: number;
  hook: string;
  conceptSections: {
    heading: string;
    paragraphs: string[];
    callout?: {
      type: 'tip' | 'warning' | 'note';
      title?: string;
      content: string;
    };
  }[];
  example: {
    language: string;
    filename: string;
    code: string;
    explanation: string;
  };
  tryIt: {
    prompt: string;
    hint: string;
  };
  exercise?: LessonExerciseSpec;
  keyTakeaways: string[];
  quiz: MiniQuizData;
}

export interface LevelQuizSpec {
  levelId: string;
  title: string;
  passMarkPercent: number;
  xpReward: number;
  questions: MiniQuizData[];
}
