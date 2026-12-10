import { Link, useLocation, useParams } from 'react-router-dom'
import { useBudget } from '../context/BudgetContext'
import { formatCurrency, formatDate } from '../utils/orderUtils'

const countItems = (order) => order.items.reduce((sum, i) => sum + i.quantity, 0)

export default function Orders() {
  const { orders } = useBudget()
  const { id } = useParams()
  const { state } = useLocation()
  const order = orders.find((o) => o.id === id)

  if (id && order) {
    return (
      <section className="container section stack">
        {state?.placed && <p className="alert ok" role="status">Order placed. Your order ID is {order.id}.</p>}
        <h1>Order {order.id}</h1>
        <p className="muted">{formatDate(order.createdAt)}, {order.status}</p>
        <div className="card">
          {order.items.map((item) => (
            <div className="row" key={item.productId}>
              <img className="thumb" src={item.image} alt="" />
              <div className="grow">
                <strong>{item.name}</strong>
                <p className="muted">{item.quantity} × {formatCurrency(item.price)} ({item.unit})</p>
              </div>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </div>
          ))}
          <h2 className="between">Total <span>{formatCurrency(order.total)}</span></h2>
        </div>
        <div className="card">
          <strong>{order.customer.name}</strong>
          <p>{order.customer.phone}</p>
          <p>{order.customer.address}</p>
        </div>
        <Link to="/orders">Back to all orders</Link>
      </section>
    )
  }

  return (
    <section className="container section stack">
      <h1>My orders</h1>
      {id && <p className="alert exceeded">Order {id} was not found.</p>}
      {orders.length === 0 && (
        <p>No orders yet. <Link className="link" to="/shop">Start shopping</Link></p>
      )}
      {orders.map((o) => (
        <Link className="card row" key={o.id} to={`/orders/${o.id}`}>
          <div className="grow">
            <strong>{o.id}</strong>
            <p className="muted">{formatDate(o.createdAt)}, {countItems(o)} items, {o.status}</p>
            <p>{o.items.map((i) => i.name).join(', ')}</p>
          </div>
          <strong>{formatCurrency(o.total)}</strong>
        </Link>
      ))}
    </section>
  )
}
