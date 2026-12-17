import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import type { MiniQuizData } from '../../types/lesson';

export type { MiniQuizData };

interface LessonQuizProps {
  quiz: MiniQuizData;
  onPass?: () => void;
}

export function LessonQuiz({ quiz, onPass }: LessonQuizProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const isCorrect = selectedOption === quiz.correctIndex;

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setHasSubmitted(true);
    if (selectedOption === quiz.correctIndex && onPass) {
      onPass();
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setHasSubmitted(false);
  };

  return (
    <section
      id="quiz"
      className="my-8 p-6 md:p-7 rounded-3xl bg-white dark:bg-[#111C30] border-2 border-slate-200 dark:border-slate-800 shadow-sm"
      aria-labelledby="quiz-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
          <HelpCircle className="w-4 h-4" />
        </div>
        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
          Quick Concept Check
        </span>
      </div>

      <h3
        id="quiz-heading"
        className="font-heading text-base md:text-lg font-bold text-[#0B2A5B] dark:text-white mb-4"
      >
        {quiz.question}
      </h3>

      <div className="space-y-2.5 mb-5">
        {quiz.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          let optionStyle =
            'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500';

          if (hasSubmitted) {
            if (idx === quiz.correctIndex) {
              optionStyle =
                'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-medium';
            } else if (isSelected && !isCorrect) {
              optionStyle =
                'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 line-through';
            } else {
              optionStyle = 'opacity-50 border-slate-200 dark:border-slate-800 bg-transparent';
            }
          } else if (isSelected) {
            optionStyle =
              'border-[#1565C0] dark:border-[#42A5F5] bg-blue-50/80 dark:bg-blue-950/40 text-[#1565C0] dark:text-[#42A5F5] font-semibold';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={hasSubmitted}
              onClick={() => setSelectedOption(idx)}
              className={`w-full p-3.5 rounded-xl border text-left text-xs md:text-sm transition-all flex items-center justify-between gap-3 ${optionStyle}`}
            >
              <span>{opt}</span>
              {hasSubmitted && idx === quiz.correctIndex && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {hasSubmitted && isSelected && !isCorrect && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Action / Result Feedback */}
      {!hasSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null}
          className={`py-2 px-5 rounded-xl text-xs font-bold transition-all ${
            selectedOption !== null
              ? 'bg-[#1565C0] hover:bg-[#0D47A1] text-white shadow-xs'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
          }`}
        >
          Check Answer
        </button>
      ) : (
        <div
          className={`p-4 rounded-2xl border text-xs leading-relaxed ${
            isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
          }`}
        >
          <div className="flex items-center gap-2 font-bold mb-1">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Spot on! That's correct.</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>Not quite, but that's a common mistake!</span>
              </>
            )}
          </div>
          <p className="text-slate-700 dark:text-slate-300 mb-3">{quiz.explanation}</p>
          {!isCorrect && (
            <button
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 py-1 px-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          )}
        </div>
      )}
    </section>
  );
}
