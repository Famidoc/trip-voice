import { createContext, useContext, useEffect, useState, useCallback, useMemo, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import type {
  AppSettings,
  BackupPayload,
  Lesson,
  SavedPhrase,
  ThemeMode,
  TranslationEntry,
  UserProfile,
} from '../types';
import { addDays, formatLocalDate, updateStreak } from '../utils/schedule';
import { auth, db, googleProvider, isFirebaseConfigured } from './firebase';

const STORAGE_KEYS = {
  profile: 'tripvoice-profile-v1',
  customLessons: 'tripvoice-custom-lessons-v1',
  savedPhrases: 'tripvoice-saved-phrases-v1',
  history: 'tripvoice-history-v1',
  settings: 'tripvoice-settings-v1',
  theme: 'tripvoice-color-scheme',
};

const MAX_HISTORY = 100;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

function createDefaultProfile(): UserProfile {
  return {
    departureDate: addDays(new Date(), 150),
    destination: '歐美自由行',
    completedLessonIds: [],
    streak: 0,
    lastStudyDate: null,
    defaultAccent: 'US',
    defaultTargetLang: 'English',
    updatedAt: Date.now(),
  };
}

function createDefaultSettings(): AppSettings {
  let theme: ThemeMode = 'system';
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.theme);
    if (raw === 'light' || raw === 'dark') theme = raw;
  } catch {
    // ignore
  }
  const stored = readJson<Partial<AppSettings>>(STORAGE_KEYS.settings, {});
  return {
    customGeminiKey: stored.customGeminiKey ?? '',
    geminiModel: stored.geminiModel ?? 'gemini-flash-latest',
    preferOfflineTts: stored.preferOfflineTts ?? false,
    theme,
    autoVad: stored.autoVad ?? true,
    subtitleFontSize: stored.subtitleFontSize ?? 'normal',
  };
}

