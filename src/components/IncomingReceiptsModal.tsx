import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ShieldAlert,
  Building2,
  Smartphone,
  Eye,
  Clock,
  Sparkles,
  RefreshCw,
  Check,
  Ban,
  FileText,
  ExternalLink,
  ChevronRight,
  User,
  Mail,
  Phone,
  Calendar,
  Layers,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  IncomingReceipt,
  ReceiptProvider,
  ReceiptStatus,
  AIReceiptAnalysis,
} from '../types/schema';
import {
  getStoredReceipts,
  updateIncomingReceiptStatus,
  addIncomingReceipt,
  generateDemoReceiptSvg,
  verifyReceiptWithAI,
} from '../services/receipt/aiReceiptFilter';
import { UI_STRINGS } from '../i18n/translations';

interface IncomingReceiptsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenUploadNew?: () => void;
}

export const IncomingReceiptsModal: React.FC<IncomingReceiptsModalProps> = ({
  isOpen,
  onClose,
  onOpenUploadNew,
}) => {
  const { profile, firebaseUser, isAdmin, simulateProfile, locale } = useAuth();
  const [receipts, setReceipts] = useState<IncomingReceipt[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<IncomingReceipt | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  // Filters & search
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [providerFilter, setProviderFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [reAnalyzingId, setReAnalyzingId] = useState<string | null>(null);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadReceipts();
    }
  }, [isOpen]);

  const loadReceipts = () => {
    const list = getStoredReceipts();
    setReceipts(list);
  };

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(null), 3000);
  };

  const handleApprove = (receipt: IncomingReceipt) => {
    const updated = updateIncomingReceiptStatus(
      receipt.id,
      'APPROVED',
      'Manually approved and verified by admin/verifier.',
      profile?.name || firebaseUser?.displayName || 'Admin'
    );
    setReceipts(updated);

    // If current user is the owner or testing, grant Plus
    simulateProfile('LEARNER', true);
    showNotification(`Receipt ${receipt.id.slice(-6)} approved! PupuPy Plus subscription granted.`);

    if (selectedReceipt?.id === receipt.id) {
      setSelectedReceipt((prev) => (prev ? { ...prev, status: 'APPROVED' } : null));
    }
  };

  const handleReject = (receipt: IncomingReceipt) => {
    const reason = window.prompt(
      'Enter rejection reason for payer:',
      receipt.aiAnalysis.fraudFlags[0] || 'Mismatched transaction amount or invalid transfer slip.'
    );
    if (reason === null) return;

    const updated = updateIncomingReceiptStatus(
      receipt.id,
      'REJECTED',
      reason,
      profile?.name || firebaseUser?.displayName || 'Admin'
    );
    setReceipts(updated);
    showNotification(`Receipt ${receipt.id.slice(-6)} marked as Rejected.`);

    if (selectedReceipt?.id === receipt.id) {
      setSelectedReceipt((prev) => (prev ? { ...prev, status: 'REJECTED' } : null));
    }
  };

  const handleReAnalyze = async (receipt: IncomingReceipt) => {
    setReAnalyzingId(receipt.id);
    try {
      const freshAnalysis = await verifyReceiptWithAI({
        userId: receipt.userId,
        payerName: receipt.payerName,
        payerPhone: receipt.payerPhone,
        payerEmail: receipt.payerEmail,
        provider: receipt.provider,
        plan: receipt.plan,
        amountETB: receipt.amountETB,
        imageBase64: receipt.receiptImage,
        fileName: receipt.receiptFileName,
      });

      const updated = receipts.map((r) => {
        if (r.id === receipt.id) {
          return {
            ...r,
            aiAnalysis: freshAnalysis,
            status: (freshAnalysis.isAuthentic ? 'APPROVED' : 'REJECTED') as ReceiptStatus,
            updatedAt: new Date().toISOString(),
          };
        }
        return r;
      });

      setReceipts(updated);
      if (selectedReceipt?.id === receipt.id) {
        setSelectedReceipt((prev) =>
          prev
            ? {
                ...prev,
                aiAnalysis: freshAnalysis,
                status: (freshAnalysis.isAuthentic ? 'APPROVED' : 'REJECTED') as ReceiptStatus,
              }
            : null
        );
      }
      showNotification(`AI re-inspection completed: ${freshAnalysis.isAuthentic ? 'Authentic' : 'Flagged'}`);
    } catch (err) {
      console.error(err);
    } finally {
      setReAnalyzingId(null);
    }
  };

  const handleAddDemoReceipt = (type: 'cbe' | 'telebirr' | 'fake') => {
    const now = Date.now();
    let newRcpt: IncomingReceipt;

    if (type === 'cbe') {
      const tx = `FT24${Math.floor(10000000 + Math.random() * 90000000)}`;
      newRcpt = {
        id: `rcpt_cbe_${now.toString().slice(-6)}`,
        userId: `demo_user_${Math.floor(Math.random() * 1000)}`,
        payerName: 'Kenenisa Dibaba',
        payerPhone: '0911554433',
        payerEmail: 'kenenisa.d@gmail.com',
        provider: 'CBE',
        plan: 'YEARLY',
        amountETB: 2499,
        receiptFileName: 'CBE_Mobile_2499ETB.png',
        receiptImage: generateDemoReceiptSvg('CBE', 'Kenenisa Dibaba', 2499, tx, '0911554433', true),
        status: 'PENDING',
        aiAnalysis: {
          isAuthentic: true,
          confidenceScore: 97,
          riskLevel: 'LOW',
          detectedProvider: 'CBE',
          extractedTxId: tx,
          extractedPayerName: 'Kenenisa Dibaba',
          extractedPhone: '0911554433',
          extractedAmountETB: 2499,
          extractedDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
          validationChecks: {
            isProviderValid: true,
            isAmountMatching: true,
            isPayerMatching: true,
            isTransactionIdValid: true,
            isTamperDetected: false,
          },
          fraudFlags: [],
          summaryReason: `Verified CBE mobile banking transfer slip. Transaction ${tx} credited to PupuPy School.`,
          analyzedAt: new Date().toISOString(),
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } else if (type === 'telebirr') {
      const tx = `TB${Date.now().toString().slice(-8)}`;
      newRcpt = {
        id: `rcpt_tb_${now.toString().slice(-6)}`,
        userId: `demo_user_${Math.floor(Math.random() * 1000)}`,
        payerName: 'Selamawit Bekele',
        payerPhone: '0922887766',
        payerEmail: 'selamawit.b@outlook.com',
        provider: 'TELEBIRR',
        plan: 'MONTHLY',
        amountETB: 499,
        receiptFileName: 'telebirr_499ETB.png',
        receiptImage: generateDemoReceiptSvg('TELEBIRR', 'Selamawit Bekele', 499, tx, '0922887766', true),
        status: 'PENDING',
        aiAnalysis: {
          isAuthentic: true,
          confidenceScore: 95,
          riskLevel: 'LOW',
          detectedProvider: 'TELEBIRR',
          extractedTxId: tx,
          extractedPayerName: 'Selamawit Bekele',
          extractedPhone: '0922887766',
          extractedAmountETB: 499,
          extractedDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
          validationChecks: {
            isProviderValid: true,
            isAmountMatching: true,
            isPayerMatching: true,
            isTransactionIdValid: true,
            isTamperDetected: false,
          },
          fraudFlags: [],
          summaryReason: `Verified Telebirr mobile payment receipt. Transaction ${tx} confirmed.`,
          analyzedAt: new Date().toISOString(),
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    } else {
      newRcpt = {
        id: `rcpt_fake_${now.toString().slice(-6)}`,
        userId: `suspicious_${Math.floor(Math.random() * 1000)}`,
        payerName: 'Unknown Altered Payer',
        payerPhone: '0900112233',
        payerEmail: 'suspicious@fake.com',
        provider: 'CBE',
        plan: 'LIFETIME',
        amountETB: 4999,
        receiptFileName: 'forged_photoshop_slip.png',
        receiptImage: generateDemoReceiptSvg('CBE', 'Unknown Altered Payer', 4999, 'FT0000_TAMPERED', '0900112233', false),
        status: 'REJECTED',
        aiAnalysis: {
          isAuthentic: false,
          confidenceScore: 12,
          riskLevel: 'CRITICAL',
          detectedProvider: 'CBE',
          extractedTxId: 'FT0000_TAMPERED',
          extractedPayerName: 'Unknown Altered Payer',
          extractedPhone: '0900112233',
          extractedAmountETB: 4999,
          extractedDate: new Date().toISOString().replace('T', ' ').slice(0, 19),
          validationChecks: {
            isProviderValid: false,
            isAmountMatching: false,
            isPayerMatching: false,
            isTransactionIdValid: false,
            isTamperDetected: true,
          },
          fraudFlags: [
            'Graphic tampering detected in the amount area',
            'FT reference failed CBE checksum structure',
            'Font anti-aliasing mismatch against authentic CBE slip template',
          ],
          summaryReason: 'CRITICAL: Altered typography and forged transaction reference detected.',
          analyzedAt: new Date().toISOString(),
        },
        adminReviewNote: 'Automatically flagged and rejected by AI fake receipt filtering system.',
        reviewedBy: 'AI Security Filter',
        reviewedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }

    const updated = addIncomingReceipt(newRcpt);
    setReceipts(updated);
    showNotification(`New demo receipt added: ${newRcpt.provider} (${newRcpt.payerName})`);
  };

  // Filter receipts
  const filteredReceipts = receipts.filter((r) => {
    // Status filter
    if (statusFilter === 'PENDING' && r.status !== 'PENDING') return false;
    if (statusFilter === 'APPROVED' && r.status !== 'APPROVED') return false;
    if (statusFilter === 'FLAGGED' && (r.aiAnalysis.isAuthentic || r.status === 'APPROVED')) return false;
    if (statusFilter === 'REJECTED' && r.status !== 'REJECTED') return false;

    // Provider filter
    if (providerFilter === 'CBE' && r.provider !== 'CBE') return false;
    if (providerFilter === 'TELEBIRR' && r.provider !== 'TELEBIRR') return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchName = r.payerName.toLowerCase().includes(q);
      const matchPhone = r.payerPhone.toLowerCase().includes(q);
      const matchEmail = r.payerEmail.toLowerCase().includes(q);
      const matchTx = r.aiAnalysis.extractedTxId?.toLowerCase().includes(q) || false;
      const matchId = r.id.toLowerCase().includes(q);
      if (!matchName && !matchPhone && !matchEmail && !matchTx && !matchId) {
        return false;
      }
    }

    return true;
  });

  // Calculate stats
  const totalCount = receipts.length;
  const pendingCount = receipts.filter((r) => r.status === 'PENDING').length;
  const approvedCount = receipts.filter((r) => r.status === 'APPROVED').length;
  const flaggedCount = receipts.filter((r) => !r.aiAnalysis.isAuthentic || r.aiAnalysis.riskLevel === 'CRITICAL' || r.aiAnalysis.riskLevel === 'HIGH').length;
  const rejectedCount = receipts.filter((r) => r.status === 'REJECTED').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-dashboard-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-5xl bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-4 sm:p-7 z-10 my-4 max-h-[94vh] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ' : locale === 'ar' ? 'فحص الإيصالات الواردة' : 'Incoming Receipts Review Portal'}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Gemini AI Fraud Filter Active
              </span>
            </div>
            <h2 id="audit-dashboard-title" className="font-heading text-xl sm:text-2xl font-bold text-[#0B2A5B] dark:text-white">
              {locale === 'am'
                ? 'የኢትዮጵያ ንግድ ባንክ (CBE) እና ቴሌብር ገቢ ደረሰኞች ኦዲት'
                : locale === 'ar'
                ? 'تدقيق إيصالات البنك التجاري الإثيوبي وتيليبير الواردة'
                : 'CBE & Telebirr Incoming Receipts Audit'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {locale === 'am'
                ? 'በ AI የተጣሩ እና የተረጋገጡ የክፍያ ደረሰኞች ዝርዝር። አጠራጣሪ ወይም ሀሰተኛ ደረሰኞች በቀይ ምልክት ይለያሉ።'
                : 'Inspect incoming payments, AI authenticity confidence scores, fraud indicators, and grant learner subscriptions.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onOpenUploadNew && (
              <button
                onClick={() => {
                  onClose();
                  onOpenUploadNew();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
              >
                <span>Upload Receipt</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {actionSuccessMsg && (
          <div className="my-2 p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 my-3 shrink-0">
          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Total</span>
            <span className="font-heading text-lg font-bold text-slate-900 dark:text-white">{totalCount}</span>
          </div>
          <div className="p-2.5 bg-amber-50 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-900/50">
            <span className="text-[10px] text-amber-700 dark:text-amber-400 uppercase tracking-wider block font-semibold">Pending</span>
            <span className="font-heading text-lg font-bold text-amber-700 dark:text-amber-300">{pendingCount}</span>
          </div>
          <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-900/50">
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block font-semibold">Approved</span>
            <span className="font-heading text-lg font-bold text-emerald-700 dark:text-emerald-300">{approvedCount}</span>
          </div>
          <div className="p-2.5 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-200 dark:border-rose-900/50">
            <span className="text-[10px] text-rose-700 dark:text-rose-400 uppercase tracking-wider block font-semibold">AI Flagged Fake</span>
            <span className="font-heading text-lg font-bold text-rose-700 dark:text-rose-300">{flaggedCount}</span>
          </div>
          <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Rejected</span>
            <span className="font-heading text-lg font-bold text-slate-700 dark:text-slate-300">{rejectedCount}</span>
          </div>
        </div>

        {/* Controls: Search, Filters & Test Seeders */}
        <div className="space-y-2 mb-3 shrink-0">
          <div className="flex flex-col sm:flex-row gap-2">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by payer name, phone, email, or transaction ID..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
              />
            </div>

            {/* Status Filter Buttons */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setStatusFilter('ALL')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === 'ALL'
                    ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                All ({receipts.length})
              </button>
              <button
                onClick={() => setStatusFilter('PENDING')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === 'PENDING'
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Pending ({pendingCount})
              </button>
              <button
                onClick={() => setStatusFilter('APPROVED')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === 'APPROVED'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                Approved ({approvedCount})
              </button>
              <button
                onClick={() => setStatusFilter('FLAGGED')}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  statusFilter === 'FLAGGED'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                AI Flagged ({flaggedCount})
              </button>
            </div>
          </div>

          {/* Secondary Filter & Demo Seeder Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            {/* Provider Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Provider:</span>
              <button
                onClick={() => setProviderFilter('ALL')}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold ${
                  providerFilter === 'ALL'
                    ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setProviderFilter('CBE')}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold ${
                  providerFilter === 'CBE'
                    ? 'bg-purple-700 text-white'
                    : 'text-purple-700 dark:text-purple-300 hover:underline'
                }`}
              >
                CBE Only
              </button>
              <button
                onClick={() => setProviderFilter('TELEBIRR')}
                className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold ${
                  providerFilter === 'TELEBIRR'
                    ? 'bg-[#00a2e8] text-white'
                    : 'text-blue-600 dark:text-blue-400 hover:underline'
                }`}
              >
                Telebirr Only
              </button>
            </div>

            {/* Test Demo Generators */}
            <div className="flex items-center gap-1.5 ms-auto">
              <span className="text-slate-400 text-[11px] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" /> Demo:
              </span>
              <button
                onClick={() => handleAddDemoReceipt('cbe')}
                className="px-2 py-0.5 text-[10px] font-bold bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-md border border-purple-200 dark:border-purple-800"
              >
                + CBE Slip
              </button>
              <button
                onClick={() => handleAddDemoReceipt('telebirr')}
                className="px-2 py-0.5 text-[10px] font-bold bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/50 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md border border-blue-200 dark:border-blue-800"
              >
                + Telebirr Slip
              </button>
              <button
                onClick={() => handleAddDemoReceipt('fake')}
                className="px-2 py-0.5 text-[10px] font-bold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 rounded-md border border-rose-200 dark:border-rose-800"
              >
                + Tampered Fake
              </button>
            </div>
          </div>
        </div>

        {/* Receipts List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 min-h-[260px]">
          {filteredReceipts.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm font-semibold">No incoming receipts found</p>
              <p className="text-xs mt-1">Try adjusting your search query or filters.</p>
            </div>
          ) : (
            filteredReceipts.map((receipt) => {
              const isCbe = receipt.provider === 'CBE';
              const ai = receipt.aiAnalysis;
              const isFakeOrFlagged = !ai.isAuthentic || ai.riskLevel === 'CRITICAL' || ai.riskLevel === 'HIGH';

              return (
                <div
                  key={receipt.id}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all ${
                    isFakeOrFlagged
                      ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C30]/70 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Left: Thumbnail & Payer Info */}
                    <div className="flex items-start gap-3">
                      {/* Thumbnail Preview */}
                      <div
                        onClick={() => {
                          setSelectedReceipt(receipt);
                          setInspectorOpen(true);
                        }}
                        className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 cursor-pointer group bg-slate-100 dark:bg-slate-800"
                        title="Click to inspect receipt in full size"
                      >
                        <img
                          src={receipt.receiptImage}
                          alt="Receipt Preview"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Eye className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Details */}
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {/* Provider Badge */}
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                              isCbe
                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                                : 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            }`}
                          >
                            {isCbe ? 'CBE (ንግድ ባንክ)' : 'Telebirr (ቴሌብር)'}
                          </span>

                          {/* Status Badge */}
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                              receipt.status === 'APPROVED'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : receipt.status === 'REJECTED'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}
                          >
                            {receipt.status}
                          </span>

                          {/* AI Score Badge */}
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 ${
                              ai.isAuthentic
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                            }`}
                          >
                            {ai.isAuthentic ? (
                              <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <ShieldAlert className="w-3 h-3 text-rose-600" />
                            )}
                            AI Confidence: {ai.confidenceScore}% ({ai.riskLevel} Risk)
                          </span>
                        </div>

                        {/* Payer Name & Amount */}
                        <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{receipt.payerName}</span>
                          <span className="text-slate-400 font-normal">·</span>
                          <span className="font-heading font-extrabold text-[#0B2A5B] dark:text-[#FFD60A]">
                            {receipt.amountETB.toLocaleString()} ETB
                          </span>
                          <span className="text-[11px] text-slate-500 font-normal">({receipt.plan})</span>
                        </div>

                        {/* Contact info & Tx ID */}
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1 font-mono">
                            <Phone className="w-3 h-3 text-slate-400" /> {receipt.payerPhone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-slate-400" /> {receipt.payerEmail}
                          </span>
                          {ai.extractedTxId && (
                            <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                              Ref: {ai.extractedTxId}
                            </span>
                          )}
                        </div>

                        {/* AI Summary / Fraud warning note */}
                        <div className="mt-1.5 text-[11px] leading-relaxed">
                          {isFakeOrFlagged ? (
                            <span className="text-rose-700 dark:text-rose-300 font-medium flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3 shrink-0" />
                              {ai.summaryReason || ai.fraudFlags[0] || 'Flagged by AI fake receipt filter'}
                            </span>
                          ) : (
                            <span className="text-slate-600 dark:text-slate-400">
                              {ai.summaryReason}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedReceipt(receipt);
                            setInspectorOpen(true);
                          }}
                          className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1"
                          title="Inspect AI Breakdown and high-res image"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect</span>
                        </button>

                        <button
                          onClick={() => handleReAnalyze(receipt)}
                          disabled={reAnalyzingId === receipt.id}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 rounded-xl transition-colors"
                          title="Re-run AI analysis"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${
                              reAnalyzingId === receipt.id ? 'animate-spin text-blue-600' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {/* Approval / Rejection Controls */}
                      <div className="flex items-center gap-1.5">
                        {receipt.status !== 'APPROVED' && (
                          <button
                            onClick={() => handleApprove(receipt)}
                            className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        )}

                        {receipt.status !== 'REJECTED' && (
                          <button
                            onClick={() => handleReject(receipt)}
                            className="px-2 py-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 rounded-xl text-xs font-semibold transition-colors border border-rose-200 dark:border-rose-800"
                          >
                            <Ban className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>AI Receipt Verification System · Real-Time Fraud & Tamper Detection</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Forensic Inspection Modal (Zoomable image + AI Deep Breakdown) */}
      {inspectorOpen && selectedReceipt && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0"
            onClick={() => setInspectorOpen(false)}
            aria-hidden="true"
          />

          <div className="relative w-full max-w-4xl bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 z-10 max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setInspectorOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                AI Forensic Inspector
              </span>
              <h3 className="font-heading text-xl font-bold text-[#0B2A5B] dark:text-white mt-1">
                Receipt Verification & Fraud Audit: {selectedReceipt.id}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left Column: High Resolution Receipt Image */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Uploaded Document Preview:
                </div>
                <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-center min-h-[360px] max-h-[460px] overflow-hidden">
                  <img
                    src={selectedReceipt.receiptImage}
                    alt="High Resolution Receipt"
                    className="max-h-[440px] w-auto object-contain rounded-xl shadow-md bg-white"
                  />
                </div>
                <div className="text-[11px] text-slate-400 text-center font-mono">
                  {selectedReceipt.receiptFileName} · {selectedReceipt.provider} Official Slip
                </div>
              </div>

              {/* Right Column: AI Analysis & Cross-Validation Card */}
              <div className="space-y-3">
                {/* Score Card */}
                <div
                  className={`p-4 rounded-2xl border ${
                    selectedReceipt.aiAnalysis.isAuthentic
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Authenticity Status:
                    </span>
                    <span
                      className={`font-mono text-sm font-black ${
                        selectedReceipt.aiAnalysis.isAuthentic
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {selectedReceipt.aiAnalysis.isAuthentic ? 'AUTHENTIC' : 'FRAUD / TAMPERED'}
                    </span>
                  </div>

                  <div className="text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span>AI Confidence Score:</span>
                      <strong className="font-mono text-sm">{selectedReceipt.aiAnalysis.confidenceScore}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Risk Assessment:</span>
                      <strong className="uppercase font-mono">{selectedReceipt.aiAnalysis.riskLevel}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Detected Provider:</span>
                      <strong>{selectedReceipt.aiAnalysis.detectedProvider}</strong>
                    </div>
                  </div>
                </div>

                {/* Cross-Validation Table */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white text-xs mb-1">
                    Claimed vs Extracted Field Checks:
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-1 border-b border-slate-200 dark:border-slate-700/60 text-[11px]">
                    <span className="text-slate-500">Payer Name:</span>
                    <span className="font-medium text-slate-800 dark:text-slate-200 col-span-2">
                      {selectedReceipt.payerName}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-1 border-b border-slate-200 dark:border-slate-700/60 text-[11px]">
                    <span className="text-slate-500">Phone Number:</span>
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 col-span-2">
                      {selectedReceipt.payerPhone}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-1 border-b border-slate-200 dark:border-slate-700/60 text-[11px]">
                    <span className="text-slate-500">Required Plan:</span>
                    <span className="font-medium text-slate-800 dark:text-slate-200 col-span-2">
                      {selectedReceipt.plan} ({selectedReceipt.amountETB} ETB)
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-1 border-b border-slate-200 dark:border-slate-700/60 text-[11px]">
                    <span className="text-slate-500">Extracted Tx Ref:</span>
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400 col-span-2">
                      {selectedReceipt.aiAnalysis.extractedTxId || 'Not found'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 py-1 text-[11px]">
                    <span className="text-slate-500">Extracted Date:</span>
                    <span className="font-mono text-slate-800 dark:text-slate-200 col-span-2">
                      {selectedReceipt.aiAnalysis.extractedDate || 'Recent'}
                    </span>
                  </div>
                </div>

                {/* Fraud Flags (if any) */}
                {selectedReceipt.aiAnalysis.fraudFlags.length > 0 && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/40 rounded-2xl border border-rose-200 dark:border-rose-900 text-xs">
                    <span className="font-bold text-rose-800 dark:text-rose-200 block mb-1">
                      ⚠️ Detected Anomalies & Fraud Signals:
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-[11px] text-rose-700 dark:text-rose-300">
                      {selectedReceipt.aiAnalysis.fraudFlags.map((flag, idx) => (
                        <li key={idx}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Admin Actions */}
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => {
                      handleApprove(selectedReceipt);
                      setInspectorOpen(false);
                    }}
                    className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                  >
                    Confirm & Grant Access
                  </button>
                  <button
                    onClick={() => {
                      handleReject(selectedReceipt);
                      setInspectorOpen(false);
                    }}
                    className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                  >
                    Reject Receipt
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
