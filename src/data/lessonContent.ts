import { LessonContentItem, LevelQuizSpec } from '../types/lesson';
import { HTML_LESSONS } from './lessons/htmlLessons';
import { CSS_LESSONS } from './lessons/cssLessons';
import { JS_LESSONS } from './lessons/jsLessons';
import { PYTHON_LESSONS } from './lessons/pythonLessons';
import { DIGITAL_MARKETING_LESSONS } from './lessons/digitalMarketingLessons';
import { EXPANDED_HTML_LESSONS } from './lessons/expandedHtmlLessons';
import { EXPANDED_CSS_LESSONS } from './lessons/expandedCssLessons';
import { EXPANDED_JS_LESSONS } from './lessons/expandedJsLessons';
import { EXPANDED_PYTHON_LESSONS } from './lessons/expandedPythonLessons';
import { EXPANDED_DM_LESSONS } from './lessons/expandedDigitalMarketingLessons';
import { LEVEL_QUIZZES } from './levelQuizzes';

export type { LessonContentItem, LevelQuizSpec };

export const SEEDED_LESSONS: Record<string, LessonContentItem> = {
  ...HTML_LESSONS,
  ...EXPANDED_HTML_LESSONS,
  ...CSS_LESSONS,
  ...EXPANDED_CSS_LESSONS,
  ...JS_LESSONS,
  ...EXPANDED_JS_LESSONS,
  ...PYTHON_LESSONS,
  ...EXPANDED_PYTHON_LESSONS,
  ...DIGITAL_MARKETING_LESSONS,
  ...EXPANDED_DM_LESSONS,
};

export { LEVEL_QUIZZES };
