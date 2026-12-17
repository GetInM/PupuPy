import React from 'react';
import { CheckCircle2, Bookmark } from 'lucide-react';

interface KeyTakeawaysProps {
  takeaways: string[];
}

export function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
  return (
    <section
      id="takeaways"
      className="my-8 p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#0B2A5B]/5 via-blue-50/50 to-amber-50/30 dark:from-[#111C30] dark:via-[#132238] dark:to-[#17253B] border-2 border-[#1565C0]/30 dark:border-[#42A5F5]/30 shadow-xs relative overflow-hidden"
      aria-labelledby="takeaways-heading"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <div className="p-1.5 rounded-xl bg-[#1565C0] text-white dark:bg-[#42A5F5] dark:text-[#0B2A5B]">
          <Bookmark className="w-4 h-4" />
        </div>
        <h3
          id="takeaways-heading"
          className="font-heading text-base md:text-lg font-bold text-[#0B2A5B] dark:text-white"
        >
          Key Takeaways
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto hidden sm:inline">
          Quick Review
        </span>
      </div>

      <ul className="space-y-3">
        {takeaways.map((point, index) => (
          <li key={index} className="flex items-start gap-3 text-xs md:text-sm text-slate-800 dark:text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
