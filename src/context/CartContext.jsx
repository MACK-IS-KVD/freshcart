import { createContext, useContext, useEffect, useState } from 'react'
import { demoProducts } from '../data/demoProducts'
import { KEYS, load, save } from '../utils/storage'

const CartContext = createContext(null)

export function CartProvider({ children, products = demoProducts }) {
  const [cart, setCart] = useState(() => load(KEYS.cart, []))

  useEffect(() => save(KEYS.cart, cart), [cart])

  const findProduct = (id) => products.find((p) => p.id === id)

  // A quantity of 0 removes the item; stock is the upper limit.
  const setQuantity = (productId, quantity) => {
    setCart((current) => {
      const next = Math.min(quantity, findProduct(productId)?.stock ?? 0)
      if (next <= 0) return current.filter((i) => i.productId !== productId)
      if (current.some((i) => i.productId === productId)) {
        return current.map((i) => (i.productId === productId ? { ...i, quantity: next } : i))
      }
      return [...current, { productId, quantity: next }]
    })
  }

  const getQuantity = (productId) => cart.find((i) => i.productId === productId)?.quantity ?? 0

  // Join each cart entry with its product details
  const lines = cart
    .map((i) => ({ product: findProduct(i.productId), quantity: i.quantity }))
    .filter((line) => line.product)

  const value = {
    lines,
    count: lines.reduce((sum, l) => sum + l.quantity, 0),
    subtotal: lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
    getQuantity,
    setQuantity,
    addToCart: (id) => setQuantity(id, getQuantity(id) + 1),
    removeFromCart: (id) => setQuantity(id, 0),
    clearCart: () => setCart([]),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
