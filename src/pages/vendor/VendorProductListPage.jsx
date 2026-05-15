import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import { UGX } from '../../mockData.js'
import { vendorDeleteProduct, vendorProducts } from '../../api/productApi.js'

export default function VendorProductListPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  const loadProducts = () => {
    setLoading(true)
    vendorProducts()
      .then((res) => {
        setItems(res.data?.products || [])
      })
      .catch((error) => {
        setErr(error.response?.data?.detail || 'Unable to load vendor products.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const remove = async (id) => {
    const ok = window.confirm('Delete this product?')
    if (!ok) return

    try {
      await vendorDeleteProduct(id)
      loadProducts()
    } catch (error) {
      setErr(error.response?.data?.detail || 'Unable to delete product.')
    }
  }

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        <div className="toolbar">
          <h2 style={{ margin: 0 }}>My Products</h2>
          <div className="spacer"></div>
          <Link to="/vendor/products/new" className="btn primary">+ Add Product</Link>
        </div>

        {err && <div className="error">{err}</div>}
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : items.length === 0 ? (
          <div className="empty-state">No products added yet.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{UGX(p.price)}</td>
                  <td>{p.stock}{p.stock < 10 && <span style={{ color: 'var(--danger)' }}> low</span>}</td>
                  <td><StatusBadge status={p.status} /></td>
                  <td style={{ display: 'flex', gap: '.5rem' }}>
                    <Link to={`/vendor/products/${p.id}/edit`} className="btn outline">Edit</Link>
                    <button className="btn" type="button" onClick={() => remove(p.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
