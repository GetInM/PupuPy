import React, { useState, useEffect } from 'react';
import { Track, Level, Chapter, LessonSummary } from '../../types/schema';
import { LessonContentItem } from '../../data/lessonContent';
import { useProgress } from '../../contexts/ProgressContext';
import { useAuth } from '../../contexts/AuthContext';
import { UI_STRINGS, getLocalizedTrack, getLocalizedLevel } from '../../i18n/translations';
import {
  CollapsibleMap,
  isSectionExpanded,
  toggleCollapsibleSection,
} from '../../utils/collapsibleState';
import { Callout } from './Callout';
import { CodeBlock } from './CodeBlock';
import { CodeSandbox } from './CodeSandbox';
import { LessonActivity } from './LessonActivity';
import { KeyTakeaways } from './KeyTakeaways';
import { LessonQuiz } from './LessonQuiz';
import { renderInlineCode } from './inlineCode';
import { TrackIcon, LevelIcon } from '../CurriculumIcons';
import {
  CheckCircle2,
  Circle,
  Clock,
  Zap,
  ArrowLeft,
  Menu,
  X,
  Award,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ListTree,
} from 'lucide-react';

interface LessonLayoutProps {
  track: Track;
  level: Level;
  chapters: Chapter[];
  currentLesson: LessonSummary;
  lessonContent?: LessonContentItem;
  onSelectLesson: (lesson: LessonSummary) => void;
  onBackToLevel: () => void;
  onOpenLevelQuiz?: () => void;
}

