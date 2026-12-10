import { Link } from 'react-router-dom'
import { useBudget } from '../context/BudgetContext'
import { useCart } from '../context/CartContext'
import { getCheckoutImpact } from '../utils/budgetCalculations'
import { formatCurrency } from '../utils/orderUtils'

export default function Hero() {
  const { weekly } = useBudget()
  const { subtotal } = useCart()
  const impact = getCheckoutImpact(subtotal, weekly.spent, weekly.budget, 'weekly')

  return (
    <section className="hero">
      <div className="container hero-row">
        <div>
          <h1>Fresh groceries that fit your budget</h1>
          <p>Fill your basket and see what it does to your week before you pay.</p>
          <div className="actions">
            <Link className="btn btn-lime" to="/shop">Shop Now</Link>
            <Link className="btn btn-light" to="/budget">Explore Budget</Link>
          </div>
        </div>
        {/* Live figures from saved orders and the current cart */}
        <div className="card meter" aria-live="polite">
          <p className="muted">Basket right now</p>
          <p className="meter-amount">{formatCurrency(subtotal)}</p>
          {weekly.budget > 0 && (
            <div className="progress">
              <span className={impact.level} style={{ width: `${Math.min(impact.percent, 100)}%` }} />
            </div>
          )}
          <p>{impact.message}</p>
          {weekly.budget > 0 && <strong>{impact.label}</strong>}
        </div>
      </div>
    </section>
  )
}
