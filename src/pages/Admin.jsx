import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Boxes,
  IndianRupee,
  Loader2,
  Minus,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import SearchBar from '../components/SearchBar';
import { ProductImage } from '../components/ProductCard';
import { CATEGORIES } from '../data/productCatalogue';
import {
  createProduct,
  deleteProduct,
  resetProductsToDefault,
  updateProduct,
} from '../lib/productsApi';
import { LOW_STOCK_LIMIT } from '../utils/inventoryStorage';
import '../components/catalogue.css';

const emptyForm = { name: '', category: CATEGORIES[0], price: '', unit: '', image: '', stock: '' };

export default function Admin({ products = [], loading = false, error: loadError = null, onRefresh }) {
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [resetting, setResetting] = useState(false);
  const [stockDrafts, setStockDrafts] = useState({});
  const [query, setQuery] = useState('');
  const [lowOnly, setLowOnly] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [formFocusTick, setFormFocusTick] = useState(0);
  const formRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!showForm) return;
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInputRef.current?.focus({ preventScroll: true });
  }, [showForm, editingId, formFocusTick]);

  const stats = useMemo(() => ({
    total: products.length,
    units: products.reduce((s, p) => s + (Number(p.stock) || 0), 0),
    low: products.filter((p) => Number(p.stock) <= LOW_STOCK_LIMIT).length,
    value: products.reduce((s, p) => s + (Number(p.stock) || 0) * (Number(p.price) || 0), 0),
  }), [products]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => (!q || p.name.toLowerCase().includes(q)) && (!lowOnly || Number(p.stock) <= LOW_STOCK_LIMIT));
  }, [products, query, lowOnly]);

  const categoryOptions = useMemo(() => {
    if (!form.category || CATEGORIES.includes(form.category)) return CATEGORIES;
    return [...CATEGORIES, form.category];
  }, [form.category]);

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError('');
    setConfirmDelete(null);
    setShowForm(true);
    setFormFocusTick((n) => n + 1);
  };

  const openEdit = (p) => {
    setForm({
      name: p.name ?? '',
      category: p.category ?? CATEGORIES[0],
      price: String(p.price ?? ''),
      unit: p.unit ?? '',
      image: p.image ?? '',
      stock: String(p.stock ?? ''),
    });
    setEditingId(p.id);
    setError('');
    setConfirmDelete(null);
    setShowForm(true);
    setFormFocusTick((n) => n + 1);
  };

  const closeForm = () => {
    if (submitting) return;
    setShowForm(false);
    setEditingId(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.name.trim() || !form.unit.trim()) return setError('Name and unit are required.');
    if (!(price > 0)) return setError('Price must be more than 0.');
    if (!Number.isInteger(stock) || stock < 0) return setError('Stock must be a whole number, 0 or more.');

    const clean = {
      name: form.name.trim(),
      category: form.category,
      price,
      unit: form.unit.trim(),
      image: form.image.trim(),
      stock,
    };

    setSubmitting(true);
    setError('');
    setActionError('');
    try {
      if (editingId != null) {
        await updateProduct(editingId, clean);
      } else {
        await createProduct(clean);
      }
      const res = await onRefresh?.({ silent: true });
      if (res && !res.ok) setActionError(res.error);
      setShowForm(false);
      setEditingId(null);
    } catch (err) {
      setError(err?.message || 'Failed to save product.');
    } finally {
      setSubmitting(false);
    }
  };

  const setStock = async (id, value) => {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    setStockDrafts((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setBusyId(id);
    setActionError('');
    try {
      await updateProduct(id, { stock: n });
      const res = await onRefresh?.({ silent: true });
      if (res && !res.ok) setActionError(res.error);
    } catch (err) {
      setActionError(err?.message || 'Failed to update stock.');
    } finally {
      setBusyId(null);
    }
  };

  const commitStockDraft = (id, currentStock) => {
    const draft = stockDrafts[id];
    if (draft === undefined) return;
    const parsed = Math.max(0, Math.floor(Number(draft) || 0));
    if (parsed === currentStock) {
      setStockDrafts((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      return;
    }
    setStock(id, parsed);
  };

  const remove = async (id) => {
    setBusyId(id);
    setActionError('');
    try {
      await deleteProduct(id);
      const res = await onRefresh?.({ silent: true });
      if (res && !res.ok) setActionError(res.error);
      setConfirmDelete(null);
    } catch (err) {
      setActionError(err?.message || 'Failed to delete product.');
    } finally {
      setBusyId(null);
    }
  };

  const handleReset = async () => {
    setResetting(true);
    setActionError('');
    try {
      await resetProductsToDefault();
      const res = await onRefresh?.({ silent: true });
      if (res && !res.ok) setActionError(res.error);
      setConfirmReset(false);
    } catch (err) {
      setActionError(err?.message || 'Failed to reset demo data.');
    } finally {
      setResetting(false);
    }
  };

  const isInitialLoading = loading && products.length === 0;
  const hasLoadError = !loading && Boolean(loadError) && products.length === 0;

  return (
    <main className="fc-page">
      <header className="fc-shop-head">
        <div>
          <h1 className="fc-title">Inventory</h1>
          <p className="fc-sub">Manage products, prices and stock. Changes appear in the shop instantly.</p>
        </div>
        <button
          type="button"
          className="fc-btn fc-btn-primary"
          onClick={openAdd}
          disabled={isInitialLoading || hasLoadError}
        >
          <Plus size={18} /> Add product
        </button>
      </header>

      {isInitialLoading && (
        <div className="fc-empty fc-status" role="status" aria-live="polite">
          <Loader2 size={40} className="fc-spin" aria-hidden="true" />
          <h3>Loading inventory…</h3>
          <p>Fetching products from FreshCart database.</p>
        </div>
      )}

      {hasLoadError && (
        <div className="fc-empty fc-status fc-status-error" role="alert">
          <AlertCircle size={40} aria-hidden="true" />
          <h3>Could not load inventory</h3>
          <p>{loadError}</p>
          {onRefresh && (
            <button type="button" className="fc-btn fc-btn-primary" onClick={() => onRefresh()}>
              <RefreshCw size={16} aria-hidden="true" />
              Try again
            </button>
          )}
        </div>
      )}

      {!isInitialLoading && !hasLoadError && (
        <>
          <section className="fc-stats">
            <div className="fc-stat"><Package size={22} /><div><strong>{stats.total}</strong><span>Products</span></div></div>
            <div className="fc-stat"><Boxes size={22} /><div><strong>{stats.units}</strong><span>Units in stock</span></div></div>
            <div className={`fc-stat${stats.low ? ' is-warn' : ''}`}><AlertTriangle size={22} /><div><strong>{stats.low}</strong><span>Low stock (≤{LOW_STOCK_LIMIT})</span></div></div>
            <div className="fc-stat"><IndianRupee size={22} /><div><strong>₹{stats.value.toLocaleString('en-IN')}</strong><span>Stock value</span></div></div>
          </section>

          {actionError && (
            <div className="fc-error fc-banner" role="alert">
              <span><AlertCircle size={18} aria-hidden="true" /> {actionError}</span>
              <button
                type="button"
                className="fc-icon-btn"
                onClick={() => setActionError('')}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {showForm && (
            <form ref={formRef} className="fc-form" onSubmit={handleSubmit}>
              <div className="fc-form-head">
                <h2>{editingId != null ? 'Edit product' : 'New product'}</h2>
                <button type="button" className="fc-icon-btn" onClick={closeForm} disabled={submitting} aria-label="Close form"><X size={18} /></button>
              </div>
              <div className="fc-form-grid">
                <label>Name<input ref={nameInputRef} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Fresh Tomatoes" disabled={submitting} /></label>
                <label>Category
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} disabled={submitting}>
                    {categoryOptions.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </label>
                <label>Price (₹)<input type="number" min="0" step="0.5" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="40" disabled={submitting} /></label>
                <label>Unit<input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="500g" disabled={submitting} /></label>
                <label>Stock<input type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="25" disabled={submitting} /></label>
                <label className="fc-span-2">Image URL<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" disabled={submitting} /></label>
              </div>
              {error && <p className="fc-error" role="alert">{error}</p>}
              <div className="fc-form-actions">
                <button type="button" className="fc-btn" onClick={closeForm} disabled={submitting}>Cancel</button>
                <button type="submit" className="fc-btn fc-btn-primary" disabled={submitting}>
                  {submitting ? <Loader2 size={16} className="fc-spin" /> : <Save size={16} />}
                  {submitting ? 'Saving…' : editingId != null ? 'Save changes' : 'Add product'}
                </button>
              </div>
            </form>
          )}

          <div className="fc-toolbar">
            <SearchBar value={query} onChange={setQuery} placeholder="Search inventory…" />
            <div className="fc-toolbar-right">
              <label className="fc-toggle"><input type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} /> Low stock only</label>
              {confirmReset ? (
                <span className="fc-confirm">Reset all data?
                  <button type="button" className="fc-btn fc-btn-danger" onClick={handleReset} disabled={resetting}>
                    {resetting ? 'Resetting…' : 'Reset'}
                  </button>
                  <button type="button" className="fc-btn" onClick={() => setConfirmReset(false)} disabled={resetting}>Cancel</button>
                </span>
              ) : (
                <button type="button" className="fc-btn" onClick={() => setConfirmReset(true)} disabled={resetting}><RotateCcw size={16} /> Reset demo data</button>
              )}
            </div>
          </div>

          <div className="fc-table-wrap">
            <table className="fc-table">
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th aria-label="Actions" /></tr></thead>
              <tbody>
                {rows.length === 0 && <tr><td colSpan="5" className="fc-table-empty">No products found.</td></tr>}
                {rows.map((p) => {
                  const stock = Number(p.stock) || 0;
                  const rowBusy = p.id != null && busyId === p.id;
                  const displayStock = stockDrafts[p.id] ?? String(stock);
                  return (
                    <tr key={p.id} className={stock <= LOW_STOCK_LIMIT ? 'is-low' : ''}>
                      <td><div className="fc-cell-product"><ProductImage src={p.image} alt={p.name} className="fc-thumb" /><div><strong>{p.name}</strong><span>{p.unit}</span></div></div></td>
                      <td>{p.category}</td>
                      <td>₹{Number(p.price).toLocaleString('en-IN')}</td>
                      <td>
                        <div className="fc-stepper">
                          <button type="button" onClick={() => setStock(p.id, stock - 1)} disabled={rowBusy || stock <= 0} aria-label={`Decrease ${p.name} stock`}><Minus size={14} /></button>
                          <input
                            type="number"
                            min="0"
                            value={displayStock}
                            disabled={rowBusy}
                            onChange={(e) => setStockDrafts((prev) => ({ ...prev, [p.id]: e.target.value }))}
                            onBlur={() => commitStockDraft(p.id, stock)}
                            onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
                            aria-label={`${p.name} stock`}
                          />
                          <button type="button" onClick={() => setStock(p.id, stock + 1)} disabled={rowBusy} aria-label={`Increase ${p.name} stock`}><Plus size={14} /></button>
                        </div>
                        {stock === 0 ? <span className="fc-tag fc-tag-out">Out</span> : stock <= LOW_STOCK_LIMIT && <span className="fc-tag fc-tag-low">Low</span>}
                      </td>
                      <td>
                        {confirmDelete === p.id ? (
                          <span className="fc-confirm">
                            <button type="button" className="fc-btn fc-btn-danger" onClick={() => remove(p.id)} disabled={rowBusy}>
                              {rowBusy ? 'Deleting…' : 'Delete'}
                            </button>
                            <button type="button" className="fc-btn" onClick={() => setConfirmDelete(null)} disabled={rowBusy}>Keep</button>
                          </span>
                        ) : (
                          <span className="fc-row-actions">
                            <button type="button" className="fc-icon-btn" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`}><Pencil size={16} /></button>
                            <button type="button" className="fc-icon-btn fc-icon-danger" onClick={() => setConfirmDelete(p.id)} disabled={rowBusy} aria-label={`Delete ${p.name}`}><Trash2 size={16} /></button>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
