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
        'border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100',
      iconClasses: 'text-emerald-600 dark:text-emerald-400',
      titleClasses: 'text-emerald-900 dark:text-emerald-300',
    },
    warning: {
      defaultTitle: 'Warning: Common Pitfall',
      icon: AlertTriangle,
      containerClasses:
        'border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 text-amber-950 dark:text-amber-100',
      iconClasses: 'text-amber-600 dark:text-amber-400',
      titleClasses: 'text-amber-900 dark:text-amber-300',
    },
    note: {
      defaultTitle: 'Key Note',
      icon: Info,
      containerClasses:
        'border-blue-200 dark:border-blue-900/70 bg-blue-50/70 dark:bg-blue-950/30 text-blue-950 dark:text-blue-100',
      iconClasses: 'text-blue-600 dark:text-blue-400',
      titleClasses: 'text-blue-900 dark:text-blue-300',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <aside
      className={`my-6 p-5 md:p-6 rounded-2xl border shadow-2xs ${config.containerClasses}`}
      role="note"
      aria-label={title || config.defaultTitle}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconClasses}`} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <h4 className={`font-heading text-sm md:text-base font-extrabold mb-1.5 ${config.titleClasses}`}>
            {title || config.defaultTitle}
          </h4>
          <div className="text-[14.5px] md:text-[15.5px] text-slate-700 dark:text-slate-300 leading-[1.7] space-y-2">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
