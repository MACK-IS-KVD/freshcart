import { useMemo, useState } from 'react';
import { AlertTriangle, Boxes, IndianRupee, Minus, Package, Pencil, Plus, RotateCcw, Save, Trash2, X } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import { ProductImage } from '../components/ProductCard';
import { CATEGORIES } from '../data/productCatalogue';
import { LOW_STOCK_LIMIT, nextProductId, resetInventory, useInventory } from '../utils/inventoryStorage';
import '../components/catalogue.css';

const emptyForm = { name: '', category: CATEGORIES[0], price: '', unit: '', image: '', stock: '' };

export default function Admin() {
  const { products, updateProducts } = useInventory();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [lowOnly, setLowOnly] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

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

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setError(''); setShowForm(true); };
  const openEdit = (p) => { setForm({ ...p, price: String(p.price), stock: String(p.stock) }); setEditingId(p.id); setError(''); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditingId(null); setError(''); };

  const handleSubmit = (e) => {
    e.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!form.name.trim() || !form.unit.trim()) return setError('Name and unit are required.');
    if (!(price > 0)) return setError('Price must be more than 0.');
    if (!Number.isInteger(stock) || stock < 0) return setError('Stock must be a whole number, 0 or more.');
    const clean = { name: form.name.trim(), category: form.category, price, unit: form.unit.trim(), image: form.image.trim(), stock };
    updateProducts((list) => editingId != null
      ? list.map((p) => (p.id === editingId ? { ...p, ...clean } : p))
      : [...list, { id: nextProductId(list), ...clean }]);
    closeForm();
  };

  const setStock = (id, value) => {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    updateProducts((list) => list.map((p) => (p.id === id ? { ...p, stock: n } : p)));
  };

  const remove = (id) => { updateProducts((list) => list.filter((p) => p.id !== id)); setConfirmDelete(null); };

  return (
    <main className="fc-page">
      <header className="fc-shop-head">
        <div>
          <h1 className="fc-title">Inventory</h1>
          <p className="fc-sub">Manage products, prices and stock. Changes appear in the shop instantly.</p>
        </div>
        <button type="button" className="fc-btn fc-btn-primary" onClick={openAdd}><Plus size={18} /> Add product</button>
      </header>

      <section className="fc-stats">
        <div className="fc-stat"><Package size={22} /><div><strong>{stats.total}</strong><span>Products</span></div></div>
        <div className="fc-stat"><Boxes size={22} /><div><strong>{stats.units}</strong><span>Units in stock</span></div></div>
        <div className={`fc-stat${stats.low ? ' is-warn' : ''}`}><AlertTriangle size={22} /><div><strong>{stats.low}</strong><span>Low stock (≤{LOW_STOCK_LIMIT})</span></div></div>
        <div className="fc-stat"><IndianRupee size={22} /><div><strong>₹{stats.value.toLocaleString('en-IN')}</strong><span>Stock value</span></div></div>
      </section>

      {showForm && (
        <form className="fc-form" onSubmit={handleSubmit}>
          <div className="fc-form-head">
            <h2>{editingId != null ? 'Edit product' : 'New product'}</h2>
            <button type="button" className="fc-icon-btn" onClick={closeForm} aria-label="Close form"><X size={18} /></button>
          </div>
          <div className="fc-form-grid">
            <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Fresh Tomatoes" /></label>
            <label>Category
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>Price (₹)<input type="number" min="0" step="0.5" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="40" /></label>
            <label>Unit<input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="500g" /></label>
            <label>Stock<input type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="25" /></label>
            <label className="fc-span-2">Image URL<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" /></label>
          </div>
          {error && <p className="fc-error">{error}</p>}
          <div className="fc-form-actions">
            <button type="button" className="fc-btn" onClick={closeForm}>Cancel</button>
            <button type="submit" className="fc-btn fc-btn-primary"><Save size={16} /> {editingId != null ? 'Save changes' : 'Add product'}</button>
          </div>
        </form>
      )}

      <div className="fc-toolbar">
        <SearchBar value={query} onChange={setQuery} placeholder="Search inventory…" />
        <div className="fc-toolbar-right">
          <label className="fc-toggle"><input type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} /> Low stock only</label>
          {confirmReset ? (
            <span className="fc-confirm">Reset all data?
              <button type="button" className="fc-btn fc-btn-danger" onClick={() => { resetInventory(); setConfirmReset(false); }}>Reset</button>
              <button type="button" className="fc-btn" onClick={() => setConfirmReset(false)}>Cancel</button>
            </span>
          ) : (
            <button type="button" className="fc-btn" onClick={() => setConfirmReset(true)}><RotateCcw size={16} /> Reset demo data</button>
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
              return (
                <tr key={p.id} className={stock <= LOW_STOCK_LIMIT ? 'is-low' : ''}>
                  <td><div className="fc-cell-product"><ProductImage src={p.image} alt={p.name} className="fc-thumb" /><div><strong>{p.name}</strong><span>{p.unit}</span></div></div></td>
                  <td>{p.category}</td>
                  <td>₹{Number(p.price).toLocaleString('en-IN')}</td>
                  <td>
                    <div className="fc-stepper">
                      <button type="button" onClick={() => setStock(p.id, stock - 1)} disabled={stock <= 0} aria-label={`Decrease ${p.name} stock`}><Minus size={14} /></button>
                      <input type="number" min="0" value={stock} onChange={(e) => setStock(p.id, e.target.value)} aria-label={`${p.name} stock`} />
                      <button type="button" onClick={() => setStock(p.id, stock + 1)} aria-label={`Increase ${p.name} stock`}><Plus size={14} /></button>
                    </div>
                    {stock === 0 ? <span className="fc-tag fc-tag-out">Out</span> : stock <= LOW_STOCK_LIMIT && <span className="fc-tag fc-tag-low">Low</span>}
                  </td>
                  <td>
                    {confirmDelete === p.id ? (
                      <span className="fc-confirm">
                        <button type="button" className="fc-btn fc-btn-danger" onClick={() => remove(p.id)}>Delete</button>
                        <button type="button" className="fc-btn" onClick={() => setConfirmDelete(null)}>Keep</button>
                      </span>
                    ) : (
                      <span className="fc-row-actions">
                        <button type="button" className="fc-icon-btn" onClick={() => openEdit(p)} aria-label={`Edit ${p.name}`}><Pencil size={16} /></button>
                        <button type="button" className="fc-icon-btn fc-icon-danger" onClick={() => setConfirmDelete(p.id)} aria-label={`Delete ${p.name}`}><Trash2 size={16} /></button>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
