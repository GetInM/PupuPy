import React, { useState, useEffect, useRef } from 'react';
import { Level, Track } from '../types/schema';
import { LevelQuizSpec } from '../types/lesson';
import { evaluateQuizAttempt } from '../utils/rules';
import { useProgress } from '../contexts/ProgressContext';
import { Award, CheckCircle2, XCircle, X, RefreshCw, Sparkles } from 'lucide-react';

interface LevelQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  track: Track;
  level: Level;
  quiz: LevelQuizSpec;
}

export function LevelQuizModal({
  isOpen,
  onClose,
  track,
  level,
  quiz,
}: LevelQuizModalProps) {
  const { recordQuizAttempt, isQuizPassed } = useProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [awardedXp, setAwardedXp] = useState(0);
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setAnswers({});
      setSubmitted(false);
      setAwardedXp(0);
    }
  }, [isOpen, quiz.levelId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalQuestions = quiz.questions.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions && totalQuestions > 0;

  const correctCount = quiz.questions.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const rawPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const evaluation = evaluateQuizAttempt(rawPercent, quiz.passMarkPercent);
  const alreadyPassed = isQuizPassed(level.id);

  const handleSubmit = async () => {
    if (!allAnswered) return;
    setSubmitted(true);
    modalCardRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    const { newlyAwardedXp } = await recordQuizAttempt({
      levelId: level.id,
      scorePercent: evaluation.scorePercent,
      passed: evaluation.passed,
      xpReward: quiz.xpReward,
      answers,
    });
    setAwardedXp(newlyAwardedXp);
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setAwardedXp(0);
    modalCardRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-quiz-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div
        ref={modalCardRef}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5]">
                {track.title} · {level.title}
              </span>
              <h2
                id="level-quiz-title"
                className="font-heading text-xl font-extrabold text-[#0B2A5B] dark:text-white"
              >
                {quiz.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Pass mark: {quiz.passMarkPercent}% · Reward: +{quiz.xpReward} XP
                {alreadyPassed && ' (Already Passed)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close graduation quiz"
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Banner after Submit */}
        {submitted && (
          <div
            data-testid="level-quiz-result"
            className={`mb-6 p-4 rounded-2xl border ${
              evaluation.passed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {evaluation.passed ? (
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <div>
                  <h3 className="font-heading text-sm font-bold">
                    {evaluation.passed
                      ? `Graduated! You scored ${evaluation.scorePercent}% (${correctCount}/${totalQuestions})`
                      : `Scored ${evaluation.scorePercent}% (${correctCount}/${totalQuestions}) — Need ${quiz.passMarkPercent}% to pass`}
                  </h3>
                  <p className="text-xs opacity-90">
                    {evaluation.passed
                      ? awardedXp > 0
                        ? `Awesome work! +${awardedXp} XP added to your School of Pupu profile.`
                        : 'Graduation badge verified on your profile.'
                      : 'Review the explanations below and try again whenever you are ready.'}
                  </p>
                </div>
              </div>

              {!evaluation.passed && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="py-1.5 px-3.5 rounded-xl bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-700 text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 hover:bg-rose-50 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Quiz</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-6">
          {quiz.questions.map((q, qIdx) => {
            const selected = answers[q.id];
            const qCorrect = selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800"
              >
                <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white mb-3">
                  {qIdx + 1}. {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isChosen = selected === optIdx;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:border-blue-400';

                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 font-semibold';
                      } else if (isChosen && !qCorrect) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 line-through';
                      } else {
                        cls = 'opacity-60 border-slate-200 dark:border-slate-800';
                      }
                    } else if (isChosen) {
                      cls =
                        'border-[#1565C0] dark:border-[#42A5F5] bg-blue-50 dark:bg-blue-950/50 text-[#1565C0] dark:text-[#42A5F5] font-semibold';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>{opt}</span>
                        {submitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {submitted && isChosen && !qCorrect && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className="text-[#0B2A5B] dark:text-white">Explanation: </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Answered {answeredCount} of {totalQuestions}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
            {!submitted && (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="py-2 px-5 rounded-xl bg-[#1565C0] hover:bg-[#0D47A1] disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white text-xs font-bold transition-colors"
              >
                Submit Graduation Quiz
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
