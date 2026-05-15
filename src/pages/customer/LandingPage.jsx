import ArticlesReviewsPage from '../../components/common/ArticlesReviewsPage.jsx'
import Footer from '../../components/common/Footer.jsx'
import CategoryShortcuts from '../../components/customer/CategoryShortcuts.jsx'
import FeaturedProducts from '../../components/customer/FeaturedProducts.jsx'
import TrustIndicators from '../../components/customer/TrustIndicators.jsx'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <h1>
            Genuine Auto Parts.<br />
            <span className="highlight">Delivered Across Uganda.</span>
          </h1>
          <p>Shop trusted brands from verified vendors. Pay securely with Mobile Money — fast, safe, and reliable.</p>
          <div className="hero-cta">
            <Link to="/products" className="btn primary lg">Browse Products</Link>
            <Link to="/vendor/register" className="btn outline-white lg">Sell with Us</Link>
          </div>
        </div>
      </section>
      <CategoryShortcuts />
      <FeaturedProducts />
      <TrustIndicators />
      <ArticlesReviewsPage />
      <Footer />
    </div>
  )
}
