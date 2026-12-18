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
import { STARTER_GAPS, STARTER_STORES } from '../data/retailKnowledge';
import { DEFAULT_INTAKE_PROFILE } from '../data/tnBootcampRepo';
import type {
  ClientBootcampRecord,
  FastBillRecord,
  GapCategory,
  GapPriority,
  GapStatus,
  LearningProgressRecord,
  LearningTrack,
  StateRegion,
  StoreGap,
  StoreIntakeProfile,
  StoreRecord,
  StoreType,
} from '../types';

const LOCAL_BOOTCAMPS_KEY = 'kadaigrowth_local_bootcamps_v1';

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

  const [stores, setStores] = useState<StoreRecord[]>(() =>
    STARTER_STORES.map((s) => ({ ...s, ownerId: 'preview' }))
  );
  const [selectedStoreId, setSelectedStoreId] = useState<string>('client-supermarket');
  const [gapsByStore, setGapsByStore] = useState<Record<string, StoreGap[]>>(() => {
    const grouped: Record<string, StoreGap[]> = {};
    for (const gap of STARTER_GAPS) {
      grouped[gap.storeId] = grouped[gap.storeId] || [];
      grouped[gap.storeId].push({ ...gap, ownerId: 'preview' });
    }
    return grouped;
  });
  const [fastBillsByStore, setFastBillsByStore] = useState<Record<string, FastBillRecord[]>>({});
  const [learningProgress, setLearningProgress] = useState<Record<string, LearningProgressRecord>>({});

  const [savedBootcamps, setSavedBootcamps] = useState<ClientBootcampRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_BOOTCAMPS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ClientBootcampRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item) => ({
            ...item,
            stateRegion: item.stateRegion || 'Tamil Nadu',
          }));
        }
      }
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'preview-maligai-bootcamp',
        ownerId: 'preview',
        ...DEFAULT_INTAKE_PROFILE,
        completedStepIds: [],
      },
    ];
  });
  const [activeBootcampId, setActiveBootcampId] = useState<string>('preview-maligai-bootcamp');
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    let active = true;
    testConnection().then((status) => {
      if (active) setConnectionState(status);
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist local bootcamps when signed out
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
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (!currentUser) {
        setStores(STARTER_STORES.map((s) => ({ ...s, ownerId: 'preview' })));
        const grouped: Record<string, StoreGap[]> = {};
        for (const gap of STARTER_GAPS) {
          grouped[gap.storeId] = grouped[gap.storeId] || [];
          grouped[gap.storeId].push({ ...gap, ownerId: 'preview' });
        }
        setGapsByStore(grouped);
        setSelectedStoreId('client-supermarket');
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

    return () => {
      unsubStores();
      unsubBootcamps();
      unsubProgress();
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

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setAuthError(message);
    }
  }, []);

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
    const uid = user?.uid;
    if (!uid) return;
    setSeeding(true);
    try {
      const batch = writeBatch(db);
      for (const store of STARTER_STORES) {
        const safeStoreId = sanitizeId(`${store.id}-${uid.slice(0, 6)}`, 'store');
        const storeRef = doc(db, 'stores', safeStoreId);
        batch.set(storeRef, {
          ownerId: uid,
          name: clampText(store.name, 120, 'Client Store'),
          storeType: store.storeType,
          stage: clampText(store.stage, 80, 'Phase 1'),
          posStatus: clampText(store.posStatus, 120, 'Active'),
          primaryGoal: clampText(store.primaryGoal, 240, 'Improve sales'),
          whatsappNumber: clampText(store.whatsappNumber, 30),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const matchingGaps = STARTER_GAPS.filter((g) => g.storeId === store.id);
        for (const gap of matchingGaps) {
          const safeGapId = sanitizeId(gap.id, 'gap');
          const gapRef = doc(db, `stores/${safeStoreId}/gaps`, safeGapId);
          batch.set(gapRef, {
            ownerId: uid,
            storeId: safeStoreId,
            title: clampText(gap.title, 160, 'Store Gap'),
            category: gap.category,
            priority: gap.priority,
            status: gap.status,
            notes: clampText(gap.notes, 600),
            actionPlan: clampText(gap.actionPlan, 600),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'stores/seedBatch');
    } finally {
      setSeeding(false);
    }
  }, [user?.uid]);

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

  return {
    authReady,
    user,
    connectionState,
    authError,
    stores,
    selectedStoreId,
    setSelectedStoreId,
    gapsByStore,
    fastBillsByStore,
    learningProgress,
    savedBootcamps,
    activeBootcampId,
    setActiveBootcampId,
    seeding,
    signInWithGoogle,
    signOutUser,
    saveClientBootcamp,
    toggleBootcampSopStep,
    deleteClientBootcamp,
    seedStarterClients,
    addStore,
    addGap,
    updateGap,
    deleteGap,
    upsertLearningProgress,
  };
}
