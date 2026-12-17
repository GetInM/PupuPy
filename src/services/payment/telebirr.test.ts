import test from 'node:test';
import assert from 'node:assert/strict';
import { TelebirrProvider } from './telebirr.ts';
import { ExistingTransactionRecord } from './types.ts';

const provider = new TelebirrProvider();

test('TelebirrProvider creates payment with valid ETB amount and outTradeNo', async () => {
  const result = await provider.createPayment({
    userId: 'user_123',
    userEmail: 'abebe@example.com',
    plan: 'MONTHLY',
    amount: 499,
  });

  assert.equal(result.provider, 'TELEBIRR');
  assert.equal(result.currency, 'ETB');
  assert.equal(result.amount, 499);
  assert.equal(result.plan, 'MONTHLY');
  assert.match(result.txRef, /^PUPUPY_/);
  assert.match(result.checkoutUrl, /outTradeNo=PUPUPY_/);
});

test('handleWebhook rejects notification with bad signature', async () => {
  const existingTx: ExistingTransactionRecord = {
    txRef: 'PUPUPY_TEST_001',
    userId: 'user_123',
    plan: 'MONTHLY',
    amount: 499,
    currency: 'ETB',
    status: 'PENDING',
  };

  const payload = {
    outTradeNo: 'PUPUPY_TEST_001',
    tradeNo: 'TB_999888',
    totalAmount: 499,
    tradeStatus: 'SUCCESS',
    sign: 'MOCK_INVALID_SIGNATURE',
  };

  const result = await provider.handleWebhook(payload, existingTx);
  assert.equal(result.success, false);
  assert.equal(result.code, 401);
  assert.match(result.message, /Invalid Telebirr notification signature/);
  assert.equal(result.grantAccess, undefined);
});

test('handleWebhook rejects notification with wrong amount', async () => {
  const existingTx: ExistingTransactionRecord = {
    txRef: 'PUPUPY_TEST_002',
    userId: 'user_123',
    plan: 'MONTHLY',
    amount: 499,
    currency: 'ETB',
    status: 'PENDING',
  };

  const payload = {
    outTradeNo: 'PUPUPY_TEST_002',
    tradeNo: 'TB_999888',
    totalAmount: 100, // Tampered amount
    tradeStatus: 'SUCCESS',
    sign: 'MOCK_VALID_SIGNATURE',
  };

  const result = await provider.handleWebhook(payload, existingTx);
  assert.equal(result.success, false);
  assert.equal(result.code, 422);
  assert.match(result.message, /Amount mismatch/);
  assert.equal(result.grantAccess, undefined);
});

test('handleWebhook accepts valid notification and grants access', async () => {
  const existingTx: ExistingTransactionRecord = {
    txRef: 'PUPUPY_TEST_003',
    userId: 'user_123',
    plan: 'MONTHLY',
    amount: 499,
    currency: 'ETB',
    status: 'PENDING',
  };

  const payload = {
    outTradeNo: 'PUPUPY_TEST_003',
    tradeNo: 'TB_999888',
    totalAmount: 499,
    tradeStatus: 'SUCCESS',
    sign: 'MOCK_VALID_SIGNATURE',
  };

  const result = await provider.handleWebhook(payload, existingTx);
  assert.equal(result.success, true);
  assert.equal(result.code, 200);
  assert.equal(result.isDuplicate, false);
  assert.notEqual(result.grantAccess, undefined);
  assert.equal(result.grantAccess?.userId, 'user_123');
  assert.equal(result.grantAccess?.plan, 'MONTHLY');
  assert.notEqual(result.grantAccess?.expiresAt, null);
  assert.equal(result.responsePayload.code, 0);
  assert.equal(result.responsePayload.message, 'SUCCESS');
});

test('handleWebhook is idempotent on duplicate notification (does not grant access twice)', async () => {
  const alreadyProcessedTx: ExistingTransactionRecord = {
    txRef: 'PUPUPY_TEST_004',
    userId: 'user_123',
    plan: 'MONTHLY',
    amount: 499,
    currency: 'ETB',
    status: 'SUCCESS', // Already processed earlier
    telebirrTxId: 'TB_999888',
  };

  const payload = {
    outTradeNo: 'PUPUPY_TEST_004',
    tradeNo: 'TB_999888',
    totalAmount: 499,
    tradeStatus: 'SUCCESS',
    sign: 'MOCK_VALID_SIGNATURE',
  };

  const result = await provider.handleWebhook(payload, alreadyProcessedTx);
  assert.equal(result.success, true);
  assert.equal(result.code, 200);
  assert.equal(result.isDuplicate, true);
  assert.match(result.message, /already processed/);
  // Must NOT re-grant or calculate access extension
  assert.equal(result.grantAccess, undefined);
  // Must return expected Telebirr acknowledge payload
  assert.equal(result.responsePayload.code, 0);
  assert.equal(result.responsePayload.message, 'SUCCESS');
});
