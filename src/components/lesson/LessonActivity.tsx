import React, { useState, useMemo } from 'react';
import { LessonContentItem } from '../../types/lesson';
import { useAuth } from '../../contexts/AuthContext';
import { UI_STRINGS } from '../../i18n/translations';
import {
  buildLessonSequenceActivity,
  moveOrderIndex,
  isSequenceSolved,
} from '../../utils/lessonActivity';
import {
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  RotateCcw,
  Layers,
  XCircle,
} from 'lucide-react';

interface LessonActivityProps {
  lesson: LessonContentItem;
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200/80 dark:bg-slate-700 text-[#0B2A5B] dark:text-sky-300 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function LessonActivity({ lesson }: LessonActivityProps) {
  const { locale } = useAuth();
  const ta = UI_STRINGS[locale].activities;

  const activity = useMemo(() => buildLessonSequenceActivity(lesson), [lesson]);
  const [order, setOrder] = useState<number[]>(activity.initialOrder);
  const [checked, setChecked] = useState(false);

  const solved = isSequenceSolved(order);

  const handleMove = (index: number, direction: -1 | 1) => {
    setOrder((prev) => moveOrderIndex(prev, index, direction));
    setChecked(false);
  };

  const handleReset = () => {
    setOrder(activity.initialOrder);
    setChecked(false);
  };

  return (
    <section
      id="activity"
      data-testid="lesson-activity"
      aria-labelledby="activity-heading"
      className="my-8 p-6 md:p-7 rounded-3xl bg-white dark:bg-[#111C30] border-2 border-slate-200 dark:border-slate-800 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-[#1565C0] dark:text-[#42A5F5]">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5] block">
              {ta.lessonBadge}
            </span>
            <h3
              id="activity-heading"
              className="font-heading text-lg font-extrabold text-[#0B2A5B] dark:text-white leading-tight"
            >
              {ta.lessonTitle}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{ta.resetOrder}</span>
        </button>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4">
        {ta.lessonPrompt}
      </p>

      <ol className="space-y-2.5 mb-5" dir="ltr">
        {order.map((stepIdx, position) => {
          const step = activity.steps[stepIdx];
          const isInPlace = checked && step.correctIndex === position;
          const isWrongPlace = checked && step.correctIndex !== position;

          return (
            <li
              key={step.correctIndex}
              className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                isInPlace
                  ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-800'
                  : isWrongPlace
                  ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-800'
                  : 'border-slate-200 dark:border-slate-700/70 bg-slate-50/70 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="w-6 h-6 rounded-lg bg-[#0B2A5B] dark:bg-[#1565C0] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono">
                  {position + 1}
                </span>
                <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  {renderFormattedText(step.text)}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(position, -1)}
                  disabled={position === 0}
                  aria-label={ta.moveUp}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#1565C0] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(position, 1)}
                  disabled={position === order.length - 1}
                  aria-label={ta.moveDown}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#1565C0] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          data-testid="lesson-activity-check"
          onClick={() => setChecked(true)}
          className="py-2 px-4 rounded-xl bg-[#1565C0] hover:bg-[#0D47A1] text-white text-xs font-bold shadow-xs transition-colors"
        >
          {ta.checkOrder}
        </button>

        {checked && (
          <div
            data-testid="lesson-activity-feedback"
            className={`text-xs font-bold inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl ${
              solved
                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
            }`}
          >
            {solved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{ta.solvedMessage}</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4" />
                <span>{ta.tryAgainMessage}</span>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
