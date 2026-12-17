import React, { useState, useEffect } from 'react';
import {
  X,
  Upload,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Building2,
  Smartphone,
  Copy,
  Check,
  Loader2,
  FileText,
  RefreshCw,
  Sparkles,
  Eye,
  Info,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { usePreferences } from '../contexts/PreferencesContext';
import { PUPUPY_PLANS, PlanType } from '../services/payment/types';
import {
  ReceiptProvider,
  IncomingReceipt,
  AIReceiptAnalysis,
} from '../types/schema';
import {
  isValidEthiopianPhone,
  isValidFullName,
  formatEthiopianPhone,
  verifyReceiptWithAI,
  addIncomingReceipt,
  generateDemoReceiptSvg,
} from '../services/receipt/aiReceiptFilter';
import { UI_STRINGS } from '../i18n/translations';

interface ReceiptUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PlanType;
  onReceiptSubmitted?: (receipt: IncomingReceipt) => void;
  onOpenIncomingAudit?: () => void;
}

export const ReceiptUploadModal: React.FC<ReceiptUploadModalProps> = ({
  isOpen,
  onClose,
  plan,
  onReceiptSubmitted,
  onOpenIncomingAudit,
}) => {
  const { firebaseUser, profile, simulateProfile, locale } = useAuth();
  const { pricingCurrency } = usePreferences();
  const planInfo = PUPUPY_PLANS[plan];
  const t = UI_STRINGS[locale];

  const [provider, setProvider] = useState<ReceiptProvider>('CBE');
  const [payerName, setPayerName] = useState(
    profile?.name || firebaseUser?.displayName || ''
  );
  const [payerPhone, setPayerPhone] = useState('0911223344');
  const [payerEmail, setPayerEmail] = useState(
    profile?.email || firebaseUser?.email || ''
  );

  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [receiptFileName, setReceiptFileName] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Verification states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIReceiptAnalysis | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<IncomingReceipt | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (profile?.name && !payerName) setPayerName(profile.name);
      if (firebaseUser?.email && !payerEmail) setPayerEmail(firebaseUser.email);
    }
  }, [isOpen, profile, firebaseUser]);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorBanner(null);
    setAnalysisResult(null);
    setReceiptFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      setReceiptImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const loadSampleReceipt = (type: 'cbe' | 'telebirr' | 'fake') => {
    setErrorBanner(null);
    setAnalysisResult(null);

    if (type === 'cbe') {
      setProvider('CBE');
      setPayerName(payerName || 'Abebe Kebede Tesfaye');
      setPayerPhone('0911223344');
      setReceiptFileName('CBE_MobileBanking_Official_Slip.png');
      setReceiptImage(
        generateDemoReceiptSvg(
          'CBE',
          payerName || 'Abebe Kebede Tesfaye',
          planInfo.amountETB,
          `FT24${Math.floor(10000000 + Math.random() * 90000000)}`,
          '0911223344',
          true
        )
      );
    } else if (type === 'telebirr') {
      setProvider('TELEBIRR');
      setPayerName(payerName || 'Tigist Hailu Mengistu');
      setPayerPhone('0922334455');
      setReceiptFileName('Telebirr_Payment_Voucher.png');
      setReceiptImage(
        generateDemoReceiptSvg(
          'TELEBIRR',
          payerName || 'Tigist Hailu Mengistu',
          planInfo.amountETB,
          `TB${Date.now().toString().slice(-8)}`,
          '0922334455',
          true
        )
      );
    } else {
      setProvider('CBE');
      setPayerName('John Doe Tampered Payer');
      setPayerPhone('0900000000');
      setReceiptFileName('tampered_photoshop_slip_invalid.png');
      setReceiptImage(
        generateDemoReceiptSvg(
          'CBE',
          'John Doe Tampered Payer',
          planInfo.amountETB,
          'FT000000_TAMPERED',
          '0900000000',
          false
        )
      );
    }
  };

  const handleSubmitAndVerify = async () => {
    setErrorBanner(null);

    if (!isValidFullName(payerName)) {
      setErrorBanner(
        locale === 'am'
          ? 'እባክዎ የከፋይ ሙሉ ስም (ቢያንስ ሁለት ቃላት) ያስገቡ'
          : locale === 'ar'
          ? 'يرجى إدخال اسم الدافع الكامل (كلمتين على الأقل)'
          : 'Please enter payer full name (at least 2 words, e.g. Abebe Kebede)'
      );
      return;
    }

    if (!isValidEthiopianPhone(payerPhone)) {
      setErrorBanner(
        locale === 'am'
          ? 'እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (ለምሳሌ 0911223344 ወይም 0712345678)'
          : locale === 'ar'
          ? 'يرجى إدخال رقم هاتف إثيوبي صالح (مثل 0911223344 أو 0712345678)'
          : 'Please enter a valid Ethiopian phone number (e.g. 0911223344 or 0712345678)'
      );
      return;
    }

    if (!payerEmail || !payerEmail.includes('@')) {
      setErrorBanner(
        locale === 'am'
          ? 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ'
          : locale === 'ar'
          ? 'يرجى إدخال عنوان بريد إلكتروني صالح'
          : 'Please enter a valid email address'
      );
      return;
    }

    if (!receiptImage) {
      setErrorBanner(
        locale === 'am'
          ? 'እባክዎ የኢትዮጵያ ንግድ ባንክ ወይም ቴሌብር የክፍያ ደረሰኝ ፎቶ ወይም ስክሪንሾት ያስገቡ'
          : locale === 'ar'
          ? 'يرجى تحميل صورة أو لقطة شاشة لإيصال البنك التجاري الإثيوبي أو تيليبير'
          : 'Please upload your CBE or Telebirr transfer receipt image or screenshot'
      );
      return;
    }

    setIsAnalyzing(true);

    try {
      // 1. Run AI Fake Receipt Filter
      const analysis = await verifyReceiptWithAI({
        userId: firebaseUser?.uid || 'learner_guest',
        payerName: payerName.trim(),
        payerPhone: formatEthiopianPhone(payerPhone),
        payerEmail: payerEmail.trim(),
        provider,
        plan,
        amountETB: planInfo.amountETB,
        imageBase64: receiptImage,
        fileName: receiptFileName || 'receipt.png',
      });

      setAnalysisResult(analysis);

      // 2. Build incoming receipt record
      const newReceipt: IncomingReceipt = {
        id: `rcpt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        userId: firebaseUser?.uid || 'learner_guest',
        payerName: payerName.trim(),
        payerPhone: formatEthiopianPhone(payerPhone),
        payerEmail: payerEmail.trim(),
        provider,
        plan,
        amountETB: planInfo.amountETB,
        receiptImage,
        receiptFileName: receiptFileName || 'receipt.png',
        status: analysis.isAuthentic ? 'APPROVED' : 'REJECTED',
        aiAnalysis: analysis,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // 3. Save to incoming receipts repository
      addIncomingReceipt(newReceipt);
      setSubmittedReceipt(newReceipt);

      if (onReceiptSubmitted) {
        onReceiptSubmitted(newReceipt);
      }

      // If approved, unlock PupuPy Plus immediately
      if (analysis.isAuthentic) {
        simulateProfile('LEARNER', true);
      }
    } catch (err: any) {
      console.error('Receipt verification failed:', err);
      setErrorBanner(err?.message || 'Verification service error. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-xl bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-7 z-10 my-8 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
              {locale === 'am' ? 'ኦፊሴላዊ የክፍያ ማረጋገጫ' : locale === 'ar' ? 'إثبات دفع رسمي' : 'Official Payment Proof'}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold ms-auto pe-8">
              <ShieldCheck className="w-3.5 h-3.5" />
              {locale === 'am' ? 'በ AI የተጠበቀ' : locale === 'ar' ? 'محمي بالذكاء الاصطناعي' : 'AI Protected'}
            </span>
          </div>

          <h2 id="receipt-modal-title" className="font-heading text-xl font-bold text-[#0B2A5B] dark:text-white">
            {locale === 'am'
              ? 'የኢትዮጵያ ንግድ ባንክ (CBE) እና ቴሌብር ደረሰኝ ማስገቢያ'
              : locale === 'ar'
              ? 'تحميل إيصالات البنك التجاري الإثيوبي (CBE) وتيليبير'
              : 'Upload CBE & Telebirr Payment Receipt'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            {locale === 'am'
              ? 'የሐሰተኛ ደረሰኝ ማጣሪያ AI ስርዓት ደረሰኙን ፈትሾ ወዲያውኑ የትምህርት ኮርሶቹን ይከፍትልዎታል'
              : locale === 'ar'
              ? 'يقوم نظام الذكاء الاصطناعي بتصفية الإيصالات المزيفة والتحقق منها لتفعيل وصولك فوراً'
              : 'Upload your genuine payment receipt alongside your details. Our AI filtering system instantly verifies authenticity to activate your pass.'}
          </p>
        </div>

        {errorBanner && (
          <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 rounded-2xl text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2 animate-in fade-in">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorBanner}</span>
          </div>
        )}

        {/* Success / Approved View */}
        {submittedReceipt && analysisResult && analysisResult.isAuthentic && (
          <div className="py-2 text-center space-y-4 animate-in fade-in">
            <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-950/60 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-[#0B2A5B] dark:text-white">
                {locale === 'am' ? 'ደረሰኙ በ AI ተረጋግጦ ፀድቋል!' : locale === 'ar' ? 'تم التحقق من الإيصال بنجاح بواسطة الذكاء الاصطناعي!' : 'Receipt Verified & Approved by AI!'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1 leading-relaxed">
                {analysisResult.summaryReason}
              </p>
            </div>

            {/* AI Audit Score Card */}
            <div className="p-4 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-start space-y-2 text-xs">
              <div className="flex justify-between items-center text-emerald-900 dark:text-emerald-200 font-semibold">
                <span>{locale === 'am' ? 'የማረጋገጫ ነጥብ (AI Confidence):' : locale === 'ar' ? 'درجة الثقة:' : 'AI Confidence Score:'}</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">
                  {analysisResult.confidenceScore}% (Low Risk)
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{locale === 'am' ? 'የግብይት መለያ (Tx ID):' : locale === 'ar' ? 'رقم المعاملة:' : 'Transaction Reference:'}</span>
                <span className="font-mono font-bold text-slate-800 dark:text-white">
                  {analysisResult.extractedTxId || 'FT_VERIFIED'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{locale === 'am' ? 'የከፋይ ሙሉ ስም:' : locale === 'ar' ? 'اسم الدافع:' : 'Payer Name:'}</span>
                <span className="font-semibold text-slate-800 dark:text-white">{payerName}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{locale === 'am' ? 'የተከፈለው መጠን:' : locale === 'ar' ? 'المبلغ المسدد:' : 'Settled Amount:'}</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400">{planInfo.amountETB} ETB</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 px-4 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                {locale === 'am' ? 'ትምህርቱን ጀምር' : locale === 'ar' ? 'متابعة التعلم' : 'Continue Learning with Plus'}
              </button>
              {onOpenIncomingAudit && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenIncomingAudit();
                  }}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                >
                  {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ' : locale === 'ar' ? 'فحص الإيصالات الواردة' : 'View in Incoming Receipts'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Flagged / Rejected Result View */}
        {submittedReceipt && analysisResult && !analysisResult.isAuthentic && (
          <div className="py-2 text-center space-y-4 animate-in fade-in">
            <div className="w-14 h-14 bg-rose-50 dark:bg-rose-950/60 rounded-full flex items-center justify-center mx-auto text-rose-600 border border-rose-200 dark:border-rose-800">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-rose-700 dark:text-rose-400">
                {locale === 'am' ? 'የተጭበረበረ ወይም ልክ ያልሆነ ደረሰኝ ተገኝቷል' : locale === 'ar' ? 'تم اكتشاف إيصال مزور أو غير صالح' : 'Fake / Tampered Receipt Detected'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto mt-1 leading-relaxed">
                {analysisResult.summaryReason}
              </p>
            </div>

            <div className="p-4 bg-rose-50 dark:bg-rose-950/40 rounded-2xl border border-rose-200 dark:border-rose-800 text-start space-y-2 text-xs">
              <div className="flex justify-between items-center text-rose-800 dark:text-rose-200 font-bold">
                <span>{locale === 'am' ? 'የስጋት ደረጃ (Risk Level):' : locale === 'ar' ? 'مستوى الخطورة:' : 'Risk Level:'}</span>
                <span className="font-mono text-rose-600 dark:text-rose-400 uppercase font-black">
                  {analysisResult.riskLevel} ({analysisResult.confidenceScore}% Authentic)
                </span>
              </div>

              {analysisResult.fraudFlags.length > 0 && (
                <div className="pt-2 border-t border-rose-200 dark:border-rose-900/60">
                  <span className="font-semibold text-rose-900 dark:text-rose-200 block mb-1">
                    {locale === 'am' ? 'የተገኙ ችግሮች:' : locale === 'ar' ? 'المؤشرات المشبوهة:' : 'Detected Fraud Signals:'}
                  </span>
                  <ul className="list-disc list-inside space-y-1 text-[11px] text-rose-700 dark:text-rose-300">
                    {analysisResult.fraudFlags.map((flag, idx) => (
                      <li key={idx}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                onClick={() => {
                  setAnalysisResult(null);
                  setSubmittedReceipt(null);
                  setReceiptImage(null);
                }}
                className="flex-1 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all"
              >
                {locale === 'am' ? 'ትክክለኛ ደረሰኝ እንደገና አስገባ' : locale === 'ar' ? 'إعادة تحميل إيصال أصلي' : 'Upload Genuine Receipt'}
              </button>
              {onOpenIncomingAudit && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenIncomingAudit();
                  }}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                >
                  {locale === 'am' ? 'የገቢ ደረሰኞች ዝርዝር' : locale === 'ar' ? 'سجل الإيصالات' : 'Check Audit Log'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Input Form View */}
        {(!submittedReceipt || isAnalyzing) && (
          <div className="space-y-4">
            {/* Step 1: Provider Switcher Tab */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {locale === 'am' ? 'የክፍያ ዘዴ ይምረጡ' : locale === 'ar' ? 'اختر طريقة الدفع' : 'Select Bank / Payment Method'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {/* CBE Option */}
                <button
                  type="button"
                  onClick={() => setProvider('CBE')}
                  className={`p-3 rounded-2xl border text-start transition-all flex items-center gap-2.5 ${
                    provider === 'CBE'
                      ? 'border-purple-600 bg-purple-50/80 dark:bg-purple-950/40 text-purple-950 dark:text-purple-100 ring-2 ring-purple-500/20 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#6b1d5c] text-[#f6b800] flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                    CBE
                  </div>
                  <div>
                    <div className="font-bold text-xs">CBE (ንግድ ባንክ)</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Mobile Banking / Slip</div>
                  </div>
                </button>

                {/* Telebirr Option */}
                <button
                  type="button"
                  onClick={() => setProvider('TELEBIRR')}
                  className={`p-3 rounded-2xl border text-start transition-all flex items-center gap-2.5 ${
                    provider === 'TELEBIRR'
                      ? 'border-[#00a2e8] bg-blue-50/80 dark:bg-blue-950/40 text-blue-950 dark:text-blue-100 ring-2 ring-blue-500/20 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#00a2e8] text-white flex items-center justify-center font-extrabold text-xs shrink-0 shadow-xs">
                    tb
                  </div>
                  <div>
                    <div className="font-bold text-xs">Telebirr (ቴሌብር)</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">Ethio telecom App</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Payment Instructions Box */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                <span>{locale === 'am' ? 'የትምህርት እቅድ:' : locale === 'ar' ? 'خطة الاشتراك:' : 'Selected Pass:'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{planInfo.title}</span>
              </div>
              <div className="flex justify-between items-baseline text-slate-600 dark:text-slate-400">
                <span>{locale === 'am' ? 'የሚከፈለው መጠን:' : locale === 'ar' ? 'المبلغ الإجمالي:' : 'Required Amount:'}</span>
                <span className="font-heading text-lg font-black text-[#0B2A5B] dark:text-[#FFD60A]">
                  {planInfo.amountETB.toLocaleString()} ETB
                  <span className="text-[11px] font-normal text-slate-400 ms-1.5">
                    (≈ ${planInfo.approximateUSD})
                  </span>
                </span>
              </div>

              {/* Bank Transfer Details */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
                {provider === 'CBE' ? (
                  <div className="bg-purple-50/60 dark:bg-purple-950/30 p-2.5 rounded-xl border border-purple-100 dark:border-purple-900/60 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-purple-900 dark:text-purple-200 font-semibold">
                        CBE Account: <strong className="font-mono">1000 4829 1934 2</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('1000482919342', 'cbe')}
                        className="text-[10px] font-bold text-purple-700 dark:text-purple-300 flex items-center gap-1 hover:underline"
                      >
                        {copiedKey === 'cbe' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'cbe' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Account Name: <strong>PupuPy School of Code</strong> (or CBE Birr: 0911223344)
                    </div>
                  </div>
                ) : (
                  <div className="bg-blue-50/60 dark:bg-blue-950/30 p-2.5 rounded-xl border border-blue-100 dark:border-blue-900/60 space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-blue-900 dark:text-blue-200 font-semibold">
                        Telebirr Phone: <strong className="font-mono">0911 22 33 44</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('0911223344', 'telebirr')}
                        className="text-[10px] font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1 hover:underline"
                      >
                        {copiedKey === 'telebirr' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'telebirr' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Merchant ID: <strong>PUPUPY</strong> · Send Money or Merchant Pay
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Payer Fields (Name, Phone, Email) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {locale === 'am' ? 'የከፋይ ሙሉ ስም *' : locale === 'ar' ? 'اسم الدافع الكامل *' : 'Payer Full Name *'}
                </label>
                <input
                  type="text"
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder={locale === 'am' ? 'ለምሳሌ፡ አበበ ከበደ ተስፋዬ' : 'e.g. Abebe Kebede Tesfaye'}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                  required
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {locale === 'am' ? 'ስልክ ቁጥር *' : locale === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="tel"
                    value={payerPhone}
                    onChange={(e) => setPayerPhone(e.target.value)}
                    placeholder="09XXXXXXXX or 07XXXXXXXX"
                    className="w-full pl-8 pr-3 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {locale === 'am' ? 'ኢሜይል *' : locale === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                </label>
                <input
                  type="email"
                  value={payerEmail}
                  onChange={(e) => setPayerEmail(e.target.value)}
                  placeholder="learner@example.com"
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1565C0]"
                  required
                />
              </div>
            </div>

            {/* Step 4: Receipt Upload Area */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {locale === 'am'
                    ? 'የደረሰኝ ፎቶ / ስክሪንሾት አስገባ *'
                    : locale === 'ar'
                    ? 'تحميل إيصال التحويل (صورة أو سكرين شوت) *'
                    : 'Upload Transfer Receipt (Image or Screenshot) *'}
                </label>
                {receiptImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setReceiptImage(null);
                      setReceiptFileName('');
                    }}
                    className="text-[11px] text-rose-600 hover:underline"
                  >
                    {locale === 'am' ? 'ሰርዝ' : 'Remove'}
                  </button>
                )}
              </div>

              {!receiptImage ? (
                <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group">
                  <Upload className="w-7 h-7 text-slate-400 group-hover:text-[#1565C0] transition-colors mb-2" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 text-center">
                    {locale === 'am'
                      ? 'የ CBE ወይም የቴሌብር ደረሰኝ እዚህ ይጎትቱ ወይም ፋይል ይምረጡ'
                      : locale === 'ar'
                      ? 'اسحب إيصال CBE أو Telebirr إلى هنا أو اضغط للاختيار'
                      : 'Click to browse or drag & drop CBE or Telebirr receipt'}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-1">
                    Accepts PNG, JPG, JPEG, WebP (Max 15MB)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="relative p-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center gap-3">
                  <img
                    src={receiptImage}
                    alt="Receipt Preview"
                    className="w-16 h-16 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shrink-0 bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-xs text-slate-800 dark:text-white truncate">
                      {receiptFileName || 'payment_receipt.png'}
                    </div>
                    <div className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                      <Check className="w-3 h-3" />
                      {locale === 'am' ? 'ደረሰኝ ተዘጋጅቷል' : 'Ready for AI Inspection'}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step 5: Quick Demo Test Buttons */}
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700/60">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" />
                {locale === 'am' ? 'ፈጣን የሙከራ ደረሰኞች (ለሙከራ)' : 'Quick Demo Receipts (For Evaluation)'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => loadSampleReceipt('cbe')}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/60 dark:hover:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-lg transition-colors"
                >
                  🟢 Valid CBE Slip
                </button>
                <button
                  type="button"
                  onClick={() => loadSampleReceipt('telebirr')}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-blue-100 hover:bg-blue-200 dark:bg-blue-950/60 dark:hover:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-lg transition-colors"
                >
                  🟢 Valid Telebirr Slip
                </button>
                <button
                  type="button"
                  onClick={() => loadSampleReceipt('fake')}
                  className="px-2.5 py-1 text-[11px] font-semibold bg-rose-100 hover:bg-rose-200 dark:bg-rose-950/60 dark:hover:bg-rose-900 text-rose-800 dark:text-rose-200 rounded-lg transition-colors"
                >
                  🔴 Test Fake Filter
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmitAndVerify}
              disabled={isAnalyzing}
              className="w-full py-3 px-4 bg-[#1565C0] hover:bg-[#0D47A1] text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>
                    {locale === 'am'
                      ? 'AI ደረሰኙን በማጣራት ላይ...'
                      : locale === 'ar'
                      ? 'الذكاء الاصطناعي يقوم بفحص الإيصال...'
                      : 'AI Inspecting Security Marks & Filter...'}
                  </span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {locale === 'am'
                      ? `የ ${planInfo.amountETB} ETB ደረሰኝ አስገባና በ AI አረጋግጥ`
                      : locale === 'ar'
                      ? `إرسال وفحص إيصال ${planInfo.amountETB} ETB`
                      : `Submit & Filter ${planInfo.amountETB} ETB Receipt with AI`}
                  </span>
                </>
              )}
            </button>

            {onOpenIncomingAudit && (
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenIncomingAudit();
                  }}
                  className="text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors underline"
                >
                  {locale === 'am' ? 'ገቢ ደረሰኞች መፈተሻ ዳሽቦርድ ክፈት' : 'Open Incoming Receipts Review Portal'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
