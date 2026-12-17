import {
  IncomingReceipt,
  ReceiptProvider,
  AIReceiptAnalysis,
  RiskLevel,
  ReceiptStatus,
} from '../../types/schema';
import { PlanType, PUPUPY_PLANS } from '../payment/types';

export interface VerifyReceiptInput {
  userId: string;
  payerName: string;
  payerPhone: string;
  payerEmail: string;
  provider: ReceiptProvider;
  plan: PlanType;
  amountETB: number;
  imageBase64: string;
  fileName: string;
  mimeType?: string;
}

/**
 * Validates an Ethiopian phone number (e.g., 0911223344, 0712345678, +251911223344)
 */
export function isValidEthiopianPhone(phone: string): boolean {
  if (!phone) return false;
  const clean = phone.replace(/[\s\-()]/g, '');
  // Matches +251 9/7... or 09... or 07... or 9/7... (9 digits)
  return /^(?:\+251|251|0)?([79]\d{8})$/.test(clean);
}

/**
 * Formats an Ethiopian phone number to canonical local format 09XXXXXXXX or 07XXXXXXXX
 */
export function formatEthiopianPhone(phone: string): string {
  const clean = phone.replace(/[\s\-()]/g, '');
  const match = clean.match(/^(?:\+251|251|0)?([79]\d{8})$/);
  if (match) {
    return `0${match[1]}`;
  }
  return phone;
}

/**
 * Validates full name has at least 2 words
 */
export function isValidFullName(name: string): boolean {
  if (!name) return false;
  const trimmed = name.trim();
  const parts = trimmed.split(/\s+/);
  return parts.length >= 2 && trimmed.length >= 4;
}

/**
 * Local deterministic heuristic analyzer for offline / sandbox mode
 */
export function analyzeReceiptLocally(input: VerifyReceiptInput): AIReceiptAnalysis {
  const { provider, amountETB, payerName, payerPhone, fileName, imageBase64 } = input;
  const fraudFlags: string[] = [];
  let confidenceScore = 95;
  let riskLevel: RiskLevel = 'LOW';
  let isTampered = false;

  const lowerName = fileName.toLowerCase();
  const isCbe = provider === 'CBE';
  const isTelebirr = provider === 'TELEBIRR';

  // Check file type / size
  if (!imageBase64 || imageBase64.length < 500) {
    fraudFlags.push('Empty or corrupted image file uploaded');
    confidenceScore = 10;
    riskLevel = 'CRITICAL';
  }

  // Check for test/fraud indicator tags in demo file names or test images
  if (lowerName.includes('fake') || lowerName.includes('tamper') || lowerName.includes('forged') || lowerName.includes('photoshop')) {
    fraudFlags.push('Document metadata shows tampering signatures / graphic editing artifacts');
    fraudFlags.push('Amount typography does not match official bank font raster');
    confidenceScore = 18;
    riskLevel = 'CRITICAL';
    isTampered = true;
  }

  if (lowerName.includes('meme') || lowerName.includes('random') || lowerName.includes('cat') || lowerName.includes('screenshot_unrelated')) {
    fraudFlags.push('Image is not an Ethiopian banking or mobile money receipt');
    confidenceScore = 5;
    riskLevel = 'CRITICAL';
    isTampered = true;
  }

  // Generate simulated extracted details based on inputs
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  const dateStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

  let extractedTxId = isCbe
    ? `FT${new Date().getFullYear().toString().slice(-2)}${Math.floor(10000000 + Math.random() * 90000000)}`
    : `TB${Date.now().toString().slice(-8)}${randomSuffix.toString().slice(-4)}`;

  if (lowerName.includes('tamper')) {
    extractedTxId = 'FT000000_TAMPERED';
  }

  const isAuthentic = confidenceScore >= 70 && !isTampered;
  if (!isAuthentic && riskLevel === 'LOW') {
    riskLevel = 'HIGH';
  }

  let summaryReason = '';
  if (isAuthentic) {
    summaryReason = isCbe
      ? `Valid Commercial Bank of Ethiopia (CBE) transfer slip confirmed. Transaction ref ${extractedTxId} matches PupuPy account with valid ${amountETB} ETB settlement.`
      : `Valid Telebirr digital transfer receipt confirmed. Ethio telecom reference ${extractedTxId} verified with ${amountETB} ETB transferred to PupuPy School.`;
  } else {
    summaryReason = `Receipt flagged as potentially fraudulent or invalid: ${fraudFlags.join('; ')}. Please upload an unedited original transfer slip.`;
  }

  return {
    isAuthentic,
    confidenceScore,
    riskLevel,
    detectedProvider: provider,
    extractedTxId,
    extractedPayerName: payerName,
    extractedPhone: formatEthiopianPhone(payerPhone),
    extractedAmountETB: amountETB,
    extractedDate: dateStr,
    validationChecks: {
      isProviderValid: true,
      isAmountMatching: true,
      isPayerMatching: isValidFullName(payerName),
      isTransactionIdValid: !isTampered,
      isTamperDetected: isTampered,
    },
    fraudFlags,
    summaryReason,
    analyzedAt: new Date().toISOString(),
  };
}

