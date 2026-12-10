import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBudget } from '../context/BudgetContext'
import { getCategorySpending, getPeriodOrders } from '../utils/budgetCalculations'
import { formatCurrency, formatDate } from '../utils/orderUtils'

function BudgetCard({ period, title, data }) {
  const { setBudget } = useBudget()
  const [amount, setAmount] = useState(data.budget || '')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(setBudget(period, amount) ? 'Budget saved.' : 'Enter an amount above 0.')
  }

  return (
    <div className="card stack">
      <h2>{title}</h2>
      <p className="meter-amount">{formatCurrency(data.spent)}</p>
      <p className="muted">
        {data.budget
          ? `spent of ${formatCurrency(data.budget)} (${data.percent}% used)`
          : 'spent. Set a budget to track it.'}
      </p>
      <div className="progress">
        <span className={data.level} style={{ width: `${Math.min(data.percent, 100)}%` }} />
      </div>
      {data.budget > 0 && (
        <p className={`alert ${data.level}`}>
          {data.label}. {data.remaining >= 0
            ? `${formatCurrency(data.remaining)} remaining.`
            : `${formatCurrency(-data.remaining)} over.`}
        </p>
      )}
      <form className="inline" onSubmit={handleSubmit} noValidate>
        <input type="number" min="1" value={amount} aria-label={`${title} budget in rupees`}
          placeholder="Amount in ₹" onChange={(e) => setAmount(e.target.value)} />
        <button className="btn" type="submit">{data.budget ? 'Update' : 'Set budget'}</button>
      </form>
      <p role="status">{message}</p>
    </div>
  )
}

export default function Budget() {
  const { orders, weekly, monthly } = useBudget()
  const [period, setPeriod] = useState('monthly')
  const categories = getCategorySpending(getPeriodOrders(orders, period))
  const largest = Math.max(weekly.spent, monthly.spent, 1)

  return (
    <section className="container section stack">
      <h1>My budget</h1>
      <div className="two">
        <BudgetCard period="weekly" title="This week" data={weekly} />
        <BudgetCard period="monthly" title="This month" data={monthly} />
      </div>

      <div className="card stack">
        <h2>Week and month compared</h2>
        {[['This week', weekly.spent], ['This month', monthly.spent]].map(([label, spent]) => (
          <div key={label}>
            <p className="between">{label} <span>{formatCurrency(spent)}</span></p>
            <div className="progress"><span style={{ width: `${(spent / largest) * 100}%` }} /></div>
          </div>
        ))}
      </div>

      <div className="two">
        <div className="card stack">
          <h2>Spending by category</h2>
          <div className="chips">
            {['weekly', 'monthly'].map((p) => (
              <button key={p} className={period === p ? 'chip active' : 'chip'} onClick={() => setPeriod(p)}>
                {p === 'weekly' ? 'This week' : 'This month'}
              </button>
            ))}
          </div>
          {categories.length === 0 && <p className="muted">No orders in this period.</p>}
          {categories.length > 0 && <p>Highest: <strong>{categories[0].category}</strong></p>}
          {categories.map((c) => (
            <div key={c.category}>
              <p className="between">{c.category} <span>{formatCurrency(c.amount)} ({c.percent}%)</span></p>
              <div className="progress"><span style={{ width: `${c.percent}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="card stack">
          <h2>Recent transactions</h2>
          {orders.length === 0 && <p className="muted">Your placed orders will appear here.</p>}
          {orders.slice(0, 5).map((o) => (
            <Link className="between" key={o.id} to={`/orders/${o.id}`}>
              <span>{o.id}, {formatDate(o.createdAt)}</span>
              <strong>{formatCurrency(o.total)}</strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
