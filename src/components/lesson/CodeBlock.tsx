import React, { useState } from 'react';
import { Copy, Check, Code2 } from 'lucide-react';
import { renderInlineCode } from './inlineCode';

interface CodeBlockProps {
  language: string;
  code: string;
  filename?: string;
  explanation?: string;
}

export function CodeBlock({ language, code, filename, explanation }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn('Could not copy code to clipboard:', err);
    }
  };

  const lines = code.trim().split('\n');

  return (
    <div className="my-6 rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0B1528] text-slate-200 shadow-md">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#08101E] border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Code2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-mono text-[11px] font-semibold text-slate-300">
            {filename || language.toUpperCase()}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-[11px] font-medium"
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code with Line Numbers */}
      <div dir="ltr" className="p-4 overflow-x-auto text-xs md:text-sm font-mono leading-relaxed text-left">
        <pre className="m-0 w-full">
          <code className="block w-full">
            {lines.map((line, idx) => (
              <span key={idx} className="flex hover:bg-slate-800/30 rounded px-1 -mx-1">
                <span className="pr-4 select-none text-slate-600 text-right w-8 shrink-0 text-[11px]">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>

      {/* Optional explanation */}
      {explanation && (
        <div className="px-4 py-3 bg-[#0D1930] border-t border-slate-800/80 text-xs md:text-sm text-slate-300 leading-[1.65]">
          <span className="font-semibold text-blue-300">What this does: </span>
          {renderInlineCode(explanation, 'dark')}
        </div>
      )}
    </div>
  );
}
