import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../../components/common/ProductCard.jsx'
import { listProducts } from '../../api/productApi.js'
import { getApiErrorMessage } from '../../api/axios.js'

export default function ProductListingPage() {
  const [params] = useSearchParams()
  const [category, setCategory] = useState(params.get('category') || '')
  const [maxPrice, setMaxPrice] = useState('')
  const search = (params.get('search') || '').toLowerCase()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  // Use categories from backend/vendor products only. No mock products are shown here.
  const categories = useMemo(() => {
    const names = [...new Set(products.map((p) => p.category).filter(Boolean))]
    return names.map((n, i) => ({ id: i + 1, name: n }))
  }, [products])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setErr('')

    listProducts()
      .then((res) => {
        if (cancelled) return
        setProducts(res.data?.products || [])
      })
      .catch((error) => {
        if (cancelled) return
        setProducts([])
        setErr(getApiErrorMessage(error, 'Unable to load products.'))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        if (category && p.category !== category) return false
        if (maxPrice && p.price > Number(maxPrice)) return false
        if (
          search &&
          !p.name?.toLowerCase().includes(search) &&
          !(p.vehicle_compatibility || '').toLowerCase().includes(search)
        )
          return false
        return true
      }),
    [products, category, maxPrice, search]
  )

  return (
    <div className="container section">
      <h2>Products</h2>

      {err && (
        <div
          style={{
            marginBottom: '1rem',
            padding: '.75rem 1rem',
            borderRadius: '10px',
            background: 'rgba(220,38,38,.08)',
            color: '#991b1b',
            fontSize: '.85rem',
          }}
        >
          {err}
        </div>
      )}

      <div className="toolbar">
        <select
          className="input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ maxWidth: 200 }}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          className="input"
          placeholder="Max price (UGX)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{ maxWidth: 200 }}
        />
      </div>

      {loading ? (
        <div className="loading">Loading vendor products…</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          {err ? 'Backend products could not be loaded.' : 'No vendor products found.'}
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
