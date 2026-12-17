import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidEthiopianPhone,
  formatEthiopianPhone,
  isValidFullName,
  analyzeReceiptLocally,
  getDemoSeedReceipts,
  addIncomingReceipt,
  updateIncomingReceiptStatus,
  VerifyReceiptInput,
} from './aiReceiptFilter.ts';

test('isValidEthiopianPhone validates standard 09 and 07 prefixes and +251 country codes', () => {
  assert.equal(isValidEthiopianPhone('0911223344'), true);
  assert.equal(isValidEthiopianPhone('0712345678'), true);
  assert.equal(isValidEthiopianPhone('+251911223344'), true);
  assert.equal(isValidEthiopianPhone('+251712345678'), true);
  assert.equal(isValidEthiopianPhone('251911223344'), true);
  assert.equal(isValidEthiopianPhone('0911-22-33-44'), true);

  // Invalid numbers
  assert.equal(isValidEthiopianPhone(''), false);
  assert.equal(isValidEthiopianPhone('12345'), false);
  assert.equal(isValidEthiopianPhone('0811223344'), false); // 08 is not Ethiopian mobile
  assert.equal(isValidEthiopianPhone('+14155552671'), false); // US number
});

test('formatEthiopianPhone normalizes to 09 or 07 local format', () => {
  assert.equal(formatEthiopianPhone('+251911223344'), '0911223344');
  assert.equal(formatEthiopianPhone('+251712345678'), '0712345678');
  assert.equal(formatEthiopianPhone('251911223344'), '0911223344');
  assert.equal(formatEthiopianPhone('0911223344'), '0911223344');
});

test('isValidFullName requires at least 2 words and minimum length', () => {
  assert.equal(isValidFullName('Abebe Kebede'), true);
  assert.equal(isValidFullName('Abebe Kebede Tesfaye'), true);
  assert.equal(isValidFullName('አበበ ከበደ'), true); // Amharic name
  assert.equal(isValidFullName('أحمد علي'), true); // Arabic name

  // Invalid names
  assert.equal(isValidFullName(''), false);
  assert.equal(isValidFullName('Abebe'), false); // Only 1 word
  assert.equal(isValidFullName('A B'), false); // Too short
});

test('analyzeReceiptLocally validates genuine CBE and Telebirr receipts with high confidence', () => {
  const cbeInput: VerifyReceiptInput = {
    userId: 'user_101',
    payerName: 'Kenenisa Bekele',
    payerPhone: '0911887766',
    payerEmail: 'kenenisa@example.com',
    provider: 'CBE',
    plan: 'YEARLY',
    amountETB: 2499,
    imageBase64: 'data:image/png;base64,' + 'A'.repeat(1000),
    fileName: 'cbe_transfer_receipt_2499.png',
  };

  const result = analyzeReceiptLocally(cbeInput);
  assert.equal(result.isAuthentic, true);
  assert.ok(result.confidenceScore >= 90);
  assert.equal(result.riskLevel, 'LOW');
  assert.equal(result.detectedProvider, 'CBE');
  assert.equal(result.validationChecks.isAmountMatching, true);
  assert.equal(result.validationChecks.isTamperDetected, false);
  assert.equal(result.fraudFlags.length, 0);
  assert.match(result.summaryReason, /Commercial Bank of Ethiopia/);
});

test('analyzeReceiptLocally detects fake, tampered, or forged receipt uploads', () => {
  const fakeInput: VerifyReceiptInput = {
    userId: 'user_fake_01',
    payerName: 'Fake Scammer',
    payerPhone: '0900000000',
    payerEmail: 'fake@example.com',
    provider: 'CBE',
    plan: 'LIFETIME',
    amountETB: 4999,
    imageBase64: 'data:image/png;base64,' + 'A'.repeat(1000),
    fileName: 'tampered_photoshop_slip.png',
  };

  const result = analyzeReceiptLocally(fakeInput);
  assert.equal(result.isAuthentic, false);
  assert.ok(result.confidenceScore < 30);
  assert.equal(result.riskLevel, 'CRITICAL');
  assert.equal(result.validationChecks.isTamperDetected, true);
  assert.ok(result.fraudFlags.length > 0);
  assert.match(result.summaryReason, /fraudulent or invalid/);
});

test('getDemoSeedReceipts returns verified CBE, Telebirr, and rejected fake receipts', () => {
  const seeds = getDemoSeedReceipts();
  assert.ok(seeds.length >= 3);

  const cbe = seeds.find((s) => s.provider === 'CBE' && s.status === 'APPROVED');
  const tb = seeds.find((s) => s.provider === 'TELEBIRR' && s.status === 'PENDING');
  const fake = seeds.find((s) => s.status === 'REJECTED');

  assert.ok(cbe);
  assert.ok(tb);
  assert.ok(fake);
  assert.equal(fake.aiAnalysis.isAuthentic, false);
  assert.equal(fake.aiAnalysis.riskLevel, 'CRITICAL');
});