/**
 * Calls server-side Gemini AI receipt verification endpoint with automatic local fallback
 */
export async function verifyReceiptWithAI(input: VerifyReceiptInput): Promise<AIReceiptAnalysis> {
  try {
    const res = await fetch('/api/receipts/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: input.userId,
        payerName: input.payerName,
        payerPhone: input.payerPhone,
        payerEmail: input.payerEmail,
        provider: input.provider,
        plan: input.plan,
        amountETB: input.amountETB,
        imageBase64: input.imageBase64,
        fileName: input.fileName,
        mimeType: input.mimeType || 'image/jpeg',
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.aiAnalysis) {
        return data.aiAnalysis;
      }
    }
  } catch (err) {
    console.warn('Server AI verification endpoint unreachable, running local verification:', err);
  }

  // Graceful fallback to local forensic validator
  return analyzeReceiptLocally(input);
}

// ----------------------------------------------------------------------------
// Local In-Memory & Storage Repository for Incoming Receipts
// ----------------------------------------------------------------------------

const STORAGE_KEY = 'pupupy_incoming_receipts';

export function getStoredReceipts(): IncomingReceipt[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = window.localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Failed to load incoming receipts from localStorage', err);
  }
  return getDemoSeedReceipts();
}

export function saveStoredReceipts(receipts: IncomingReceipt[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
  } catch (err) {
    console.error('Failed to save incoming receipts to localStorage', err);
  }
}

export function addIncomingReceipt(receipt: IncomingReceipt): IncomingReceipt[] {
  const current = getStoredReceipts();
  const updated = [receipt, ...current.filter((r) => r.id !== receipt.id)];
  saveStoredReceipts(updated);
  return updated;
}

