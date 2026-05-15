import { Link } from 'react-router-dom'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import { UGX } from '../../mockData.js'
import { useEffect, useState } from 'react'
import { vendorOrders } from '../../api/vendorApi.js'

export default function VendorOrdersPage() {
  const [filter, setFilter] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    setLoading(true)
    vendorOrders(filter ? { status: filter } : {})
      .then((res) => setOrders(res.data?.orders || []))
      .catch((error) => setErr(error.response?.data?.detail || 'Unable to load orders.'))
      .finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        <h2>Orders</h2>
        {err && <div className="error">{err}</div>}
        <div className="toolbar">
          <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)} style={{ maxWidth: 200 }}>
            <option value="">All Statuses</option>
            <option>PLACED</option>
            <option>PAID</option>
            <option>PACKED</option>
            <option>SHIPPED</option>
            <option>DELIVERED</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">No orders found.</div>
        ) : (
          <table className="table">
            <thead>
              <tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.date}</td>
                  <td>{UGX(o.total)}</td>
                  <td><StatusBadge status={o.status} /></td>
                  <td><Link to={`/vendor/orders/${o.id}`} className="btn outline">View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
