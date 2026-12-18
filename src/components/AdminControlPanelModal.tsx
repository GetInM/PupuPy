import React, { useState, useEffect } from 'react';
import {
  X,
  Shield,
  Users,
  FileText,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Check,
  Ban,
  Sliders,
  Layers,
  Sparkles,
  Database,
  Lock,
  Unlock,
  Activity,
  UserCheck,
  UserX,
  Trash2,
  Globe,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { TRACKS, SCHOOL_LEVELS } from '../data/curriculum';
import { getStoredReceipts, updateIncomingReceiptStatus } from '../services/receipt/aiReceiptFilter';
import { IncomingReceipt } from '../types/schema';
import { TrackIcon } from './CurriculumIcons';
import { getLocalizedTrack } from '../i18n/translations';
import {
  getManagedUsers,
  saveManagedUsers,
  getUserActivityLogs,
  getSystemSettings,
  saveSystemSettings,
  ManagedUser,
  UserActivityLog,
} from '../services/admin/adminService';

interface AdminControlPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReceiptsAudit?: () => void;
}

export const AdminControlPanelModal: React.FC<AdminControlPanelModalProps> = ({
  isOpen,
  onClose,
  onOpenReceiptsAudit,
}) => {
  const { profile, isAdmin, simulateProfile, locale } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'activity' | 'receipts' | 'curriculum'>('overview');

  const ac =
    locale === 'am'
      ? {
          badge: 'አስተዳዳሪ ቁጥጥር',
          title: 'አስተዳዳሪ',
          overview: 'አጠቃላይ',
          users: 'ተጠቃሚዎች',
          activity: 'እንቅስቃሴዎች',
          receipts: 'ደረሰኞች',
          curriculum: 'ሥርዓተ ትምህርት',
          close: 'ዝጋ',
          save: 'አስቀምጥ',
          searchUsers: 'ተጠቃሚዎችን ይፈልጉ...',
          searchActivity: 'እንቅስቃሴ ይፈልጉ...',
        }
      : locale === 'ar'
      ? {
          badge: 'لوحة تحكم الإدارة',
          title: 'الإدارة',
          overview: 'نظرة عامة',
          users: 'المستخدمون',
          activity: 'سجل النشاط',
          receipts: 'الإيصالات',
          curriculum: 'المنهج',
          close: 'إغلاق',
          save: 'حفظ',
          searchUsers: 'البحث عن مستخدمين...',
          searchActivity: 'البحث في النشاط...',
        }
      : {
          badge: 'Admin Control Panel',
          title: 'Admin',
          overview: 'Overview',
          users: 'User Management',
          activity: 'Activity Logs',
          receipts: 'Receipts Audit',
          curriculum: 'Curriculum',
          close: 'Close',
          save: 'Save',
          searchUsers: 'Search users...',
          searchActivity: 'Search activity...',
        };
  
  const [receipts, setReceipts] = useState<IncomingReceipt[]>([]);
  const [managedUsers, setManagedUsers] = useState<ManagedUser[]>([]);
  const [activityLogs, setActivityLogs] = useState<UserActivityLog[]>([]);
  const [systemSettings, setSystemSettings] = useState(getSystemSettings());
  
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [activitySearchQuery, setActivitySearchQuery] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setReceipts(getStoredReceipts());
      setManagedUsers(getManagedUsers());
      setActivityLogs(getUserActivityLogs());
      setSystemSettings(getSystemSettings());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const pendingReceipts = receipts.filter((r) => r.status === 'PENDING');
  const approvedReceipts = receipts.filter((r) => r.status === 'APPROVED');
  const totalRevenueETB = approvedReceipts.reduce((sum, r) => sum + r.amountETB, 0);

  // System settings handlers
  const handleSaveSettings = () => {
    saveSystemSettings(systemSettings);
    showNotification('System parameters updated successfully.');
  };

  // User management handlers
  const handleToggleSuspend = (userId: string) => {
    const updated = managedUsers.map((u) => (u.id === userId ? { ...u, isSuspended: !u.isSuspended } : u));
    setManagedUsers(updated);
    saveManagedUsers(updated);
    showNotification('User status updated.');
  };

  const handleTogglePlus = (userId: string) => {
    const updated = managedUsers.map((u) => (u.id === userId ? { ...u, hasPlus: !u.hasPlus } : u));
    setManagedUsers(updated);
    saveManagedUsers(updated);
    showNotification('User PupuPy Plus subscription toggled.');
  };

  const handleRoleChange = (userId: string, newRole: 'LEARNER' | 'TEACHER' | 'ADMIN') => {
    const updated = managedUsers.map((u) => (u.id === userId ? { ...u, role: newRole } : u));
    setManagedUsers(updated);
    saveManagedUsers(updated);
    showNotification(`User role updated to ${newRole}.`);
  };

  const filteredUsers = managedUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  const filteredLogs = activityLogs.filter(
    (l) =>
      l.userName.toLowerCase().includes(activitySearchQuery.toLowerCase()) ||
      l.userEmail.toLowerCase().includes(activitySearchQuery.toLowerCase()) ||
      l.action.toLowerCase().includes(activitySearchQuery.toLowerCase()) ||
      l.details.toLowerCase().includes(activitySearchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-6xl bg-white dark:bg-[#111C30] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-8 z-10 my-4 max-h-[94vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1565C0] text-white flex items-center justify-center font-bold shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                  {ac.badge}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h2 id="admin-panel-title" className="font-heading text-xl sm:text-2xl font-bold text-[#0B2A5B] dark:text-white">
                {ac.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label={ac.close}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {successMsg && (
          <div className="my-3 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 py-3 border-b border-slate-200 dark:border-slate-800 overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {ac.overview}
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'users'
                ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{ac.users}</span>
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'activity'
                ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{ac.activity} ({activityLogs.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('receipts')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'receipts'
                ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <span>{ac.receipts}</span>
            {pendingReceipts.length > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center font-bold">
                {pendingReceipts.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${
              activeTab === 'curriculum'
                ? 'bg-[#0B2A5B] dark:bg-white text-white dark:text-[#0B2A5B]'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {ac.curriculum}
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5">
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Total Revenue</span>
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="font-heading text-2xl font-black text-[#0B2A5B] dark:text-white">
                    {totalRevenueETB.toLocaleString()} ETB
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">
                    {approvedReceipts.length} Active Plus Passes
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Registered Learners</span>
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="font-heading text-2xl font-black text-[#0B2A5B] dark:text-white">
                    {managedUsers.length}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 inline-block">
                    {managedUsers.filter((u) => !u.isSuspended).length} Active accounts
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">Activity Logs</span>
                    <Activity className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="font-heading text-2xl font-black text-[#0B2A5B] dark:text-white">
                    {activityLogs.length}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 inline-block">Real-time tracked</span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between text-slate-500 mb-2">
                    <span className="text-xs font-semibold">AI Fake Filter</span>
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="font-heading text-2xl font-black text-amber-600">99.4%</div>
                  <span className="text-[10px] text-slate-400 mt-1 inline-block">Forensic Accuracy</span>
                </div>
              </div>

              {/* Global System Controls */}
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-4">
                <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#1565C0]" />
                  System Controls
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Announcement Banner Broadcast
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={systemSettings.announcement}
                        onChange={(e) =>
                          setSystemSettings({ ...systemSettings, announcement: e.target.value })
                        }
                        className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white"
                      />
                      <button
                        onClick={handleSaveSettings}
                        className="px-4 py-2 bg-[#1565C0] text-white rounded-xl font-bold"
                      >
                        {ac.save}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-white">Maintenance Mode</div>
                        <div className="text-[11px] text-slate-400">Temporarily pause system for upgrades</div>
                      </div>
                      <button
                        onClick={() => {
                          const next = !systemSettings.maintenanceMode;
                          setSystemSettings({ ...systemSettings, maintenanceMode: next });
                          saveSystemSettings({ ...systemSettings, maintenanceMode: next });
                          showNotification(next ? 'Maintenance mode enabled.' : 'System online.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                          systemSettings.maintenanceMode
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {systemSettings.maintenanceMode ? 'Active' : 'Disabled'}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-white">AI Receipt Filter</div>
                        <div className="text-[11px] text-slate-400">Automatic fake receipt forensic scan</div>
                      </div>
                      <button
                        onClick={() => {
                          const next = !systemSettings.aiFilterEnabled;
                          setSystemSettings({ ...systemSettings, aiFilterEnabled: next });
                          saveSystemSettings({ ...systemSettings, aiFilterEnabled: next });
                          showNotification(next ? 'AI filter enabled.' : 'AI filter disabled.');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                          systemSettings.aiFilterEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {systemSettings.aiFilterEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: USERS */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white">
                  Users ({managedUsers.length})
                </h3>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={ac.searchUsers}
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="w-full ps-9 pe-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                {filteredUsers.map((usr) => (
                  <div
                    key={usr.id}
                    className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{usr.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                            usr.role === 'ADMIN'
                              ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                          }`}
                        >
                          {usr.role}
                        </span>
                        {usr.hasPlus && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                            PLUS
                          </span>
                        )}
                        {usr.isSuspended && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                            SUSPENDED
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {usr.email} · XP: {usr.xp} · Streak: {usr.streakCount}d
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={usr.role}
                        onChange={(e) => handleRoleChange(usr.id, e.target.value as any)}
                        className="px-2.5 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl font-semibold"
                      >
                        <option value="LEARNER">Learner</option>
                        <option value="TEACHER">Teacher</option>
                        <option value="ADMIN">Admin</option>
                      </select>

                      <button
                        onClick={() => handleTogglePlus(usr.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold ${
                          usr.hasPlus
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {usr.hasPlus ? 'Revoke Plus' : 'Grant Plus'}
                      </button>

                      <button
                        onClick={() => handleToggleSuspend(usr.id)}
                        className={`px-3 py-1.5 rounded-xl font-bold ${
                          usr.isSuspended
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {usr.isSuspended ? 'Unsuspend' : 'Suspend'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: ACTIVITY LOGS */}
          {activeTab === 'activity' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white">
                  Activity ({activityLogs.length})
                </h3>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={ac.searchActivity}
                    value={activitySearchQuery}
                    onChange={(e) => setActivitySearchQuery(e.target.value)}
                    className="w-full ps-9 pe-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold shrink-0 mt-0.5">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                          <span>{log.userName}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                            {log.action}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                          {log.details}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {log.userEmail} · {new Date(log.timestamp).toLocaleString()} {log.ipAddress ? `· IP: ${log.ipAddress}` : ''}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: RECEIPTS */}
          {activeTab === 'receipts' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white">
                  Incoming Receipts ({receipts.length})
                </h3>
                {onOpenReceiptsAudit && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenReceiptsAudit();
                    }}
                    className="px-3 py-1.5 bg-purple-700 text-white rounded-xl text-xs font-bold"
                  >
                    Open Full Audit View
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {receipts.map((rcpt) => (
                  <div
                    key={rcpt.id}
                    className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{rcpt.payerName}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                          {rcpt.provider}
                        </span>
                        <span className="font-mono text-emerald-600 font-bold">{rcpt.amountETB} ETB</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {rcpt.payerPhone} · {rcpt.payerEmail} · Status: <strong className="uppercase">{rcpt.status}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {rcpt.status !== 'APPROVED' && (
                        <button
                          onClick={() => {
                            const updated = updateIncomingReceiptStatus(rcpt.id, 'APPROVED', 'Approved by Admin');
                            setReceipts(updated);
                            showNotification(`Receipt ${rcpt.id} approved.`);
                          }}
                          className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl font-bold"
                        >
                          Approve
                        </button>
                      )}
                      {rcpt.status !== 'REJECTED' && (
                        <button
                          onClick={() => {
                            const updated = updateIncomingReceiptStatus(rcpt.id, 'REJECTED', 'Rejected by Admin');
                            setReceipts(updated);
                            showNotification(`Receipt ${rcpt.id} rejected.`);
                          }}
                          className="px-3 py-1.5 bg-rose-600 text-white rounded-xl font-bold"
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: CURRICULUM */}
          {activeTab === 'curriculum' && (
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-bold text-[#0B2A5B] dark:text-white">
                Curriculum Tracks ({TRACKS.length}) & Levels ({SCHOOL_LEVELS.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TRACKS.map((track) => {
                  const localizedTrack = getLocalizedTrack(track, locale);
                  return (
                    <div key={track.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                      <div className="flex items-center gap-2.5 mb-2">
                        <TrackIcon trackIdOrSlug={track.id} size="sm" />
                        <div className="font-heading font-bold text-sm text-[#0B2A5B] dark:text-white">
                          {localizedTrack.title}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{localizedTrack.description}</p>
                      <div className="flex items-center justify-between text-xs font-semibold text-emerald-600">
                        <span>Status: Published</span>
                        <span>4 Levels</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#0B2A5B] hover:bg-[#1565C0] text-white rounded-xl text-xs font-bold transition-colors"
          >
            {ac.close}
          </button>
        </div>
      </div>
    </div>
  );
};
