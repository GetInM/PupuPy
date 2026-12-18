import React, { useState } from 'react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useAuth } from '../contexts/AuthContext';
import { useProgress } from '../contexts/ProgressContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../i18n/translations';
import { getUserInitials } from '../utils/userInitials';
import {
  CollapsibleMap,
  formatSettingsSummary,
  isSectionExpanded,
  toggleCollapsibleSection,
} from '../utils/collapsibleState';
import {
  Flame,
  Zap,
  LogOut,
  Shield,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  SlidersHorizontal,
  Sun,
  Moon,
  Compass,
  Coins,
  User as UserIcon,
  ShieldCheck,
  Code2,
} from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  activeTab?: string;
  onNavigate?: (tab: string) => void;
  onOpenIncomingReceipts?: () => void;
  onOpenIDE?: () => void;
  onOpenAdminPanel?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuth,
  activeTab = 'school',
  onNavigate = () => {},
  onOpenIncomingReceipts,
  onOpenIDE,
  onOpenAdminPanel,
}) => {
  const { firebaseUser, profile, isAdmin, hasPlus, locale, signOutUser } = useAuth();
  const { totalXp, streakCount } = useProgress();
  const { isDark, setTheme, pricingCurrency, setPricingCurrency } = usePreferences();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerSections, setDrawerSections] = useState<CollapsibleMap>({
    nav: true,
    settings: false,
    account: false,
  });

  const t = UI_STRINGS[locale].nav;
  const c = UI_STRINGS[locale].collapsible;
  const displayName =
    profile?.name || firebaseUser?.displayName || firebaseUser?.email?.split('@')[0] || t.learner;
  const userInitials = getUserInitials(
    profile?.name || firebaseUser?.displayName,
    profile?.email || firebaseUser?.email
  );
  const currentLangShort =
    LANGUAGE_OPTIONS.find((opt) => opt.code === locale)?.shortLabel || 'EN';
  const settingsSummary = formatSettingsSummary({
    localeShortLabel: currentLangShort,
    themeLabel: isDark ? c.darkMode : c.lightMode,
    currency: pricingCurrency,
  });

  const navLinks = [
    { id: 'tracks', label: t.tracks },
    { id: 'school', label: t.school },
    { id: 'pricing', label: t.pricing },
    { id: 'community', label: t.community },
  ];

  const toggleDrawerSection = (key: string, defaultOpen = false) => {
    setDrawerSections((prev) => toggleCollapsibleSection(prev, key, defaultOpen));
  };

  const navExpanded = isSectionExpanded(drawerSections, 'nav', true);
  const settingsExpanded = isSectionExpanded(drawerSections, 'settings', false);
  const accountExpanded = isSectionExpanded(drawerSections, 'account', false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0A1220]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-6 h-16">
          {/* Zone 1: Brand lockup */}
          <a
            href="#school"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('school');
            }}
            className="hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            aria-label="PupuPy Home"
          >
            <Logo />
          </a>

          {/* Zone 2: Desktop inline navigation links (collapsed into drawer on tablets & mobile < lg) */}
          <nav className="hidden lg:flex items-center gap-6 lg:gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-[#0B2A5B] dark:hover:text-white ${
                    isActive
                      ? 'text-[#1565C0] dark:text-[#42A5F5] font-bold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 start-0 w-full h-0.5 bg-[#1565C0] dark:bg-[#42A5F5] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop inline settings + Account CTA + Tablet/Mobile Collapsible Menu & Settings toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden lg:flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
              {onOpenIncomingReceipts && (
                <button
                  type="button"
                  onClick={onOpenIncomingReceipts}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800 transition-colors shadow-2xs"
                  title="Check incoming CBE and Telebirr receipts"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  <span>{locale === 'am' ? 'ገቢ ደረሰኞች' : locale === 'ar' ? 'الإيصالات الواردة' : 'Incoming Receipts'}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </button>
              )}
              {onOpenIDE && (
                <button
                  type="button"
                  onClick={onOpenIDE}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 transition-colors shadow-2xs"
                  title="Open Built-In Studio IDE"
                >
                  <Code2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>{locale === 'am' ? 'IDE ስቱዲዮ' : locale === 'ar' ? 'استوديو البرمجة' : 'IDE Studio'}</span>
                </button>
              )}
              {isAdmin && onOpenAdminPanel && (
                <button
                  type="button"
                  onClick={onOpenAdminPanel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0B2A5B] hover:bg-[#1565C0] transition-colors shadow-2xs"
                  title="Admin"
                >
                  <Shield className="w-3.5 h-3.5 text-[#FFD60A]" />
                  <span>{t.admin}</span>
                </button>
              )}
            </div>

            {!firebaseUser && totalXp > 0 && (
              <div className="hidden lg:flex items-center gap-2 py-1 px-2.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-full text-xs">
                <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  {streakCount || 1}
                </span>
                <span className="flex items-center gap-0.5 text-[#1565C0] dark:text-[#42A5F5] font-bold">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  {totalXp} XP
                </span>
              </div>
            )}

            {firebaseUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-1.5 sm:gap-2.5 p-1 sm:py-1.5 sm:ps-2 sm:pe-3 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
                  aria-expanded={userDropdownOpen}
                  aria-label={displayName}
                  title={displayName}
                >
                  <div className="hidden sm:flex items-center gap-2 pe-1 border-e border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                      <Flame className="w-3.5 h-3.5 fill-current" />
                      {streakCount || 1}
                    </span>
                    <span className="flex items-center gap-0.5 text-[#1565C0] dark:text-[#42A5F5] font-bold">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      {totalXp} XP
                    </span>
                  </div>

                  {/* Mobile: First letters (initials) of the user name */}
                  <span
                    data-testid="user-initials"
                    className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1565C0] text-white text-[11px] font-bold tracking-tight"
                  >
                    {userInitials}
                  </span>

                  {/* Tablet/Desktop: Full display name */}
                  <span
                    data-testid="user-full-name"
                    className="hidden sm:inline max-w-[100px] truncate"
                  >
                    {displayName}
                  </span>

                  {hasPlus && (
                    <span
                      title={t.pupuPyPlus}
                      className="w-2 h-2 rounded-full bg-[#FFD60A] me-1 sm:me-0"
                    />
                  )}
                </button>

                {/* Collapsible User Dropdown */}
                {userDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setUserDropdownOpen(false)}
                      aria-hidden="true"
                    />
                    <div className="absolute end-0 mt-2 w-60 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                        <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                          {profile?.name || t.learner}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {profile?.email}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          <div>
                            {isAdmin ? (
                              <span className="flex items-center gap-1 text-[#1565C0] font-bold">
                                <Shield className="w-3 h-3" /> {t.admin}
                              </span>
                            ) : hasPlus ? (
                              <span className="flex items-center gap-1 text-amber-500 font-bold">
                                <Sparkles className="w-3 h-3" /> {t.pupuPyPlus}
                              </span>
                            ) : (
                              <span className="text-slate-500">{t.freeTier}</span>
                            )}
                          </div>
                          <div className="sm:hidden flex items-center gap-2">
                            <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                              <Flame className="w-3 h-3 fill-current" />
                              {streakCount || 1}
                            </span>
                            <span className="flex items-center gap-0.5 text-[#1565C0] dark:text-[#42A5F5] font-bold">
                              <Zap className="w-3 h-3 fill-current" />
                              {totalXp} XP
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('school');
                          }}
                          className="w-full text-start px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          {t.myLearningPath}
                        </button>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('pricing');
                          }}
                          className="w-full text-start px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between"
                        >
                          <span>{t.plusSubscription}</span>
                          {!hasPlus && (
                            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
                              {t.upgrade}
                            </span>
                          )}
                        </button>
                        {onOpenIncomingReceipts && (
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              onOpenIncomingReceipts();
                            }}
                            className="w-full text-start px-4 py-2 text-xs font-medium text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-colors flex items-center justify-between"
                          >
                            <span className="flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                              {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ' : locale === 'ar' ? 'فحص الإيصالات الواردة' : 'Check Incoming Receipts'}
                            </span>
                            <span className="text-[10px] bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-1.5 py-0.5 rounded font-bold">
                              Audit
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            signOutUser();
                          }}
                          className="w-full text-start px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2 transition-colors"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          {t.signOut}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => onOpenAuth('signin')}
                  className="hidden sm:inline-flex px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0B2A5B] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {t.login}
                </button>
                <button
                  onClick={() => onOpenAuth('signup')}
                  className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-semibold text-[#0B2A5B] bg-[#FFD60A] hover:bg-[#FACC15] rounded-xl shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0"
                >
                  <span className="sm:hidden">{t.startShort}</span>
                  <span className="hidden sm:inline">{t.startLearningFree}</span>
                </button>
              </div>
            )}

            {/* Tablet & Mobile Menu + Settings collapsible trigger (< lg) */}
            <button
              type="button"
              data-testid="mobile-tablet-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[40px] min-w-[40px] justify-center rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565C0]"
              aria-expanded={mobileMenuOpen}
              aria-controls="tablet-mobile-collapsible-drawer"
              aria-label={c.menuAndSettings}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span className="hidden sm:inline text-xs font-semibold">{c.menuAndSettings}</span>
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Collapsible Drawer (< lg) */}
        {mobileMenuOpen && (
          <div
            id="tablet-mobile-collapsible-drawer"
            data-testid="mobile-tablet-drawer"
            className="lg:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-3 max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            {/* 1. Collapsible Navigation Menu Section */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 overflow-hidden">
              <button
                type="button"
                data-testid="drawer-section-nav-toggle"
                onClick={() => toggleDrawerSection('nav', true)}
                aria-expanded={navExpanded}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-xs font-bold text-[#0B2A5B] dark:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#1565C0] dark:text-[#42A5F5]" />
                  <span>{c.navigationMenu}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                    navExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {navExpanded && (
                <div
                  data-testid="drawer-section-nav-body"
                  className="px-2 pb-2.5 pt-1 space-y-1 border-t border-slate-200/70 dark:border-slate-800"
                >
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => {
                        onNavigate(link.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-start px-3 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                        activeTab === link.id
                          ? 'text-[#1565C0] dark:text-[#42A5F5] bg-blue-50 dark:bg-blue-950/40'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                  {onOpenIncomingReceipts && (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenIncomingReceipts();
                      }}
                      className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors flex items-center justify-between mt-1"
                    >
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ' : locale === 'ar' ? 'فحص الإيصالات الواردة' : 'Check Incoming Receipts'}
                      </span>
                      <span className="text-[10px] bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-1.5 py-0.5 rounded font-bold">
                        AI Filter
                      </span>
                    </button>
                  )}
                  {onOpenIDE && (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenIDE();
                      }}
                      className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors flex items-center justify-between mt-1"
                    >
                      <span className="flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5" />
                        {locale === 'am' ? 'IDE ስቱዲዮ' : locale === 'ar' ? 'استوديو البرمجة' : 'IDE Studio'}
                      </span>
                      <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-1.5 py-0.5 rounded font-bold">
                        IDE
                      </span>
                    </button>
                  )}
                  {isAdmin && onOpenAdminPanel && (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAdminPanel();
                      }}
                      className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold text-white bg-[#0B2A5B] hover:bg-[#1565C0] transition-colors flex items-center justify-between mt-1"
                    >
                      <span className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-[#FFD60A]" />
                        {t.admin}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* 2. Collapsible Settings Section (Theme, Language, Currency) */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 overflow-hidden">
              <button
                type="button"
                data-testid="drawer-section-settings-toggle"
                onClick={() => toggleDrawerSection('settings', false)}
                aria-expanded={settingsExpanded}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-xs font-bold text-[#0B2A5B] dark:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#1565C0] dark:text-[#42A5F5]" />
                  <span>{c.settings}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {settingsSummary}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                      settingsExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {settingsExpanded && (
                <div
                  data-testid="drawer-section-settings-body"
                  className="px-3 pb-3 pt-2 space-y-3 border-t border-slate-200/70 dark:border-slate-800"
                >
                  {/* Appearance / Theme Setting */}
                  <div>
                    <div className="flex items-center gap-1.5 px-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                      <span>{c.themeLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        data-testid="drawer-theme-light"
                        onClick={() => setTheme('light')}
                        aria-pressed={!isDark}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          !isDark
                            ? 'bg-[#1565C0] text-white shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5" />
                        <span>{c.lightMode}</span>
                      </button>
                      <button
                        type="button"
                        data-testid="drawer-theme-dark"
                        onClick={() => setTheme('dark')}
                        aria-pressed={isDark}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          isDark
                            ? 'bg-[#1565C0] text-white shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5" />
                        <span>{c.darkMode}</span>
                      </button>
                    </div>
                  </div>

                  {/* Language Setting */}
                  <LanguageSwitcher variant="drawer" />

                  {/* Display Currency Setting */}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 px-1 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <Coins className="w-3.5 h-3.5" />
                      <span>{c.currencyLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        data-testid="drawer-currency-etb"
                        onClick={() => setPricingCurrency('ETB')}
                        aria-pressed={pricingCurrency === 'ETB'}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors ${
                          pricingCurrency === 'ETB'
                            ? 'bg-[#1565C0] text-white shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        ETB (Birr)
                      </button>
                      <button
                        type="button"
                        data-testid="drawer-currency-usd"
                        onClick={() => setPricingCurrency('USD')}
                        aria-pressed={pricingCurrency === 'USD'}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors ${
                          pricingCurrency === 'USD'
                            ? 'bg-[#1565C0] text-white shadow-xs'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        USD (Ref)
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Collapsible Account Section */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 overflow-hidden">
              <button
                type="button"
                data-testid="drawer-section-account-toggle"
                onClick={() => toggleDrawerSection('account', false)}
                aria-expanded={accountExpanded}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-xs font-bold text-[#0B2A5B] dark:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-[#1565C0] dark:text-[#42A5F5]" />
                  <span>{c.accountSection}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate max-w-[130px]">
                    {firebaseUser ? displayName : t.login}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-150 ${
                      accountExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </span>
              </button>

              {accountExpanded && (
                <div
                  data-testid="drawer-section-account-body"
                  className="px-3 pb-3 pt-2 space-y-2 border-t border-slate-200/70 dark:border-slate-800"
                >
                  {firebaseUser ? (
                    <>
                      <div className="px-2 py-1 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
                        <span className="font-semibold truncate">{displayName}</span>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                            <Flame className="w-3.5 h-3.5 fill-current" />
                            {streakCount || 1}
                          </span>
                          <span className="flex items-center gap-0.5 text-[#1565C0] dark:text-[#42A5F5] font-bold">
                            <Zap className="w-3.5 h-3.5 fill-current" />
                            {totalXp} XP
                          </span>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate('pricing');
                            setMobileMenuOpen(false);
                          }}
                          className="py-2 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {hasPlus ? t.pupuPyPlus : t.upgrade}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            signOutUser();
                          }}
                          className="py-2 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center justify-center gap-1.5"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>{t.signOut}</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenAuth('signin');
                        }}
                        className="py-2 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {t.login}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onOpenAuth('signup');
                        }}
                        className="py-2 px-3 rounded-xl bg-[#FFD60A] text-[#0B2A5B] text-xs font-bold"
                      >
                        {t.startShort}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
