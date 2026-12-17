// PupuPy Swappable Payment Provider Contract
// Telebirr (Ethio telecom) is the exclusive payment method for PupuPy Plus.

export type PlanType = 'MONTHLY' | 'YEARLY' | 'LIFETIME';
export type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export interface PlanPricing {
  plan: PlanType;
  title: string;
  durationDays: number | null; // null for LIFETIME
  amountETB: number; // Official settlement currency
  approximateUSD: number; // Optional reference display only
}

export const PUPUPY_PLANS: Record<PlanType, PlanPricing> = {
  MONTHLY: {
    plan: 'MONTHLY',
    title: '1 Month Pass',
    durationDays: 30,
    amountETB: 499,
    approximateUSD: 4.5,
  },
  YEARLY: {
    plan: 'YEARLY',
    title: '1 Year Pass',
    durationDays: 365,
    amountETB: 2499,
    approximateUSD: 22.0,
  },
  LIFETIME: {
    plan: 'LIFETIME',
    title: 'Lifetime Pass',
    durationDays: null,
    amountETB: 4999,
    approximateUSD: 45.0,
  },
};

export interface CreatePaymentInput {
  userId: string;
  userEmail: string;
  plan: PlanType;
  amount: number; // in ETB
  returnUrl?: string;
}

export interface CreatePaymentResult {
  txRef: string; // Unique outTradeNo / merchant reference
  checkoutUrl: string; // Telebirr H5 web checkout URL
  provider: 'TELEBIRR';
  amount: number;
  currency: 'ETB';
  plan: PlanType;
}

export interface PaymentVerificationResult {
  txRef: string;
  telebirrTxId?: string | null;
  status: TransactionStatus;
  amount: number;
  currency: 'ETB';
  plan: PlanType;
  message?: string;
}

export interface WebhookNotificationPayload {
  outTradeNo: string; // tx_ref
  tradeNo?: string; // Telebirr transaction ID
  totalAmount: number; // in ETB
  tradeStatus: string; // 'SUCCESS' | 'COMPLETED'
  sign: string;
  timestamp?: string | number;
  raw?: any;
}

export interface ExistingTransactionRecord {
  txRef: string;
  userId: string;
  plan: PlanType;
  amount: number;
  currency: string;
  status: TransactionStatus;
  telebirrTxId?: string | null;
}

export interface WebhookResult {
  success: boolean;
  code: number;
  message: string;
  txRef?: string;
  telebirrTxId?: string;
  // Exact JSON response expected by Telebirr notification gateway
  responsePayload: {
    code: number;
    message: string;
  };
  // Access grant instructions (only if status transitioned to SUCCESS for the first time)
  grantAccess?: {
    userId: string;
    plan: PlanType;
    startsAt: string;
    expiresAt: string | null; // null for LIFETIME
  };
  isDuplicate?: boolean; // Idempotency flag
}

export interface PaymentProvider {
  readonly name: 'TELEBIRR';
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  verifyPayment(txRef: string): Promise<PaymentVerificationResult>;
  handleWebhook(
    payload: any,
    existingTx?: ExistingTransactionRecord | null
  ): Promise<WebhookResult>;
}
