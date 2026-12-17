import React from 'react';
import { Globe } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { LANGUAGE_OPTIONS, UI_STRINGS } from '../i18n/translations';
import type { Locale } from '../types/schema';

interface LanguageSwitcherProps {
  variant?: 'toolbar' | 'drawer';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'toolbar' }) => {
  const { locale, updateLocale } = useAuth();
  const label = UI_STRINGS[locale].nav.languageLabel;

  const handleCycle = () => {
    const order: Locale[] = ['en', 'am', 'ar'];
    const next = order[(order.indexOf(locale) + 1) % order.length];
    void updateLocale(next);
  };

  if (variant === 'drawer') {
    return (
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Globe className="w-3.5 h-3.5" />
          <span>{label}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 px-2 mt-1">
          {LANGUAGE_OPTIONS.map((opt) => {
            const isSelected = locale === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                data-testid={`drawer-lang-${opt.code}`}
                onClick={() => void updateLocale(opt.code)}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors text-center ${
                  isSelected
                    ? 'bg-[#1565C0] text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {opt.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const currentOpt = LANGUAGE_OPTIONS.find((o) => o.code === locale) || LANGUAGE_OPTIONS[0];

  return (
    <div className="flex items-center" data-testid="language-switcher">
      {/* Desktop segmented switcher */}
      <div
        className="hidden sm:inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700"
        role="group"
        aria-label={label}
      >
        {LANGUAGE_OPTIONS.map((opt) => {
          const isSelected = locale === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              data-testid={`lang-${opt.code}`}
              onClick={() => void updateLocale(opt.code)}
              aria-pressed={isSelected}
              title={opt.nativeName}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap ${
                isSelected
                  ? 'bg-white dark:bg-[#1565C0] text-[#0B2A5B] dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Compact mobile cycle button (fits safely at 390px) */}
      <button
        type="button"
        data-testid="lang-mobile-cycle"
        onClick={handleCycle}
        aria-label={`${label}: ${currentOpt.nativeName}`}
        title={`${label}: ${currentOpt.nativeName}`}
        className="sm:hidden inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 shrink-0"
      >
        <Globe className="w-3.5 h-3.5 text-[#1565C0] dark:text-[#42A5F5]" />
        <span>{currentOpt.shortLabel}</span>
      </button>
    </div>
  );
};
