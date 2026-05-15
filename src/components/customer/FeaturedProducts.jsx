import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../common/ProductCard.jsx'
import { listProducts } from '../../api/productApi.js'
import { getApiErrorMessage } from '../../api/axios.js'

export default function FeaturedProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setErr('')

    listProducts()
      .then((res) => {
        if (cancelled) return
        setProducts((res.data?.products || []).slice(0, 8))
      })
      .catch((error) => {
        if (cancelled) return
        setErr(getApiErrorMessage(error, 'Unable to load featured products.'))
        setProducts([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="section container">
      <div className="section-header">
        <h2>Featured Products</h2>
        <Link to="/products" className="see-all">View all →</Link>
      </div>

      {loading ? (
        <div className="loading">Loading vendor products...</div>
      ) : err ? (
        <div className="empty-state">{err}</div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          No vendor products available yet. Add a product from the vendor dashboard.
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 60} />
          ))}
        </div>
      )}
    </section>
  )
}
