import type { Chapter } from '../types/schema';
import type { LessonContentItem } from '../types/lesson';

export interface ActivityStep {
  correctIndex: number;
  text: string;
}

export interface LessonSequenceActivity {
  lessonId: string;
  lessonSlug: string;
  steps: ActivityStep[];
  initialOrder: number[];
}

export interface LevelFlashcard {
  id: string;
  chapterTitle: string;
  lessonId: string;
  lessonSlug: string;
  lessonTitle: string;
  prompt: string;
  answer: string;
  codeSnippet: string;
  language: string;
}

function hashSlug(slug: string): number {
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i += 1) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function buildInitialOrder(length: number, slug: string): number[] {
  const base = Array.from({ length }, (_, idx) => idx);
  if (length < 2) return base;

  const shift = (hashSlug(slug) % (length - 1)) + 1;
  const rotated = base.map((_, idx) => base[(idx + shift) % length]);
  if (length === 3 && hashSlug(slug) % 2 === 1) {
    // Swap last two items for additional deterministic variety while remaining non-solved
    const copy = [...rotated];
    const tmp = copy[1];
    copy[1] = copy[2];
    copy[2] = tmp;
    if (copy.some((v, idx) => v !== idx)) {
      return copy;
    }
  }
  return rotated;
}

export function buildLessonSequenceActivity(lesson: LessonContentItem): LessonSequenceActivity {
  const candidates: string[] = [];
  if (lesson.conceptSections?.[0]?.heading) {
    candidates.push(lesson.conceptSections[0].heading);
  }
  if (lesson.conceptSections?.[1]?.heading) {
    candidates.push(lesson.conceptSections[1].heading);
  }
  if (lesson.exercise?.title) {
    candidates.push(lesson.exercise.title);
  } else if (lesson.keyTakeaways?.[0]) {
    candidates.push(lesson.keyTakeaways[0]);
  }

  const steps: ActivityStep[] = candidates.map((text, idx) => ({
    correctIndex: idx,
    text,
  }));

  return {
    lessonId: lesson.id,
    lessonSlug: lesson.slug,
    steps,
    initialOrder: buildInitialOrder(steps.length, lesson.slug),
  };
}

export function moveOrderIndex(
  order: number[],
  index: number,
  direction: -1 | 1
): number[] {
  const target = index + direction;
  if (index < 0 || index >= order.length || target < 0 || target >= order.length) {
    return order;
  }
  const next = [...order];
  const tmp = next[index];
  next[index] = next[target];
  next[target] = tmp;
  return next;
}

export function swapOrderIndices(order: number[], a: number, b: number): number[] {
  if (a < 0 || b < 0 || a >= order.length || b >= order.length || a === b) {
    return order;
  }
  const next = [...order];
  const tmp = next[a];
  next[a] = next[b];
  next[b] = tmp;
  return next;
}

export function isSequenceSolved(order: number[]): boolean {
  return order.length > 0 && order.every((value, idx) => value === idx);
}

export function buildLevelActivityDeck(
  levelId: string,
  chapters: Chapter[],
  lessonsBySlug: Record<string, LessonContentItem>
): LevelFlashcard[] {
  const cards: LevelFlashcard[] = [];

  for (const chap of chapters) {
    if (chap.levelId !== levelId) continue;
    for (const summary of chap.lessons || []) {
      const content = lessonsBySlug[summary.slug];
      if (!content) continue;

      const snippetLines = (content.example?.code || '')
        .split('\n')
        .slice(0, 6)
        .join('\n');

      const correctChoice = content.quiz?.options?.[content.quiz.correctIndex] || '';
      const answerText = content.quiz?.explanation
        ? `${correctChoice ? `${correctChoice} — ` : ''}${content.quiz.explanation}`
        : content.keyTakeaways?.[0] || content.summary;

      cards.push({
        id: `card_${content.id}`,
        chapterTitle: chap.title,
        lessonId: summary.id,
        lessonSlug: summary.slug,
        lessonTitle: content.title,
        prompt: content.quiz?.question || content.tryIt?.prompt || content.summary,
        answer: answerText,
        codeSnippet: snippetLines,
        language: content.example?.language || 'text',
      });
    }
  }

  return cards;
}

export function recordCardMastery(
  masteredIds: string[],
  cardId: string,
  mastered: boolean
): string[] {
  const set = new Set(masteredIds);
  if (mastered) {
    set.add(cardId);
  } else {
    set.delete(cardId);
  }
  return Array.from(set);
}

export function computeDeckStats(
  total: number,
  masteredIds: string[]
): { total: number; mastered: number; percent: number } {
  if (total <= 0) {
    return { total: 0, mastered: 0, percent: 0 };
  }
  const mastered = Math.min(total, masteredIds.length);
  return {
    total,
    mastered,
    percent: Math.round((mastered / total) * 100),
  };
}
