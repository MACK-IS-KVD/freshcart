import { Minus, Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/orderUtils'

export default function ProductCard({ product }) {
  const { getQuantity, setQuantity, addToCart } = useCart()
  const quantity = getQuantity(product.id)

  return (
    <article className="product">
      <img src={product.image} alt={product.name} />
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="muted">{product.unit}</p>
        <div className="product-foot">
          <strong>{formatCurrency(product.price)}</strong>
          {quantity === 0 ? (
            <button className="btn btn-outline" onClick={() => addToCart(product.id)} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Sold out' : 'Add'}
            </button>
          ) : (
            <div className="stepper">
              <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label={`Remove one ${product.name}`}>
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => addToCart(product.id)} disabled={quantity >= product.stock} aria-label={`Add one ${product.name}`}>
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProductImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt || ''}
      className={className}
      onError={(e) => {
        e.currentTarget.style.display = 'none'
      }}
    />
  )
}