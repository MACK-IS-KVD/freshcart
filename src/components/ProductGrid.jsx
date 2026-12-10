import { PackageSearch } from 'lucide-react';
import ProductCard from './ProductCard';
import './catalogue.css';

export default function ProductGrid({ products, onAdd, quantityInCart = () => 0, onClear }) {
  if (products.length === 0) {
    return (
      <div className="fc-empty">
        <PackageSearch size={44} />
        <h3>No groceries match that</h3>
        <p>Try a different name or browse all categories.</p>
        {onClear && <button type="button" className="fc-btn fc-btn-primary" onClick={onClear}>Clear filters</button>}
      </div>
    );
  }
  return (
    <div className="fc-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} inCart={quantityInCart(p.id)} />
      ))}
    </div>
  );
}
