import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/orderUtils'

export default function Cart() {
  const { lines, subtotal, setQuantity, removeFromCart } = useCart()

  if (lines.length === 0) {
    return (
      <section className="container section message">
        <h1>Your cart is empty</h1>
        <p>Add a few groceries to get started.</p>
        <Link className="btn" to="/shop">Browse groceries</Link>
      </section>
    )
  }

  return (
    <section className="container section">
      <h1>Your cart</h1>
      <div className="split">
        <div className="card">
          {lines.map(({ product, quantity }) => (
            <div className="row" key={product.id}>
              <img className="thumb" src={product.image} alt="" />
              <div className="grow">
                <strong>{product.name}</strong>
                <p className="muted">{formatCurrency(product.price)} / {product.unit}</p>
              </div>
              <div className="stepper">
                <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label={`Remove one ${product.name}`}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock} aria-label={`Add one ${product.name}`}><Plus size={16} /></button>
              </div>
              <strong>{formatCurrency(product.price * quantity)}</strong>
              <button className="icon-btn" onClick={() => removeFromCart(product.id)} aria-label={`Delete ${product.name}`}><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
        <aside className="card stack">
          <p className="between">Subtotal <span>{formatCurrency(subtotal)}</span></p>
          <p className="between">Delivery <span>Free</span></p>
          <h2 className="between">Total <span>{formatCurrency(subtotal)}</span></h2>
          <Link className="btn" to="/checkout">Checkout</Link>
        </aside>
      </div>
    </section>
  )
}
