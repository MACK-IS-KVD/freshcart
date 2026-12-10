
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Leaf, Menu, ShoppingCart, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const links = [
  ['/', 'Home'],
  ['/shop', 'Shop'],
  ['/budget', 'My Budget'],
  ['/cart', 'Cart'],
  ['/orders', 'My Orders'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  return (
    <header className="navbar">
      <div className="container nav-row">
        <Link
          to="/"
          className="logo"
          onClick={() => setOpen(false)}
        >
          <Leaf size={30} strokeWidth={2.5} />
          <span className="logo-text">FreshCart</span>
        </Link>

        <nav
          id="main-menu"
          className={open ? 'nav-links open' : 'nav-links'}
        >
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
            >
              {label}
              {to === '/cart' && count > 0 && (
                <span className="badge">{count}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/cart"
          className="icon-btn mobile-only"
          aria-label={`Cart, ${count} items`}
        >
          <ShoppingCart size={20} />
          {count > 0 && <span className="badge">{count}</span>}
        </Link>

        <button
          className="icon-btn mobile-only"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
