import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useBudget } from '../context/BudgetContext'
import { getCheckoutImpact } from '../utils/budgetCalculations'
import { formatCurrency, validateCustomer } from '../utils/orderUtils'

const fields = [['name', 'Name', 'name'], ['phone', 'Phone number', 'tel'], ['address', 'Delivery address', 'street-address']]

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart()
  const { weekly, monthly, placeOrder } = useBudget()
  const [customer, setCustomer] = useState({ name: '', phone: '', address: '' })
  const [errors, setErrors] = useState({})
  const submitted = useRef(false) // blocks a double click from ordering twice
  const navigate = useNavigate()

  if (lines.length === 0 && !submitted.current) return <Navigate to="/cart" replace />

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validateCustomer(customer)
    setErrors(found)
    if (Object.keys(found).length > 0 || submitted.current) return
    submitted.current = true
    const order = placeOrder(lines, {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
    })
    clearCart()
    navigate(`/orders/${order.id}`, { replace: true, state: { placed: true } })
  }

  return (
    <section className="container section">
      <h1>Demo checkout</h1>
      <p className="muted">No payment is taken and nothing is delivered.</p>
      <div className="split">
        <form className="card stack" onSubmit={handleSubmit} noValidate>
          {fields.map(([key, label, autoComplete]) => {
            const Field = key === 'address' ? 'textarea' : 'input'
            return (
              <label key={key}>
                {label}
                <Field value={customer[key]} autoComplete={autoComplete} aria-invalid={!!errors[key]}
                  onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })} />
                {errors[key] && <span className="error">{errors[key]}</span>}
              </label>
            )
          })}
          <button className="btn" type="submit">Place order</button>
        </form>
        <aside className="card stack">
          <h2>Order summary</h2>
          {lines.map(({ product, quantity }) => (
            <p className="between" key={product.id}>
              {product.name} × {quantity} <span>{formatCurrency(product.price * quantity)}</span>
            </p>
          ))}
          <h3 className="between">Total <span>{formatCurrency(subtotal)}</span></h3>
          {[['weekly', weekly], ['monthly', monthly]].map(([period, data]) => {
            const impact = getCheckoutImpact(subtotal, data.spent, data.budget, period)
            return (
              <p key={period} className={`alert ${impact.level}`}>
                {data.budget > 0 && <strong>{impact.label}. </strong>}
                {impact.message}
              </p>
            )
          })}
        </aside>
      </div>
    </section>
  )
}
