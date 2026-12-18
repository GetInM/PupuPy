import React, { useState, useMemo } from 'react';
import { Chapter } from '../types/schema';
import { SEEDED_LESSONS } from '../data/lessonContent';
import { useAuth } from '../contexts/AuthContext';
import { UI_STRINGS } from '../i18n/translations';
import {
  buildLevelActivityDeck,
  recordCardMastery,
  computeDeckStats,
} from '../utils/lessonActivity';
import {
  Dumbbell,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Eye,
  EyeOff,
  CheckCircle2,
  Lock,
} from 'lucide-react';

interface LevelActivityDeckProps {
  levelId: string;
  chapters: Chapter[];
  isLocked?: boolean;
  onUnlockRequest?: () => void;
}

export function LevelActivityDeck({
  levelId,
  chapters,
  isLocked = false,
  onUnlockRequest,
}: LevelActivityDeckProps) {
  const { locale } = useAuth();
  const ta = UI_STRINGS[locale].activities;

  const deck = useMemo(
    () => buildLevelActivityDeck(levelId, chapters, SEEDED_LESSONS),
    [levelId, chapters]
  );

  const [isOpen, setIsOpen] = useState(true);
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  if (deck.length === 0) return null;

  const safeIndex = Math.min(cardIndex, deck.length - 1);
  const currentCard = deck[safeIndex];
  const isPreviewLockedCard = isLocked && safeIndex >= 2;
  const isCardMastered = masteredIds.includes(currentCard.id);
  const stats = computeDeckStats(deck.length, masteredIds);

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + deck.length) % deck.length;
    setCardIndex(wrapped);
    setRevealed(false);
  };

  const toggleMastered = () => {
    setMasteredIds((prev) => recordCardMastery(prev, currentCard.id, !isCardMastered));
  };

  return (
    <section
      data-testid="level-activity-deck"
      aria-labelledby="level-activity-deck-heading"
      className="mb-8 rounded-3xl bg-white dark:bg-[#111C30] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
    >
      <div className="px-5 py-4 bg-slate-50/80 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-[#1565C0] dark:text-[#42A5F5] flex items-center justify-center shrink-0">
            <Dumbbell className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2
              id="level-activity-deck-heading"
              className="font-heading text-base font-extrabold text-[#0B2A5B] dark:text-white"
            >
              {ta.levelHeading}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {stats.mastered} / {stats.total} {ta.masteredLabel} ({stats.percent}%)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          className="py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-[#1565C0] transition-colors"
        >
          <span>{isOpen ? ta.closeDeck : ta.openDeck}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-3">
            <span dir="ltr" className="font-semibold text-[#1565C0] dark:text-[#42A5F5] truncate">
              {currentCard.lessonTitle}
            </span>
            <span className="font-mono shrink-0">
              {safeIndex + 1} {ta.cardCounterOf} {deck.length}
            </span>
          </div>

          {isPreviewLockedCard ? (
            <div className="p-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 text-center space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {ta.plusPreviewNote}
              </p>
              {onUnlockRequest && (
                <button
                  type="button"
                  onClick={onUnlockRequest}
                  className="py-2 px-4 rounded-xl bg-[#FFD60A] hover:bg-[#FACC15] text-[#0B2A5B] text-xs font-bold transition-colors"
                >
                  {UI_STRINGS[locale].levelDetail.unlockWithPlus}
                </button>
              )}
            </div>
          ) : (
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 space-y-4">
              <p dir="ltr" className="font-heading text-sm sm:text-base font-bold text-[#0B2A5B] dark:text-white leading-relaxed">
                {currentCard.prompt}
              </p>

              {revealed && (
                <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-700/70">
                  <p dir="ltr" className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 bg-emerald-50/80 dark:bg-emerald-950/30 p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/60 leading-relaxed">
                    {currentCard.answer}
                  </p>
                  {currentCard.codeSnippet && (
                    <pre
                      dir="ltr"
                      className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-[11px] overflow-x-auto border border-slate-800"
                    >
                      <code>{currentCard.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="deck-toggle-answer"
                    onClick={() => setRevealed((r) => !r)}
                    className="py-2 px-3.5 rounded-xl bg-[#1565C0] hover:bg-[#0D47A1] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{revealed ? ta.hideAnswer : ta.showAnswer}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="deck-mark-mastered"
                    onClick={toggleMastered}
                    className={`py-2 px-3.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                      isCardMastered
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isCardMastered ? ta.masteredChip : ta.markMastered}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid="deck-prev-card"
                    onClick={() => goTo(safeIndex - 1)}
                    className="py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 hover:border-[#1565C0] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                    <span>{ta.prevCard}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="deck-next-card"
                    onClick={() => goTo(safeIndex + 1)}
                    className="py-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 hover:border-[#1565C0] transition-colors"
                  >
                    <span>{ta.nextCard}</span>
                    <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
