import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { paymentStatus } from '../../api/orderApi.js'

const UGX = (n) => `UGX ${Number(n || 0).toLocaleString()}`

export default function PaymentStatusPage() {
  const { orderId } = useParams()

  const [status, setStatus]   = useState('PENDING')
  const [order, setOrder]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr]         = useState('')

  const loadPaymentStatus = async () => {
    try {
      setErr('')
      const response = await paymentStatus(orderId)
      setOrder(response.data)
      setStatus(response.data.payment_status || 'PENDING')
    } catch (error) {
      setErr(
        error.response?.data?.detail ||
        'Unable to check payment status from backend.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPaymentStatus()
    const interval = setInterval(loadPaymentStatus, 4000)
    return () => clearInterval(interval)
  }, [orderId])

  const isPending = status === 'PENDING'
  const isSuccess = ['PAID', 'SUCCESS', 'CONFIRMED'].includes(status)
  const isFailed  = status === 'FAILED'

  const statusColor = isSuccess
    ? 'var(--success)'
    : isFailed
    ? 'var(--danger)'
    : 'var(--warn, #b45309)'

  const statusIcon  = isSuccess ? '✅' : isFailed ? '❌' : '⏳'
  const statusLabel = isSuccess
    ? 'Payment Confirmed'
    : isFailed
    ? 'Payment Failed'
    : 'Awaiting Payment'

  return (
    <div className="container section">
      {/* Status card */}
      <div
        className="form"
        style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center' }}
      >
        <div style={{ fontSize: '3rem', marginBottom: '.5rem' }}>{statusIcon}</div>

        <h2 style={{ margin: '0 0 .35rem', color: statusColor }}>
          {statusLabel}
        </h2>

        <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
          Order <strong>#{orderId}</strong>
        </p>

        {loading && (
          <div className="loading" style={{ marginBottom: '1rem' }}>
            Checking payment status…
          </div>
        )}

        {err && (
          <div
            style={{
              padding: '.85rem',
              borderRadius: '12px',
              background: 'rgba(239,68,68,.08)',
              color: '#b91c1c',
              fontSize: '.9rem',
              marginBottom: '1rem',
            }}
          >
            {err}
          </div>
        )}

        {/* Order details panel */}
        {order && (
          <div
            style={{
              background: '#f8fafc',
              borderRadius: '14px',
              padding: '1rem 1.25rem',
              textAlign: 'left',
              marginBottom: '1.25rem',
            }}
          >
            <h4 style={{ margin: '0 0 .75rem', fontSize: '.9rem', letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Order Details
            </h4>

            {[
              ['Customer',    order.customer_name  || '—'],
              ['Phone',       order.customer_phone || '—'],
              ['City',        order.customer_city  || '—'],
              ['Address',     order.customer_address || '—'],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '.3rem 0', borderBottom: '1px solid var(--border, #e5e7eb)', fontSize: '.9rem' }}>
                <span style={{ color: 'var(--muted)' }}>{label}</span>
                <span style={{ fontWeight: 600, maxWidth: '60%', textAlign: 'right' }}>{value}</span>
              </div>
            ))}

            <h4 style={{ margin: '.85rem 0 .5rem', fontSize: '.9rem', letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              Payment
            </h4>

            {[
              ['Method',      order.payment_provider || '—'],
              ['MoMo Number', order.payment_momo     || '—'],
              ['Subtotal',    UGX(order.total_amount)],
              ['Delivery',    Number(order.delivery_fee) > 0 ? UGX(order.delivery_fee) : 'Free'],
              ['Status',      order.payment_status],
              ['Order Status',order.order_status],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '.3rem 0', borderBottom: '1px solid var(--border, #e5e7eb)', fontSize: '.9rem' }}>
                <span style={{ color: 'var(--muted)' }}>{label}</span>
                <span style={{ fontWeight: 600 }}>{value}</span>
              </div>
            ))}

            {order.order_note && (
              <p style={{ marginTop: '.75rem', fontSize: '.85rem', color: 'var(--muted)' }}>
                <strong>Note:</strong> {order.order_note}
              </p>
            )}
          </div>
        )}

        {/* Action buttons */}
        {isPending && (
          <>
            <p style={{ color: 'var(--muted)', marginBottom: '.75rem', fontSize: '.9rem' }}>
              Approve the payment prompt on your phone, then wait for confirmation.
            </p>

            <button
              type="button"
              className="btn block"
              onClick={loadPaymentStatus}
              style={{ marginBottom: '.5rem' }}
            >
              Refresh Status
            </button>
          </>
        )}

        {isSuccess && (
          <Link to="/orders" className="btn primary block">
            View My Orders
          </Link>
        )}

        {isFailed && (
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn"
              onClick={loadPaymentStatus}
              style={{ flex: 1 }}
            >
              Retry Check
            </button>

            <Link to="/orders" className="btn outline" style={{ flex: 1, textAlign: 'center' }}>
              View Orders
            </Link>
          </div>
        )}

        <Link
          to="/"
          style={{
            display: 'block',
            marginTop: '.85rem',
            color: 'var(--muted)',
            fontSize: '.85rem',
          }}
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}
