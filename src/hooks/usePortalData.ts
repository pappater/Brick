import { useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  clampText,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  sanitizeId,
  testConnection,
} from '../firebase';
import type {
  ClientBootcampRecord,
  ContentSourceMode,
  FastBillRecord,
  GapCategory,
  GapPriority,
  GapStatus,
  LearningProgressRecord,
  LearningTrack,
  SavedAiNoteRecord,
  SavedArticleRecord,
  StateRegion,
  StoreGap,
  StoreIntakeProfile,
  StoreRecord,
  StoreType,
} from '../types';

const LOCAL_BOOTCAMPS_KEY = 'brick_local_bootcamps_v1';
const LOCAL_SAVED_ARTICLES_KEY = 'brick_local_saved_articles_v1';
const LOCAL_SAVED_NOTES_KEY = 'brick_local_saved_notes_v1';

function clampStringList(arr: string[], maxItems: number, maxStrLen = 120): string[] {
  return arr
    .map((s) => s.trim().slice(0, maxStrLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function usePortalData() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [connectionState, setConnectionState] = useState<'checking' | 'online' | 'offline'>('checking');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [stores, setStores] = useState<StoreRecord[]>([]);
  const [selectedStoreId, setSelectedStoreId] = useState<string>('');
  const [gapsByStore, setGapsByStore] = useState<Record<string, StoreGap[]>>({});
  const [fastBillsByStore, setFastBillsByStore] = useState<Record<string, FastBillRecord[]>>({});
  const [learningProgress, setLearningProgress] = useState<Record<string, LearningProgressRecord>>({});

  const [savedBootcamps, setSavedBootcamps] = useState<ClientBootcampRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_BOOTCAMPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ClientBootcampRecord[];
        if (Array.isArray(parsed)) {
          return parsed
            .filter((item) => item.id !== 'preview-maligai-bootcamp')
            .map((item) => ({
              ...item,
              stateRegion: item.stateRegion || 'Tamil Nadu',
            }));
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [activeBootcampId, setActiveBootcampId] = useState<string>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_BOOTCAMPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ClientBootcampRecord[];
        const first = Array.isArray(parsed)
          ? parsed.find((item) => item.id !== 'preview-maligai-bootcamp')
          : undefined;
        return first?.id || '';
      }
    } catch {
      // ignore storage errors
    }
    return '';
  });
  const [seeding] = useState(false);

  const [savedArticles, setSavedArticles] = useState<SavedArticleRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SAVED_ARTICLES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedArticleRecord[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [savedNotes, setSavedNotes] = useState<SavedAiNoteRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SAVED_NOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedAiNoteRecord[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    let active = true;
    testConnection().then((status) => {
      if (active) setConnectionState(status);
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist local state when signed out
  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(LOCAL_BOOTCAMPS_KEY, JSON.stringify(savedBootcamps));
      } catch {
        // ignore quota errors
      }
    }
  }, [savedBootcamps, user]);

  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(LOCAL_SAVED_ARTICLES_KEY, JSON.stringify(savedArticles));
      } catch {
        // ignore quota errors
      }
    }
  }, [savedArticles, user]);

  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(LOCAL_SAVED_NOTES_KEY, JSON.stringify(savedNotes));
      } catch {
        // ignore quota errors
      }
    }
  }, [savedNotes, user]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        setStores([]);
        setGapsByStore({});
        setSelectedStoreId('');
        setFastBillsByStore({});
        setLearningProgress({});
      }
    });
    return unsub;
  }, []);

  // Cloud listeners when authenticated
  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid) return;

    const storesPath = 'stores';
    const storesQuery = query(
      collection(db, storesPath),
      where('ownerId', '==', uid),
      limit(20)
    );

    const unsubStores = onSnapshot(
      storesQuery,
      (snapshot) => {
        const loaded: StoreRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoreRecord, 'id'>),
        }));
        setStores(loaded);
        setSelectedStoreId((prev) => {
          if (loaded.some((s) => s.id === prev)) return prev;
          return loaded[0]?.id ?? '';
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, storesPath);
      }
    );

    const bootcampsPath = 'client_bootcamps';
    const bootcampsQuery = query(
      collection(db, bootcampsPath),
      where('ownerId', '==', uid),
      limit(30)
    );

    const unsubBootcamps = onSnapshot(
      bootcampsQuery,
      (snapshot) => {
        const loaded: ClientBootcampRecord[] = snapshot.docs.map((d) => {
          const raw = d.data() as Omit<ClientBootcampRecord, 'id'>;
          return {
            id: d.id,
            ...raw,
            stateRegion: raw.stateRegion || 'Tamil Nadu',
          };
        });
        setSavedBootcamps(loaded);
        setActiveBootcampId((prev) => {
          if (loaded.some((b) => b.id === prev)) return prev;
          return loaded[0]?.id ?? '';
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, bootcampsPath);
      }
    );

    const progressPath = `users/${uid}/learning_progress`;
    const progressQuery = query(
      collection(db, progressPath),
      where('ownerId', '==', uid),
      limit(50)
    );

    const unsubProgress = onSnapshot(
      progressQuery,
      (snapshot) => {
        const map: Record<string, LearningProgressRecord> = {};
        snapshot.docs.forEach((d) => {
          map[d.id] = d.data() as LearningProgressRecord;
        });
        setLearningProgress(map);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, progressPath);
      }
    );

    const savedArticlesPath = `users/${uid}/saved_articles`;
    const savedArticlesQuery = query(
      collection(db, savedArticlesPath),
      where('ownerId', '==', uid),
      limit(100)
    );

    const unsubSavedArticles = onSnapshot(
      savedArticlesQuery,
      (snapshot) => {
        const loaded: SavedArticleRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SavedArticleRecord, 'id'>),
        }));
        setSavedArticles(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, savedArticlesPath);
      }
    );

    const savedNotesPath = `users/${uid}/saved_notes`;
    const savedNotesQuery = query(
      collection(db, savedNotesPath),
      where('ownerId', '==', uid),
      limit(100)
    );

    const unsubSavedNotes = onSnapshot(
      savedNotesQuery,
      (snapshot) => {
        const loaded: SavedAiNoteRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SavedAiNoteRecord, 'id'>),
        }));
        setSavedNotes(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, savedNotesPath);
      }
    );

    return () => {
      unsubStores();
      unsubBootcamps();
      unsubProgress();
      unsubSavedArticles();
      unsubSavedNotes();
    };
  }, [authReady, user?.uid]);

  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid || !selectedStoreId) return;
    if (!stores.some((s) => s.id === selectedStoreId)) return;

    const gapsPath = `stores/${selectedStoreId}/gaps`;
    const gapsQuery = query(
      collection(db, gapsPath),
      where('ownerId', '==', uid),
      limit(50)
    );

    const unsubGaps = onSnapshot(
      gapsQuery,
      (snapshot) => {
        const list: StoreGap[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoreGap, 'id'>),
        }));
        setGapsByStore((prev) => ({ ...prev, [selectedStoreId]: list }));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, gapsPath);
      }
    );

    return () => {
      unsubGaps();
    };
  }, [authReady, user?.uid, selectedStoreId, stores]);

  // Auto-dismiss auth notice after 8 seconds
  useEffect(() => {
    if (!authError) return;
    const timer = window.setTimeout(() => {
      setAuthError(null);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [authError]);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (signingIn) return;
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code || '')
          : '';
      const host = typeof window !== 'undefined' ? window.location.hostname : '';

      let message = 'Unable to sign in with Google. Please try again.';
      if (code === 'auth/unauthorized-domain') {
        message = `This domain (${host || 'current URL'}) is not authorized in Firebase Authentication. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`;
      } else if (code === 'auth/popup-blocked') {
        message = 'Your browser blocked the Google sign-in popup. Allow popups for this site and click Sign in again.';
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        message = 'Sign-in popup was closed before finishing. Click Sign in to try again.';
      } else if (code === 'auth/network-request-failed') {
        message = 'Network issue while contacting Google sign-in. Check your connection and retry.';
      } else if (code === 'auth/operation-not-allowed') {
        message = 'Google sign-in is disabled for this Firebase project. Enable it in Firebase Console → Authentication → Sign-in method.';
      } else if (error instanceof Error && error.message) {
        message = error.message;
      }
      setAuthError(message);
    } finally {
      setSigningIn(false);
    }
  }, [signingIn]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const saveClientBootcamp = useCallback(
    async (profile: StoreIntakeProfile, existingId?: string): Promise<string> => {
      const safeId = existingId
        ? sanitizeId(existingId, 'bootcamp')
        : sanitizeId(`${profile.storeType}-${Date.now()}`, 'bootcamp');

      const existingMatch = savedBootcamps.find((b) => b.id === safeId);

      const sanitizedPayload = {
        ownerId: user?.uid || 'preview',
        storeName: clampText(profile.storeName, 120, profile.storeType === 'maligai' ? 'Provision Store' : 'Supermarket'),
        ownerName: clampText(profile.ownerName, 100),
        storeType: profile.storeType,
        maturityLevel: clampText(profile.maturityLevel, 100, 'Stabilizing'),
        stateRegion: (
          profile.stateRegion === 'Kerala' || profile.stateRegion === 'Andhra Pradesh'
            ? profile.stateRegion
            : 'Tamil Nadu'
        ) as StateRegion,
        districtTier: clampText(profile.districtTier, 100, 'Tier-2 / 3 Town'),
        localityName: clampText(profile.localityName, 100),
        catchment: clampText(profile.catchment, 80, 'Residential'),
        customerSegments: clampStringList(profile.customerSegments, 10),
        peakRush: clampStringList(profile.peakRush, 6),
        competition: clampStringList(profile.competition, 6),
        storeArea: clampText(profile.storeArea, 40, '250–600 sq.ft'),
        dailyBills: Math.max(1, Math.min(5000, Math.round(profile.dailyBills || 100))),
        avgBillValue: Math.max(10, Math.min(50000, Math.round(profile.avgBillValue || 250))),
        billingTech: clampStringList(profile.billingTech, 8),
        categories: clampStringList(profile.categories, 12),
        headaches: clampStringList(profile.headaches, 10),
        teamSize: clampText(profile.teamSize, 40, '1–2 helpers'),
        staffExperience: clampText(profile.staffExperience, 80, 'Zero experience / brand-new hires'),
        staffGaps: clampStringList(profile.staffGaps, 8),
        dailyLearningTime: clampText(profile.dailyLearningTime, 40, '30–45 min/day'),
        registrations: clampStringList(profile.registrations, 10),
        moneyWorries: clampStringList(profile.moneyWorries, 10),
        offerWillingness: clampText(profile.offerWillingness, 80, 'Margin-safe bundles only'),
        digitalAssets: clampStringList(profile.digitalAssets, 10),
        topGoals: clampStringList(profile.topGoals, 3),
        languageTone: profile.languageTone,
        deliveryPace: profile.deliveryPace,
        completedStepIds: clampStringList(existingMatch?.completedStepIds || [], 150),
      };

      if (!user?.uid) {
        const record: ClientBootcampRecord = { id: safeId, ...sanitizedPayload };
        setSavedBootcamps((prev) => {
          const exists = prev.some((b) => b.id === safeId);
          return exists ? prev.map((b) => (b.id === safeId ? record : b)) : [record, ...prev];
        });
        setActiveBootcampId(safeId);
        return safeId;
      }

      const path = `client_bootcamps/${safeId}`;
      try {
        if (existingMatch) {
          const { ownerId: _o, ...updatable } = sanitizedPayload;
          await updateDoc(doc(db, 'client_bootcamps', safeId), {
            ...updatable,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, 'client_bootcamps', safeId), {
            ...sanitizedPayload,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        setActiveBootcampId(safeId);
        return safeId;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user?.uid, savedBootcamps]
  );

  const toggleBootcampSopStep = useCallback(
    async (bootcampId: string, stepId: string) => {
      const target = savedBootcamps.find((b) => b.id === bootcampId);
      if (!target) return;

      const current = target.completedStepIds || [];
      const nextList = current.includes(stepId)
        ? current.filter((id) => id !== stepId)
        : clampStringList([...current, stepId], 150);

      if (!user?.uid) {
        setSavedBootcamps((prev) =>
          prev.map((b) => (b.id === bootcampId ? { ...b, completedStepIds: nextList } : b))
        );
        return;
      }

      const path = `client_bootcamps/${bootcampId}`;
      try {
        await updateDoc(doc(db, 'client_bootcamps', bootcampId), {
          completedStepIds: nextList,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [savedBootcamps, user?.uid]
  );

  const deleteClientBootcamp = useCallback(
    async (bootcampId: string) => {
      if (!user?.uid) {
        setSavedBootcamps((prev) => prev.filter((b) => b.id !== bootcampId));
        if (activeBootcampId === bootcampId) {
          setActiveBootcampId('');
        }
        return;
      }
      const path = `client_bootcamps/${bootcampId}`;
      try {
        await deleteDoc(doc(db, 'client_bootcamps', bootcampId));
        if (activeBootcampId === bootcampId) {
          setActiveBootcampId('');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user?.uid, activeBootcampId]
  );

  const seedStarterClients = useCallback(async () => {
    // Starter demo seeding disabled — users configure stores from scratch.
  }, []);

  const addStore = useCallback(
    async (input: {
      name: string;
      storeType: StoreType;
      posStatus: string;
      primaryGoal: string;
      whatsappNumber: string;
    }) => {
      const safeId = sanitizeId(`${input.storeType}-${Date.now()}`, 'store');
      const payload = {
        ownerId: user?.uid || 'preview',
        name: clampText(input.name, 120, 'New Client Store'),
        storeType: input.storeType,
        stage: input.storeType === 'supermarket' ? 'Phase 1 · POS Audit' : 'Phase 1 · Manual Counter Upgrade',
        posStatus: clampText(input.posStatus, 120, 'Initial Setup'),
        primaryGoal: clampText(input.primaryGoal, 240, 'Increase daily sales & speed'),
        whatsappNumber: clampText(input.whatsappNumber, 30),
      };

      if (!user?.uid) {
        const localStore: StoreRecord = { id: safeId, ...payload };
        setStores((prev) => [...prev, localStore]);
        setSelectedStoreId(safeId);
        return;
      }

      const path = `stores/${safeId}`;
      try {
        await setDoc(doc(db, 'stores', safeId), {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setSelectedStoreId(safeId);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [user?.uid]
  );

  const addGap = useCallback(
    async (
      storeId: string,
      input: {
        title: string;
        category: GapCategory;
        priority: GapPriority;
        notes: string;
        actionPlan: string;
      }
    ) => {
      const safeGapId = sanitizeId(`gap-${Date.now()}`, 'gap');
      const payload = {
        ownerId: user?.uid || 'preview',
        storeId,
        title: clampText(input.title, 160, 'New Issue'),
        category: input.category,
        priority: input.priority,
        status: 'open' as GapStatus,
        notes: clampText(input.notes, 600),
        actionPlan: clampText(input.actionPlan, 600),
      };

      if (!user?.uid) {
        setGapsByStore((prev) => ({
          ...prev,
          [storeId]: [{ id: safeGapId, ...payload }, ...(prev[storeId] || [])],
        }));
        return;
      }

      const path = `stores/${storeId}/gaps/${safeGapId}`;
      try {
        await setDoc(doc(db, `stores/${storeId}/gaps`, safeGapId), {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [user?.uid]
  );

  const updateGap = useCallback(
    async (
      storeId: string,
      gapId: string,
      updates: Partial<Pick<StoreGap, 'title' | 'category' | 'priority' | 'status' | 'notes' | 'actionPlan'>>
    ) => {
      if (!user?.uid) {
        setGapsByStore((prev) => ({
          ...prev,
          [storeId]: (prev[storeId] || []).map((g) =>
            g.id === gapId ? { ...g, ...updates } : g
          ),
        }));
        return;
      }

      const sanitized: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (updates.title !== undefined) sanitized.title = clampText(updates.title, 160, 'Untitled');
      if (updates.category !== undefined) sanitized.category = updates.category;
      if (updates.priority !== undefined) sanitized.priority = updates.priority;
      if (updates.status !== undefined) sanitized.status = updates.status;
      if (updates.notes !== undefined) sanitized.notes = clampText(updates.notes, 600);
      if (updates.actionPlan !== undefined) sanitized.actionPlan = clampText(updates.actionPlan, 600);

      const path = `stores/${storeId}/gaps/${gapId}`;
      try {
        await updateDoc(doc(db, `stores/${storeId}/gaps`, gapId), sanitized);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [user?.uid]
  );

  const deleteGap = useCallback(
    async (storeId: string, gapId: string) => {
      if (!user?.uid) {
        setGapsByStore((prev) => ({
          ...prev,
          [storeId]: (prev[storeId] || []).filter((g) => g.id !== gapId),
        }));
        return;
      }
      const path = `stores/${storeId}/gaps/${gapId}`;
      try {
        await deleteDoc(doc(db, `stores/${storeId}/gaps`, gapId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user?.uid]
  );

  const upsertLearningProgress = useCallback(
    async (
      moduleId: string,
      track: LearningTrack,
      completed: boolean,
      confidenceScore: number
    ) => {
      const safeModuleId = sanitizeId(moduleId, 'mod').slice(0, 80);
      const clampedScore = Math.max(1, Math.min(5, Math.round(confidenceScore)));

      if (!user?.uid) {
        setLearningProgress((prev) => ({
          ...prev,
          [safeModuleId]: {
            ownerId: 'preview',
            moduleId: safeModuleId,
            track,
            completed,
            confidenceScore: clampedScore,
          },
        }));
        return;
      }

      const existing = learningProgress[safeModuleId];
      const path = `users/${user.uid}/learning_progress/${safeModuleId}`;
      try {
        if (existing) {
          await updateDoc(doc(db, `users/${user.uid}/learning_progress`, safeModuleId), {
            completed,
            confidenceScore: clampedScore,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, `users/${user.uid}/learning_progress`, safeModuleId), {
            ownerId: user.uid,
            moduleId: safeModuleId,
            track,
            completed,
            confidenceScore: clampedScore,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user?.uid, learningProgress]
  );

  const toggleSaveArticle = useCallback(
    async (input: {
      itemId: string;
      kind: 'news' | 'classic' | 'job' | 'tool';
      title: string;
      url: string;
      source: string;
      regionOrCompany: string;
      summary: string;
      publishedAt: string;
    }): Promise<boolean> => {
      const safeId = sanitizeId(input.itemId, 'saved').slice(0, 120);
      const exists = savedArticles.some((a) => a.id === safeId || a.itemId === safeId);

      if (!user?.uid) {
        if (exists) {
          setSavedArticles((prev) => prev.filter((a) => a.id !== safeId && a.itemId !== safeId));
          return false;
        }
        const localRec: SavedArticleRecord = {
          id: safeId,
          ownerId: 'preview',
          itemId: safeId,
          kind: input.kind,
          title: clampText(input.title, 240, 'Saved Retail Item'),
          url: clampText(input.url, 500, 'https://news.google.com'),
          source: clampText(input.source, 120, 'Brick'),
          regionOrCompany: clampText(input.regionOrCompany, 120, 'Retail'),
          summary: clampText(input.summary, 600),
          publishedAt: clampText(input.publishedAt, 60, new Date().toISOString()),
        };
        setSavedArticles((prev) => [localRec, ...prev]);
        return true;
      }

      const path = `users/${user.uid}/saved_articles/${safeId}`;
      try {
        if (exists) {
          await deleteDoc(doc(db, `users/${user.uid}/saved_articles`, safeId));
          return false;
        }
        await setDoc(doc(db, `users/${user.uid}/saved_articles`, safeId), {
          ownerId: user.uid,
          itemId: safeId,
          kind: input.kind,
          title: clampText(input.title, 240, 'Saved Retail Item'),
          url: clampText(input.url, 500, 'https://news.google.com'),
          source: clampText(input.source, 120, 'Brick'),
          regionOrCompany: clampText(input.regionOrCompany, 120, 'Retail'),
          summary: clampText(input.summary, 600),
          publishedAt: clampText(input.publishedAt, 60, new Date().toISOString()),
          savedAt: serverTimestamp(),
        });
        return true;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [savedArticles, user?.uid]
  );

  const saveAiNote = useCallback(
    async (input: {
      chapterId: string;
      chapterTitle: string;
      snippetType: SavedAiNoteRecord['snippetType'];
      content: string;
      stateRegion: string;
      sourceMode: ContentSourceMode;
    }): Promise<string> => {
      const cleanedContent = clampText(input.content, 1200, 'Retail Insight');
      const existing = savedNotes.find(
        (n) =>
          n.chapterId === input.chapterId &&
          n.snippetType === input.snippetType &&
          n.content === cleanedContent
      );
      if (existing) return existing.id;

      const safeChapterId = sanitizeId(input.chapterId, 'ch').slice(0, 80);
      const safeId = sanitizeId(`note-${safeChapterId}-${Date.now()}`, 'note').slice(0, 120);

      if (!user?.uid) {
        const localNote: SavedAiNoteRecord = {
          id: safeId,
          ownerId: 'preview',
          chapterId: safeChapterId,
          chapterTitle: clampText(input.chapterTitle, 160, 'Chapter Insight'),
          snippetType: input.snippetType,
          content: cleanedContent,
          stateRegion: clampText(input.stateRegion, 60, 'Tamil Nadu'),
          sourceMode: input.sourceMode,
        };
        setSavedNotes((prev) => [localNote, ...prev]);
        return safeId;
      }

      const path = `users/${user.uid}/saved_notes/${safeId}`;
      try {
        await setDoc(doc(db, `users/${user.uid}/saved_notes`, safeId), {
          ownerId: user.uid,
          chapterId: safeChapterId,
          chapterTitle: clampText(input.chapterTitle, 160, 'Chapter Insight'),
          snippetType: input.snippetType,
          content: cleanedContent,
          stateRegion: clampText(input.stateRegion, 60, 'Tamil Nadu'),
          sourceMode: input.sourceMode,
          savedAt: serverTimestamp(),
        });
        return safeId;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [savedNotes, user?.uid]
  );

  const deleteSavedNote = useCallback(
    async (noteId: string) => {
      if (!user?.uid) {
        setSavedNotes((prev) => prev.filter((n) => n.id !== noteId));
        return;
      }
      const path = `users/${user.uid}/saved_notes/${noteId}`;
      try {
        await deleteDoc(doc(db, `users/${user.uid}/saved_notes`, noteId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user?.uid]
  );

  return {
    authReady,
    user,
    connectionState,
    authError,
    clearAuthError,
    signingIn,
    stores,
    selectedStoreId,
    setSelectedStoreId,
    gapsByStore,
    fastBillsByStore,
    learningProgress,
    savedBootcamps,
    activeBootcampId,
    setActiveBootcampId,
    savedArticles,
    savedNotes,
    seeding,
    signInWithGoogle,
    signOutUser,
    saveClientBootcamp,
    toggleBootcampSopStep,
    deleteClientBootcamp,
    toggleSaveArticle,
    saveAiNote,
    deleteSavedNote,
    seedStarterClients,
    addStore,
    addGap,
    updateGap,
    deleteGap,
    upsertLearningProgress,
  };
}
