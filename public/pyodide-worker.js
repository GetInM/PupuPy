/* eslint-disable no-restricted-globals */
// PupuPy Sandboxed Python (Pyodide) Execution Worker

let pyodideInstance = null;
let pyodideInitPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodideInitPromise) {
    pyodideInitPromise = (async () => {
      importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
      const py = await loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
      });
      pyodideInstance = py;
      return py;
    })();
  }
  return pyodideInitPromise;
}

self.onmessage = async function (event) {
  const { runId, code, tests = [] } = event.data || {};

  try {
    self.postMessage({ runId, status: 'loading' });
    const pyodide = await ensurePyodide();
    self.postMessage({ runId, status: 'running' });

    const runnerPy = `
import io
import sys
import json
import traceback

def _pupupy_exec(user_code, tests_json):
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout = stdout_buf
    sys.stderr = stderr_buf
    ns = {}
    results = []
    runtime_error = None
    tests = json.loads(tests_json)
    try:
        exec(compile(user_code, '<lesson.py>', 'exec'), ns)
        for t in tests:
            desc = t.get('description', 'Test')
            tc = t.get('testCase', '')
            try:
                exec(compile(tc, '<test.py>', 'exec'), ns)
                results.append({'description': desc, 'passed': True, 'error': None})
            except AssertionError as ae:
                msg = str(ae) or 'Assertion failed'
                results.append({'description': desc, 'passed': False, 'error': msg})
            except Exception as te:
                results.append({'description': desc, 'passed': False, 'error': f'{type(te).__name__}: {te}'})
    except Exception:
        runtime_error = traceback.format_exc(limit=3)
        for t in tests:
            results.append({'description': t.get('description', 'Test'), 'passed': False, 'error': 'Skipped due to script error'})
    finally:
        sys.stdout = old_out
        sys.stderr = old_err

    return json.dumps({
        'stdout': stdout_buf.getvalue(),
        'stderr': stderr_buf.getvalue(),
        'error': runtime_error,
        'results': results
    })
`;

    await pyodide.runPythonAsync(runnerPy);
    const execFn = pyodide.globals.get('_pupupy_exec');
    const rawResult = execFn(code, JSON.stringify(tests));
    const parsed = JSON.parse(rawResult);

    const logs = [];
    if (parsed.stdout) {
      parsed.stdout.split('\n').forEach((line) => {
        if (line !== '') logs.push(line);
      });
    }
    if (parsed.stderr) {
      parsed.stderr.split('\n').forEach((line) => {
        if (line !== '') logs.push('[stderr] ' + line);
      });
    }

    self.postMessage({
      runId,
      ok: !parsed.error,
      logs,
      error: parsed.error || null,
      results: parsed.results || [],
    });
  } catch (err) {
    pyodideInitPromise = null;
    self.postMessage({
      runId,
      ok: false,
      logs: [],
      error: err && err.message ? err.message : String(err),
      results: tests.map((t) => ({
        description: t.description,
        passed: false,
        error: 'Python runtime unavailable',
      })),
    });
  }
};
