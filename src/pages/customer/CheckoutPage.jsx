import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCart, saveCart, cartTotal, clearCart } from '../../cartStore.js'
import { UGX } from '../../mockData.js'
import { createOrder } from '../../api/orderApi.js'
import { getProduct } from '../../api/productApi.js'

export default function CheckoutPage() {
  const nav = useNavigate()
  const [cart, setCart] = useState(getCart())

  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: 'Kampala',
    momo: '',
    provider: 'MTN MoMo',
    note: '',
    agree: false,
  })

  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const subtotal = useMemo(() => cartTotal(cart), [cart])

  const deliveryFee = useMemo(() => {
    if (form.city.toLowerCase().includes('kampala')) return 0
    return 10000
  }, [form.city])

  const total = subtotal + deliveryFee


  const validateCartWithBackend = async () => {
    const currentCart = getCart()
    const unavailableIds = []

    await Promise.all(
      currentCart.map(async (item) => {
        try {
          const response = await getProduct(item.id)
          const product = response.data?.product || response.data
          if (!product?.id) unavailableIds.push(item.id)
        } catch (error) {
          if (error.response?.status === 404) {
            unavailableIds.push(item.id)
          } else {
            throw error
          }
        }
      })
    )

    if (unavailableIds.length > 0) {
      const cleaned = currentCart.filter((item) => !unavailableIds.includes(item.id))
      saveCart(cleaned)
      setCart(cleaned)
      throw new Error(
        `Removed ${unavailableIds.length} unavailable cart item${unavailableIds.length > 1 ? 's' : ''}. Add products again from the backend Products page.`
      )
    }
  }

  const change = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }))

    setErr('')
  }

  const onPay = async (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      setErr('Your cart is empty.')
      return
    }

    if (!form.name.trim()) {
      setErr('Please enter your full name.')
      return
    }

    if (!form.phone.trim()) {
      setErr('Please enter your phone number.')
      return
    }

    if (!form.address.trim()) {
      setErr('Please enter your delivery address.')
      return
    }

    if (!form.agree) {
      setErr('Please confirm that your delivery and payment details are correct.')
      return
    }

    if (form.momo.trim().length < 9) {
      setErr('Please enter a valid Mobile Money number.')
      return
    }

    try {
      setLoading(true)
      setErr('')

      await validateCartWithBackend()

      const validCart = getCart()

      if (validCart.length === 0) {
        setErr('Cart items were not found in the backend database. Add products again from the Products page.')
        return
      }

      const validSubtotal = cartTotal(validCart)
      const validTotal = validSubtotal + deliveryFee

      const payload = {
        customer: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
        },
        payment: {
          provider: form.provider,
          momo: form.momo,
        },
        note: form.note,
        delivery_fee: deliveryFee,
        total_amount: validTotal,
        items: validCart.map((item) => ({
          id: item.id,
          qty: item.qty,
        })),
      }

      const response = await createOrder(payload)

      clearCart()

      const orderId = response.data.order_id

      nav(`/payment/${orderId}`)
    } catch (error) {
      const message =
        error.response?.data?.detail ||
        error.message ||
        'Order creation failed. Please check backend server.'

      setErr(message)
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>Cart is empty</h3>

          <p style={{ color: 'var(--muted)', marginTop: '.5rem' }}>
            Add products to your cart before checkout.
          </p>

          <Link
            to="/products"
            className="btn primary"
            style={{ marginTop: '1rem' }}
          >
            Shop Now
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container section">
      <div style={{ marginBottom: '1.5rem' }}>
        <h2>Delivery & Payment</h2>

        <p style={{ color: 'var(--muted)', marginTop: '.35rem' }}>
          Complete your order using Mobile Money payment.
        </p>
      </div>

      <div className="row">
        <form
          className="form"
          style={{
            flex: '2 1 520px',
            maxWidth: 'none',
            margin: 0,
          }}
          onSubmit={onPay}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
            }}
          >
            <div className="form-group">
              <label>Full Name</label>

              <input
                value={form.name}
                onChange={(e) => change('name', e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>

              <input
                value={form.phone}
                onChange={(e) => change('phone', e.target.value)}
                placeholder="e.g. 0772 000 000"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Delivery Address</label>

            <textarea
              value={form.address}
              onChange={(e) => change('address', e.target.value)}
              placeholder="House number, street, landmark"
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label>City / Town</label>

            <input
              value={form.city}
              onChange={(e) => change('city', e.target.value)}
              placeholder="Kampala"
              required
            />

            <div className="form-help">
              Kampala delivery is free. Other locations may include delivery charges.
            </div>
          </div>

          <h3 style={{ marginTop: '1.5rem' }}>Payment Method</h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '.75rem',
              marginTop: '.75rem',
            }}
          >
            {['MTN MoMo', 'Airtel Money'].map((provider) => (
              <label
                key={provider}
                style={{
                  border:
                    form.provider === provider
                      ? '2px solid var(--primary)'
                      : '1px solid var(--border)',
                  borderRadius: '14px',
                  padding: '.9rem',
                  cursor: 'pointer',
                  fontWeight: 600,
                  background:
                    form.provider === provider
                      ? 'rgba(37, 99, 235, .08)'
                      : 'transparent',
                }}
              >
                <input
                  type="radio"
                  name="provider"
                  value={provider}
                  checked={form.provider === provider}
                  onChange={(e) => change('provider', e.target.value)}
                  style={{ marginRight: '.5rem' }}
                />

                {provider}
              </label>
            ))}
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label>Mobile Money Number</label>

            <input
              value={form.momo}
              onChange={(e) => change('momo', e.target.value)}
              placeholder="e.g. 0772 000 000"
              required
            />

            <div className="form-help">
              You will receive a payment prompt. Approve it on your phone.
            </div>
          </div>

          <div className="form-group">
            <label>Order Note Optional</label>

            <textarea
              value={form.note}
              onChange={(e) => change('note', e.target.value)}
              placeholder="Example: Call me before delivery"
              rows="3"
            />
          </div>

          <label
            style={{
              display: 'flex',
              gap: '.6rem',
              alignItems: 'flex-start',
              marginTop: '1rem',
              fontSize: '.9rem',
              color: 'var(--muted)',
              lineHeight: 1.5,
            }}
          >
            <input
              type="checkbox"
              checked={form.agree}
              onChange={(e) => change('agree', e.target.checked)}
              style={{ marginTop: '.25rem' }}
            />

            I confirm that my delivery address and Mobile Money details are correct.
          </label>

          {err && (
            <div
              style={{
                marginTop: '1rem',
                padding: '.85rem',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, .08)',
                color: '#b91c1c',
                fontSize: '.9rem',
              }}
            >
              {err}
            </div>
          )}

          <button
            type="submit"
            className="btn primary block"
            disabled={loading}
            style={{ marginTop: '1.25rem' }}
          >
            {loading ? 'Creating Order...' : `Pay ${UGX(total)}`}
          </button>

          <Link
            to="/cart"
            className="btn block"
            style={{
              marginTop: '.75rem',
              textAlign: 'center',
            }}
          >
            Back to Cart
          </Link>
        </form>

        <div style={{ flex: '1 1 320px' }}>
          <div className="summary">
            <h3>Order Summary</h3>

            {cart.map((item) => (
              <div className="line" key={item.id}>
                <span>
                  {item.name} x {item.qty}
                </span>

                <span>{UGX(item.price * item.qty)}</span>
              </div>
            ))}

            <div className="line">
              <span>Subtotal</span>
              <span>{UGX(subtotal)}</span>
            </div>

            <div className="line">
              <span>Delivery</span>
              <span>{deliveryFee === 0 ? 'Free' : UGX(deliveryFee)}</span>
            </div>

            <div className="line total">
              <span>Total</span>
              <span>{UGX(total)}</span>
            </div>

            <div
              style={{
                marginTop: '1rem',
                padding: '.85rem',
                borderRadius: '14px',
                background: '#f8fafc',
                fontSize: '.85rem',
                lineHeight: 1.6,
                color: 'var(--muted)',
              }}
            >
              <strong style={{ color: 'var(--text)' }}>Payment:</strong>{' '}
              {form.provider}
              <br />

              <strong style={{ color: 'var(--text)' }}>Delivery:</strong>{' '}
              {form.city || 'Not selected'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}