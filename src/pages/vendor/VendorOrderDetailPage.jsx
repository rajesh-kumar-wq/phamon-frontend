import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import { UGX } from '../../mockData.js'
import { getOrderDetail } from '../../api/orderApi.js'
import { vendorOrderUpdateStatus } from '../../api/vendorApi.js'

export default function VendorOrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [form, setForm] = useState({ status: 'PACKED', courier: '', tracking: '' })
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [success, setSuccess] = useState('')

  const loadOrder = () => {
    setLoading(true)
    getOrderDetail(id)
      .then((res) => {
        const loaded = res.data?.order
        setOrder(loaded)
        if (loaded?.status) {
          setForm((prev) => ({ ...prev, status: loaded.status }))
        }
      })
      .catch((error) => setErr(error.response?.data?.detail || 'Unable to load order.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadOrder()
  }, [id])

  const update = async (e) => {
    e.preventDefault()
    setErr('')
    setSuccess('')

    try {
      const response = await vendorOrderUpdateStatus(id, { status: form.status })
      setOrder(response.data?.order || order)
      setSuccess('Order status updated.')
    } catch (error) {
      setErr(error.response?.data?.detail || 'Unable to update order status.')
    }
  }

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        {loading ? (
          <div className="loading">Loading order...</div>
        ) : !order ? (
          <div className="empty-state">Order not found.</div>
        ) : (
          <>
            <h2>Order {order.id}</h2>
            {err && <div className="error">{err}</div>}
            {success && <div className="success">{success}</div>}

            <p><strong>Customer:</strong> {order.customer_name || order.customer || 'Customer'} — {order.customer_phone || '-'}</p>
            <p><strong>Address:</strong> {order.customer_address || '-'} {order.customer_city ? `, ${order.customer_city}` : ''}</p>

            <table className="table">
              <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
              <tbody>
                {(order.items || []).map((item) => (
                  <tr key={item.id || item.product_id}>
                    <td>{item.name}</td>
                    <td>{item.qty}</td>
                    <td>{UGX(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <form className="form" style={{ maxWidth: 'none', marginTop: '1rem' }} onSubmit={update}>
              <h3>Update Status</h3>
              <div className="form-group">
                <label>Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option>PLACED</option>
                  <option>PAID</option>
                  <option>PACKED</option>
                  <option>SHIPPED</option>
                  <option>DELIVERED</option>
                  <option>CANCELLED</option>
                </select>
              </div>
              <button className="btn primary">Save Update</button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
