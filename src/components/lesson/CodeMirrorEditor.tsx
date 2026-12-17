import React, { useEffect, useRef } from 'react';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { ExerciseLanguage } from '../../types/schema';

interface CodeMirrorEditorProps {
  value: string;
  onChange: (nextValue: string) => void;
  language: ExerciseLanguage;
  ariaLabel?: string;
}

export function CodeMirrorEditor({
  value,
  onChange,
  language,
  ariaLabel = 'Interactive code editor',
}: CodeMirrorEditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!hostRef.current) return;

    const langExtension =
      language === 'PYTHON'
        ? python()
        : language === 'JAVASCRIPT'
        ? javascript()
        : html();

    const state = EditorState.create({
      doc: value,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        history(),
        keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
        langExtension,
        oneDark,
        EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
        EditorView.theme({
          '&': {
            fontSize: '13px',
            minHeight: '220px',
            maxHeight: '380px',
            backgroundColor: '#0B1528',
          },
          '.cm-scroller': {
            overflow: 'auto',
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          },
          '.cm-gutters': {
            backgroundColor: '#091122',
            borderRight: '1px solid rgba(148, 163, 184, 0.14)',
          },
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChangeRef.current(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state,
      parent: hostRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Intentionally recreate editor only when language or ariaLabel changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, ariaLabel]);

  // Sync external programmatic value changes (e.g. Reset or Show Solution)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current !== value) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return (
    <div
      ref={hostRef}
      data-testid="codemirror-editor"
      className="rounded-xl overflow-hidden border border-slate-700/80 bg-[#0B1528]"
    />
  );
}
