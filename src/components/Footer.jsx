import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div>
          <h3>FreshCart</h3>
          <p>Shop smarter. Spend wiser.</p>
        </div>
        <nav>
          <Link to="/shop">Shop</Link>
          <Link to="/budget">My Budget</Link>
          <Link to="/orders">My Orders</Link>
        </nav>
        <p>College hackathon demo. No real payments or deliveries.</p>
      </div>
    </footer>
  )
}
