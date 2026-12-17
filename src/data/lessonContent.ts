import { LessonContentItem, LevelQuizSpec } from '../types/lesson';
import { HTML_LESSONS } from './lessons/htmlLessons';
import { CSS_LESSONS } from './lessons/cssLessons';
import { JS_LESSONS } from './lessons/jsLessons';
import { PYTHON_LESSONS } from './lessons/pythonLessons';
import { DIGITAL_MARKETING_LESSONS } from './lessons/digitalMarketingLessons';
import { LEVEL_QUIZZES } from './levelQuizzes';

export type { LessonContentItem, LevelQuizSpec };

export const SEEDED_LESSONS: Record<string, LessonContentItem> = {
  ...HTML_LESSONS,
  ...CSS_LESSONS,
  ...JS_LESSONS,
  ...PYTHON_LESSONS,
  ...DIGITAL_MARKETING_LESSONS,
};

export { LEVEL_QUIZZES };
