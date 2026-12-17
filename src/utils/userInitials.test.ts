import test from 'node:test';
import assert from 'node:assert/strict';
import { getUserInitials } from './userInitials.ts';

test('getUserInitials returns first letters of first and last names', () => {
  assert.equal(getUserInitials('Abdulaziz Alemu'), 'AA');
  assert.equal(getUserInitials('Abebe Bikila'), 'AB');
  assert.equal(getUserInitials('Selamawit Tadesse Girma'), 'SG');
});

test('getUserInitials returns first two letters for single-word names', () => {
  assert.equal(getUserInitials('PupuPy'), 'PU');
  assert.equal(getUserInitials('A'), 'A');
});

test('getUserInitials handles Amharic and Arabic multi-word names', () => {
  assert.equal(getUserInitials('አበበ ቢቂላ'), 'አቢ');
  assert.equal(getUserInitials('أحمد علي'), 'أع');
});

test('getUserInitials falls back to email prefix or L when name is missing', () => {
  assert.equal(getUserInitials('', 'abebe.bikila@example.com'), 'AB');
  assert.equal(getUserInitials(null, 'learner@pupupy.dev'), 'LE');
  assert.equal(getUserInitials(null, null), 'L');
});
