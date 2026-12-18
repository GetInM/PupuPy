import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Code2,
  Play,
  Download,
  Copy,
  Check,
  RotateCcw,
  Terminal,
  Loader2,
  Sparkles,
  FileCode,
  FolderOpen,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { CodeMirrorEditor } from './lesson/CodeMirrorEditor';
import { ExerciseLanguage } from '../types/schema';
import { useAuth } from '../contexts/AuthContext';

interface BuiltInIDEModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TEMPLATES: Record<ExerciseLanguage, { name: string; code: string; ext: string }> = {
  PYTHON: {
    name: 'Python 3 Script',
    ext: 'py',
    code: `# PupuPy Python IDE Studio\ndef greet_user(name):\n    print(f"Hello, {name}! Welcome to PupuPy IDE.")\n    \n    # Calculate factorial\n    total = 1\n    for i in range(1, 6):\n        total *= i\n    print(f"Factorial of 5 is: {total}")\n\ngreet_user("Learner")`,
  },
  JAVASCRIPT: {
    name: 'JavaScript ES6+',
    ext: 'js',
    code: `// PupuPy JavaScript IDE Studio\nfunction calculateStats(numbers) {\n    const sum = numbers.reduce((a, b) => a + b, 0);\n    const avg = sum / numbers.length;\n    console.log(\`Numbers: \${numbers.join(', ')}\`);\n    console.log(\`Sum: \${sum}, Average: \${avg}\`);\n}\n\ncalculateStats([10, 25, 40, 75, 100]);`,
  },
  HTML_CSS: {
    name: 'HTML5 / CSS3 Web',
    ext: 'html',
    code: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <style>\n    body { font-family: system-ui, sans-serif; background: #0B1528; color: white; padding: 30px; text-align: center; }\n    .card { background: #152238; border: 1px solid #1E3A8A; padding: 24px; border-radius: 16px; display: inline-block; max-width: 400px; }\n    h1 { color: #38BDF8; font-size: 24px; margin-bottom: 8px; }\n    p { color: #94A3B8; font-size: 14px; }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h1>PupuPy Studio IDE</h1>\n    <p>Build, test, and export your frontend projects instantly.</p>\n  </div>\n</body>\n</html>`,
  },
};

export const BuiltInIDEModal: React.FC<BuiltInIDEModalProps> = ({ isOpen, onClose }) => {
  const { locale } = useAuth();
  const [language, setLanguage] = useState<ExerciseLanguage>('PYTHON');
  const [code, setCode] = useState(TEMPLATES.PYTHON.code);
  const [copied, setCopied] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const ideCopy =
    locale === 'am'
      ? {
          badge: 'IDE ስቱዲዮ',
          title: 'IDE ስቱዲዮ',
          copy: 'ቅዳ',
          copied: 'ተቀድቷል',
          exportBtn: 'አውርድ',
          reset: 'ወደ መጀመሪያ መልስ',
          run: 'ኮድ አሂድ',
          editor: 'አርታዒ',
          htmlPreview: 'የቀጥታ HTML ቅድመ-እይታ',
          console: 'የውጤት ኮንሶል',
          emptyHint: 'ኮዱን ለማስኬድ ከላይ "ኮድ አሂድ" የሚለውን ይጫኑ።',
          footer: 'PupuPy IDE · Python, JavaScript እና HTML/CSS',
          close: 'ዝጋ',
        }
      : locale === 'ar'
      ? {
          badge: 'استوديو البرمجة',
          title: 'استوديو البرمجة',
          copy: 'نسخ',
          copied: 'تم النسخ',
          exportBtn: 'تصدير',
          reset: 'إعادة تعيين',
          run: 'تشغيل الكود',
          editor: 'المحرر',
          htmlPreview: 'معاينة HTML المباشرة',
          console: 'وحدة التحكم',
          emptyHint: 'انقر على "تشغيل الكود" أعلاه لتشغيل الكود.',
          footer: 'استوديو PupuPy · يدعم Python و JavaScript و HTML/CSS',
          close: 'إغلاق',
        }
      : {
          badge: 'Built-In Studio IDE',
          title: 'Studio IDE',
          copy: 'Copy',
          copied: 'Copied',
          exportBtn: 'Export',
          reset: 'Reset Template',
          run: 'Run Code',
          editor: 'Editor',
          htmlPreview: 'Live HTML Preview',
          console: 'Execution Console',
          emptyHint: 'Click "Run Code" above to execute your script in the sandbox.',
          footer: 'PupuPy Studio IDE · Supports Python, JavaScript & HTML/CSS with instant export',
          close: 'Close',
        };

  // Execution state
  const [isRunning, setIsRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [previewHtml, setPreviewHtml] = useState(TEMPLATES.HTML_CSS.code);
  const [htmlNonce, setHtmlNonce] = useState(1);

  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const cleanupWorker = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupWorker();
    };
  }, [cleanupWorker]);

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleLanguageChange = (lang: ExerciseLanguage) => {
    setLanguage(lang);
    setCode(TEMPLATES[lang].code);
    setLogs([]);
    setRuntimeError(null);
    if (lang === 'HTML_CSS') {
      setPreviewHtml(TEMPLATES.HTML_CSS.code);
    }
  };

  const handleRun = () => {
    setRuntimeError(null);
    setLogs([]);

    if (language === 'HTML_CSS') {
      setPreviewHtml(code);
      setHtmlNonce((n) => n + 1);
      showNotification('HTML preview refreshed.');
      return;
    }

    cleanupWorker();
    const workerUrl = language === 'PYTHON' ? '/pyodide-worker.js' : '/js-worker.js';
    const runId = `ide_${Date.now()}`;

    setIsRunning(true);
    setStatusMessage(language === 'PYTHON' ? 'Booting Python runtime...' : 'Executing JavaScript...');

    const worker = new Worker(workerUrl);
    workerRef.current = worker;

    const timeoutMs = language === 'PYTHON' ? 15000 : 3000;
    timeoutRef.current = window.setTimeout(() => {
      cleanupWorker();
      setIsRunning(false);
      setStatusMessage(null);
      setRuntimeError('Execution timed out.');
    }, timeoutMs);

    worker.onmessage = (event) => {
      const data = event.data;
      if (!data) return;

      if (data.status === 'loading') {
        setStatusMessage('Downloading Pyodide runtime...');
        return;
      }
      if (data.status === 'running') {
        setStatusMessage('Running script...');
        return;
      }

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      setIsRunning(false);
      setStatusMessage(null);
      setLogs(Array.isArray(data.logs) ? data.logs : []);
      setRuntimeError(data.error || null);
    };

    worker.onerror = (err) => {
      cleanupWorker();
      setIsRunning(false);
      setStatusMessage(null);
      setRuntimeError(err.message || 'Worker error');
    };

    worker.postMessage({ runId, code, tests: [] });
  };

  const handleExport = () => {
    const tmpl = TEMPLATES[language];
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pupupy_project.${tmpl.ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showNotification(`Successfully exported as pupupy_project.${tmpl.ext}`);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      showNotification('Code copied to clipboard.');
    } catch {
      // fallback
    }
  };

  const handleResetTemplate = () => {
    setCode(TEMPLATES[language].code);
    if (language === 'HTML_CSS') setPreviewHtml(TEMPLATES.HTML_CSS.code);
    showNotification('Reset to template.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="built-in-ide-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-6xl bg-white dark:bg-[#0C1528] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-6 z-10 my-4 max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1565C0] text-white flex items-center justify-center font-bold shadow-sm">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                  {ideCopy.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h2 id="built-in-ide-title" className="font-heading text-lg sm:text-xl font-bold text-[#0B2A5B] dark:text-white">
                {ideCopy.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? ideCopy.copied : ideCopy.copy}</span>
            </button>

            <button
              onClick={handleExport}
              className="px-3 py-1.5 rounded-xl bg-[#1565C0] hover:bg-[#0D47A1] text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{ideCopy.exportBtn}</span>
            </button>

            <button
              onClick={onClose}
              aria-label={ideCopy.close}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ms-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {successMsg && (
          <div className="my-2 p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Toolbar Languages & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleLanguageChange('PYTHON')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                language === 'PYTHON'
                  ? 'bg-[#1565C0] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Python 3
            </button>
            <button
              onClick={() => handleLanguageChange('JAVASCRIPT')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                language === 'JAVASCRIPT'
                  ? 'bg-[#1565C0] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              JavaScript
            </button>
            <button
              onClick={() => handleLanguageChange('HTML_CSS')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                language === 'HTML_CSS'
                  ? 'bg-[#1565C0] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              HTML / CSS
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetTemplate}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{ideCopy.reset}</span>
            </button>

            <button
              onClick={handleRun}
              disabled={isRunning}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors disabled:opacity-50"
            >
              {isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              <span>{ideCopy.run}</span>
            </button>
          </div>
        </div>

        {/* Editor + Output Area */}
        <div className="flex-1 overflow-y-auto py-3 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Code Editor Pane */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <FileCode className="w-3.5 h-3.5 text-[#1565C0]" />
                <span>{ideCopy.editor} ({TEMPLATES[language].name})</span>
              </span>
              {statusMessage && <span className="text-[11px] text-amber-500 font-semibold">{statusMessage}</span>}
            </div>
            <CodeMirrorEditor value={code} onChange={setCode} language={language} ariaLabel="Studio IDE code editor" />
          </div>

          {/* Output / Preview Pane */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-emerald-500" />
                <span>{language === 'HTML_CSS' ? ideCopy.htmlPreview : ideCopy.console}</span>
              </span>
            </div>

            {language === 'HTML_CSS' ? (
              <iframe
                key={htmlNonce}
                title="Studio IDE HTML Preview"
                sandbox="allow-scripts"
                srcDoc={previewHtml}
                className="w-full flex-1 min-h-[300px] bg-white rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner"
              />
            ) : (
              <div dir="ltr" className="flex-1 min-h-[300px] max-h-[380px] overflow-y-auto p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs border border-slate-800 whitespace-pre-wrap">
                {runtimeError ? (
                  <div className="text-rose-400 font-semibold">{runtimeError}</div>
                ) : logs.length > 0 ? (
                  logs.map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      {line}
                    </div>
                  ))
                ) : (
                  <span className="text-slate-500 italic">
                    {ideCopy.emptyHint}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 text-xs text-slate-500">
          <span>{ideCopy.footer}</span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#0B2A5B] hover:bg-[#1565C0] text-white rounded-xl font-bold transition-colors"
          >
            {ideCopy.close}
          </button>
        </div>
      </div>
    </div>
  );
};
