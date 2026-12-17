/* eslint-disable no-restricted-globals */
// PupuPy Sandboxed JavaScript Execution Worker

self.onmessage = async function (event) {
  const { runId, code, tests = [] } = event.data || {};
  const logs = [];

  const formatArg = (arg) => {
    if (arg === undefined) return 'undefined';
    if (arg === null) return 'null';
    if (typeof arg === 'string') return arg;
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  };

  const sandboxConsole = {
    log: (...args) => logs.push(args.map(formatArg).join(' ')),
    info: (...args) => logs.push(args.map(formatArg).join(' ')),
    warn: (...args) => logs.push('[warn] ' + args.map(formatArg).join(' ')),
    error: (...args) => logs.push('[error] ' + args.map(formatArg).join(' ')),
  };

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

    const testBlocks = tests
      .map(
        (t) => `
      try {
        const __passed = Boolean(${t.testCase});
        __testResults.push({
          description: ${JSON.stringify(t.description)},
          passed: __passed,
          error: __passed ? null : 'Assertion returned false'
        });
      } catch (__testErr) {
        __testResults.push({
          description: ${JSON.stringify(t.description)},
          passed: false,
          error: __testErr && __testErr.message ? __testErr.message : String(__testErr)
        });
      }`
      )
      .join('\n');

    const wrappedSource = `
      "use strict";
      ${code}
      ;
      const __testResults = [];
      ${testBlocks}
      return __testResults;
    `;

    const fn = new AsyncFunction('console', wrappedSource);
    const results = await fn(sandboxConsole);

    self.postMessage({
      runId,
      ok: true,
      logs,
      results,
    });
  } catch (err) {
    self.postMessage({
      runId,
      ok: false,
      logs,
      error: err && err.message ? err.message : String(err),
      results: tests.map((t) => ({
        description: t.description,
        passed: false,
        error: 'Execution stopped before tests ran',
      })),
    });
  }
};
