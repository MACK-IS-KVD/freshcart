import { createContext, useContext, useEffect, useState } from 'react'
import { KEYS, load, save } from '../utils/storage'
import { createOrder } from '../utils/orderUtils'
import { getBudgetStatus, getSpent } from '../utils/budgetCalculations'

const BudgetContext = createContext(null)

export function BudgetProvider({ children }) {
  const [budgets, setBudgets] = useState(() => load(KEYS.budgets, { weekly: 0, monthly: 0 }))
  const [orders, setOrders] = useState(() => load(KEYS.orders, []))

  useEffect(() => save(KEYS.budgets, budgets), [budgets])
  useEffect(() => save(KEYS.orders, orders), [orders])

  // period is 'weekly' or 'monthly'; returns false for invalid input
  const setBudget = (period, amount) => {
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return false
    setBudgets((current) => ({ ...current, [period]: Math.round(value) }))
    return true
  }

  const placeOrder = (lines, customer) => {
    if (lines.length === 0) return null
    const order = createOrder(lines, customer, orders)
    setOrders((current) => [order, ...current])
    return order
  }

  const summarise = (period) => {
    const spent = getSpent(orders, period)
    return { budget: budgets[period], spent, ...getBudgetStatus(spent, budgets[period]) }
  }

  const value = {
    budgets,
    orders,
    setBudget,
    placeOrder,
    weekly: summarise('weekly'),
    monthly: summarise('monthly'),
  }

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
}

export const useBudget = () => useContext(BudgetContext)
