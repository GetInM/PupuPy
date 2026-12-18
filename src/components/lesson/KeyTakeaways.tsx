import React from 'react';
import { CheckCircle2, Bookmark } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface KeyTakeawaysProps {
  takeaways: string[];
}

function renderTakeawayText(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[#0B2A5B] dark:text-sky-300 font-mono text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
  const { locale } = useAuth();
  const headingLabel =
    locale === 'ar'
      ? 'أبرز الخلاصات'
      : locale === 'am'
      ? 'ቁልፍ ነጥቦች'
      : 'Key Takeaways';
  const reviewLabel =
    locale === 'ar'
      ? 'مراجعة سريعة'
      : locale === 'am'
      ? 'ፈጣን ክለሳ'
      : 'Quick Review';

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
          className="font-heading text-lg md:text-xl font-extrabold text-[#0B2A5B] dark:text-white"
        >
          {headingLabel}
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400 ms-auto hidden sm:inline">
          {reviewLabel}
        </span>
      </div>

      <ul dir="ltr" className="space-y-3">
        {takeaways.map((point, index) => (
          <li key={index} className="flex items-start gap-3 text-[15px] md:text-[16px] text-slate-800 dark:text-slate-200">
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
            <span className="leading-[1.7]">{renderTakeawayText(point)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