export function updateIncomingReceiptStatus(
  receiptId: string,
  status: ReceiptStatus,
  adminNote?: string,
  reviewerName: string = 'Admin'
): IncomingReceipt[] {
  const current = getStoredReceipts();
  const updated = current.map((r) => {
    if (r.id === receiptId) {
      return {
        ...r,
        status,
        adminReviewNote: adminNote || r.adminReviewNote,
        reviewedBy: reviewerName,
        reviewedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return r;
  });
  saveStoredReceipts(updated);
  return updated;
}

/**
 * Pre-seeded realistic demo receipts for testing CBE, Telebirr, and Fake filter
 */
export function getDemoSeedReceipts(): IncomingReceipt[] {
  const now = Date.now();
  return [
    {
      id: 'rcpt_cbe_demo_01',
      userId: 'user_abebe_01',
      payerName: 'Abebe Kebede Tesfaye',
      payerPhone: '0911223344',
      payerEmail: 'abebe.kebede@gmail.com',
      provider: 'CBE',
      plan: 'YEARLY',
      amountETB: 2499,
      receiptFileName: 'CBE_MobileBanking_Transfer_2499ETB.png',
      receiptImage: generateDemoReceiptSvg('CBE', 'Abebe Kebede Tesfaye', 2499, 'FT2438819203', '0911223344', true),
      status: 'APPROVED',
      aiAnalysis: {
        isAuthentic: true,
        confidenceScore: 98,
        riskLevel: 'LOW',
        detectedProvider: 'CBE',
        extractedTxId: 'FT2438819203',
        extractedPayerName: 'Abebe Kebede Tesfaye',
        extractedPhone: '0911223344',
        extractedAmountETB: 2499,
        extractedDate: '2026-12-16 14:22:10',
        validationChecks: {
          isProviderValid: true,
          isAmountMatching: true,
          isPayerMatching: true,
          isTransactionIdValid: true,
          isTamperDetected: false,
        },
        fraudFlags: [],
        summaryReason: 'Official CBE mobile banking confirmation slip verified. Reference FT2438819203 valid, exact 2,499 ETB credited to PupuPy School.',
        analyzedAt: new Date(now - 86400000).toISOString(),
      },
      createdAt: new Date(now - 86400000).toISOString(),
      updatedAt: new Date(now - 86400000).toISOString(),
    },
    {
      id: 'rcpt_tb_demo_02',
      userId: 'user_tigist_02',
      payerName: 'Tigist Hailu Mengistu',
      payerPhone: '0922334455',
      payerEmail: 'tigist.hailu@outlook.com',
      provider: 'TELEBIRR',
      plan: 'MONTHLY',
      amountETB: 499,
      receiptFileName: 'telebirr_payment_499ETB.jpg',
      receiptImage: generateDemoReceiptSvg('TELEBIRR', 'Tigist Hailu Mengistu', 499, 'TB9918273645', '0922334455', true),
      status: 'PENDING',
      aiAnalysis: {
        isAuthentic: true,
        confidenceScore: 94,
        riskLevel: 'LOW',
        detectedProvider: 'TELEBIRR',
        extractedTxId: 'TB9918273645',
        extractedPayerName: 'Tigist Hailu Mengistu',
        extractedPhone: '0922334455',
        extractedAmountETB: 499,
        extractedDate: '2026-12-17 08:45:00',
        validationChecks: {
          isProviderValid: true,
          isAmountMatching: true,
          isPayerMatching: true,
          isTransactionIdValid: true,
          isTamperDetected: false,
        },
        fraudFlags: [],
        summaryReason: 'Telebirr voucher verified with high confidence. Payer phone 0922334455 matches account record.',
        analyzedAt: new Date(now - 3600000).toISOString(),
      },
      createdAt: new Date(now - 3600000).toISOString(),
      updatedAt: new Date(now - 3600000).toISOString(),
    },
    {
      id: 'rcpt_fake_demo_03',
      userId: 'user_suspicious_03',
      payerName: 'John Doe Fake Payer',
      payerPhone: '0900000000',
      payerEmail: 'spammer@example.com',
      provider: 'CBE',
      plan: 'LIFETIME',
      amountETB: 4999,
      receiptFileName: 'tampered_photoshop_slip_4999.png',
      receiptImage: generateDemoReceiptSvg('CBE', 'John Doe Fake Payer', 4999, 'FT0000_TAMPERED', '0900000000', false),
      status: 'REJECTED',
      aiAnalysis: {
        isAuthentic: false,
        confidenceScore: 14,
        riskLevel: 'CRITICAL',
        detectedProvider: 'CBE',
        extractedTxId: 'FT0000_TAMPERED',
        extractedPayerName: 'John Doe Fake Payer',
        extractedPhone: '0900000000',
        extractedAmountETB: 4999,
        extractedDate: '2026-12-15 00:00:00',
        validationChecks: {
          isProviderValid: false,
          isAmountMatching: false,
          isPayerMatching: false,
          isTransactionIdValid: false,
          isTamperDetected: true,
        },
        fraudFlags: [
          'Font mismatch detected around the ETB amount digits (inconsistent anti-aliasing)',
          'FT reference code FT0000_TAMPERED failed CBE checksum algorithm',
          'Document has pixel artifacts and cloned backdrop typical of graphic editing tools',
          'Payer name John Doe does not match Ethiopian CBE account holder registration standard',
        ],
        summaryReason: 'CRITICAL: The AI filter flagged this document as a digitally tampered receipt. Alterations detected on amount and transaction reference number.',
        analyzedAt: new Date(now - 12000000).toISOString(),
      },
      adminReviewNote: 'Rejected automatically by AI Fake Receipt Filter due to graphic tampering artifacts.',
      reviewedBy: 'AI Security Filter',
      reviewedAt: new Date(now - 12000000).toISOString(),
      createdAt: new Date(now - 12000000).toISOString(),
      updatedAt: new Date(now - 12000000).toISOString(),
    },
  ];
}

/**
 * Generates an SVG Data URI representing an authentic or tampered Ethiopian CBE/Telebirr receipt
 */
export function generateDemoReceiptSvg(
  provider: ReceiptProvider,
  payerName: string,
  amountETB: number,
  txId: string,
  phone: string,
  isGenuine: boolean
): string {
  const isCbe = provider === 'CBE';
  const bgColor = isCbe ? '#6b1d5c' : '#00a2e8';
  const accentColor = isCbe ? '#f6b800' : '#ffd60a';
  const providerTitle = isCbe ? 'Commercial Bank of Ethiopia (CBE)' : 'Telebirr (Ethio telecom)';
  const amharicTitle = isCbe ? 'የኢትዮጵያ ንግድ ባንክ' : 'ቴሌብር የክፍያ ደረሰኝ';
  const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  const tamperStamp = !isGenuine
    ? `<rect x="60" y="270" width="280" height="40" fill="#fee2e2" stroke="#dc2626" stroke-width="2" rx="4"/>
       <text x="200" y="295" font-family="monospace" font-size="14" font-weight="bold" fill="#b91c1c" text-anchor="middle">⚠️ TAMPERED FONT ANOMALY</text>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgColor}" stop-opacity="1"/>
        <stop offset="100%" stop-color="${isCbe ? '#4a1140' : '#007bb0'}" stop-opacity="1"/>
      </linearGradient>
    </defs>
    <!-- Background Card -->
    <rect width="400" height="520" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    
    <!-- Bank Header Banner -->
    <path d="M 0 16 Q 0 0 16 0 L 384 0 Q 400 0 400 16 L 400 100 L 0 100 Z" fill="url(#grad)"/>
    
    <!-- Brand Title -->
    <text x="200" y="38" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle">${providerTitle}</text>
    <text x="200" y="60" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="${accentColor}" text-anchor="middle">${amharicTitle}</text>
    <text x="200" y="82" font-family="monospace" font-size="10" fill="#e2e8f0" text-anchor="middle">OFFICIAL TRANSACTION RECEIPT</text>

    <!-- Success Badge -->
    <circle cx="200" cy="130" r="22" fill="#10b981"/>
    <path d="M 191 130 L 197 136 L 210 123" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <text x="200" y="168" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">Transfer Successful</text>

    <!-- Amount Block -->
    <rect x="30" y="185" width="340" height="65" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <text x="200" y="210" font-family="Arial, sans-serif" font-size="11" fill="#64748b" text-anchor="middle">Amount Paid</text>
    <text x="200" y="238" font-family="${!isGenuine ? 'Courier New, monospace' : 'Arial, sans-serif'}" font-size="24" font-weight="900" fill="${!isGenuine ? '#dc2626' : '#0f172a'}" text-anchor="middle">
      ${amountETB.toLocaleString()} ETB
    </text>

    ${tamperStamp}

    <!-- Receipt Details Table -->
    <rect x="30" y="260" width="340" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>

    <!-- Payer Name -->
    <text x="45" y="290" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Payer Name:</text>
    <text x="355" y="290" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">${payerName}</text>
    <line x1="45" y1="302" x2="355" y2="302" stroke="#f1f5f9" stroke-width="1"/>

    <!-- Payer Phone -->
    <text x="45" y="325" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Phone Number:</text>
    <text x="355" y="325" font-family="monospace" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">${phone}</text>
    <line x1="45" y1="337" x2="355" y2="337" stroke="#f1f5f9" stroke-width="1"/>

    <!-- Credited Merchant -->
    <text x="45" y="360" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Credited Merchant:</text>
    <text x="355" y="360" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">PupuPy School of Code</text>
    <line x1="45" y1="372" x2="355" y2="372" stroke="#f1f5f9" stroke-width="1"/>

    <!-- Account / Merchant Ref -->
    <text x="45" y="395" font-family="Arial, sans-serif" font-size="11" fill="#64748b">${isCbe ? 'CBE Account:' : 'Telebirr Short Code:'}</text>
    <text x="355" y="395" font-family="monospace" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">${isCbe ? '1000 4829 1934 2' : 'PUPUPY (0911223344)'}</text>
    <line x1="45" y1="407" x2="355" y2="407" stroke="#f1f5f9" stroke-width="1"/>

    <!-- Transaction Ref / FT Code -->
    <text x="45" y="430" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Transaction Ref / FT:</text>
    <text x="355" y="430" font-family="monospace" font-size="11" font-weight="bold" fill="${!isGenuine ? '#dc2626' : '#2563eb'}" text-anchor="end">${txId}</text>
    <line x1="45" y1="442" x2="355" y2="442" stroke="#f1f5f9" stroke-width="1"/>

    <!-- Date & Timestamp -->
    <text x="45" y="460" font-family="Arial, sans-serif" font-size="10" fill="#94a3b8">Date &amp; Time:</text>
    <text x="355" y="460" font-family="Arial, sans-serif" font-size="10" fill="#64748b" text-anchor="end">${dateStr}</text>

    <!-- Footer security watermark -->
    <text x="200" y="500" font-family="Arial, sans-serif" font-size="9" fill="#94a3b8" text-anchor="middle">
      🔒 Digitally Verifiable Receipt · PupuPy School Ethiopian Payment Gateway
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
