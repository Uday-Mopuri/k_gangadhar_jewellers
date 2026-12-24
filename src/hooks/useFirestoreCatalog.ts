import { useCallback, useEffect, useMemo, useState } from 'react';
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
  getDoc,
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
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrapAdminEmail,
  OperationType,
} from '../firebase';
import { HERITAGE_CATALOG_SEED } from '../data/heritageCatalog';
import type { Ornament, OrnamentCategory, OrnamentFormInput } from '../types/ornament';
import { buildDocumentIdFromSku, validateOrnamentInput } from '../utils/validation';

const ORNAMENTS_COLLECTION = 'ornaments';
const CATALOG_META_COLLECTION = 'catalogMeta';

export function useFirestoreCatalog() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const [firestoreOrnaments, setFirestoreOrnaments] = useState<Ornament[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [seededInDb, setSeededInDb] = useState<boolean>(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [fatalError, setFatalError] = useState<Error | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Track Auth state and verify admin privilege cleanly
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (isBootstrapAdminEmail(currentUser.email)) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminRef = doc(db, 'admins', currentUser.uid);
        const snap = await getDoc(adminRef);
        setIsAdmin(snap.exists() && snap.data()?.role === 'admin');
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // Live bounded Firestore catalog subscription (gated on authReady)
  useEffect(() => {
    if (!authReady) return;

    setLoadingCatalog(true);
    const ornamentsRef = collection(db, ORNAMENTS_COLLECTION);
    const liveQuery = isAdmin
      ? query(ornamentsRef, limit(100))
      : query(ornamentsRef, where('isPublished', '==', true), limit(100));

    const unsubscribe = onSnapshot(
      liveQuery,
      (snapshot) => {
        const items: Ornament[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const rawCategory = String(data.category ?? 'gold');
          const normalizedCategory: OrnamentCategory =
            rawCategory === 'gold' ||
            rawCategory === 'silver' ||
            rawCategory === 'diamond' ||
            rawCategory === 'platinum'
              ? rawCategory
              : rawCategory === 'bespoke'
              ? 'diamond'
              : 'gold';
          return {
            id: docSnap.id,
            name: String(data.name ?? ''),
            category: normalizedCategory,
            ornamentType: typeof data.ornamentType === 'string' ? data.ornamentType : '',
            purity: String(data.purity ?? ''),
            weight: String(data.weight ?? ''),
            description: String(data.description ?? ''),
            status: data.status ?? 'In Stock',
            imageUrl: String(data.imageUrl ?? ''),
            images: Array.isArray(data.images)
              ? data.images.filter((u): u is string => typeof u === 'string' && u.length > 0)
              : data.imageUrl
              ? [String(data.imageUrl)]
              : [],
            sku: String(data.sku ?? ''),
            displayOrder: Number(data.displayOrder ?? 0),
            isPublished: Boolean(data.isPublished),
            ownerId: String(data.ownerId ?? ''),
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });

        items.sort((a, b) => {
          if (a.displayOrder !== b.displayOrder) return a.displayOrder - b.displayOrder;
          return a.name.localeCompare(b.name);
        });

        setFirestoreOrnaments(items);
        setLoadingCatalog(false);
      },
      (error) => {
        setLoadingCatalog(false);
        const code = (error as { code?: string })?.code;
        if (code === 'unavailable') {
          setNotice('Unable to reach the live catalog right now. Reconnecting automatically...');
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, ORNAMENTS_COLLECTION);
        } catch (wrapped) {
          setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  // Check one-time seed sentinel for verified admin
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setSeededInDb(false);
      return;
    }

    let cancelled = false;
    const checkSeedStatus = async () => {
      try {
        const metaSnap = await getDoc(doc(db, CATALOG_META_COLLECTION, 'seedStatus'));
        if (!cancelled) {
          setSeededInDb(metaSnap.exists() && Boolean(metaSnap.data()?.seeded));
        }
      } catch (error) {
        if (!cancelled) {
          try {
            handleFirestoreError(error, OperationType.GET, `${CATALOG_META_COLLECTION}/seedStatus`);
          } catch (wrapped) {
            setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
          }
        }
      }
    };

    void checkSeedStatus();
    return () => {
      cancelled = true;
    };
  }, [authReady, isAdmin]);

  const isLiveFromFirestore = firestoreOrnaments.length > 0;

  // Display live Firestore items once present; show curated Stitch heritage showcase while DB awaits first owner publish
  const displayOrnaments: Ornament[] = useMemo(() => {
    if (firestoreOrnaments.length > 0) {
      return firestoreOrnaments;
    }
    return HERITAGE_CATALOG_SEED.map((item) => ({
      ...item,
      ownerId: 'heritage-showcase',
      createdAt: null,
      updatedAt: null,
    }));
  }, [firestoreOrnaments]);

  const handleSignIn = useCallback(async () => {
    setAuthBusy(true);
    setNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setNotice('Sign-in could not be completed. Please allow popups and try again.');
      }
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    setAuthBusy(true);
    try {
      await signOut(auth);
      setNotice(null);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const seedHeritageCatalog = useCallback(async () => {
    if (!user || !isAdmin) return;
    setSeeding(true);
    setNotice(null);
    const metaPath = `${CATALOG_META_COLLECTION}/seedStatus`;
    try {
      const metaRef = doc(db, CATALOG_META_COLLECTION, 'seedStatus');
      const existingMeta = await getDoc(metaRef);
      if (existingMeta.exists() && existingMeta.data()?.seeded) {
        setSeededInDb(true);
        setNotice('Heritage catalog has already been published to Firestore.');
        return;
      }

      const batch = writeBatch(db);
      const now = serverTimestamp();

      for (const item of HERITAGE_CATALOG_SEED) {
        const ornamentRef = doc(db, ORNAMENTS_COLLECTION, item.id);
        batch.set(ornamentRef, {
          name: item.name,
          category: item.category,
          purity: item.purity,
          weight: item.weight,
          description: item.description,
          status: item.status,
          imageUrl: item.imageUrl,
          images: item.imageUrl ? [item.imageUrl] : [],
          sku: item.sku,
          displayOrder: item.displayOrder,
          isPublished: item.isPublished,
          ownerId: user.uid,
          createdAt: now,
          updatedAt: now,
        });
      }

      batch.set(metaRef, {
        seeded: true,
        seededBy: user.uid,
        seededAt: now,
        itemCount: HERITAGE_CATALOG_SEED.length,
      });

      await batch.commit();
      setSeededInDb(true);
      setNotice('Published 8 heritage ornaments to live Firestore.');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, metaPath);
      } catch (wrapped) {
        setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    } finally {
      setSeeding(false);
    }
  }, [user, isAdmin]);

  const saveOrnament = useCallback(
    async (input: OrnamentFormInput, existingId?: string) => {
      if (!user || !isAdmin) {
        throw new Error('Verified owner authentication is required.');
      }

      const validation = validateOrnamentInput(input);
      if (!validation.valid) {
        const firstError = Object.values(validation.errors)[0] ?? 'Invalid ornament fields.';
        throw new Error(firstError);
      }

      const s = validation.sanitized;
      setSaving(true);
      setNotice(null);

      try {
        if (existingId && isLiveFromFirestore) {
          const docPath = `${ORNAMENTS_COLLECTION}/${existingId}`;
          try {
            await updateDoc(doc(db, ORNAMENTS_COLLECTION, existingId), {
              name: s.name,
              category: s.category,
              ornamentType: s.ornamentType ?? '',
              purity: s.purity,
              weight: s.weight,
              description: s.description,
              status: s.status,
              imageUrl: s.imageUrl,
              images: s.images,
              sku: s.sku,
              displayOrder: s.displayOrder,
              isPublished: s.isPublished,
              updatedAt: serverTimestamp(),
            });
            setNotice(`Updated "${s.name}" in live Firestore.`);
          } catch (error) {
            handleFirestoreError(error, OperationType.UPDATE, docPath);
          }
        } else {
          const newId = buildDocumentIdFromSku(s.sku);
          const docPath = `${ORNAMENTS_COLLECTION}/${newId}`;
          try {
            await setDoc(doc(db, ORNAMENTS_COLLECTION, newId), {
              name: s.name,
              category: s.category,
              ornamentType: s.ornamentType ?? '',
              purity: s.purity,
              weight: s.weight,
              description: s.description,
              status: s.status,
              imageUrl: s.imageUrl,
              images: s.images,
              sku: s.sku,
              displayOrder: s.displayOrder,
              isPublished: s.isPublished,
              ownerId: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            setNotice(`Added "${s.name}" to live Firestore.`);
          } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, docPath);
          }
        }
      } finally {
        setSaving(false);
      }
    },
    [user, isAdmin, isLiveFromFirestore]
  );

  const deleteOrnament = useCallback(
    async (ornament: Ornament) => {
      if (!user || !isAdmin || !isLiveFromFirestore) return;
      setSaving(true);
      setNotice(null);
      const docPath = `${ORNAMENTS_COLLECTION}/${ornament.id}`;
      try {
        await deleteDoc(doc(db, ORNAMENTS_COLLECTION, ornament.id));
        setNotice(`Removed "${ornament.name}" from Firestore.`);
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.DELETE, docPath);
        } catch (wrapped) {
          setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      } finally {
        setSaving(false);
      }
    },
    [user, isAdmin, isLiveFromFirestore]
  );

  const dismissNotice = useCallback(() => setNotice(null), []);

  return {
    authReady,
    user,
    isAdmin,
    authBusy,
    ornaments: displayOrnaments,
    isLiveFromFirestore,
    loadingCatalog,
    seededInDb,
    saving,
    seeding,
    fatalError,
    notice,
    dismissNotice,
    handleSignIn,
    handleSignOut,
    seedHeritageCatalog,
    saveOrnament,
    deleteOrnament,
  };
}
