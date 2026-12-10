// All "now" arguments exist so the date logic is easy to test.
export function getPeriodRange(period, now = new Date()) {
  const y = now.getFullYear()
  const m = now.getMonth()
  if (period === 'monthly') {
    return { start: new Date(y, m, 1), end: new Date(y, m + 1, 1) }
  }
  const sinceMonday = (now.getDay() + 6) % 7 // weeks run Monday to Sunday
  const monday = now.getDate() - sinceMonday
  return { start: new Date(y, m, monday), end: new Date(y, m, monday + 7) }
}

export const orderAmount = (order) =>
  order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

// Only placed orders count, and each order ID counts once.
export function getPeriodOrders(orders, period, now = new Date()) {
  const { start, end } = getPeriodRange(period, now)
  const unique = new Map(orders.map((order) => [order.id, order]))
  return [...unique.values()].filter((order) => {
    const date = new Date(order.createdAt)
    return order.status === 'Placed' && date >= start && date < end
  })
}

export const getSpent = (orders, period, now) =>
  getPeriodOrders(orders, period, now).reduce((sum, o) => sum + orderAmount(o), 0)

export function getCategorySpending(orders) {
  const totals = {}
  orders.forEach((order) =>
    order.items.forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.price * item.quantity
    }),
  )
  const all = Object.values(totals).reduce((a, b) => a + b, 0)
  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount, percent: Math.round((amount / all) * 100) }))
    .sort((a, b) => b.amount - a.amount) // first entry is the highest
}

export function getBudgetStatus(spent, budget) {
  if (!budget) return { level: 'none', label: 'No budget set', percent: 0, remaining: null }
  const ratio = (spent / budget) * 100
  let level = 'ok'
  let label = 'On track'
  if (ratio >= 100) [level, label] = ['exceeded', 'Budget exceeded']
  else if (ratio >= 90) [level, label] = ['warning', 'Budget warning']
  else if (ratio >= 75) [level, label] = ['approaching', 'Approaching budget limit']
  // floor, so 99.6% never displays as 100% before the limit is reached
  return { level, label, percent: Math.floor(ratio), remaining: budget - spent }
}

export function getCheckoutImpact(orderTotal, spent, budget, periodName) {
  const status = getBudgetStatus(spent + orderTotal, budget)
  let message = `Set a ${periodName} budget to see how this order affects it.`
  if (budget) {
    message =
      status.remaining >= 0
        ? `Your order of ₹${orderTotal} will leave ₹${status.remaining} in your ${periodName} budget.`
        : `Your order of ₹${orderTotal} will put you ₹${-status.remaining} over your ${periodName} budget.`
  }
  return { ...status, message }
}
