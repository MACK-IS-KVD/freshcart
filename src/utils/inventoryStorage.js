// Inventory persistence (localStorage) shared by Shop and Admin.
import { useCallback, useEffect, useState } from 'react';
import { defaultProducts } from '../data/productCatalogue';

const KEY = 'freshcart_inventory_v1';
const EVENT = 'freshcart:inventory-changed';
export const LOW_STOCK_LIMIT = 5;

export function loadInventory() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch { /* ignore broken storage */ }
  return defaultProducts.map((p) => ({ ...p }));
}

export function saveInventory(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* storage full/blocked */ }
  window.dispatchEvent(new Event(EVENT));
}

export function resetInventory() {
  const fresh = defaultProducts.map((p) => ({ ...p }));
  saveInventory(fresh);
  return fresh;
}

export const nextProductId = (list) => list.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

// React hook: live inventory that stays in sync across pages and browser tabs.
export function useInventory() {
  const [products, setProducts] = useState(loadInventory);

  useEffect(() => {
    const sync = () => setProducts(loadInventory());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updateProducts = useCallback((updater) => {
    const next = typeof updater === 'function' ? updater(loadInventory()) : updater;
    saveInventory(next);
    setProducts(next);
  }, []);

  return { products, updateProducts };
}
