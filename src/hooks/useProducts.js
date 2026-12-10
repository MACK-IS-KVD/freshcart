import { useCallback, useEffect, useState } from 'react';
import { fetchProducts } from '../lib/productsApi';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError(null);

    try {
      const items = await fetchProducts();
      setProducts(items);
      return { ok: true, error: null };
    } catch (err) {
      const message = err?.message || 'Unable to load products right now.';
      if (!silent) setError(message);
      return { ok: false, error: message };
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const items = await fetchProducts();
        if (!active) return;
        setProducts(items);
        setError(null);
      } catch (err) {
        if (!active) return;
        setError(err?.message || 'Unable to load products right now.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error, reload };
}
