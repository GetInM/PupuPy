import React from 'react';

export function renderInlineCode(
  text: string,
  tone: 'default' | 'dark' = 'default'
): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      const codeClass =
        tone === 'dark'
          ? 'px-1.5 py-0.5 mx-0.5 rounded bg-slate-800 text-sky-300 font-mono text-[0.88em]'
          : 'px-1.5 py-0.5 mx-0.5 rounded bg-slate-200/75 dark:bg-slate-800 text-[#0B2A5B] dark:text-sky-300 font-mono text-[0.88em]';

      return (
        <code key={idx} dir="ltr" className={codeClass}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
