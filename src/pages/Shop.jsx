import { useMemo, useState } from 'react';
import { AlertCircle, ArrowUpDown, Loader2, RefreshCw } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIES } from '../data/productCatalogue';
import { useCartActions } from '../utils/cartAdapter';
import '../components/catalogue.css';

export default function Shop({ products = [], loading = false, error = null, onRetry }) {
  const { addToCart, quantityInCart } = useCartActions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');

  const categories = useMemo(() => {
    const extra = products.map((p) => p.category).filter((c) => c && !CATEGORIES.includes(c));
    return [...CATEGORIES, ...new Set(extra)];
  }, [products]);

  const counts = useMemo(() => {
    const c = { All: products.length };
    products.forEach((p) => { c[p.category] = (c[p.category] || 0) + 1; });
    categories.forEach((cat) => { if (c[cat] === undefined) c[cat] = 0; });
    return c;
  }, [products, categories]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) =>
      (category === 'All' || p.category === category) && (!q || p.name.toLowerCase().includes(q)));
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, query, category, sort]);

  const clearAll = () => { setQuery(''); setCategory('All'); setSort('default'); };

  return (
    <main className="fc-page">
      <header className="fc-shop-head">
        <div>
          <h1 className="fc-title">Shop fresh</h1>
          <p className="fc-sub">Picked this morning, priced for your budget.</p>
        </div>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      {loading && (
        <div className="fc-empty fc-status" role="status" aria-live="polite">
          <Loader2 size={40} className="fc-spin" aria-hidden="true" />
          <h3>Loading fresh groceries…</h3>
          <p>Fetching the latest catalogue from FreshCart.</p>
        </div>
      )}

      {!loading && error && (
        <div className="fc-empty fc-status fc-status-error" role="alert">
          <AlertCircle size={40} aria-hidden="true" />
          <h3>Could not load products</h3>
          <p>{error}</p>
          {onRetry && (
            <button type="button" className="fc-btn fc-btn-primary" onClick={onRetry}>
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          )}
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="fc-toolbar">
            <CategoryFilter categories={categories} active={category} onChange={setCategory} counts={counts} />
            <label className="fc-sort">
              <ArrowUpDown size={16} aria-hidden="true" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
                <option value="default">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>

          <p className="fc-results">{visible.length} {visible.length === 1 ? 'item' : 'items'}</p>
          <ProductGrid products={visible} onAdd={addToCart} quantityInCart={quantityInCart} onClear={clearAll} />
        </>
      )}
    </main>
  );
}
