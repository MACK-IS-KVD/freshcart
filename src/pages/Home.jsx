
import { Link } from 'react-router-dom'
import { Bell, PiggyBank, Receipt, Wallet } from 'lucide-react'

import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'

import { categories, demoProducts } from '../data/demoProducts'
import { defaultProducts } from '../data/productCatalogue'

const benefits = [
  [Wallet, 'Weekly and monthly limits', 'Set each one separately and change it any time.'],
  [Bell, 'Early warnings', 'Get alerts at 75%, 90% and 100% of your budget.'],
  [Receipt, 'Clear history', 'Every order is saved with its items and total.'],
]

// Match homepage products to Samridhi's catalogue images.
// Original demo product IDs are preserved for CartContext.
const featuredImageIds = {
  'Fresh Tomatoes': 1,
  'Crunchy Carrots': 2,
  'Broccoli': 3,
  'Bananas': 7,
  'Red Apples': 8,
  'Toned Milk': 13,
  'Paneer': 15,
  'Brown Bread': 17,
}

const featuredProducts = demoProducts.slice(0, 8).map((product) => {
  const catalogueProduct = defaultProducts.find(
    (item) => item.id === featuredImageIds[product.name]
  )

  return {
    ...product,
    image: catalogueProduct?.image || product.image,
  }
})

export default function Home() {
  return (
    <>
      <Hero />

      {/* Shop by category */}
      <section className="container section">
        <h2>Shop by category</h2>

        <div className="categories">
          {categories.map((category) => {
            const categoryProduct = defaultProducts.find(
              (product) => product.category === category
            )

            const fallbackProduct = demoProducts.find(
              (product) => product.category === category
            )

            return (
              <Link
                key={category}
                className="category"
                to={`/shop?category=${encodeURIComponent(category)}`}
              >
                <img
                  src={categoryProduct?.image || fallbackProduct?.image}
                  alt={category}
                />
                {category}
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured products */}
      <section className="container section">
        <h2>Featured today</h2>

        <div className="grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* Smart budgeting promotion */}
      <section className="container section">
        <div className="promo">
          <PiggyBank size={48} />

          <div>
            <h2>Know where your grocery money goes</h2>
            <p>
              Track spending by category and compare this week with this month.
            </p>
          </div>

          <Link className="btn btn-lime" to="/budget">
            Set my budget
          </Link>
        </div>
      </section>

      {/* FreshCart benefits */}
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
