import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../../components/common/StatusBadge.jsx'
import { UGX } from '../../mockData.js'
import { listOrders } from '../../api/orderApi.js'

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    listOrders()
      .then((res) => setOrders(res.data?.orders || []))
      .catch((error) => setErr(error.response?.data?.detail || 'Unable to load orders.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="container section"><div className="loading">Loading orders...</div></div>
  }

  if (err) {
    return <div className="container section"><div className="error">{err}</div></div>
  }

  if (orders.length === 0) {
    return <div className="container section"><div className="empty-state">You have no orders yet.</div></div>
  }

  return (
    <div className="container section">
      <h2>My Orders</h2>
      <table className="table">
        <thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.date}</td>
              <td>{UGX(order.total)}</td>
              <td><StatusBadge status={order.status} /></td>
              <td><Link to={`/orders/${order.id}`} className="btn outline">View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