export function LessonLayout({
  track,
  level,
  chapters,
  currentLesson,
  lessonContent,
  onSelectLesson,
  onBackToLevel,
  onOpenLevelQuiz,
}: LessonLayoutProps) {
  const { markLessonComplete, isLessonCompleted, recordLessonVisit } = useProgress();
  const { locale } = useAuth();
  const t = UI_STRINGS[locale].lesson;
  const localizedTrack = getLocalizedTrack(track, locale);
  const localizedLevel = getLocalizedLevel(level, locale);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [drawerChapters, setDrawerChapters] = useState<CollapsibleMap>({});
  const [tocOpen, setTocOpen] = useState(false);
  const [activeHeading, setActiveHeading] = useState<string>('hook');
  const [isMarking, setIsMarking] = useState(false);

  const isCompleted = isLessonCompleted(currentLesson.id);

  const allLessons: LessonSummary[] = [];
  chapters.forEach((c) => {
    if (c.lessons) allLessons.push(...c.lessons);
  });

  const currentIndex = allLessons.findIndex((l) => l.id === currentLesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  useEffect(() => {
    recordLessonVisit({
      lessonId: currentLesson.id,
      lessonSlug: currentLesson.slug,
      chapterSlug: chapters.find((c) => c.lessons?.some((l) => l.id === currentLesson.id))?.slug || '',
      levelSlug: level.slug,
      trackSlug: track.slug,
      title: currentLesson.title,
      trackTitle: track.title,
      levelTitle: level.title,
      timestamp: Date.now(),
    });
  }, [currentLesson.id, recordLessonVisit, chapters, level, track, currentLesson.slug, currentLesson.title]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hook', 'concept', 'example', 'try-it', 'activity', 'takeaways', 'quiz'];
      const scrollPos = window.scrollY + 160;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveHeading(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMarkComplete = async () => {
    setIsMarking(true);
    await markLessonComplete(currentLesson.id, currentLesson.xpReward || 25);
    setIsMarking(false);

    if (nextLesson) {
      setTimeout(() => {
        onSelectLesson(nextLesson);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 400);
    }
  };

  const completedInLevel = allLessons.filter((l) => isLessonCompleted(l.id)).length;
  const levelProgressPct = allLessons.length > 0 ? Math.round((completedInLevel / allLessons.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1220] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Sub-header Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackToLevel}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs font-semibold shrink-0"
              aria-label={t.levelOverview}
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
              <span className="hidden sm:inline">{t.levelOverview}</span>
            </button>

            <span className="text-slate-300 dark:text-slate-700">|</span>

            <div className="flex items-center gap-2 text-xs truncate">
              <span className="font-semibold text-slate-500 dark:text-slate-400 hidden md:inline">
                {localizedTrack.title}
              </span>
              <span className="text-slate-400 hidden md:inline">/</span>
              <span className="font-bold text-[#0B2A5B] dark:text-white truncate">
                {localizedLevel.title}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 hidden sm:inline">{t.levelProgress}</span>
              <div className="w-20 sm:w-28 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
                  style={{ width: `${levelProgressPct}%` }}
                />
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                {levelProgressPct}%
              </span>
            </div>

            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#1565C0] transition-colors flex items-center gap-1.5 text-xs font-bold"
              aria-label={t.lessonsButton}
            >
              <Menu className="w-4 h-4" />
              <span>{t.lessonsButton}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Column Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-8 relative">
        {/* 1. LEFT STICKY SIDEBAR */}
        <aside
          className="hidden lg:block w-72 shrink-0 sticky top-28 self-start h-[calc(100vh-8rem)] overflow-y-auto pe-3 scrollbar-thin border-e border-slate-200/80 dark:border-slate-800/80"
          aria-label="Curriculum Navigation"
        >
          <div className="pb-6">
            <div className="mb-4 flex items-start gap-2.5">
              <LevelIcon levelId={level.id} orderInTrack={level.orderInTrack} size="md" />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5]">
                  <TrackIcon trackIdOrSlug={track.id} size="sm" />
                  <span className="truncate">{localizedTrack.title}</span>
                </span>
                <h2 className="font-heading text-lg font-extrabold text-[#0B2A5B] dark:text-white mt-0.5">
                  {localizedLevel.title}
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {completedInLevel} / {allLessons.length} {t.lessonsCompletedSuffix}
                </p>
              </div>
            </div>

            <nav className="space-y-5" aria-label="Lessons tree">
              {chapters.map((chapter) => (
                <div key={chapter.id} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 px-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1565C0] shrink-0" />
                    <span dir="ltr" className="truncate">{chapter.title}</span>
                  </div>

                  <div className="space-y-1 ps-2">
                    {chapter.lessons?.map((les) => {
                      const isActive = les.id === currentLesson.id;
                      const completed = isLessonCompleted(les.id);

                      return (
                        <button
                          key={les.id}
                          onClick={() => {
                            onSelectLesson(les);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full text-start p-2 rounded-xl text-xs transition-all flex items-start gap-2.5 group ${
                            isActive
                              ? 'bg-blue-50 dark:bg-blue-950/60 text-[#1565C0] dark:text-[#42A5F5] font-bold border-s-2 border-[#1565C0] shadow-2xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">
                            {completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Circle className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-slate-400" />
                            )}
                          </span>

                          <div className="flex-1 min-w-0">
                            <span dir="ltr" className="line-clamp-2 leading-snug block">{les.title}</span>
                            <span className="text-[10px] text-slate-400 font-normal block mt-0.5">
                              {les.estimatedMinutes} {UI_STRINGS[locale].levelDetail.min}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile Slide-Over Sidebar Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-80 max-w-[85vw] bg-white dark:bg-[#111C30] h-full shadow-2xl p-5 overflow-y-auto flex flex-col z-10">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5]">
                    {localizedTrack.title}
                  </span>
                  <h3 className="font-heading text-base font-bold text-[#0B2A5B] dark:text-white">
                    {localizedLevel.title}
                  </h3>
                </div>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
                  aria-label="Close lesson menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 flex-1">
                {chapters.map((chap, chapIdx) => {
                  const containsActive = Boolean(
                    chap.lessons?.some((l) => l.id === currentLesson.id)
                  );
                  const isChapExpanded = isSectionExpanded(
                    drawerChapters,
                    chap.id,
                    containsActive || chapIdx === 0
                  );

                  return (
                    <div
                      key={chap.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setDrawerChapters((prev) =>
                            toggleCollapsibleSection(
                              prev,
                              chap.id,
                              containsActive || chapIdx === 0
                            )
                          )
                        }
                        aria-expanded={isChapExpanded}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2.5 text-start text-xs font-bold text-slate-800 dark:text-slate-200"
                      >
                        <span dir="ltr" className="truncate">
                          {chap.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                            isChapExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isChapExpanded && (
                        <div className="space-y-1 px-2 pb-2 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                          {chap.lessons?.map((les) => {
                            const isActive = les.id === currentLesson.id;
                            const completed = isLessonCompleted(les.id);

                            return (
                              <button
                                key={les.id}
                                onClick={() => {
                                  onSelectLesson(les);
                                  setMobileSidebarOpen(false);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className={`w-full text-start p-2.5 rounded-xl text-xs flex items-center gap-2 ${
                                  isActive
                                    ? 'bg-[#1565C0] text-white font-bold'
                                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                              >
                                {completed ? (
                                  <CheckCircle2
                                    className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`}
                                  />
                                ) : (
                                  <Circle
                                    className={`w-4 h-4 ${isActive ? 'text-white/60' : 'text-slate-400'}`}
                                  />
                                )}
                                <span className="truncate flex-1">{les.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 2. CENTER READING COLUMN */}
        <article className="flex-1 min-w-0 max-w-[72ch] mx-auto pb-24">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-4" aria-label="Breadcrumb">
            <span className="hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer" onClick={onBackToLevel}>
              {localizedTrack.title}
            </span>
            <span>/</span>
            <span className="hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer" onClick={onBackToLevel}>
              {localizedLevel.title}
            </span>
            <span>/</span>
            <span className="font-semibold text-slate-900 dark:text-white truncate">
              {currentLesson.title}
            </span>
          </nav>

          {/* Collapsible "On This Page" Table of Contents for Tablets & Mobile (< xl) */}
          <div className="xl:hidden mb-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 overflow-hidden">
            <button
              type="button"
              data-testid="lesson-toc-toggle"
              onClick={() => setTocOpen((prev) => !prev)}
              aria-expanded={tocOpen}
              className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-xs font-bold text-[#0B2A5B] dark:text-white"
            >
              <span className="flex items-center gap-2">
                <ListTree className="w-4 h-4 text-[#1565C0] dark:text-[#42A5F5]" />
                <span>{t.onThisPage}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                  tocOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {tocOpen && (
              <nav
                data-testid="lesson-toc-menu"
                aria-label="Mobile table of contents"
                className="px-3 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-1 border-t border-slate-200/70 dark:border-slate-800 text-xs"
              >
                {[
                  { id: 'hook', label: t.tocHook },
                  { id: 'concept', label: t.tocConcept },
                  { id: 'example', label: t.tocExample },
                  { id: 'try-it', label: t.tocTryIt },
                  { id: 'activity', label: t.tocActivity },
                  { id: 'takeaways', label: t.tocTakeaways },
                  { id: 'quiz', label: t.tocQuiz },
                ].map((item) => {
                  const isActive = activeHeading === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                        setActiveHeading(item.id);
                        setTocOpen(false);
                      }}
                      className={`py-1.5 px-2.5 rounded-lg transition-colors ${
                        isActive
                          ? 'text-[#1565C0] dark:text-[#42A5F5] font-bold bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Lesson Header */}
          <header className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5 text-blue-500" />
                {currentLesson.estimatedMinutes} {t.minRead}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-900">
                <Zap className="w-3 h-3 text-amber-500" />+{currentLesson.xpReward} XP
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {t.completed}
                </span>
              )}
            </div>

            <h1 dir="ltr" className="font-heading text-3xl sm:text-4xl md:text-[2.5rem] font-black text-[#0B2A5B] dark:text-white tracking-tight leading-[1.15] mb-3.5">
              {currentLesson.title}
            </h1>
            <p dir="ltr" className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {currentLesson.summary}
            </p>
          </header>

          {lessonContent ? (
            <div className="space-y-9">
              <section id="hook" aria-labelledby="hook-heading">
                <div className="p-5 md:p-7 bg-slate-50 dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800 relative">
                  <span id="hook-heading" className="text-xs font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5] block mb-2.5">
                    {t.theHook}
                  </span>
                  <p dir="ltr" className="text-base md:text-[18px] text-slate-800 dark:text-slate-200 leading-[1.7] italic">
                    &ldquo;{renderInlineCode(lessonContent.hook)}&rdquo;
                  </p>
                </div>
              </section>

              <section id="concept" dir="ltr" aria-labelledby="concept-heading" className="space-y-7">
                {lessonContent.conceptSections.map((sec, idx) => (
                  <div key={idx} className="space-y-4">
                    <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2A5B] dark:text-white tracking-tight pt-1">
                      {renderInlineCode(sec.heading)}
                    </h2>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[15.5px] md:text-[17px] text-slate-700 dark:text-slate-300 leading-[1.75]"
                      >
                        {renderInlineCode(p)}
                      </p>
                    ))}
                    {sec.callout && (
                      <Callout type={sec.callout.type} title={sec.callout.title}>
                        <p>{renderInlineCode(sec.callout.content)}</p>
                      </Callout>
                    )}
                  </div>
                ))}
              </section>

              <section id="example" aria-labelledby="example-heading">
                <h2 id="example-heading" className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2A5B] dark:text-white tracking-tight mb-3">
                  {t.codeInAction}
                </h2>
                <CodeBlock
                  language={lessonContent.example.language}
                  filename={lessonContent.example.filename}
                  code={lessonContent.example.code}
                  explanation={lessonContent.example.explanation}
                />
              </section>

              <section
                id="try-it"
                aria-labelledby="tryit-heading"
                className="p-5 md:p-6 rounded-3xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/60"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <h3
                    id="tryit-heading"
                    className="font-heading text-lg md:text-xl font-extrabold text-[#0B2A5B] dark:text-white"
                  >
                    {t.tryItYourself}
                  </h3>
                </div>
                <p dir="ltr" className="text-[15px] md:text-base text-slate-700 dark:text-slate-300 leading-[1.7] mb-3">
                  {renderInlineCode(lessonContent.tryIt.prompt)}
                </p>

                {lessonContent.exercise ? (
                  <CodeSandbox
                    key={currentLesson.id}
                    exercise={lessonContent.exercise}
                  />
                ) : (
                  <div dir="ltr" className="p-3.5 bg-white dark:bg-[#0B1528] rounded-xl border border-blue-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                    <strong className="text-blue-600 dark:text-blue-400">{t.hintLabel} </strong>
                    {renderInlineCode(lessonContent.tryIt.hint)}
                  </div>
                )}
              </section>

              <LessonActivity key={`act_${currentLesson.id}`} lesson={lessonContent} />

              <KeyTakeaways takeaways={lessonContent.keyTakeaways} />

              <LessonQuiz
                key={lessonContent.quiz.id}
                quiz={lessonContent.quiz}
                onPass={() => {
                  if (!isCompleted) {
                    markLessonComplete(currentLesson.id, currentLesson.xpReward);
                  }
                }}
              />
            </div>
          ) : (
            <div className="space-y-6">
              <section id="hook" className="p-5 md:p-6 bg-slate-50 dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-[#1565C0] uppercase tracking-wider">{t.theHook}</span>
                <p className="text-base text-slate-700 dark:text-slate-300 mt-2 leading-[1.7]">
                  <strong>{currentLesson.title}</strong> — {currentLesson.summary}
                </p>
              </section>

              <Callout type="tip" title={t.tryItYourself}>
                Focus on the mental model first before memorizing exact syntax. Once you understand the reason behind a rule, writing the code is straightforward.
              </Callout>

              <KeyTakeaways
                takeaways={[
                  `Understand the core purpose and behavior of ${currentLesson.title}.`,
                  'Inspect browser output and verify syntax rules.',
                  'Complete the hands-on challenge to lock in +25 XP.',
                ]}
              />
            </div>
          )}

          {/* Bottom Action / Completion Bar */}
          <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevLesson ? (
              <button
                onClick={() => {
                  onSelectLesson(prevLesson);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                <span className="truncate max-w-[150px]">
                  {t.prevPrefix} {prevLesson.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleMarkComplete}
              disabled={isMarking}
              className={`w-full sm:w-auto py-3 px-6 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[#1565C0] hover:bg-[#0D47A1] text-white hover:shadow'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isCompleted
                  ? t.completedContinue
                  : `${t.markAsComplete} (+${currentLesson.xpReward} XP)`}
              </span>
            </button>

            {nextLesson ? (
              <button
                onClick={() => {
                  onSelectLesson(nextLesson);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 transition-colors"
              >
                <span className="truncate max-w-[150px]">
                  {t.nextPrefix} {nextLesson.title}
                </span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            ) : (
              <button
                onClick={onOpenLevelQuiz || onBackToLevel}
                className="w-full sm:w-auto py-2.5 px-4 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.takeLevelQuiz}</span>
                <Award className="w-4 h-4 text-amber-500" />
              </button>
            )}
          </div>
        </article>

        {/* 3. RIGHT STICKY TABLE OF CONTENTS (TOC) */}
        <aside
          className="hidden xl:block w-56 shrink-0 sticky top-28 self-start h-[calc(100vh-8rem)] ps-4 border-s border-slate-200/80 dark:border-slate-800/80 text-xs"
          aria-label="Table of contents"
        >
          <div className="font-heading font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] mb-3">
            {t.onThisPage}
          </div>
          <nav className="space-y-1 text-slate-500 dark:text-slate-400">
            {[
              { id: 'hook', label: t.tocHook },
              { id: 'concept', label: t.tocConcept },
              { id: 'example', label: t.tocExample },
              { id: 'try-it', label: t.tocTryIt },
              { id: 'activity', label: t.tocActivity },
              { id: 'takeaways', label: t.tocTakeaways },
              { id: 'quiz', label: t.tocQuiz },
            ].map((item) => {
              const isActive = activeHeading === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    setActiveHeading(item.id);
                  }}
                  className={`block py-1.5 px-2 rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#1565C0] dark:text-[#42A5F5] font-bold bg-blue-50/70 dark:bg-blue-950/40'
                      : 'hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-8 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-[11px] text-slate-500">
            <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
              {t.needHelp}
            </span>
            {t.needHelpBody}
          </div>
        </aside>
      </div>
    </div>
  );
}
