import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toggleCollapsibleSection,
  setCollapsibleSection,
  isSectionExpanded,
  formatSettingsSummary,
} from './collapsibleState';

test('toggleCollapsibleSection toggles defaults and preserves sibling keys', () => {
  const initial = { menu: true, settings: false };
  const toggledSettings = toggleCollapsibleSection(initial, 'settings');
  assert.equal(toggledSettings.menu, true);
  assert.equal(toggledSettings.settings, true);

  const toggledUntouchedWithDefaultOpen = toggleCollapsibleSection(initial, 'chapter_1', true);
  assert.equal(toggledUntouchedWithDefaultOpen.chapter_1, false);
});

test('isSectionExpanded returns explicit value or falls back to defaultOpen', () => {
  const state = { toc: true, sandboxTools: false };
  assert.equal(isSectionExpanded(state, 'toc', false), true);
  assert.equal(isSectionExpanded(state, 'sandboxTools', true), false);
  assert.equal(isSectionExpanded(state, 'unvisited', true), true);
  assert.equal(isSectionExpanded(state, 'unvisited', false), false);
});

test('setCollapsibleSection updates only when state changes', () => {
  const state = { tracks: false };
  assert.equal(setCollapsibleSection(state, 'tracks', false), state);
  const updated = setCollapsibleSection(state, 'tracks', true);
  assert.equal(updated.tracks, true);
});

test('formatSettingsSummary joins language, theme, and currency concisely', () => {
  assert.equal(
    formatSettingsSummary({ localeShortLabel: 'EN', themeLabel: 'Light', currency: 'ETB' }),
    'EN · Light · ETB'
  );
  assert.equal(
    formatSettingsSummary({ localeShortLabel: 'አማ', themeLabel: 'ጨለማ', currency: 'USD' }),
    'አማ · ጨለማ · USD'
  );
});
