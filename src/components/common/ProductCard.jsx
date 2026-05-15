import { Link } from 'react-router-dom'
import { UGX } from '../../mockData.js'

const fallbackImage =
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'

export default function ProductCard({ product, delay = 0 }) {
  const stockLow = product.stock > 0 && product.stock <= 5
  const stockOut = product.stock === 0

  return (
    <div className="product-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="img">
        <img
          src={product.image || fallbackImage}
          alt={product.name}
          className="product-img"
        />
        <span className="vendor-tag">{product.vendor || 'PHAMON Vendor'}</span>
        <span className="cat-chip">{product.category || 'Auto Part'}</span>
      </div>
      <div className="body">
        <div className="name">{product.name}</div>
        <div className="price">{UGX(product.price)}</div>
        <div className={`stock-info${stockLow ? ' low' : ''}`}>
          {stockOut ? 'Out of stock' : stockLow ? `Only ${product.stock} left` : `${product.stock} in stock`}
        </div>
        <div className="actions">
          <Link
            to={`/products/${product.id}`}
            className="btn primary block"
            style={{ textAlign: 'center' }}
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
