import React, { createContext, useContext, useEffect, useState, useMemo, useRef } from 'react';
import {
  User as FirebaseUser,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import {
  auth,
  db,
  signInWithGoogle,
  logInWithEmail,
  signUpWithEmail,
  logOut,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import type { User as PupuUser, Subscription, Locale } from '../types/schema';

interface AuthContextType {
  firebaseUser: FirebaseUser | null;
  profile: PupuUser | null;
  subscription: Subscription | null;
  authReady: boolean;
  isAdmin: boolean;
  hasPlus: boolean;
  locale: Locale;
  signInGoogle: () => Promise<void>;
  signInEmail: (email: string, pass: string) => Promise<void>;
  signUpEmail: (email: string, pass: string, name: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  updateLocale: (locale: Locale) => Promise<void>;
  updateProfile?: (data: Partial<PupuUser>) => void;
  simulateProfile: (role: 'LEARNER' | 'ADMIN', plus: boolean) => void;
  resetSimulatedProfile: () => void;
  isSimulated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'abdulazizalemu0@gmail.com';
const LOCALE_STORAGE_KEY = 'pupupy_locale';

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'am' || saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage failures
  }
  return 'en';
}

function hasExplicitStoredLocale(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'am' || saved === 'ar' || saved === 'en';
  } catch {
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<PupuUser | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);
  const userChangedLocaleRef = useRef(false);
  const [simulatedState, setSimulatedState] = useState<{
    role: 'LEARNER' | 'ADMIN';
    plus: boolean;
  } | null>(null);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      } catch {
        // ignore storage failures
      }
    }
  }, [locale]);

  // Sync profile from Firestore on auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(userDocRef);

          const isInitialAdmin = user.email === ADMIN_EMAIL;
          const assignedRole = isInitialAdmin ? 'ADMIN' : 'LEARNER';

          if (docSnap.exists()) {
            const data = docSnap.data() as PupuUser;
            setProfile(data);
            if (
              !userChangedLocaleRef.current &&
              !hasExplicitStoredLocale() &&
              (data.preferredLocale === 'en' || data.preferredLocale === 'am' || data.preferredLocale === 'ar')
            ) {
              setLocaleState(data.preferredLocale);
            }
          } else {
            // Create user profile
            const newProfile: PupuUser = {
              id: user.uid,
              email: user.email || 'learner@pupupy.dev',
              name: user.displayName || user.email?.split('@')[0] || 'Learner',
              image: user.photoURL || '',
              role: assignedRole,
              xp: 0,
              streakCount: 1,
              lastActivityDate: new Date().toISOString(),
              preferredLocale: readStoredLocale(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };

            try {
              await setDoc(userDocRef, newProfile);
            } catch (writeErr) {
              console.warn('Initial profile Firestore write deferred:', writeErr);
            }
            setProfile(newProfile);
          }

          // Fetch active subscription if present
          try {
            const subDocRef = doc(db, 'subscriptions', user.uid);
            const subSnap = await getDoc(subDocRef);
            if (subSnap.exists()) {
              setSubscription(subSnap.data() as Subscription);
            } else {
              setSubscription(null);
            }
          } catch (subErr) {
            // Non-existent subscription or rule check
            setSubscription(null);
          }
        } catch (error) {
          console.warn('Profile sync fallback applied:', error);
          // Fallback minimal profile to allow offline/uninterrupted learner flow
          setProfile({
            id: user.uid,
            email: user.email || 'learner@pupupy.dev',
            name: user.displayName || user.email?.split('@')[0] || 'Learner',
            role: user.email === ADMIN_EMAIL ? 'ADMIN' : 'LEARNER',
            xp: 0,
            streakCount: 1,
            preferredLocale: readStoredLocale(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }
      } else {
        setProfile(null);
        setSubscription(null);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  const signInGoogle = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Google Sign In failed:', err);
      throw err;
    }
  };

  const signInEmail = async (email: string, pass: string) => {
    await logInWithEmail(email, pass);
  };

  const signUpEmail = async (email: string, pass: string, name: string) => {
    const cred = await signUpWithEmail(email, pass);
    if (cred.user) {
      const userDocRef = doc(db, 'users', cred.user.uid);
      const isInitialAdmin = cred.user.email === ADMIN_EMAIL;
      const newProfile: PupuUser = {
        id: cred.user.uid,
        email: cred.user.email || email,
        name: name || email.split('@')[0],
        role: isInitialAdmin ? 'ADMIN' : 'LEARNER',
        xp: 0,
        streakCount: 1,
        lastActivityDate: new Date().toISOString(),
        preferredLocale: readStoredLocale(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await setDoc(userDocRef, newProfile);
      setProfile(newProfile);
    }
  };

  const signOutUser = async () => {
    setSimulatedState(null);
    await logOut();
  };

  const updateLocale = async (nextLocale: Locale) => {
    userChangedLocaleRef.current = true;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      } catch {
        // ignore storage failures
      }
    }
    setLocaleState(nextLocale);
    if (profile && firebaseUser) {
      setProfile((prev) => (prev ? { ...prev, preferredLocale: nextLocale } : null));
      try {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        await updateDoc(userDocRef, {
          preferredLocale: nextLocale,
          updatedAt: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Firestore preferredLocale update deferred:', err);
      }
    } else if (profile) {
      setProfile((prev) => (prev ? { ...prev, preferredLocale: nextLocale } : null));
    }
  };

  const updateProfile = (data: Partial<PupuUser>) => {
    setProfile((prev) => (prev ? { ...prev, ...data } : null));
  };

  const simulateProfile = (role: 'LEARNER' | 'ADMIN', plus: boolean) => {
    setSimulatedState({ role, plus });
  };

  const resetSimulatedProfile = () => {
    setSimulatedState(null);
  };

  const effectiveRole = simulatedState ? simulatedState.role : profile?.role ?? 'LEARNER';
  const isAdmin = effectiveRole === 'ADMIN' || profile?.email === ADMIN_EMAIL;
  const hasPlus = simulatedState
    ? simulatedState.plus
    : subscription?.status === 'ACTIVE' || false;

  const value = useMemo(
    () => ({
      firebaseUser,
      profile,
      subscription,
      authReady,
      isAdmin,
      hasPlus,
      locale,
      signInGoogle,
      signInEmail,
      signUpEmail,
      signOutUser,
      updateLocale,
      updateProfile,
      simulateProfile,
      resetSimulatedProfile,
      isSimulated: !!simulatedState,
    }),
    [firebaseUser, profile, subscription, authReady, isAdmin, hasPlus, locale, simulatedState]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
