import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProgressProvider, useProgress } from './contexts/ProgressContext';
import { PreferencesProvider, usePreferences } from './contexts/PreferencesContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { RoleTesterDrawer } from './components/RoleTesterDrawer';
import { TelebirrCheckoutModal } from './components/TelebirrCheckoutModal';
import { ReceiptUploadModal } from './components/ReceiptUploadModal';
import { IncomingReceiptsModal } from './components/IncomingReceiptsModal';
import { BuiltInIDEModal } from './components/BuiltInIDEModal';
import { AdminControlPanelModal } from './components/AdminControlPanelModal';
import { YaraSupportWidget } from './components/YaraSupportWidget';
import { LessonLayout } from './components/lesson/LessonLayout';
import { LevelDetailView } from './components/LevelDetailView';
import { LevelQuizModal } from './components/LevelQuizModal';
import { Logo } from './components/Logo';
import { TrackIcon, LevelIcon, LevelTierBadgeIcon } from './components/CurriculumIcons';
import { TRACKS, SCHOOL_LEVELS, PREVIEW_CHAPTERS } from './data/curriculum';
import { SEEDED_LESSONS, LEVEL_QUIZZES } from './data/lessonContent';
import { isLevelUnlocked } from './utils/rules';
import { Level, LessonSummary, FREE_LEVEL_LIMIT } from './types/schema';
import { PlanType } from './services/payment/types';
import {
  UI_STRINGS,
  LEVEL_TIER_COPY,
  getLocalizedTrack,
  getLocalizedLevel,
} from './i18n/translations';
import {
  Lock,
  Unlock,
  CheckCircle,
  PlayCircle,
  Sparkles,
  ArrowRight,
  Code2,
  Clock,
  Layers,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  Zap,
  Check,
  MessageSquare,
  BookOpen,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

function SchoolApp() {
  const { firebaseUser, profile, subscription, hasPlus, isAdmin, locale } = useAuth();
  const { getLevelProgress, isLessonCompleted, lastVisitedLesson, totalXp, streakCount } = useProgress();
  const t = UI_STRINGS[locale];

  // Navigation state
  const [activeTab, setActiveTab] = useState<'school' | 'tracks' | 'pricing' | 'community'>('school');
  const [selectedTrackSlug, setSelectedTrackSlug] = useState<string>('html');
  const [viewingLevel, setViewingLevel] = useState<Level | null>(null);
  const [activeLesson, setActiveLesson] = useState<LessonSummary | null>(null);

  // Modals & collapsible controls
  const { pricingCurrency, setPricingCurrency } = usePreferences();
  const [tracksMenuOpen, setTracksMenuOpen] = useState(false);
  const [currencySettingOpen, setCurrencySettingOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [paywallModalOpen, setPaywallModalOpen] = useState(false);
  const [paywallTargetLevel, setPaywallTargetLevel] = useState<Level | null>(null);
  const [telebirrModalOpen, setTelebirrModalOpen] = useState(false);
  const [incomingReceiptsModalOpen, setIncomingReceiptsModalOpen] = useState(false);
  const [ideModalOpen, setIdeModalOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('YEARLY');
  const [levelQuizOpen, setLevelQuizOpen] = useState(false);

  // Currently selected track
  const currentTrack = TRACKS.find((t) => t.slug === selectedTrackSlug) || TRACKS[0];
  const localizedCurrentTrack = getLocalizedTrack(currentTrack, locale);
  const trackLevels = SCHOOL_LEVELS.filter((l) => l.trackId === currentTrack.id);

  const handleOpenAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  // Allow inspecting syllabus for ANY level (free or locked preview), enforcing paywall on opening lessons/quizzes
  const handleLevelClick = (level: Level) => {
    setViewingLevel(level);
    setActiveLesson(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLesson = (lesson: LessonSummary, targetLevel?: Level) => {
    const lvl = targetLevel || viewingLevel;
    if (lvl) {
      const unlocked = isLevelUnlocked(lvl.orderInTrack, subscription) || hasPlus;
      if (!unlocked) {
        setPaywallTargetLevel(lvl);
        setPaywallModalOpen(true);
        return;
      }
    }
    setActiveLesson(lesson);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTakeLevelQuiz = (targetLevel: Level) => {
    const unlocked = isLevelUnlocked(targetLevel.orderInTrack, subscription) || hasPlus;
    if (!unlocked) {
      setPaywallTargetLevel(targetLevel);
      setPaywallModalOpen(true);
      return;
    }
    setLevelQuizOpen(true);
  };

  // If currently reading a lesson, render the dedicated LessonLayout (BabyPips 3-column architecture)
  if (activeLesson && viewingLevel) {
    const chapters = PREVIEW_CHAPTERS[viewingLevel.id] || [];
    const lessonContent = SEEDED_LESSONS[activeLesson.slug];
    const levelQuiz = LEVEL_QUIZZES[viewingLevel.id];

    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0A1220] text-slate-900 dark:text-slate-100">
        <Navbar
          onOpenAuth={handleOpenAuth}
          activeTab={activeTab}
          onOpenIncomingReceipts={() => setIncomingReceiptsModalOpen(true)}
          onOpenIDE={() => setIdeModalOpen(true)}
          onOpenAdminPanel={() => setAdminPanelOpen(true)}
          onNavigate={(tab) => {
            setActiveLesson(null);
            setViewingLevel(null);
            setActiveTab(tab as any);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <main className="flex-1">
          <LessonLayout
            track={currentTrack}
            level={viewingLevel}
            chapters={chapters}
            currentLesson={activeLesson}
            lessonContent={lessonContent}
            onSelectLesson={(les) => handleSelectLesson(les)}
            onBackToLevel={() => {
              setActiveLesson(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLevelQuiz={levelQuiz ? () => handleTakeLevelQuiz(viewingLevel) : undefined}
          />
        </main>

        <RoleTesterDrawer
          onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
          onOpenAdminPanel={() => setAdminPanelOpen(true)}
        />
        <YaraSupportWidget />
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          defaultMode={authModalMode}
        />
        <ReceiptUploadModal
          isOpen={telebirrModalOpen}
          onClose={() => setTelebirrModalOpen(false)}
          plan={selectedPlan}
          onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
        />
        <IncomingReceiptsModal
          isOpen={incomingReceiptsModalOpen}
          onClose={() => setIncomingReceiptsModalOpen(false)}
          onOpenUploadNew={() => setTelebirrModalOpen(true)}
        />
        <BuiltInIDEModal
          isOpen={ideModalOpen}
          onClose={() => setIdeModalOpen(false)}
        />
        <AdminControlPanelModal
          isOpen={adminPanelOpen}
          onClose={() => setAdminPanelOpen(false)}
          onOpenReceiptsAudit={() => setIncomingReceiptsModalOpen(true)}
        />
        {levelQuiz && (
          <LevelQuizModal
            isOpen={levelQuizOpen}
            onClose={() => setLevelQuizOpen(false)}
            track={currentTrack}
            level={viewingLevel}
            quiz={levelQuiz}
          />
        )}
      </div>
    );
  }

  // If currently inspecting a specific level, render the LevelDetailView (supports Free, Plus, and Locked Preview)
  if (viewingLevel) {
    const chapters = PREVIEW_CHAPTERS[viewingLevel.id] || [];
    const viewingUnlocked = isLevelUnlocked(viewingLevel.orderInTrack, subscription) || hasPlus;
    const levelQuiz = LEVEL_QUIZZES[viewingLevel.id];

    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0A1220] text-slate-900 dark:text-slate-100">
        <Navbar
          onOpenAuth={handleOpenAuth}
          activeTab={activeTab}
          onOpenIncomingReceipts={() => setIncomingReceiptsModalOpen(true)}
          onOpenIDE={() => setIdeModalOpen(true)}
          onOpenAdminPanel={() => setAdminPanelOpen(true)}
          onNavigate={(tab) => {
            setViewingLevel(null);
            setActiveTab(tab as any);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <main className="flex-1">
          <LevelDetailView
            track={currentTrack}
            level={viewingLevel}
            chapters={chapters}
            isLocked={!viewingUnlocked}
            onSelectLesson={(lesson) => handleSelectLesson(lesson, viewingLevel)}
            onTakeQuiz={() => handleTakeLevelQuiz(viewingLevel)}
            onUnlockRequest={() => {
              setPaywallTargetLevel(viewingLevel);
              setPaywallModalOpen(true);
            }}
            onBackToSchool={() => {
              setViewingLevel(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>

        {/* Paywall Upgrade Modal when inspecting locked syllabus */}
        {paywallModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="absolute inset-0"
              onClick={() => setPaywallModalOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-full max-w-lg bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 z-10 text-center">
              <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-500 border border-amber-200 dark:border-amber-800">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2A5B] dark:text-white mb-2">
                {t.paywall.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
                {paywallTargetLevel ? (
                  <>
                    {t.paywall.targetPrefix}
                    <strong>{getLocalizedLevel(paywallTargetLevel, locale).title}</strong>{' '}
                    {t.paywall.targetBody}
                  </>
                ) : (
                  t.paywall.fallbackBody
                )}
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setPaywallModalOpen(false)}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                >
                  {t.paywall.continuePreviewing}
                </button>
                <button
                  onClick={() => {
                    setPaywallModalOpen(false);
                    setViewingLevel(null);
                    setActiveTab('pricing');
                  }}
                  className="py-2.5 px-5 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
                >
                  {t.paywall.viewPlans}
                </button>
              </div>
            </div>
          </div>
        )}

        <RoleTesterDrawer
          onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
          onOpenAdminPanel={() => setAdminPanelOpen(true)}
        />
        <YaraSupportWidget />
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          defaultMode={authModalMode}
        />
        <ReceiptUploadModal
          isOpen={telebirrModalOpen}
          onClose={() => setTelebirrModalOpen(false)}
          plan={selectedPlan}
          onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
        />
        <IncomingReceiptsModal
          isOpen={incomingReceiptsModalOpen}
          onClose={() => setIncomingReceiptsModalOpen(false)}
          onOpenUploadNew={() => setTelebirrModalOpen(true)}
        />
        <BuiltInIDEModal
          isOpen={ideModalOpen}
          onClose={() => setIdeModalOpen(false)}
        />
        <AdminControlPanelModal
          isOpen={adminPanelOpen}
          onClose={() => setAdminPanelOpen(false)}
          onOpenReceiptsAudit={() => setIncomingReceiptsModalOpen(true)}
        />
        {levelQuiz && (
          <LevelQuizModal
            isOpen={levelQuizOpen}
            onClose={() => setLevelQuizOpen(false)}
            track={currentTrack}
            level={viewingLevel}
            quiz={levelQuiz}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0A1220] text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        onOpenAuth={handleOpenAuth}
        activeTab={activeTab}
        onOpenIncomingReceipts={() => setIncomingReceiptsModalOpen(true)}
        onOpenIDE={() => setIdeModalOpen(true)}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
        onNavigate={(tab) => {
          setActiveTab(tab as any);
          setViewingLevel(null);
          setActiveLesson(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-20">
        {activeTab === 'school' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            {/* School Hero Header */}
            <div className="mb-8 p-6 md:p-10 bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
              <div className="max-w-2xl relative z-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1565C0] dark:text-[#42A5F5] uppercase tracking-wider mb-2">
                  <span>{t.hero.schoolName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.hero.progressiveCurriculum}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.hero.levelsRangePrefix} {SCHOOL_LEVELS.length}
                  </span>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0B2A5B] dark:text-white tracking-tight mb-3">
                  {t.hero.title}
                </h1>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {t.hero.subtitle}
                </p>

                {/* Progress Strip */}
                <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>
                      {t.hero.freeTierLabel} <strong>{t.hero.freeTierValue}</strong> {t.hero.unlocked}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>
                      {t.hero.plusLabel}{' '}
                      <strong>
                        {t.hero.plusValuePrefix} {SCHOOL_LEVELS.length}
                      </strong>{' '}
                      {t.hero.certificates}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-blue-600" />
                    <span>{t.hero.interactiveEngine}</span>
                  </div>
                </div>
              </div>

              {/* Decorative Background Accent */}
              <div className="absolute end-0 top-0 bottom-0 w-1/3 bg-gradient-to-l rtl:bg-gradient-to-r from-blue-50/50 dark:from-blue-950/20 to-transparent pointer-events-none hidden md:block" />
            </div>

            {/* Resume Where You Left Off Card */}
            {lastVisitedLesson && (() => {
              const visitedTrack = TRACKS.find((tr) => tr.slug === lastVisitedLesson.trackSlug);
              const visitedLevel = SCHOOL_LEVELS.find(
                (l) =>
                  l.slug === lastVisitedLesson.levelSlug &&
                  (!visitedTrack || l.trackId === visitedTrack.id)
              );
              const displayVisitedTrack = visitedTrack
                ? getLocalizedTrack(visitedTrack, locale).title
                : lastVisitedLesson.trackTitle;
              const displayVisitedLevel = visitedLevel
                ? getLocalizedLevel(visitedLevel, locale).title
                : lastVisitedLesson.levelTitle;
              return (
              <div className="mb-8 p-5 bg-gradient-to-r from-blue-50/90 to-indigo-50/60 dark:from-[#111C30] dark:to-[#16243C] rounded-2xl border-2 border-blue-200 dark:border-blue-900 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1565C0] text-white flex items-center justify-center shrink-0">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#1565C0] dark:text-[#42A5F5]">
                      <span>{t.tracksSection.resumeBannerTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{displayVisitedTrack}</span>
                    </div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-[#0B2A5B] dark:text-white">
                      {lastVisitedLesson.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.tracksSection.levelLabel}: {displayVisitedLevel}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const targetLvl =
                      SCHOOL_LEVELS.find(
                        (l) =>
                          l.slug === lastVisitedLesson.levelSlug &&
                          TRACKS.find((tr) => tr.id === l.trackId)?.slug === lastVisitedLesson.trackSlug
                      ) || SCHOOL_LEVELS.find((l) => l.slug === lastVisitedLesson.levelSlug);
                    if (targetLvl) {
                      setSelectedTrackSlug(lastVisitedLesson.trackSlug || 'html');
                      setViewingLevel(targetLvl);
                      handleSelectLesson(
                        {
                          id: lastVisitedLesson.lessonId,
                          chapterId: '',
                          slug: lastVisitedLesson.lessonSlug,
                          title: lastVisitedLesson.title,
                          summary: '',
                          order: 1,
                          estimatedMinutes: 6,
                          xpReward: 25,
                          isPublished: true,
                        },
                        targetLvl
                      );
                    }
                  }}
                  className="py-2 px-4 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <span>{t.tracksSection.resumeButton}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
              );
            })()}

            {/* Track Selector Tabs (Collapsible on tablets & mobile < lg) */}
            <div className="mb-8">
              <div className="flex items-center justify-between gap-4 mb-3 lg:mb-4">
                <h2 className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white">
                  {t.tracksSection.heading}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {t.tracksSection.trackCounterPrefix} {currentTrack.order} / {TRACKS.length}:{' '}
                  {localizedCurrentTrack.title}
                </span>
              </div>

              {/* Tablet & Mobile Collapsible Track Menu Trigger */}
              <button
                type="button"
                data-testid="mobile-tablet-tracks-toggle"
                onClick={() => setTracksMenuOpen((prev) => !prev)}
                aria-expanded={tracksMenuOpen}
                className="lg:hidden w-full mb-3 p-3.5 rounded-2xl bg-[#1565C0] text-white border border-[#1565C0] shadow-sm flex items-center justify-between gap-3 text-start transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <TrackIcon trackIdOrSlug={currentTrack.id} selected={true} size="md" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#FFD60A]">
                      {t.tracksSection.trackBadgePrefix}
                      {currentTrack.order} · {TRACKS.length} {t.collapsible.tracksCountSuffix}
                    </div>
                    <div className="font-heading text-sm font-bold truncate mt-0.5">
                      {localizedCurrentTrack.title}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/15 text-xs font-semibold shrink-0">
                  <span>{t.collapsible.switchTrack}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      tracksMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              <div
                data-testid="tracks-selector-grid"
                className={`${
                  tracksMenuOpen ? 'grid' : 'hidden lg:grid'
                } grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3`}
              >
                {TRACKS.map((track) => {
                  const isSelected = track.slug === selectedTrackSlug;
                  const localizedTrack = getLocalizedTrack(track, locale);
                  return (
                    <button
                      key={track.slug}
                      onClick={() => {
                        setSelectedTrackSlug(track.slug);
                        setTracksMenuOpen(false);
                      }}
                      className={`p-4 rounded-2xl border text-start transition-all flex flex-col ${
                        isSelected
                          ? 'bg-[#1565C0] text-white border-[#1565C0] shadow-md'
                          : 'bg-white dark:bg-[#111C30] text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <TrackIcon trackIdOrSlug={track.id} selected={isSelected} size="sm" />
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              isSelected ? 'text-[#FFD60A]' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {t.tracksSection.trackBadgePrefix}
                            {track.order}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-md whitespace-nowrap ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {t.tracksSection.beginnerFreeBadge}
                        </span>
                      </div>
                      <h3 className="font-heading font-bold text-[15px] leading-snug mb-1.5">
                        {localizedTrack.title}
                      </h3>
                      <p
                        className={`text-xs line-clamp-2 ${
                          isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {localizedTrack.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Level Cards */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <TrackIcon trackIdOrSlug={currentTrack.id} size="md" />
                  <div>
                    <h2 className="font-heading text-xl font-bold text-[#0B2A5B] dark:text-white">
                      {localizedCurrentTrack.title} · {t.tracksSection.levelsSuffix}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t.tracksSection.clickHint}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {trackLevels.map((lvl) => {
                  const unlocked = isLevelUnlocked(lvl.orderInTrack, subscription) || hasPlus;
                  const isFreeLevel = lvl.orderInTrack <= FREE_LEVEL_LIMIT;
                  const localizedLevel = getLocalizedLevel(lvl, locale);

                  const levelChapters = PREVIEW_CHAPTERS[lvl.id] || [];
                  const levelLessonIds: string[] = [];
                  levelChapters.forEach((c) => {
                    c.lessons?.forEach((l) => levelLessonIds.push(l.id));
                  });

                  const { completed, total, percentage } = getLevelProgress(lvl.id, levelLessonIds);

                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => handleLevelClick(lvl)}
                      className={`group relative text-start rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                        unlocked
                          ? 'bg-white dark:bg-[#111C30] border-slate-200 dark:border-slate-800 hover:border-[#1565C0] dark:hover:border-[#42A5F5] shadow-xs hover:shadow-md'
                          : 'bg-slate-100 dark:bg-[#0D1524] border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <LevelIcon levelId={lvl.id} orderInTrack={lvl.orderInTrack} size="sm" />
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {t.tracksSection.levelLabel} {lvl.orderInTrack}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {unlocked ? (
                              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                                <Unlock className="w-3.5 h-3.5" />
                                {isFreeLevel
                                  ? t.tracksSection.freeTierBadge
                                  : t.tracksSection.plusUnlockedBadge}
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                                <Lock className="w-3.5 h-3.5" />
                                {t.tracksSection.plusPassBadge}
                              </span>
                            )}
                          </div>
                        </div>

                        <h3 className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white mb-1.5 group-hover:text-[#1565C0] dark:group-hover:text-[#42A5F5] transition-colors flex items-center gap-2">
                          <span>{localizedLevel.title}</span>
                          <LevelTierBadgeIcon orderInTrack={lvl.orderInTrack} className="w-4 h-4 shrink-0" />
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed line-clamp-2">
                          {localizedLevel.description}
                        </p>

                        {unlocked && total > 0 && (
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                              <span>{t.tracksSection.progressLabel}</span>
                              <span className="font-bold text-slate-700 dark:text-slate-300">
                                {completed}/{total} ({percentage}%)
                              </span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-full pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5" />
                          {levelChapters.length || '3–5'} {t.tracksSection.chaptersWord} ·{' '}
                          {levelLessonIds.length} {t.tracksSection.lessonsWord}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-[#1565C0] dark:text-[#42A5F5] group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform">
                          {unlocked ? t.tracksSection.viewSyllabus : t.tracksSection.preview}
                          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paywall Banner */}
            {!hasPlus && (
              <div className="mb-12 p-6 md:p-8 bg-gradient-to-r from-[#0B2A5B] to-[#1565C0] text-white rounded-3xl shadow-lg relative overflow-hidden">
                <div className="max-w-2xl relative z-10">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#FFD60A] uppercase tracking-wider mb-2">
                    <Sparkles className="w-4 h-4" />
                    <span>{t.promo.badge}</span>
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold mb-2">
                    {t.promo.headingPrefix} {t.promo.headingSuffix}
                  </h3>
                  <p className="text-sm text-blue-100 mb-6 leading-relaxed">
                    {t.promo.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => setActiveTab('pricing')}
                      className="py-2.5 px-6 bg-[#FFD60A] hover:bg-[#FACC15] text-[#0B2A5B] rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all"
                    >
                      {t.promo.ctaPrefix} {t.promo.ctaSuffix}
                    </button>
                    <span className="text-xs text-blue-200">{t.promo.footnote}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tracks Overview Tab */}
        {activeTab === 'tracks' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="max-w-2xl mb-8">
              <h1 className="font-heading text-3xl font-extrabold text-[#0B2A5B] dark:text-white tracking-tight mb-2">
                {t.tracksTab.title} ({TRACKS.length})
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.tracksTab.subtitle}</p>
            </div>

            <div className="space-y-6">
              {TRACKS.map((tr, idx) => {
                const localizedTrack = getLocalizedTrack(tr, locale);
                return (
                  <div
                    key={tr.id}
                    className="p-6 md:p-8 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                  >
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 text-xs font-bold text-[#1565C0] dark:text-[#42A5F5] uppercase tracking-wider mb-3">
                        <TrackIcon trackIdOrSlug={tr.id} size="md" />
                        <span>
                          {t.tracksTab.trackPrefix} {idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>4 {t.tracksSection.levelsSuffix}</span>
                      </div>
                      <h2 className="font-heading text-xl md:text-2xl font-bold text-[#0B2A5B] dark:text-white mb-2">
                        {localizedTrack.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {localizedTrack.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {t.tracksTab.levelsLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <LevelTierBadgeIcon orderInTrack={1} />
                          1. {LEVEL_TIER_COPY[1][locale].title}
                        </span>
                        <span aria-hidden="true">→</span>
                        <span className="inline-flex items-center gap-1">
                          <LevelTierBadgeIcon orderInTrack={2} />
                          2. {LEVEL_TIER_COPY[2][locale].title}
                        </span>
                        <span aria-hidden="true">→</span>
                        <span className="inline-flex items-center gap-1">
                          <LevelTierBadgeIcon orderInTrack={3} />
                          3. {LEVEL_TIER_COPY[3][locale].title}
                        </span>
                        <span aria-hidden="true">→</span>
                        <span className="inline-flex items-center gap-1">
                          <LevelTierBadgeIcon orderInTrack={4} />
                          4. {LEVEL_TIER_COPY[4][locale].title} {t.tracksTab.step4CapstoneSuffix}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-start md:items-end gap-2 w-full md:w-auto">
                      <button
                        onClick={() => {
                          setSelectedTrackSlug(tr.slug);
                          setActiveTab('school');
                        }}
                        className="w-full md:w-auto py-2.5 px-5 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                      >
                        <span>
                          {t.tracksTab.explorePrefix} {localizedTrack.title}
                        </span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </button>
                      {idx === 0 && (
                        <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                          {t.tracksSection.beginnerFreeBadge}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Pricing / Plus Pass Tab */}
        {activeTab === 'pricing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-full text-xs font-bold text-amber-700 dark:text-amber-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                {t.promo.badge}
              </div>
              <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0B2A5B] dark:text-white tracking-tight mb-3">
                {t.pricingTab.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.pricingTab.subtitle}</p>

              {/* Currency Toggle: inline on desktop, collapsible on tablets & mobile */}
              <div className="lg:hidden mt-5 flex flex-col items-center">
                <button
                  type="button"
                  data-testid="pricing-currency-collapse-toggle"
                  onClick={() => setCurrencySettingOpen((prev) => !prev)}
                  aria-expanded={currencySettingOpen}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111C30] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-2xs"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#1565C0] dark:text-[#42A5F5]" />
                  <span>
                    {t.collapsible.currencyLabel}:{' '}
                    <strong className="text-[#0B2A5B] dark:text-white">{pricingCurrency}</strong>
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                      currencySettingOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {currencySettingOpen && (
                  <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPricingCurrency('ETB');
                        setCurrencySettingOpen(false);
                      }}
                      className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                        pricingCurrency === 'ETB'
                          ? 'bg-white dark:bg-[#1565C0] text-[#0B2A5B] dark:text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {t.pricingTab.etbLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPricingCurrency('USD');
                        setCurrencySettingOpen(false);
                      }}
                      className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                        pricingCurrency === 'USD'
                          ? 'bg-white dark:bg-[#1565C0] text-[#0B2A5B] dark:text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {t.pricingTab.usdLabel}
                    </button>
                  </div>
                )}
              </div>

              <div className="hidden lg:inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mt-6">
                <button
                  onClick={() => setPricingCurrency('ETB')}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                    pricingCurrency === 'ETB'
                      ? 'bg-white dark:bg-[#1565C0] text-[#0B2A5B] dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {t.pricingTab.etbLabel}
                </button>
                <button
                  onClick={() => setPricingCurrency('USD')}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                    pricingCurrency === 'USD'
                      ? 'bg-white dark:bg-[#1565C0] text-[#0B2A5B] dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {t.pricingTab.usdLabel}
                </button>
              </div>
            </div>

            {/* CBE & Telebirr Payment Notice Banner */}
            <div className="max-w-5xl mx-auto mb-6 p-4 rounded-2xl bg-linear-to-r from-purple-50 via-blue-50 to-emerald-50 dark:from-purple-950/40 dark:via-blue-950/40 dark:to-emerald-950/40 border border-purple-200/80 dark:border-purple-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6b1d5c] text-[#f6b800] flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                  CBE
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <span>
                      {locale === 'am'
                        ? 'CBE እና ቴሌብር'
                        : locale === 'ar'
                        ? 'CBE وتيليبير'
                        : 'CBE & Telebirr'}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200">
                      AI Filtered
                    </span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {locale === 'am'
                      ? 'የከፋይ ሙሉ ስም፣ ስልክ ቁጥር፣ ኢሜይል እና ትክክለኛ የ CBE ወይም ቴሌብር ደረሰኝ ያስገቡ። የሐሰተኛ ደረሰኝ ማጣሪያ AI ስርዓት ፈትሾ ወዲያውኑ ይከፍትልዎታል።'
                      : locale === 'ar'
                      ? 'نقبل إيصالات التحويل البنكي وتيليبير الأصلية مع تفاصيل الدافع، ويتم فحصها فورياً بواسطة الذكاء الاصطناعي.'
                      : 'Upload valid CBE or Telebirr receipts with Payer Full Name, Phone, and Email. Our forensic Gemini AI filter automatically checks bank marks and filters out fake/altered receipts.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIncomingReceiptsModalOpen(true)}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ' : locale === 'ar' ? 'فحص الإيصالات الواردة' : 'Check Incoming Receipts'}
                </span>
              </button>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
              {/* 1 Month Pass */}
              <div className="bg-white dark:bg-[#111C30] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white mb-1">
                    {t.pricingTab.monthTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    {t.pricingTab.monthDesc}
                  </p>
                  <div className="mb-6">
                    <span className="font-heading text-3xl font-extrabold text-[#0B2A5B] dark:text-white">
                      {pricingCurrency === 'ETB' ? '499 ETB' : '$4.50'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ms-1.5">
                      {t.pricingTab.per30Days}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureAllUnlockedPrefix} {TRACKS.length} · {SCHOOL_LEVELS.length}{' '}
                      {t.tracksSection.levelsSuffix}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureInBrowserPyodide}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureExercisesHints}
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan('MONTHLY');
                    setTelebirrModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#0B2A5B] dark:text-white rounded-xl text-xs font-bold transition-colors"
                >
                  {t.pricingTab.payTelebirr}
                </button>
              </div>

              {/* 1 Year Pass (Featured) */}
              <div className="bg-white dark:bg-[#111C30] p-6 rounded-3xl border-2 border-[#1565C0] shadow-md flex flex-col justify-between relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#FFD60A] text-[#0B2A5B] text-[10px] font-extrabold uppercase rounded-full tracking-wider shadow-xs whitespace-nowrap">
                  {t.pricingTab.popularBadge}
                </span>

                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white mb-1">
                    {t.pricingTab.yearTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    {t.pricingTab.yearDesc}
                  </p>
                  <div className="mb-6">
                    <span className="font-heading text-3xl font-extrabold text-[#0B2A5B] dark:text-white">
                      {pricingCurrency === 'ETB' ? '2,499 ETB' : '$22.00'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ms-1.5">
                      {t.pricingTab.per365Days}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureAllUnlockedPrefix} {TRACKS.length} · {SCHOOL_LEVELS.length}{' '}
                      {t.tracksSection.levelsSuffix}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureLevelQuizzes}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureCertificates}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureDirectSupport}
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan('YEARLY');
                    setTelebirrModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold shadow-sm transition-all"
                >
                  {t.pricingTab.unlockPlusTelebirr}
                </button>
              </div>

              {/* Lifetime Pass */}
              <div className="bg-white dark:bg-[#111C30] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#0B2A5B] dark:text-white mb-1">
                    {t.pricingTab.lifetimeTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    {t.pricingTab.lifetimeDesc}
                  </p>
                  <div className="mb-6">
                    <span className="font-heading text-3xl font-extrabold text-[#0B2A5B] dark:text-white">
                      {pricingCurrency === 'ETB' ? '4,999 ETB' : '$45.00'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ms-1.5">
                      {t.pricingTab.oneTime}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureFutureUpdates}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureCertificates}
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {t.pricingTab.featureEarlyAccess}
                    </li>
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan('LIFETIME');
                    setTelebirrModalOpen(true);
                  }}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-black text-white dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  {t.pricingTab.getLifetimeTelebirr}
                </button>
              </div>
            </div>

            <p className="text-center text-xs text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              {t.pricingTab.footerNote}
            </p>
          </div>
        )}

        {/* Community Tab */}
        {activeTab === 'community' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <div className="mb-6">
              <h1 className="font-heading text-2xl font-bold text-[#0B2A5B] dark:text-white">
                {t.communityTab.title}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {t.communityTab.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                    Henok Tadesse
                  </span>
                  <span className="text-[11px] text-slate-400">· 2h</span>
                  <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded-md ms-auto">
                    HTML {LEVEL_TIER_COPY[1][locale].title}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#0B2A5B] dark:text-white mb-1">
                  Why do we need a separate closing tag for &lt;p&gt; but not for &lt;br&gt;?
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  I was doing the first lesson exercise and noticed some tags are self-closing void elements. Is there a full list of void tags?
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" /> 3 {t.communityTab.replies}
                  </span>
                </div>
              </div>

              <div className="p-5 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                    Selamawit Girma
                  </span>
                  <span className="text-[11px] text-slate-400">· 1d</span>
                  <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded-md ms-auto">
                    CSS {LEVEL_TIER_COPY[2][locale].title}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#0B2A5B] dark:text-white mb-1">
                  Flexbox justify-content vs align-items mnemonic
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  A quick tip I learned: justify follows the main axis (usually horizontal row), while align follows the cross axis (vertical)!
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" /> 7 {t.communityTab.replies}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Paywall Upgrade Modal */}
      {paywallModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0"
            onClick={() => setPaywallModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-lg bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 z-10 text-center">
            <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-500 border border-amber-200 dark:border-amber-800">
              <Lock className="w-6 h-6" />
            </div>

            <h2 className="font-heading text-2xl font-bold text-[#0B2A5B] dark:text-white mb-2">
              {t.paywall.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6 leading-relaxed">
              {paywallTargetLevel ? (
                <>
                  {t.paywall.targetPrefix}
                  <strong>{getLocalizedLevel(paywallTargetLevel, locale).title}</strong>{' '}
                  {t.paywall.targetBody}
                </>
              ) : (
                t.paywall.fallbackBody
              )}
            </p>

            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 text-start mb-6 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.paywall.bulletTracks}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.paywall.bulletCertificates}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.paywall.bulletServer}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setPaywallModalOpen(false)}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors"
              >
                {t.paywall.continueFreeTier}
              </button>
              <button
                onClick={() => {
                  setPaywallModalOpen(false);
                  setActiveTab('pricing');
                }}
                className="py-2.5 px-5 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
              >
                {t.paywall.viewPlans}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Role Tester Drawer */}
      <RoleTesterDrawer
        onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
      />
      <YaraSupportWidget />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultMode={authModalMode}
      />

      {/* CBE & Telebirr Receipt Upload Modal */}
      <ReceiptUploadModal
        isOpen={telebirrModalOpen}
        onClose={() => setTelebirrModalOpen(false)}
        plan={selectedPlan}
        onOpenIncomingAudit={() => setIncomingReceiptsModalOpen(true)}
      />

      {/* Incoming Receipts Review Dashboard */}
      <IncomingReceiptsModal
        isOpen={incomingReceiptsModalOpen}
        onClose={() => setIncomingReceiptsModalOpen(false)}
        onOpenUploadNew={() => setTelebirrModalOpen(true)}
      />

      {/* Built-In Studio IDE */}
      <BuiltInIDEModal
        isOpen={ideModalOpen}
        onClose={() => setIdeModalOpen(false)}
      />

      {/* Admin Control Panel */}
      <AdminControlPanelModal
        isOpen={adminPanelOpen}
        onClose={() => setAdminPanelOpen(false)}
        onOpenReceiptsAudit={() => setIncomingReceiptsModalOpen(true)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0A1220] py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo showTagline={true} />
          <div className="flex items-center gap-6">
            <span
              className="hover:text-slate-800 dark:hover:text-white cursor-pointer"
              onClick={() => setActiveTab('tracks')}
            >
              {t.footer.curriculum}
            </span>
            <span
              className="hover:text-slate-800 dark:hover:text-white cursor-pointer"
              onClick={() => setActiveTab('pricing')}
            >
              {t.footer.pricing}
            </span>
            <span
              className="hover:text-slate-800 dark:hover:text-white cursor-pointer"
              onClick={() => setActiveTab('community')}
            >
              {t.footer.community}
            </span>
          </div>
          <p>{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <AuthProvider>
        <ProgressProvider>
          <SchoolApp />
        </ProgressProvider>
      </AuthProvider>
    </PreferencesProvider>
  );
}
