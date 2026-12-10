export const KEYS = {
  cart: 'freshcart.cart',
  orders: 'freshcart.orders',
  budgets: 'freshcart.budgets',
}

export function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    // Reject missing or wrongly shaped data
    if (value === null || Array.isArray(value) !== Array.isArray(fallback)) return fallback
    return value
  } catch {
    return fallback
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Could not save data', error)
  }
}