export interface AppStateContextValue {
  user: User | null;
  authLoading: boolean;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  firebaseEnabled: boolean;
  isOnline: boolean;
  profile: UserProfile;
  customLessons: Lesson[];
  savedPhrases: SavedPhrase[];
  translationHistory: TranslationEntry[];
  settings: AppSettings;
  signInGoogle: () => Promise<void>;
  signOutGoogle: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleLessonComplete: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  addCustomLesson: (lesson: Lesson) => void;
  removeCustomLesson: (lessonId: string) => void;
  savePhrase: (item: Omit<SavedPhrase, 'id' | 'createdAt'>) => void;
  removeSavedPhrase: (id: string) => void;
  togglePinEmergency: (id: string) => void;
  addTranslationEntry: (entry: Omit<TranslationEntry, 'id' | 'createdAt'>) => void;
  clearTranslationHistory: () => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  exportBackup: () => BackupPayload;
  importBackup: (payload: BackupPayload) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function applyThemeMeta(theme: ThemeMode): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', theme === 'system' ? 'light dark' : theme);
  }
  try {
    if (theme === 'system') {
      localStorage.removeItem(STORAGE_KEYS.theme);
    } else {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    }
  } catch {
    // ignore
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  const [profile, setProfile] = useState<UserProfile>(() =>
    readJson<UserProfile>(STORAGE_KEYS.profile, createDefaultProfile()),
  );
  const [customLessons, setCustomLessons] = useState<Lesson[]>(() =>
    readJson<Lesson[]>(STORAGE_KEYS.customLessons, []),
  );
  const [savedPhrases, setSavedPhrases] = useState<SavedPhrase[]>(() =>
    readJson<SavedPhrase[]>(STORAGE_KEYS.savedPhrases, []),
  );
  const [translationHistory, setTranslationHistory] = useState<TranslationEntry[]>(() =>
    readJson<TranslationEntry[]>(STORAGE_KEYS.history, []),
  );
  const [settings, setSettings] = useState<AppSettings>(() => createDefaultSettings());

  // Network listeners
  useEffect(() => {
    const onUp = () => setIsOnline(true);
    const onDown = () => setIsOnline(false);
    window.addEventListener('online', onUp);
    window.addEventListener('offline', onDown);
    return () => {
      window.removeEventListener('online', onUp);
      window.removeEventListener('offline', onDown);
    };
  }, []);

  // Cross-tab theme sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.theme) {
        const next: ThemeMode = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system';
        setSettings((prev) => ({ ...prev, theme: next }));
        applyThemeMeta(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Persist to localStorage
  useEffect(() => writeJson(STORAGE_KEYS.profile, profile), [profile]);
  useEffect(() => writeJson(STORAGE_KEYS.customLessons, customLessons), [customLessons]);
  useEffect(() => writeJson(STORAGE_KEYS.savedPhrases, savedPhrases), [savedPhrases]);
  useEffect(() => writeJson(STORAGE_KEYS.history, translationHistory), [translationHistory]);
  useEffect(() => {
    writeJson(STORAGE_KEYS.settings, {
      customGeminiKey: settings.customGeminiKey,
      geminiModel: settings.geminiModel,
      preferOfflineTts: settings.preferOfflineTts,
      autoVad: settings.autoVad,
      subtitleFontSize: settings.subtitleFontSize,
    });
    applyThemeMeta(settings.theme);
  }, [settings]);

  // Helper to sync profile to Firestore
  const pushProfile = useCallback(async (uid: string, next: UserProfile) => {
    if (!db) return;
    try {
      setSyncStatus('syncing');
      await setDoc(doc(db, 'users', uid, 'profile', 'main'), next, { merge: true });
      setSyncStatus('synced');
    } catch {
      setSyncStatus('error');
    }
  }, []);

  // Firebase Auth listener + initial merge
  useEffect(() => {
    if (!auth || !db) {
      setAuthLoading(false);
      return;
    }
    const firestore = db;
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
      if (!nextUser) {
        setSyncStatus('local');
        return;
      }

      try {
        setSyncStatus('syncing');
        const profileRef = doc(firestore, 'users', nextUser.uid, 'profile', 'main');
        const snap = await getDoc(profileRef);
        if (snap.exists()) {
          const remote = snap.data() as UserProfile;
          setProfile((local) => {
            const mergedIds = Array.from(
              new Set([...(local.completedLessonIds ?? []), ...(remote.completedLessonIds ?? [])]),
            );
            const newest = (remote.updatedAt ?? 0) >= (local.updatedAt ?? 0) ? remote : local;
            const merged: UserProfile = {
              ...newest,
              completedLessonIds: mergedIds,
              streak: Math.max(local.streak, remote.streak ?? 0),
              updatedAt: Date.now(),
            };
            void setDoc(profileRef, merged, { merge: true });
            return merged;
          });
        } else {
          const currentLocal = readJson<UserProfile>(STORAGE_KEYS.profile, createDefaultProfile());
          await setDoc(profileRef, currentLocal, { merge: true });
        }

        // Merge custom lessons bidirectionally (upload local-only lessons)
        const localLessons = readJson<Lesson[]>(STORAGE_KEYS.customLessons, []);
        const lessonSnaps = await getDocs(collection(firestore, 'users', nextUser.uid, 'customLessons'));
        const remoteLessons = lessonSnaps.docs.map((d) => d.data() as Lesson);
        const remoteLessonIds = new Set(remoteLessons.map((l) => l.id));
        const localOnlyLessons = localLessons.filter((l) => !remoteLessonIds.has(l.id));
        if (localOnlyLessons.length > 0) {
          await Promise.all(
            localOnlyLessons.map((l) =>
              setDoc(doc(firestore, 'users', nextUser.uid, 'customLessons', l.id), l, { merge: true }),
            ),
          );
        }
        if (remoteLessons.length > 0 || localOnlyLessons.length > 0) {
          setCustomLessons((local) => {
            const map = new Map<string, Lesson>();
            for (const l of local) map.set(l.id, l);
            for (const r of remoteLessons) map.set(r.id, r);
            return Array.from(map.values());
          });
        }

        // Merge saved phrases bidirectionally (upload local-only phrases)
        const localPhrases = readJson<SavedPhrase[]>(STORAGE_KEYS.savedPhrases, []);
        const phraseSnaps = await getDocs(collection(firestore, 'users', nextUser.uid, 'savedPhrases'));
        const remotePhrases = phraseSnaps.docs.map((d) => d.data() as SavedPhrase);
        const remotePhraseIds = new Set(remotePhrases.map((p) => p.id));
        const localOnlyPhrases = localPhrases.filter((p) => !remotePhraseIds.has(p.id));
        if (localOnlyPhrases.length > 0) {
          await Promise.all(
            localOnlyPhrases.map((p) =>
              setDoc(doc(firestore, 'users', nextUser.uid, 'savedPhrases', p.id), p, { merge: true }),
            ),
          );
        }
        if (remotePhrases.length > 0 || localOnlyPhrases.length > 0) {
          setSavedPhrases((local) => {
            const map = new Map<string, SavedPhrase>();
            for (const p of local) map.set(p.id, p);
            for (const r of remotePhrases) map.set(r.id, r);
            return Array.from(map.values()).sort((a, b) => b.createdAt - a.createdAt);
          });
        }

        setSyncStatus('synced');
      } catch {
        setSyncStatus('error');
      }
    });
    return () => unsub();
  }, []);

  const signInGoogle = useCallback(async () => {
    if (!auth || !googleProvider) {
      throw new Error('尚未設定 Firebase 連線資訊，請參閱 FIREBASE_SETUP.md。');
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      if (code === 'auth/unauthorized-domain') {
        throw new Error('此網域尚未加入 Firebase Authentication Authorized domains，請先聯繫站長完成授權設定。');
      }
      throw err;
    }
  }, []);

  const signOutGoogle = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setProfile((prev) => {
        const next: UserProfile = { ...prev, ...patch, updatedAt: Date.now() };
        if (user) void pushProfile(user.uid, next);
        return next;
      });
    },
    [user, pushProfile],
  );

  const markLessonComplete = useCallback(
    (lessonId: string) => {
      setProfile((prev) => {
        if (prev.completedLessonIds.includes(lessonId)) return prev;
        const nextStreak = updateStreak(prev.streak, prev.lastStudyDate, formatLocalDate(new Date()));
        const next: UserProfile = {
          ...prev,
          completedLessonIds: [...prev.completedLessonIds, lessonId],
          streak: nextStreak.streak,
          lastStudyDate: nextStreak.lastStudyDate,
          updatedAt: Date.now(),
        };
        if (user) void pushProfile(user.uid, next);
        return next;
      });
    },
    [user, pushProfile],
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      setProfile((prev) => {
        const exists = prev.completedLessonIds.includes(lessonId);
        const ids = exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId];
        const nextStreak = exists
          ? { streak: prev.streak, lastStudyDate: prev.lastStudyDate }
          : updateStreak(prev.streak, prev.lastStudyDate, formatLocalDate(new Date()));
        const next: UserProfile = {
          ...prev,
          completedLessonIds: ids,
          streak: nextStreak.streak,
          lastStudyDate: nextStreak.lastStudyDate,
          updatedAt: Date.now(),
        };
        if (user) void pushProfile(user.uid, next);
        return next;
      });
    },
    [user, pushProfile],
  );

  const addCustomLesson = useCallback(
    (lesson: Lesson) => {
      setCustomLessons((prev) => [lesson, ...prev.filter((l) => l.id !== lesson.id)]);
      if (user && db) {
        void setDoc(doc(db, 'users', user.uid, 'customLessons', lesson.id), lesson);
      }
    },
    [user],
  );

  const removeCustomLesson = useCallback(
    (lessonId: string) => {
      setCustomLessons((prev) => prev.filter((l) => l.id !== lessonId));
      if (user && db) {
        void deleteDoc(doc(db, 'users', user.uid, 'customLessons', lessonId));
      }
    },
    [user],
  );

  const savePhrase = useCallback(
    (item: Omit<SavedPhrase, 'id' | 'createdAt'>) => {
      setSavedPhrases((prev) => {
        const existing = prev.find((p) => p.en.trim().toLowerCase() === item.en.trim().toLowerCase());
        if (existing) return prev;
        const created: SavedPhrase = {
          ...item,
          id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: Date.now(),
        };
        if (user && db) {
          void setDoc(doc(db, 'users', user.uid, 'savedPhrases', created.id), created);
        }
        return [created, ...prev];
      });
    },
    [user],
  );

  const removeSavedPhrase = useCallback(
    (id: string) => {
      setSavedPhrases((prev) => prev.filter((p) => p.id !== id));
      if (user && db) {
        void deleteDoc(doc(db, 'users', user.uid, 'savedPhrases', id));
      }
    },
    [user],
  );

  const togglePinEmergency = useCallback(
    (id: string) => {
      setSavedPhrases((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const updated = { ...p, pinnedEmergency: !p.pinnedEmergency };
          if (user && db) {
            void setDoc(doc(db, 'users', user.uid, 'savedPhrases', updated.id), updated, { merge: true });
          }
          return updated;
        }),
      );
    },
    [user],
  );

  const addTranslationEntry = useCallback(
    (entry: Omit<TranslationEntry, 'id' | 'createdAt'>) => {
      const created: TranslationEntry = {
        ...entry,
        id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      // Keep translation history local-only so live subtitles don't burn Firestore write quotas
      setTranslationHistory((prev) => [created, ...prev].slice(0, MAX_HISTORY));
    },
    [],
  );

  const clearTranslationHistory = useCallback(() => {
    setTranslationHistory([]);
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const exportBackup = useCallback((): BackupPayload => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      customLessons,
      savedPhrases,
      translationHistory,
    };
  }, [profile, customLessons, savedPhrases, translationHistory]);

  const importBackup = useCallback(
    (payload: BackupPayload) => {
      if (payload.profile) {
        const mergedProfile: UserProfile = {
          ...createDefaultProfile(),
          ...payload.profile,
          updatedAt: Date.now(),
        };
        setProfile(mergedProfile);
        if (user) void pushProfile(user.uid, mergedProfile);
      }
      if (Array.isArray(payload.customLessons)) {
        setCustomLessons(payload.customLessons);
        if (user && db) {
          const firestore = db;
          for (const lesson of payload.customLessons) {
            void setDoc(doc(firestore, 'users', user.uid, 'customLessons', lesson.id), lesson, {
              merge: true,
            });
          }
        }
      }
      if (Array.isArray(payload.savedPhrases)) {
        setSavedPhrases(payload.savedPhrases);
        if (user && db) {
          const firestore = db;
          for (const phrase of payload.savedPhrases) {
            void setDoc(doc(firestore, 'users', user.uid, 'savedPhrases', phrase.id), phrase, {
              merge: true,
            });
          }
        }
      }
      if (Array.isArray(payload.translationHistory)) {
        setTranslationHistory(payload.translationHistory.slice(0, MAX_HISTORY));
      }
    },
    [user, pushProfile],
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      user,
      authLoading,
      syncStatus,
      firebaseEnabled: isFirebaseConfigured,
      isOnline,
      profile,
      customLessons,
      savedPhrases,
      translationHistory,
      settings,
      signInGoogle,
      signOutGoogle,
      updateProfile,
      toggleLessonComplete,
      markLessonComplete,
      addCustomLesson,
      removeCustomLesson,
      savePhrase,
      removeSavedPhrase,
      togglePinEmergency,
      addTranslationEntry,
      clearTranslationHistory,
      updateSettings,
      exportBackup,
      importBackup,
    }),
    [
      user,
      authLoading,
      syncStatus,
      isOnline,
      profile,
      customLessons,
      savedPhrases,
      translationHistory,
      settings,
      signInGoogle,
      signOutGoogle,
      updateProfile,
      toggleLessonComplete,
      markLessonComplete,
      addCustomLesson,
      removeCustomLesson,
      savePhrase,
      removeSavedPhrase,
      togglePinEmergency,
      addTranslationEntry,
      clearTranslationHistory,
      updateSettings,
      exportBackup,
      importBackup,
    ],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
