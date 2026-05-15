import { useMemo, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  getCart,
  saveCart,
  updateQty,
  removeItem,
  cartTotal,
  clearCart,
} from '../../cartStore.js'
import { UGX } from '../../mockData.js'
import { listProducts } from '../../api/productApi.js'

export default function CartPage() {
  const [cart, setCart] = useState(getCart())
  const [staleItems, setStaleItems] = useState([])

  // Logout / cart update aana CartPage auto refresh aagum
  useEffect(() => {
    const syncCart = () => {
      setCart(getCart())
    }

    window.addEventListener('cartUpdated', syncCart)

    return () => {
      window.removeEventListener('cartUpdated', syncCart)
    }
  }, [])

  // Validate cart IDs against backend products on mount.
  // This prevents old mock/localStorage product IDs from reaching checkout.
  useEffect(() => {
    let cancelled = false

    listProducts()
      .then((res) => {
        if (cancelled) return

        const backendIds = new Set(
          (res.data?.products || []).map((p) => Number(p.id))
        )

        if (backendIds.size === 0) return

        const currentCart = getCart()

        const stale = currentCart.filter(
          (item) => !backendIds.has(Number(item.id))
        )

        setStaleItems(stale.map((item) => Number(item.id)))
      })
      .catch(() => { })

    return () => {
      cancelled = true
    }
  }, [])

  const subtotal = useMemo(() => cartTotal(cart), [cart])
  const deliveryFee = subtotal > 0 ? 0 : 0
  const total = subtotal + deliveryFee

  const change = (id, qty) => {
    if (qty < 1) return
    setCart(updateQty(id, qty))
  }

  const remove = (id) => {
    setCart(removeItem(id))

    setStaleItems((prev) =>
      prev.filter((staleId) => Number(staleId) !== Number(id))
    )
  }

  const removeStaleItems = () => {
    const cleaned = getCart().filter(
      (item) => !staleItems.includes(Number(item.id))
    )

    saveCart(cleaned)
    setCart(cleaned)
    setStaleItems([])
  }

  const clearAllCartItems = () => {
    setCart(clearCart())
    setStaleItems([])
  }

  if (cart.length === 0) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>Your cart is empty</h3>

          <p style={{ color: 'var(--muted)', marginTop: '.5rem' }}>
            Add spare parts, oils, batteries, or filters to continue shopping.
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h2>Your Cart</h2>

          <p style={{ color: 'var(--muted)', marginTop: '.35rem' }}>
            Review your selected products before checkout.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '.75rem',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link to="/products" className="btn">
            Continue Shopping
          </Link>

          <button
            type="button"
            className="btn danger"
            onClick={clearAllCartItems}
          >
            Clear Cart
          </button>
        </div>
      </div>

      {staleItems.length > 0 && (
        <div
          style={{
            marginBottom: '1.25rem',
            padding: '.85rem 1rem',
            borderRadius: '12px',
            background: 'rgba(239,68,68,.07)',
            border: '1px solid rgba(239,68,68,.2)',
            color: '#b91c1c',
            fontSize: '.875rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '.75rem',
          }}
        >
          <div style={{ flex: 1 }}>
            <strong>Some items are no longer available in the backend.</strong>

            <p style={{ margin: '.25rem 0 .5rem', color: '#991b1b' }}>
              These items were probably added from old mock data or before the
              backend database was reset. Remove them, then add products again
              from the Products page.
            </p>

            <button
              type="button"
              className="btn danger"
              style={{ fontSize: '.8rem', padding: '.35rem .85rem' }}
              onClick={removeStaleItems}
            >
              Remove stale items ({staleItems.length})
            </button>
          </div>
        </div>
      )}

      <div className="row">
        <div style={{ flex: '2 1 520px' }}>
          {cart.map((item) => {
            const isStale = staleItems.includes(Number(item.id))

            return (
              <div
                className="cart-row"
                key={item.id}
                style={
                  isStale
                    ? {
                      opacity: 0.55,
                      border: '1px solid rgba(239,68,68,.3)',
                      borderRadius: '10px',
                    }
                    : {}
                }
              >
                {isStale && (
                  <div
                    style={{
                      padding: '.3rem .6rem',
                      background: 'rgba(239,68,68,.07)',
                      fontSize: '.78rem',
                      color: '#b91c1c',
                      borderRadius: '6px 6px 0 0',
                      marginBottom: '.25rem',
                    }}
                  >
                    Not found in backend — remove before checkout
                  </div>
                )}

                <div
                  className="cart-img-box"
                  style={{
                    width: '95px',
                    height: '95px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    background: '#fff',
                    border: '1px solid var(--border)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        padding: '.35rem',
                        background: '#fff',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--muted)',
                        fontSize: '.75rem',
                        textAlign: 'center',
                        padding: '.5rem',
                      }}
                    >
                      No Image
                    </div>
                  )}
                </div>

                <div style={{ flex: 1, minWidth: '180px' }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                    {item.name}
                  </div>

                  <div
                    style={{
                      color: 'var(--muted)',
                      fontSize: '.85rem',
                      marginTop: '.25rem',
                    }}
                  >
                    Sold by {item.vendor || 'PHAMON Vendor'}
                  </div>

                  {item.brand && (
                    <div
                      style={{
                        color: 'var(--muted)',
                        fontSize: '.85rem',
                        marginTop: '.25rem',
                      }}
                    >
                      Brand: {item.brand}
                    </div>
                  )}

                  {item.vehicle_compatibility && (
                    <div
                      style={{
                        color: 'var(--muted)',
                        fontSize: '.85rem',
                        marginTop: '.25rem',
                      }}
                    >
                      Fits: {item.vehicle_compatibility}
                    </div>
                  )}

                  <div className="price-tag" style={{ marginTop: '.5rem' }}>
                    {UGX(item.price)}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '.5rem',
                  }}
                >
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => change(item.id, item.qty - 1)}
                      disabled={item.qty <= 1}
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      type="button"
                      onClick={() => change(item.id, item.qty + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: '.95rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {UGX(Number(item.price || 0) * Number(item.qty || 1))}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn danger"
                  onClick={() => remove(item.id)}
                >
                  Remove
                </button>
              </div>
            )
          })}
        </div>

        <div style={{ flex: '1 1 300px' }}>
          <div className="summary">
            <h3>Order Summary</h3>

            <div className="line">
              <span>Items</span>
              <span>
                {cart.reduce(
                  (sum, item) => sum + Number(item.qty || 1),
                  0
                )}
              </span>
            </div>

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
                background: 'rgba(34, 197, 94, .08)',
                color: '#166534',
                fontSize: '.85rem',
                lineHeight: 1.5,
              }}
            >
              Secure checkout with Mobile Money payment confirmation.
            </div>

            {staleItems.length > 0 ? (
              <button
                type="button"
                className="btn primary block"
                style={{
                  marginTop: '1rem',
                  textAlign: 'center',
                  opacity: 0.6,
                  cursor: 'not-allowed',
                }}
                disabled
              >
                Remove unavailable items first
              </button>
            ) : (
              <Link
                to="/checkout"
                className="btn primary block"
                style={{
                  marginTop: '1rem',
                  textAlign: 'center',
                }}
              >
                Proceed to Checkout
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}