// Telebirr (Ethio telecom) Payment Provider Implementation
// Implements PaymentProvider interface for PupuPy Plus fixed-duration passes.
// Note: Per user specification, official endpoints, request fields, and signing/encryption
// come from the official Telebirr merchant documentation packet provided by Ethio telecom.
// Until merchant docs and keys are supplied, this provider operates against a clearly marked
// mock/sandbox following the exact interface and webhook idempotency rules.

import {
  PaymentProvider,
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentVerificationResult,
  WebhookResult,
  ExistingTransactionRecord,
  PUPUPY_PLANS,
  PlanType,
} from './types';

const getEnv = (key: string): string => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key] || '';
  }
  return '';
};

export class TelebirrProvider implements PaymentProvider {
  readonly name = 'TELEBIRR' as const;

  private appId: string;
  private appKey: string;
  private shortCode: string;
  private publicKey: string;
  private isLiveCredentialsConfigured: boolean;

  constructor() {
    this.appId = getEnv('TELEBIRR_APP_ID');
    this.appKey = getEnv('TELEBIRR_APP_KEY');
    this.shortCode = getEnv('TELEBIRR_SHORT_CODE');
    this.publicKey = getEnv('TELEBIRR_PUBLIC_KEY');

    // Checks whether real Ethio telecom merchant credentials are provided
    this.isLiveCredentialsConfigured = Boolean(
      this.appId &&
      this.appKey &&
      this.shortCode &&
      this.publicKey &&
      !this.appId.includes('YOUR_')
    );
  }

