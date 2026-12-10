import { Link } from 'react-router-dom'
import { Bell, PiggyBank, Receipt, Wallet } from 'lucide-react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { categories, demoProducts } from '../data/demoProducts'

const benefits = [
  [Wallet, 'Weekly and monthly limits', 'Set each one separately and change it any time.'],
  [Bell, 'Early warnings', 'Get alerts at 75%, 90% and 100% of your budget.'],
  [Receipt, 'Clear history', 'Every order is saved with its items and total.'],
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container section">
        <h2>Shop by category</h2>
        <div className="categories">
          {categories.map((c) => (
            <Link key={c} className="category" to={`/shop?category=${c}`}>
              <img src={demoProducts.find((p) => p.category === c).image} alt="" />
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2>Featured today</h2>
        <div className="grid">
          {demoProducts.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="container section">
        <div className="promo">
          <PiggyBank size={48} />
          <div>
            <h2>Know where your grocery money goes</h2>
            <p>Track spending by category and compare this week with this month.</p>
          </div>
          <Link className="btn btn-lime" to="/budget">Set my budget</Link>
        </div>
      </section>

      <section className="container section benefits">
        {benefits.map(([Icon, title, text]) => (
          <div key={title}>
            <Icon size={28} />
            <h3>{title}</h3>
            <p className="muted">{text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
