import test from 'node:test';
import assert from 'node:assert/strict';
import { TRACKS, SCHOOL_LEVELS } from '../data/curriculum';
import {
  LANGUAGE_OPTIONS,
  UI_STRINGS,
  getLocaleDir,
  getLocalizedTrack,
  getLocalizedLevel,
} from './translations';

test('i18n defines English, Amharic, and Arabic language options with correct RTL direction', () => {
  assert.deepEqual(
    LANGUAGE_OPTIONS.map((o) => o.code),
    ['en', 'am', 'ar']
  );
  assert.equal(getLocaleDir('en'), 'ltr');
  assert.equal(getLocaleDir('am'), 'ltr');
  assert.equal(getLocaleDir('ar'), 'rtl');
});

test('all UI string sections and keys are populated in English, Amharic, and Arabic', () => {
  const enSections = Object.keys(UI_STRINGS.en) as Array<keyof typeof UI_STRINGS.en>;
  for (const locale of ['en', 'am', 'ar'] as const) {
    const dict = UI_STRINGS[locale];
    for (const section of enSections) {
      assert.ok(dict[section], `Missing section ${section} for ${locale}`);
      const keys = Object.keys(UI_STRINGS.en[section]);
      for (const k of keys) {
        const val = (dict[section] as Record<string, unknown>)[k];
        assert.equal(typeof val, 'string', `Expected string for ${locale}.${section}.${k}`);
      }
    }
  }
});

test('all 5 tracks and 20 levels provide localized Amharic and Arabic titles and descriptions', () => {
  for (const track of TRACKS) {
    const am = getLocalizedTrack(track, 'am');
    const ar = getLocalizedTrack(track, 'ar');
    assert.ok(am.title.length > 0 && am.title !== track.title);
    assert.ok(ar.title.length > 0 && ar.title !== track.title);
    assert.ok(am.description.length > 0);
    assert.ok(ar.description.length > 0);
  }

  for (const lvl of SCHOOL_LEVELS) {
    const am = getLocalizedLevel(lvl, 'am');
    const ar = getLocalizedLevel(lvl, 'ar');
    assert.ok(am.title.length > 0 && am.title !== lvl.title);
    assert.ok(ar.title.length > 0 && ar.title !== lvl.title);
  }
});