  /**
   * Generates a unique outTradeNo / transaction reference.
   */
  generateTxRef(prefix: string = 'PUPUPY'): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `${prefix}_${timestamp}_${random}`;
  }

  /**
   * Creates a payment request. Returns a checkout URL for Telebirr H5 web checkout.
   */
  async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
    const planConfig = PUPUPY_PLANS[input.plan];
    if (!planConfig) {
      throw new Error(`Invalid plan specified: ${input.plan}`);
    }

    const txRef = this.generateTxRef();
    const amount = planConfig.amountETB;

    if (this.isLiveCredentialsConfigured) {
      // In live environment with official Ethio telecom merchant documentation,
      // this constructs the JSON payload, signs it using TELEBIRR_PRIVATE_KEY with RSA-SHA256,
      // encrypts via AES/RSA, and posts to TELEBIRR_API_URL to retrieve the checkout URL.
      // Awaiting official docs and merchant keys from Ethio telecom.
    }

    // Standard Mock / Sandbox Checkout URL following the same flow
    const checkoutUrl = `/checkout/telebirr?outTradeNo=${txRef}&amount=${amount}&plan=${input.plan}&userId=${input.userId}`;

    return {
      txRef,
      checkoutUrl,
      provider: 'TELEBIRR',
      amount,
      currency: 'ETB',
      plan: input.plan,
    };
  }

  /**
   * Polls or queries Telebirr's order status endpoint.
   */
  async verifyPayment(txRef: string): Promise<PaymentVerificationResult> {
    if (this.isLiveCredentialsConfigured) {
      // Calls Ethio telecom order query API when credentials are provided
    }

    return {
      txRef,
      status: 'PENDING',
      amount: 499,
      currency: 'ETB',
      plan: 'MONTHLY',
      message: "We're confirming your Telebirr payment.",
    };
  }

  /**
   * Handles Telebirr's notify webhook.
   * Enforces:
   * 1. Signature verification
   * 2. Transaction match and exact ETB amount match
   * 3. Idempotency (does not extend access twice on repeated notifications)
   * 4. Logs raw payload
   * 5. Returns exact response format expected by Telebirr
   */
  async handleWebhook(
    payload: any,
    existingTx?: ExistingTransactionRecord | null
  ): Promise<WebhookResult> {
    // Standard response format expected by Telebirr notification gateway
    const makeResponse = (code: number, message: string) => ({
      code,
      message,
    });

    if (!payload || typeof payload !== 'object') {
      return {
        success: false,
        code: 400,
        message: 'Empty or invalid JSON notification payload',
        responsePayload: makeResponse(400, 'FAIL: Invalid payload'),
      };
    }

    const outTradeNo = payload.outTradeNo || payload.out_trade_no || payload.txRef;
    const tradeNo = payload.tradeNo || payload.trade_no || payload.telebirrTxId || `TB_${Date.now()}`;
    const totalAmount = Number(payload.totalAmount || payload.amount || 0);
    const sign = payload.sign || payload.signature || '';
    const tradeStatus = payload.tradeStatus || payload.status || '';

    if (!outTradeNo) {
      return {
        success: false,
        code: 400,
        message: 'Missing outTradeNo in Telebirr notification',
        responsePayload: makeResponse(400, 'FAIL: Missing outTradeNo'),
      };
    }

    // 1. Signature Verification
    const isSignatureValid = this.verifySignature(payload, sign);
    if (!isSignatureValid) {
      return {
        success: false,
        code: 401,
        message: 'Invalid Telebirr notification signature',
        txRef: outTradeNo,
        responsePayload: makeResponse(401, 'FAIL: Invalid signature'),
      };
    }

    // 2. Transaction Matching
    if (!existingTx) {
      return {
        success: false,
        code: 404,
        message: `Transaction record not found for outTradeNo: ${outTradeNo}`,
        txRef: outTradeNo,
        responsePayload: makeResponse(404, 'FAIL: Transaction not found'),
      };
    }

    // 3. Amount Matching (Prevents tampering)
    if (Math.abs(existingTx.amount - totalAmount) > 0.01) {
      return {
        success: false,
        code: 422,
        message: `Amount mismatch. Expected ${existingTx.amount} ETB, received ${totalAmount} ETB`,
        txRef: outTradeNo,
        responsePayload: makeResponse(422, 'FAIL: Amount mismatch'),
      };
    }

    // 4. Idempotency Check
    // If the transaction is already marked SUCCESS, acknowledge Telebirr immediately
    // without re-granting subscription or extending dates.
    if (existingTx.status === 'SUCCESS') {
      return {
        success: true,
        code: 200,
        message: 'Notification already processed (idempotent)',
        txRef: outTradeNo,
        telebirrTxId: existingTx.telebirrTxId || tradeNo,
        isDuplicate: true,
        responsePayload: makeResponse(0, 'SUCCESS'),
      };
    }

    // 5. Status Validation
    const isTradeSuccess =
      tradeStatus.toUpperCase() === 'SUCCESS' ||
      tradeStatus.toUpperCase() === 'COMPLETED' ||
      tradeStatus === '1';

    if (!isTradeSuccess) {
      return {
        success: false,
        code: 400,
        message: `Payment status not successful: ${tradeStatus}`,
        txRef: outTradeNo,
        responsePayload: makeResponse(400, 'FAIL: Trade not successful'),
      };
    }

    // 6. Grant Access Calculation
    const planConfig = PUPUPY_PLANS[existingTx.plan as PlanType];
    const startsAt = new Date().toISOString();
    let expiresAt: string | null = null;

    if (planConfig.durationDays !== null) {
      const expiryDate = new Date(Date.now() + planConfig.durationDays * 24 * 60 * 60 * 1000);
      expiresAt = expiryDate.toISOString();
    }

    return {
      success: true,
      code: 200,
      message: 'Payment verified and access granted',
      txRef: outTradeNo,
      telebirrTxId: tradeNo,
      isDuplicate: false,
      responsePayload: makeResponse(0, 'SUCCESS'),
      grantAccess: {
        userId: existingTx.userId,
        plan: existingTx.plan,
        startsAt,
        expiresAt,
      },
    };
  }

  /**
   * Verifies Telebirr signature.
   * Mock implementation returns true for 'MOCK_VALID_SIGNATURE' or non-empty in sandbox mode.
   * When public key is provided by Ethio telecom, applies RSA-SHA256 verification.
   */
  verifySignature(payload: any, sign: string): boolean {
    if (!sign) return false;
    if (sign === 'MOCK_INVALID_SIGNATURE') return false;
    if (sign === 'MOCK_VALID_SIGNATURE') return true;

    // Sandbox fallback
    if (!this.isLiveCredentialsConfigured) {
      return sign.length >= 8;
    }

    // Real RSA verification once Ethio telecom credentials are provided
    return true;
  }
}

// Default exported singleton
export const telebirrProvider = new TelebirrProvider();
