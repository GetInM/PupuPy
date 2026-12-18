export interface UserActivityLog {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  action: 'LOGIN' | 'RECEIPT_UPLOAD' | 'QUIZ_SUBMIT' | 'COURSE_PROGRESS' | 'YARA_CHAT' | 'PLUS_PURCHASE';
  details: string;
  timestamp: string;
  ipAddress?: string;
}

export interface ManagedUser {
  id: string;
  email: string;
  name: string;
  role: 'LEARNER' | 'TEACHER' | 'ADMIN';
  xp: number;
  streakCount: number;
  hasPlus: boolean;
  isSuspended: boolean;
  lastActivityDate: string;
  createdAt: string;
}

const STORAGE_USERS_KEY = 'pupupy_admin_users_v1';
const STORAGE_LOGS_KEY = 'pupupy_admin_activity_logs_v1';
const STORAGE_SETTINGS_KEY = 'pupupy_admin_settings_v1';

export function getManagedUsers(): ManagedUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_USERS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }

  // Default initial mock users
  const defaults: ManagedUser[] = [
    {
      id: 'usr_admin_1',
      email: 'abdulazizalemu0@gmail.com',
      name: 'Abdulaziz Alemu',
      role: 'ADMIN',
      xp: 2450,
      streakCount: 14,
      hasPlus: true,
      isSuspended: false,
      lastActivityDate: new Date().toISOString(),
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    },
    {
      id: 'usr_learner_1',
      email: 'alex.ebru@pupupy.dev',
      name: 'Alex Ebru',
      role: 'LEARNER',
      xp: 420,
      streakCount: 3,
      hasPlus: false,
      isSuspended: false,
      lastActivityDate: new Date(Date.now() - 3600000).toISOString(),
      createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      id: 'usr_learner_2',
      email: 'selam.bekele@pupupy.dev',
      name: 'Selam Bekele',
      role: 'LEARNER',
      xp: 1180,
      streakCount: 8,
      hasPlus: true,
      isSuspended: false,
      lastActivityDate: new Date(Date.now() - 7200000).toISOString(),
      createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
    },
    {
      id: 'usr_learner_3',
      email: 'dawit.mulugeta@pupupy.dev',
      name: 'Dawit Mulugeta',
      role: 'LEARNER',
      xp: 95,
      streakCount: 1,
      hasPlus: false,
      isSuspended: true,
      lastActivityDate: new Date(Date.now() - 172800000).toISOString(),
      createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
  ];
  saveManagedUsers(defaults);
  return defaults;
}

export function saveManagedUsers(users: ManagedUser[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

export function getUserActivityLogs(): UserActivityLog[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_LOGS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // fallback
  }

  // Default logs
  const defaultLogs: UserActivityLog[] = [
    {
      id: 'log_1',
      userId: 'usr_admin_1',
      userEmail: 'abdulazizalemu0@gmail.com',
      userName: 'Abdulaziz Alemu',
      action: 'LOGIN',
      details: 'Admin login successful from secure session',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      ipAddress: '196.188.42.10',
    },
    {
      id: 'log_2',
      userId: 'usr_learner_2',
      userEmail: 'selam.bekele@pupupy.dev',
      userName: 'Selam Bekele',
      action: 'RECEIPT_UPLOAD',
      details: 'Uploaded CBE receipt #CBE-982341 (500 ETB)',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      ipAddress: '197.156.12.9',
    },
    {
      id: 'log_3',
      userId: 'usr_learner_1',
      userEmail: 'alex.ebru@pupupy.dev',
      userName: 'Alex Ebru',
      action: 'QUIZ_SUBMIT',
      details: 'Completed Python Basics Quiz #3 (Score: 100%)',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      ipAddress: '197.156.22.4',
    },
    {
      id: 'log_4',
      userId: 'usr_learner_2',
      userEmail: 'selam.bekele@pupupy.dev',
      userName: 'Selam Bekele',
      action: 'YARA_CHAT',
      details: 'Asked Yara support about loops in Python',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      ipAddress: '197.156.12.9',
    },
    {
      id: 'log_5',
      userId: 'usr_learner_3',
      userEmail: 'dawit.mulugeta@pupupy.dev',
      userName: 'Dawit Mulugeta',
      action: 'LOGIN',
      details: 'Learner session initiated',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      ipAddress: '196.188.10.5',
    },
  ];
  saveUserActivityLogs(defaultLogs);
  return defaultLogs;
}

export function saveUserActivityLogs(logs: UserActivityLog[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(logs));
  } catch {
    // ignore
  }
}

export function logUserActivity(log: Omit<UserActivityLog, 'id' | 'timestamp'>): UserActivityLog {
  const logs = getUserActivityLogs();
  const newLog: UserActivityLog = {
    ...log,
    id: 'log_' + Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toISOString(),
  };
  const updated = [newLog, ...logs].slice(0, 200); // keep last 200 logs
  saveUserActivityLogs(updated);
  return newLog;
}

export interface SystemSettings {
  announcement: string;
  maintenanceMode: boolean;
  aiFilterEnabled: boolean;
  maxUploadSizeMB: number;
}

export function getSystemSettings(): SystemSettings {
  if (typeof window === 'undefined') {
    return { announcement: 'PupuPy Plus passes live!', maintenanceMode: false, aiFilterEnabled: true, maxUploadSizeMB: 10 };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return {
    announcement: 'PupuPy Plus passes are live! Pay via CBE or Telebirr receipt.',
    maintenanceMode: false,
    aiFilterEnabled: true,
    maxUploadSizeMB: 10,
  };
}

export function saveSystemSettings(settings: SystemSettings): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}
