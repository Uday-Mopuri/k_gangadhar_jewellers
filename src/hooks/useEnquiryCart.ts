import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Ornament } from '../types/ornament';

export interface EnquiryCartItem {
  ornament: Ornament;
  quantity: number;
}

const STORAGE_KEY = 'kg_enquiry_cart_v1';

function loadStoredCart(): EnquiryCartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is EnquiryCartItem =>
        Boolean(entry) &&
        typeof entry === 'object' &&
        Boolean(entry.ornament) &&
        typeof entry.ornament.id === 'string' &&
        typeof entry.ornament.name === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity >= 1
    );
  } catch {
    return [];
  }
}

export function useEnquiryCart(liveOrnaments: Ornament[]) {
  const [items, setItems] = useState<EnquiryCartItem[]>(loadStoredCart);

  // Sync latest ornament metadata (e.g., edits from Firestore) without dropping user selections
  const syncedItems = useMemo(() => {
    if (liveOrnaments.length === 0) return items;
    const byId = new Map(liveOrnaments.map((item) => [item.id, item]));
    return items.map((entry) => {
      const fresh = byId.get(entry.ornament.id);
      return fresh ? { ...entry, ornament: fresh } : entry;
    });
  }, [items, liveOrnaments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(syncedItems));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [syncedItems]);

  const totalQuantity = useMemo(
    () => syncedItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [syncedItems]
  );

  const getQuantity = useCallback(
    (ornamentId: string) => {
      const found = syncedItems.find((entry) => entry.ornament.id === ornamentId);
      return found ? found.quantity : 0;
    },
    [syncedItems]
  );

  const addItem = useCallback((ornament: Ornament) => {
    setItems((prev) => {
      const index = prev.findIndex((entry) => entry.ornament.id === ornament.id);
      if (index >= 0) {
        const next = [...prev];
        next[index] = {
          ornament,
          quantity: Math.min(20, next[index].quantity + 1),
        };
        return next;
      }
      return [...prev, { ornament, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((ornamentId: string, delta: number) => {
    setItems((prev) => {
      const index = prev.findIndex((entry) => entry.ornament.id === ornamentId);
      if (index < 0) return prev;
      const nextQty = prev[index].quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((entry) => entry.ornament.id !== ornamentId);
      }
      const next = [...prev];
      next[index] = { ...next[index], quantity: Math.min(20, nextQty) };
      return next;
    });
  }, []);

  const removeItem = useCallback((ornamentId: string) => {
    setItems((prev) => prev.filter((entry) => entry.ornament.id !== ornamentId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  return {
    items: syncedItems,
    totalQuantity,
    getQuantity,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
