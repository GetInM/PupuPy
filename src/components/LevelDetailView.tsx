import React, { useState } from 'react';
import { Track, Level, Chapter, LessonSummary } from '../types/schema';
import { useProgress } from '../contexts/ProgressContext';
import { useAuth } from '../contexts/AuthContext';
import { UI_STRINGS, getLocalizedTrack, getLocalizedLevel } from '../i18n/translations';
import { TrackIcon, LevelIcon, LevelTierBadgeIcon } from './CurriculumIcons';
import { LevelActivityDeck } from './LevelActivityDeck';
import {
  CollapsibleMap,
  isSectionExpanded,
  toggleCollapsibleSection,
} from '../utils/collapsibleState';
import {
  ArrowLeft,
  PlayCircle,
  CheckCircle2,
  Circle,
  Clock,
  Zap,
  Award,
  Lock,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

interface LevelDetailViewProps {
  track: Track;
  level: Level;
  chapters: Chapter[];
  isLocked?: boolean;
  onSelectLesson: (lesson: LessonSummary) => void;
  onTakeQuiz: () => void;
  onUnlockRequest?: () => void;
  onBackToSchool: () => void;
}

export function LevelDetailView({
  track,
  level,
  chapters,
  isLocked = false,
  onSelectLesson,
  onTakeQuiz,
  onUnlockRequest,
  onBackToSchool,
}: LevelDetailViewProps) {
  const { isLessonCompleted, isQuizPassed } = useProgress();
  const { locale } = useAuth();
  const [openChapters, setOpenChapters] = useState<CollapsibleMap>({});
  const t = UI_STRINGS[locale].levelDetail;
  const ts = UI_STRINGS[locale].tracksSection;
  const localizedTrack = getLocalizedTrack(track, locale);
  const localizedLevel = getLocalizedLevel(level, locale);

  const allLessons: LessonSummary[] = [];
  chapters.forEach((c) => {
    if (c.lessons) allLessons.push(...c.lessons);
  });

  const completedCount = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const progressPct =
    allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;
  const quizPassed = isQuizPassed(level.id);

  const nextUncompletedLesson =
    allLessons.find((l) => !isLessonCompleted(l.id)) || allLessons[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
      {/* Top back navigation */}
      <button
        type="button"
        onClick={onBackToSchool}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 group transition-colors"
      >
        <ArrowLeft className="w-4 h-4 rtl:rotate-180 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5 transition-transform" />
        <span>{t.backToAllLevels}</span>
      </button>

      {/* Locked Syllabus Banner */}
      {isLocked && (
        <div
          data-testid="locked-syllabus-banner"
          className="mb-6 p-5 rounded-3xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-blue-500/10 border border-amber-300 dark:border-amber-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-sm sm:text-base font-bold text-[#0B2A5B] dark:text-white">
                {t.lockedBannerTitle}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                {t.lockedBannerBody}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onUnlockRequest}
            className="py-2 px-4 rounded-xl bg-[#FFD60A] hover:bg-[#FACC15] text-[#0B2A5B] text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.unlockWithPlus}</span>
          </button>
        </div>
      )}

      {/* Level Hero Card */}
      <div className="p-6 md:p-8 bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#1565C0] dark:text-[#42A5F5] uppercase tracking-wider mb-3">
              <TrackIcon trackIdOrSlug={track.id} size="sm" />
              <span>{localizedTrack.title}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <LevelTierBadgeIcon orderInTrack={level.orderInTrack} />
                {ts.levelLabel} {level.orderInTrack}
              </span>
            </div>
            <div className="flex items-center gap-3 mb-2.5">
              <LevelIcon levelId={level.id} orderInTrack={level.orderInTrack} size="lg" />
              <h1 className="font-heading text-3xl sm:text-4xl font-black text-[#0B2A5B] dark:text-white tracking-tight leading-tight">
                {localizedLevel.title}
              </h1>
            </div>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-[1.65] mb-4">
              {localizedLevel.description}
            </p>

            {/* Progress stats */}
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="w-32 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-bold text-slate-700 dark:text-slate-200">
                {completedCount}/{allLessons.length} {t.completedOf} ({progressPct}%)
              </span>
              {quizPassed && (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                  <Award className="w-3.5 h-3.5" />
                  {t.levelQuizPassed}
                </span>
              )}
            </div>
          </div>

          {/* Primary Action Button */}
          {nextUncompletedLesson && (
            <div className="shrink-0">
              {isLocked ? (
                <button
                  type="button"
                  onClick={onUnlockRequest}
                  className="w-full md:w-auto py-3 px-6 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>{t.unlockLevelWithPlus}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextUncompletedLesson)}
                  className="w-full md:w-auto py-3 px-6 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{completedCount === 0 ? t.startFirstLesson : t.resumeLevel}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Level Practice Flashcard Deck */}
      <LevelActivityDeck
        key={level.id}
        levelId={level.id}
        chapters={chapters}
        isLocked={isLocked}
        onUnlockRequest={onUnlockRequest}
      />

      {/* Chapters & Lessons */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-[#0B2A5B] dark:text-white">
            {t.curriculumChapters}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {chapters.length} {ts.chaptersWord} · {allLessons.length} {ts.lessonsWord}
          </span>
        </div>

        {chapters.map((chap, chapIdx) => {
          const isExpanded = isSectionExpanded(openChapters, chap.id, chapIdx === 0);
          const lessonCount = chap.lessons?.length || 0;

          return (
            <div
              key={chap.id}
              className="p-5 lg:p-6 bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs"
            >
              {/* Tablet & Mobile Collapsible Chapter Header (< lg) */}
              <button
                type="button"
                data-testid={`chapter-collapse-toggle-${chapIdx}`}
                onClick={() =>
                  setOpenChapters((prev) =>
                    toggleCollapsibleSection(prev, chap.id, chapIdx === 0)
                  )
                }
                aria-expanded={isExpanded}
                className="lg:hidden w-full flex items-start justify-between gap-3 text-start"
              >
                <div className="min-w-0">
                  <h3 dir="ltr" className="font-heading text-base sm:text-lg font-bold text-[#0B2A5B] dark:text-white">
                    {chap.title}
                  </h3>
                  <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {chap.summary}
                  </p>
                  <span className="inline-block text-[11px] font-semibold text-[#1565C0] dark:text-[#42A5F5] mt-1.5">
                    {lessonCount} {ts.lessonsWord}
                  </span>
                </div>
                <span className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 shrink-0 mt-0.5">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {/* Desktop Static Chapter Header (>= lg) */}
              <div className="hidden lg:block mb-4">
                <h3 dir="ltr" className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white">
                  {chap.title}
                </h3>
                <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {chap.summary}
                </p>
              </div>

              <div
                className={`${
                  isExpanded ? 'mt-4 space-y-2.5' : 'hidden lg:block lg:space-y-2.5'
                }`}
              >
                {chap.lessons?.map((les) => {
                  const completed = isLessonCompleted(les.id);

                  return (
                    <button
                      key={les.id}
                      type="button"
                      onClick={() => onSelectLesson(les)}
                      className="w-full text-start p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-700/60 hover:border-[#1565C0] dark:hover:border-[#42A5F5] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 shrink-0">
                          {isLocked ? (
                            <Lock className="w-4 h-4 text-amber-500" />
                          ) : completed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-blue-500" />
                          )}
                        </span>

                        <div>
                          <h4 dir="ltr" className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#1565C0] dark:group-hover:text-[#42A5F5] transition-colors">
                            {les.title}
                          </h4>
                          <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {les.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-slate-500 shrink-0 self-end sm:self-center">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-blue-500" /> {les.estimatedMinutes} {t.min}
                        </span>
                        <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                          <Zap className="w-3.5 h-3.5" /> +{les.xpReward} XP
                        </span>
                        <span className="py-1 px-3 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-[#1565C0] dark:text-[#42A5F5] group-hover:bg-[#1565C0] group-hover:text-white transition-all">
                          {isLocked ? t.unlock : completed ? t.review : t.start}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Level Quiz Card */}
        <div className="p-6 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent rounded-3xl border border-amber-200 dark:border-amber-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-[#0B2A5B] dark:text-white">
                {localizedLevel.title} · {t.graduationChallengeSuffix}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {quizPassed ? t.quizPassedDesc : t.quizReadyDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={isLocked ? onUnlockRequest : onTakeQuiz}
            className="py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shrink-0 transition-colors flex items-center gap-1.5"
          >
            {isLocked && <Lock className="w-3.5 h-3.5" />}
            <span>{isLocked ? t.plusRequired : quizPassed ? t.retakeQuiz : t.takeQuiz}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
