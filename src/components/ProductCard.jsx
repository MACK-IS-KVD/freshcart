import { useState } from 'react';
import { Check, Leaf, Plus, ShoppingCart } from 'lucide-react';
import { LOW_STOCK_LIMIT } from '../utils/inventoryStorage';
import './catalogue.css';

export function ProductImage({ src, alt, className = '' }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) {
    return <div className={`fc-img-fallback ${className}`} aria-label={alt}><Leaf size={28} /></div>;
  }
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBroken(true)} />;
}

export default function ProductCard({ product, onAdd, inCart = 0 }) {
  const [justAdded, setJustAdded] = useState(false);
  const stock = Number(product.stock) || 0;
  const outOfStock = stock <= 0;
  const reachedLimit = inCart >= stock;

  const handleAdd = () => {
    if (outOfStock || reachedLimit) return;
    onAdd(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  let stockLabel = `${stock} in stock`;
  let stockClass = 'ok';
  if (outOfStock) { stockLabel = 'Out of stock'; stockClass = 'out'; }
  else if (stock <= LOW_STOCK_LIMIT) { stockLabel = `Only ${stock} left`; stockClass = 'low'; }

  return (
    <article className={`fc-card${outOfStock ? ' is-out' : ''}`}>
      <div className="fc-card-media">
        <ProductImage src={product.image} alt={product.name} className="fc-card-img" />
        <span className="fc-card-cat">{product.category}</span>
      </div>
      <div className="fc-card-body">
        <h3 className="fc-card-name">{product.name}</h3>
        <p className="fc-card-unit">{product.unit}</p>
        <p className={`fc-stock fc-stock-${stockClass}`}>{stockLabel}</p>
        <div className="fc-card-foot">
          <span className="fc-price">₹{Number(product.price).toLocaleString('en-IN')}</span>
          <button type="button" className={`fc-add${justAdded ? ' is-added' : ''}`} onClick={handleAdd}
            disabled={outOfStock || reachedLimit} aria-label={`Add ${product.name} to cart`}>
            {justAdded ? <Check size={16} /> : outOfStock ? <ShoppingCart size={16} /> : <Plus size={16} />}
            {justAdded ? 'Added' : outOfStock ? 'Sold out' : reachedLimit ? 'Max' : 'Add'}
          </button>
        </div>
        {inCart > 0 && <p className="fc-incart">{inCart} in your cart</p>}
      </div>
    </article>
  );
}
