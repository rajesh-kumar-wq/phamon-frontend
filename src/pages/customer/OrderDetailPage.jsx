import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { UGX } from '../../mockData.js'
import { getOrderDetail } from '../../api/orderApi.js'

export default function OrderDetailPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')

  useEffect(() => {
    getOrderDetail(id)
      .then((res) => setOrder(res.data?.order))
      .catch((error) => setErr(error.response?.data?.detail || 'Unable to load order.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <div className="container section"><div className="loading">Loading order...</div></div>
  }

  if (err) {
    return <div className="container section"><div className="error">{err}</div></div>
  }

  if (!order) {
    return <div className="container section"><div className="empty-state">Order not found.</div></div>
  }

  const steps = ['PLACED', 'PAID', 'PACKED', 'SHIPPED', 'DELIVERED']
  const idx = steps.indexOf(order.status)

  return (
    <div className="container section">
      <h2>Order {order.id}</h2>
      <div className="timeline">
        {steps.map((step, i) => (
          <div key={step} className={'step ' + (i <= idx ? 'done' : '')}>{step}</div>
        ))}
      </div>

      <div className="summary">
        {(order.items || []).map((item) => (
          <div className="line" key={item.id || item.product_id}>
            <span>{item.name} x {item.qty}</span>
            <span>{UGX(item.price * item.qty)}</span>
          </div>
        ))}
        <div className="line total"><span>Total</span><span>{UGX(order.total)}</span></div>
      </div>

      <p style={{ marginTop: '1rem' }}><strong>Payment:</strong> {order.payment_status}</p>
      <p><strong>Tracking:</strong> {order.courier || 'Not assigned'} {order.tracking_number || ''}</p>

      <div style={{ display: 'flex', gap: '.5rem', marginTop: '1rem' }}>
        <button className="btn outline" type="button">Download Invoice</button>
        {order.status === 'DELIVERED' && <Link to={`/orders/${order.id}/return`} className="btn">Request Return</Link>}
      </div>
    </div>
  )
}
