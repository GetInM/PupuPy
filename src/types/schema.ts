// PupuPy TypeScript Data Models & Contract Types
// Codified for Milestone 1: Curriculum, Progress, User, and Monetization

export type Role = 'LEARNER' | 'ADMIN';
export type ProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
export type ExerciseLanguage = 'HTML_CSS' | 'JAVASCRIPT' | 'PYTHON';
export type QuestionType = 'SINGLE_CHOICE' | 'MULTI_CHOICE' | 'CODE_OUTPUT';
export type PlanType = 'MONTHLY' | 'YEARLY' | 'LIFETIME';
export type SubscriptionStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED';
export type TransactionStatus = 'PENDING' | 'SUCCESS' | 'FAILED';
export type Locale = 'en' | 'am' | 'ar';

export const FREE_LEVEL_LIMIT = 1; // Every track's Level 1 (Beginner) is free tier

export interface User {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
  role: Role;
  xp: number;
  streakCount: number;
  lastActivityDate?: string | null; // ISO string
  preferredLocale: Locale;
  createdAt: string;
  updatedAt: string;
}

export interface Track {
  id: string;
  slug: 'html' | 'css3' | 'javascript' | 'python' | 'digital-marketing' | string;
  title: string;
  titleAm?: string;
  titleAr?: string;
  description: string;
  order: number; // 1: HTML, 2: CSS3, 3: JS, 4: Python, 5: Digital Marketing
  isPublished: boolean;
  levelsCount?: number;
}

export interface Level {
  id: string;
  trackId: string;
  slug: string; // beginner, intermediate, advanced, master-class
  title: string;
  titleAm?: string;
  titleAr?: string;
  description: string;
  orderInTrack: number; // 1..4 within Track
  globalOrder: number; // 1..20 across full progressive path
  isLocked?: boolean; // computed from orderInTrack > FREE_LEVEL_LIMIT && !hasActiveSubscription
  chapters?: Chapter[];
}

export interface Chapter {
  id: string;
  levelId: string;
  slug: string;
  title: string;
  titleAm?: string;
  titleAr?: string;
  summary: string;
  order: number;
  lessons?: LessonSummary[];
}

export interface LessonSummary {
  id: string;
  chapterId: string;
  slug: string;
  title: string;
  titleAm?: string;
  titleAr?: string;
  summary: string;
  summaryAm?: string;
  summaryAr?: string;
  order: number;
  estimatedMinutes: number;
  xpReward: number;
  isPublished: boolean;
  isLocked?: boolean;
}

export interface LessonDetail extends LessonSummary {
  mdxContent?: string; // Present only if user has access
  exercises?: Exercise[];
  quiz?: Quiz;
}

export interface LessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  status: ProgressStatus;
  completedAt?: string | null;
  lastVisitedAt: string;
}

export interface Quiz {
  id: string;
  chapterId?: string | null;
  levelId?: string | null;
  title: string;
  passMarkPercent: number; // default 70
  xpReward: number;
  questions?: Question[];
}

export interface Question {
  id: string;
  quizId: string;
  prompt: string;
  promptAm?: string;
  type: QuestionType;
  options: string[];
  correctAnswer: number | number[] | string;
  explanation: string;
  order: number;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  scorePercent: number;
  passed: boolean;
  answers: Record<string, any>;
  createdAt: string;
}

export interface Exercise {
  id: string;
  lessonId: string;
  language: ExerciseLanguage;
  title: string;
  instructions: string;
  starterCode: string;
  solutionCode?: string; // Hidden on client for locked/student test runs
  hint?: string;
  tests: {
    description: string;
    testCase: string;
  }[];
  xpReward: number;
}

export interface ExerciseSubmission {
  id: string;
  userId: string;
  exerciseId: string;
  code: string;
  passed: boolean;
  feedback?: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  slug: string;
  title: string;
  description: string;
  criteriaType: string;
  criteriaValue: number;
  iconKey: string;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  awardedAt: string;
  badge?: Badge;
}

export interface Comment {
  id: string;
  lessonId: string;
  userId: string;
  userName?: string;
  userImage?: string;
  parentId?: string | null;
  body: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  replies?: Comment[];
}

export interface Subscription {
  id: string;
  userId: string;
  plan: PlanType;
  status: SubscriptionStatus;
  startsAt: string;
  expiresAt?: string | null;
  grantedByAdminId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  txRef: string; // Unique outTradeNo / merchant reference
  telebirrTxId?: string | null; // Telebirr payment transaction ID
  provider: 'TELEBIRR' | 'CBE';
  plan: PlanType;
  amount: number;
  currency: 'ETB'; // Settled strictly in ETB
  status: TransactionStatus;
  rawPayload?: any;
  verifiedAt?: string | null;
  createdAt: string;
}

export type ReceiptProvider = 'CBE' | 'TELEBIRR';
export type ReceiptStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface AIReceiptAnalysis {
  isAuthentic: boolean;
  confidenceScore: number; // 0 to 100
  riskLevel: RiskLevel;
  detectedProvider: ReceiptProvider | 'UNKNOWN';
  extractedTxId?: string;
  extractedPayerName?: string;
  extractedPhone?: string;
  extractedAmountETB?: number;
  extractedDate?: string;
  validationChecks: {
    isProviderValid: boolean;
    isAmountMatching: boolean;
    isPayerMatching: boolean;
    isTransactionIdValid: boolean;
    isTamperDetected: boolean;
  };
  fraudFlags: string[];
  summaryReason: string;
  analyzedAt: string;
}

export interface IncomingReceipt {
  id: string;
  userId: string;
  payerName: string;
  payerPhone: string;
  payerEmail: string;
  provider: ReceiptProvider;
  plan: PlanType;
  amountETB: number;
  receiptImage: string; // base64 / data URL preview
  receiptFileName: string;
  status: ReceiptStatus;
  aiAnalysis: AIReceiptAnalysis;
  adminReviewNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}


/**
 * Access Enforcement Helper
 */
export function isLevelUnlocked(orderInTrack: number, subscription?: Subscription | null): boolean {
  if (orderInTrack <= FREE_LEVEL_LIMIT) return true;
  if (!subscription) return false;
  if (subscription.status !== 'ACTIVE') return false;
  if (subscription.plan === 'LIFETIME') return true;
  if (!subscription.expiresAt) return true;
  return new Date(subscription.expiresAt).getTime() > Date.now();
}
