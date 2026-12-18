import React, { useState, useEffect, useRef, useCallback } from 'react';
import { LessonExerciseSpec } from '../../types/lesson';
import { CodeMirrorEditor } from './CodeMirrorEditor';
import { useAuth } from '../../contexts/AuthContext';
import { UI_STRINGS } from '../../i18n/translations';
import { renderInlineCode } from './inlineCode';
import {
  Play,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  RotateCcw,
  Terminal,
  Loader2,
  AlertTriangle,
  Sparkles,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';

interface TestRunResult {
  description: string;
  passed: boolean;
  error?: string | null;
}

interface CodeSandboxProps {
  exercise: LessonExerciseSpec;
  onAllTestsPassed?: () => void;
}

function buildHtmlSrcDoc(
  userHtml: string,
  tests: { description: string; testCase: string }[],
  runId: string
): string {
  // Keep user HTML directly in <body> with no wrapper <div> or extra <style> tag
  // so assertions checking `doc.querySelectorAll('div')` or `doc.querySelector('style')` remain accurate.
  const escapedTests = JSON.stringify(tests);
  const safeRunId = JSON.stringify(runId);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
</head>
<body style="margin:16px;font-family:system-ui,-apple-system,sans-serif;background:#ffffff;" data-run-id="${runId}">
${userHtml}
<script>
(function() {
  var tests = ${escapedTests};
  var runId = ${safeRunId};
  function evaluate() {
    var results = tests.map(function(t) {
      try {
        var fn = new Function('doc', 'win', 'return Boolean(' + t.testCase + ');');
        var ok = fn(document, window);
        return { description: t.description, passed: Boolean(ok), error: ok ? null : 'Condition not satisfied yet' };
      } catch (e) {
        return { description: t.description, passed: false, error: e && e.message ? e.message : String(e) };
      }
    });
    window.parent.postMessage({ source: 'pupupy-html-sandbox', runId: runId, results: results }, '*');
  }
  if (document.readyState === 'complete') {
    requestAnimationFrame(evaluate);
  } else {
    window.addEventListener('load', function() { requestAnimationFrame(evaluate); });
  }
})();
</script>
</body>
</html>`;
}

export function CodeSandbox({ exercise, onAllTestsPassed }: CodeSandboxProps) {
  const { locale } = useAuth();
  const labToolsLabel = UI_STRINGS[locale].collapsible.labTools;
  const [code, setCode] = useState(exercise.starterCode);
  const [showHint, setShowHint] = useState(false);
  const [solutionLoaded, setSolutionLoaded] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  // Execution / results state
  const [isRunning, setIsRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<TestRunResult[] | null>(null);
  const [hasCheckedTests, setHasCheckedTests] = useState(false);

  // HTML/CSS iframe state
  const [previewHtml, setPreviewHtml] = useState(exercise.starterCode);
  const [htmlRunNonce, setHtmlRunNonce] = useState(1);
  const [htmlRunId, setHtmlRunId] = useState(() => `init_${Date.now()}`);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const activeRunIdRef = useRef<string>(htmlRunId);
  const pendingCheckRef = useRef<boolean>(false);
  const previewTimerRef = useRef<number | null>(null);
  const htmlTimeoutRef = useRef<number | null>(null);

  // Worker refs for JS & Python
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const clearHtmlTimers = useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    if (htmlTimeoutRef.current !== null) {
      window.clearTimeout(htmlTimeoutRef.current);
      htmlTimeoutRef.current = null;
    }
  }, []);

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
      clearHtmlTimers();
    };
  }, [cleanupWorker, clearHtmlTimers]);

  // Listen for HTML/CSS sandbox iframe postMessage results
  useEffect(() => {
    if (exercise.language !== 'HTML_CSS') return;

    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.source !== 'pupupy-html-sandbox') return;
      if (data.runId !== activeRunIdRef.current) return;

      if (htmlTimeoutRef.current !== null) {
        window.clearTimeout(htmlTimeoutRef.current);
        htmlTimeoutRef.current = null;
      }

      const results: TestRunResult[] = Array.isArray(data.results) ? data.results : [];
      const shouldRecordResults = pendingCheckRef.current;
      pendingCheckRef.current = false;
      setIsRunning(false);
      if (shouldRecordResults) {
        setTestResults(results);
        setHasCheckedTests(true);
        if (results.length > 0 && results.every((r) => r.passed)) {
          onAllTestsPassed?.();
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [exercise.language, onAllTestsPassed]);

  // Debounced live preview for HTML/CSS without clobbering active test runs
  useEffect(() => {
    if (exercise.language !== 'HTML_CSS') return;
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
    }
    previewTimerRef.current = window.setTimeout(() => {
      previewTimerRef.current = null;
      if (pendingCheckRef.current) return;
      const nextId = `preview_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      activeRunIdRef.current = nextId;
      pendingCheckRef.current = false;
      setHtmlRunId(nextId);
      setPreviewHtml(code);
    }, 350);
    return () => {
      if (previewTimerRef.current !== null) {
        window.clearTimeout(previewTimerRef.current);
        previewTimerRef.current = null;
      }
    };
  }, [code, exercise.language]);

  const executeSandbox = useCallback(
    (evaluateTests: boolean) => {
      setRuntimeError(null);
      if (!evaluateTests) {
        setTestResults(null);
        setHasCheckedTests(false);
      }

      if (exercise.language === 'HTML_CSS') {
        clearHtmlTimers();
        const nextId = `html_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        activeRunIdRef.current = nextId;
        pendingCheckRef.current = evaluateTests;
        setHtmlRunId(nextId);
        setIsRunning(evaluateTests);
        setPreviewHtml(code);
        setHtmlRunNonce((n) => n + 1);
        if (evaluateTests) {
          htmlTimeoutRef.current = window.setTimeout(() => {
            htmlTimeoutRef.current = null;
            pendingCheckRef.current = false;
            setIsRunning(false);
            setRuntimeError('HTML sandbox evaluation timed out. Please try running the tests again.');
          }, 4000);
        }
        return;
      }

      // JS or Python via Web Worker
      cleanupWorker();
      const workerUrl =
        exercise.language === 'PYTHON' ? '/pyodide-worker.js' : '/js-worker.js';
      const runId = `worker_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      activeRunIdRef.current = runId;

      setIsRunning(true);
      setLogs([]);
      setStatusMessage(
        exercise.language === 'PYTHON'
          ? 'Booting Pyodide Python runtime...'
          : 'Executing JavaScript...'
      );

      const worker = new Worker(workerUrl);
      workerRef.current = worker;

      const timeoutMs = exercise.language === 'PYTHON' ? 15000 : 3000;
      timeoutRef.current = window.setTimeout(() => {
        cleanupWorker();
        setIsRunning(false);
        setStatusMessage(null);
        setRuntimeError(
          exercise.language === 'PYTHON'
            ? 'Python execution timed out (15s limit). Check for infinite loops or verify CDN connectivity.'
            : 'JavaScript execution timed out (3s limit). Check for infinite loops.'
        );
      }, timeoutMs);

      worker.onmessage = (event) => {
        const data = event.data;
        if (!data || data.runId !== activeRunIdRef.current) return;

        if (data.status === 'loading') {
          setStatusMessage('Downloading Pyodide runtime...');
          return;
        }
        if (data.status === 'running') {
          setStatusMessage('Running Python code...');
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

        if (evaluateTests) {
          const results: TestRunResult[] = Array.isArray(data.results) ? data.results : [];
          setTestResults(results);
          setHasCheckedTests(true);
          if (results.length > 0 && results.every((r) => r.passed)) {
            onAllTestsPassed?.();
          }
        }
      };

      worker.onerror = (err) => {
        cleanupWorker();
        setIsRunning(false);
        setStatusMessage(null);
        setRuntimeError(err.message || 'Sandbox worker error occurred.');
      };

      worker.postMessage({
        runId,
        code,
        tests: evaluateTests ? exercise.tests : [],
      });
    },
    [code, exercise.language, exercise.tests, cleanupWorker, clearHtmlTimers, onAllTestsPassed]
  );

  const handleReset = () => {
    clearHtmlTimers();
    setIsRunning(false);
    setCode(exercise.starterCode);
    setSolutionLoaded(false);
    setTestResults(null);
    setHasCheckedTests(false);
    setRuntimeError(null);
    setLogs([]);
    if (exercise.language === 'HTML_CSS') {
      const nextId = `reset_${Date.now()}`;
      activeRunIdRef.current = nextId;
      pendingCheckRef.current = false;
      setHtmlRunId(nextId);
      setPreviewHtml(exercise.starterCode);
      setHtmlRunNonce((n) => n + 1);
    }
  };

  const handleLoadSolution = () => {
    clearHtmlTimers();
    setIsRunning(false);
    setCode(exercise.solutionCode);
    setSolutionLoaded(true);
    setTestResults(null);
    setHasCheckedTests(false);
    setRuntimeError(null);
    if (exercise.language === 'HTML_CSS') {
      const nextId = `sol_${Date.now()}`;
      activeRunIdRef.current = nextId;
      pendingCheckRef.current = false;
      setHtmlRunId(nextId);
      setPreviewHtml(exercise.solutionCode);
      setHtmlRunNonce((n) => n + 1);
    }
  };

  const allPassed =
    hasCheckedTests &&
    Array.isArray(testResults) &&
    testResults.length > 0 &&
    testResults.every((r) => r.passed);

  const passedCount = testResults ? testResults.filter((r) => r.passed).length : 0;

  const htmlSrcDoc =
    exercise.language === 'HTML_CSS'
      ? buildHtmlSrcDoc(previewHtml, exercise.tests, htmlRunId)
      : '';

  const langBadge =
    exercise.language === 'PYTHON'
      ? 'Python 3 (Pyodide Worker)'
      : exercise.language === 'JAVASCRIPT'
      ? 'JavaScript ES6+ (Sandbox)'
      : 'HTML / CSS3 (Isolated Preview)';

  return (
    <div
      className="mt-5 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0D1628] overflow-hidden shadow-xs"
      data-testid="code-sandbox"
    >
      {/* Sandbox Header */}
      <div className="px-4 py-3 bg-slate-900 text-slate-200 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
              {langBadge}
            </span>
          </div>
          <h4 className="font-heading text-sm font-bold text-white mt-0.5 truncate">
            {exercise.title}
          </h4>
        </div>

        {/* Tablet & Mobile collapsible Lab Tools trigger (< lg) */}
        <button
          type="button"
          data-testid="sandbox-tools-toggle"
          onClick={() => setToolsOpen((prev) => !prev)}
          aria-expanded={toolsOpen}
          className="lg:hidden px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
          <span>{labToolsLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${
              toolsOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div
          className={`${
            toolsOpen ? 'flex w-full lg:w-auto' : 'hidden lg:flex'
          } flex-wrap items-center gap-2`}
        >
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold flex items-center gap-1 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>

          <button
            type="button"
            onClick={handleLoadSolution}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold flex items-center gap-1 transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-sky-400" />
            <span>{solutionLoaded ? 'Solution Loaded' : 'Show Solution'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Instructions + Optional Hint */}
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="text-[#0B2A5B] dark:text-white">Task: </strong>
          {renderInlineCode(exercise.instructions)}
        </p>

        {showHint && (
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/70 text-xs text-amber-900 dark:text-amber-200">
            <strong>Hint: </strong>
            {renderInlineCode(exercise.hint)}
          </div>
        )}
      </div>

      {/* Workspace Split: Editor + Live Preview / Console */}
      <div
        dir="ltr"
        className={`grid gap-0 ${
          exercise.language === 'HTML_CSS'
            ? 'grid-cols-1 lg:grid-cols-2'
            : 'grid-cols-1'
        }`}
      >
        {/* Editor Pane */}
        <div className="p-3 bg-[#08101F] border-b lg:border-b-0 lg:border-r border-slate-800">
          <CodeMirrorEditor
            value={code}
            onChange={setCode}
            language={exercise.language}
            ariaLabel={`${exercise.title} code editor`}
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => executeSandbox(false)}
                disabled={isRunning}
                className="py-1.5 px-3.5 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {isRunning && !pendingCheckRef.current ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>Run Code</span>
              </button>

              <button
                type="button"
                onClick={() => executeSandbox(true)}
                disabled={isRunning}
                className="py-1.5 px-4 rounded-lg bg-[#1565C0] hover:bg-[#0D47A1] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
              >
                {isRunning ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                <span>Run Tests ({exercise.tests.length})</span>
              </button>
            </div>

            {statusMessage && (
              <span className="text-[11px] text-amber-300 font-medium">
                {statusMessage}
              </span>
            )}
          </div>
        </div>

        {/* Output Pane */}
        <div className="p-3 bg-slate-50 dark:bg-[#0B1528] flex flex-col justify-between">
          {exercise.language === 'HTML_CSS' ? (
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Live Sandboxed Preview
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  sandbox="allow-scripts"
                </span>
              </div>
              <iframe
                ref={iframeRef}
                key={htmlRunNonce}
                title={`${exercise.title} live preview`}
                sandbox="allow-scripts"
                srcDoc={htmlSrcDoc}
                className="w-full min-h-[260px] flex-1 bg-white rounded-xl border border-slate-200 dark:border-slate-700"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Terminal className="w-3.5 h-3.5" />
                <span>Console Output</span>
              </div>

              <div
                data-testid="sandbox-console"
                className="min-h-[96px] max-h-[200px] overflow-y-auto p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs border border-slate-800 whitespace-pre-wrap"
              >
                {runtimeError ? (
                  <div className="text-rose-400 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{runtimeError}</span>
                  </div>
                ) : logs.length > 0 ? (
                  logs.map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      {line}
                    </div>
                  ))
                ) : (
                  <span className="text-slate-500 italic">
                    Click &ldquo;Run Code&rdquo; or &ldquo;Run Tests&rdquo; to see output here.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Automated Grading Results Panel */}
      {hasCheckedTests && testResults && (
        <div
          data-testid="sandbox-test-results"
          className={`px-4 py-3 border-t ${
            allPassed
              ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/60'
              : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span
              className={`text-xs font-bold flex items-center gap-1.5 ${
                allPassed
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {allPassed ? (
                <>
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  All {testResults.length} Automated Checks Passed!
                </>
              ) : (
                <>
                  Test Results: {passedCount} / {testResults.length} Passed
                </>
              )}
            </span>
          </div>

          <ul className="space-y-1.5">
            {testResults.map((res, idx) => (
              <li
                key={idx}
                className={`text-xs p-2 rounded-lg border flex items-start gap-2 ${
                  res.passed
                    ? 'bg-white dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-200'
                    : 'bg-white dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-200'
                }`}
              >
                {res.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">{res.description}</div>
                  {!res.passed && res.error && (
                    <div className="text-[11px] opacity-80 mt-0.5 font-mono">
                      {res.error}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
