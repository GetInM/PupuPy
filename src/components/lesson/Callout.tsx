import React from 'react';
import { Lightbulb, AlertTriangle, Info } from 'lucide-react';

export type CalloutType = 'tip' | 'warning' | 'note';

interface CalloutProps {
  type: CalloutType;
  title?: string;
  children: React.ReactNode;
}

export function Callout({ type, title, children }: CalloutProps) {
  const configs = {
    tip: {
      defaultTitle: 'Pro Tip',
      icon: Lightbulb,
      containerClasses:
        'border-l-4 border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100',
      iconClasses: 'text-emerald-600 dark:text-emerald-400',
      titleClasses: 'text-emerald-900 dark:text-emerald-300',
    },
    warning: {
      defaultTitle: 'Warning: Common Pitfall',
      icon: AlertTriangle,
      containerClasses:
        'border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100',
      iconClasses: 'text-amber-600 dark:text-amber-400',
      titleClasses: 'text-amber-900 dark:text-amber-300',
    },
    note: {
      defaultTitle: 'Key Note',
      icon: Info,
      containerClasses:
        'border-l-4 border-blue-500 bg-blue-50/80 dark:bg-blue-950/30 text-blue-950 dark:text-blue-100',
      iconClasses: 'text-blue-600 dark:text-blue-400',
      titleClasses: 'text-blue-900 dark:text-blue-300',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <aside
      className={`my-6 p-4 md:p-5 rounded-r-2xl border-y border-r border-slate-200/60 dark:border-slate-800 shadow-2xs ${config.containerClasses}`}
      role="note"
      aria-label={title || config.defaultTitle}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconClasses}`} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <h4 className={`text-xs md:text-sm font-bold uppercase tracking-wider mb-1.5 ${config.titleClasses}`}>
            {title || config.defaultTitle}
          </h4>
          <div className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
