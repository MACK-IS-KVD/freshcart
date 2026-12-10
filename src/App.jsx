import { BrowserRouter, Link, Route, Routes, useSearchParams } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { BudgetProvider } from './context/BudgetContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Budget from './pages/Budget'
import Orders from './pages/Orders'
import { categories, demoProducts } from './data/demoProducts'
import './App.css'

// Simple product list. Swap this for the catalogue module when it is ready.
function Shop() {
  const [params] = useSearchParams()
  const selected = params.get('category')
  const products = selected ? demoProducts.filter((p) => p.category === selected) : demoProducts

  return (
    <section className="container section">
      <h1>{selected || 'All groceries'}</h1>
      <div className="chips">
        <Link className={!selected ? 'chip active' : 'chip'} to="/shop">All</Link>
        {categories.map((c) => (
          <Link key={c} className={selected === c ? 'chip active' : 'chip'} to={`/shop?category=${c}`}>
            {c}
          </Link>
        ))}
      </div>
      <div className="grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {products.length === 0 && <p>No products in this category.</p>}
    </section>
  )
}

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
  return (
    <BrowserRouter>
      <BudgetProvider>
        <CartProvider>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:id" element={<Orders />} />
              <Route path="*" element={<Message title="Page not found" text="Check the address and try again." />} />
            </Routes>
          </main>
          <Footer />
        </CartProvider>
      </BudgetProvider>
    </BrowserRouter>
  )
}
