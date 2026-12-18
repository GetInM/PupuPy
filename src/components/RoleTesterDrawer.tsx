import React, { useState } from 'react';
import { Shield, Sparkles, UserCheck, RefreshCw, X, ChevronUp, ChevronDown, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface RoleTesterDrawerProps {
  onOpenIncomingAudit?: () => void;
  onOpenAdminPanel?: () => void;
}

export const RoleTesterDrawer: React.FC<RoleTesterDrawerProps> = ({
  onOpenIncomingAudit,
  onOpenAdminPanel,
}) => {
  const {
    firebaseUser,
    profile,
    isAdmin,
    hasPlus,
    simulateProfile,
    resetSimulatedProfile,
    isSimulated,
    signOutUser,
  } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      aria-label="Developer Role Tester"
      className="fixed bottom-4 end-4 z-40 flex flex-col items-end max-w-[calc(100vw-2rem)]"
    >
      {/* Collapsed Toggle Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 py-1.5 px-3 bg-slate-900/90 dark:bg-slate-800/90 hover:bg-slate-900 text-white rounded-full text-xs font-semibold shadow-lg backdrop-blur-xs border border-slate-700/60 transition-all hover:scale-102"
        aria-expanded={isOpen}
      >
        <span className="w-2 h-2 rounded-full bg-[#FFD60A]" />
        <span>Tester: {isAdmin ? 'Admin' : hasPlus ? 'Plus Member' : firebaseUser ? 'Learner' : 'Guest'}</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>

      {/* Expanded Controls Card */}
      {isOpen && (
        <div className="mt-2 w-72 bg-white dark:bg-[#111C30] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-4 text-xs animate-in slide-in-from-bottom-2 duration-150">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100 dark:border-slate-800">
            <span className="font-heading font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#1565C0]" />
              Role & Paywall Simulator
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Close tester drawer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1.5 mb-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Active User: <span className="font-medium text-slate-800 dark:text-slate-200">{profile?.email || (firebaseUser ? firebaseUser.email : 'Guest / Logged Out')}</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Role: <span className="font-semibold text-[#1565C0]">{isAdmin ? 'ADMIN' : 'LEARNER'}</span> · Access:{' '}
              <span className={`font-semibold ${hasPlus ? 'text-amber-500' : 'text-emerald-600'}`}>
                {hasPlus ? 'PupuPy Plus (All Levels)' : 'Free Tier (Beginner)'}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <button
              onClick={() => {
                simulateProfile('LEARNER', false);
              }}
              className="w-full text-left py-1.5 px-2.5 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                Free Learner (Beginner)
              </span>
              {!isAdmin && !hasPlus && isSimulated && (
                <span className="text-[10px] text-blue-600 font-bold">Active</span>
              )}
            </button>

            <button
              onClick={() => {
                simulateProfile('LEARNER', true);
              }}
              className="w-full text-left py-1.5 px-2.5 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                PupuPy Plus (All Unlocked)
              </span>
              {hasPlus && !isAdmin && isSimulated && (
                <span className="text-[10px] text-blue-600 font-bold">Active</span>
              )}
            </button>

            <button
              onClick={() => {
                simulateProfile('ADMIN', true);
              }}
              className="w-full text-left py-1.5 px-2.5 rounded-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-blue-600" />
                Admin (Full Access & Controls)
              </span>
              {isAdmin && isSimulated && (
                <span className="text-[10px] text-blue-600 font-bold">Active</span>
              )}
            </button>

            {onOpenIncomingAudit && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenIncomingAudit();
                }}
                className="w-full text-left py-1.5 px-2.5 rounded-lg font-medium text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 flex items-center justify-between transition-colors border border-purple-200 dark:border-purple-800/60 mt-1"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                  Review Incoming Receipts
                </span>
                <span className="text-[10px] bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-1.5 py-0.5 rounded-md font-bold">
                  Audit
                </span>
              </button>
            )}

            {onOpenAdminPanel && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenAdminPanel();
                }}
                className="w-full text-left py-1.5 px-2.5 rounded-lg font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 flex items-center justify-between transition-colors border border-blue-200 dark:border-blue-800/60 mt-1"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-blue-600" />
                  Admin Control Panel
                </span>
                <span className="text-[10px] bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-1.5 py-0.5 rounded-md font-bold">
                  System
                </span>
              </button>
            )}
          </div>


          <div className="pt-2.5 mt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            {isSimulated ? (
              <button
                onClick={resetSimulatedProfile}
                className="text-[11px] text-[#1565C0] hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                Reset to Real Auth
              </button>
            ) : (
              <span className="text-[10px] text-slate-400">Live Auth Active</span>
            )}

            {firebaseUser && (
              <button
                onClick={() => signOutUser()}
                className="text-[11px] text-rose-600 hover:underline"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
