export const formatCurrency = (amount) => `₹${Number(amount).toLocaleString('en-IN')}`

export const formatDate = (iso) =>
  new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

export function generateOrderId(orders) {
  const highest = orders.reduce((max, o) => Math.max(max, Number(o.id.slice(2)) || 0), 1000)
  return `FC${highest + 1}`
}

// Items are copied into the order so later price changes do not rewrite history.
export function createOrder(lines, customer, orders) {
  const items = lines.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    unit: product.unit,
    image: product.image,
    quantity,
  }))
  return {
    id: generateOrderId(orders),
    items,
    total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    customer,
    status: 'Placed',
    createdAt: new Date().toISOString(),
  }
}

export function validateCustomer({ name, phone, address }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!/^[6-9]\d{9}$/.test(phone.trim())) errors.phone = 'Enter a 10-digit mobile number.'
  if (address.trim().length < 10) errors.address = 'Enter your full delivery address.'
  return errors
}
