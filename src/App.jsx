
import { useMemo } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { BudgetProvider } from './context/BudgetContext'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Shop from './pages/Shop'
import Admin from './pages/Admin'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Budget from './pages/Budget'
import Orders from './pages/Orders'

import { demoProducts } from './data/demoProducts'
import { defaultProducts } from './data/productCatalogue'
import { useProducts } from './hooks/useProducts'

import './App.css'

function Message({ title, text }) {
  return (
    <section className="container section message">
      <h1>{title}</h1>
      <p>{text}</p>
      <Link className="btn" to="/shop">Browse groceries</Link>
    </section>
  )
}

export default function App() {
  const { products: supabaseProducts, loading, error, reload } = useProducts()

  // Provide live Supabase products (with defaultProducts fallback while loading)
  // alongside non-conflicting demoProducts for CartContext resolution.
  const allProducts = useMemo(() => {
    const byId = new Map()
    defaultProducts.forEach((p) => byId.set(p.id, p))
    supabaseProducts.forEach((p) => byId.set(p.id, p))
    demoProducts.forEach((p) => byId.set(p.id, p))
    return [...byId.values()]
  }, [supabaseProducts])

  return (
    <BrowserRouter>
      <BudgetProvider>
        <CartProvider products={allProducts}>
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/shop"
                element={
                  <Shop
                    products={supabaseProducts}
                    loading={loading}
                    error={error}
                    onRetry={reload}
                  />
                }
              />
              <Route
                path="/admin"
                element={
                  <Admin
                    products={supabaseProducts}
                    loading={loading}
                    error={error}
                    onRefresh={reload}
                  />
                }
              />
              <Route path="/budget" element={<Budget />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:id" element={<Orders />} />

              <Route
                path="*"
                element={
                  <Message
                    title="Page not found"
                    text="Check the address and try again."
                  />
                }
              />
            </Routes>
          </main>

          <Footer />
        </CartProvider>
      </BudgetProvider>
    </BrowserRouter>
  )
}
