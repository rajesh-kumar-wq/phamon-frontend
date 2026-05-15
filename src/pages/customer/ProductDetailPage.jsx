import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { UGX } from '../../mockData.js'
import { getProduct } from '../../api/productApi.js'
import { addToCart } from '../../cartStore.js'
import { getAccessToken } from '../../authStore.js'

const fallbackImage =
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'

export default function ProductDetailPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const location = useLocation()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [qty, setQty] = useState(1)
  const [mainImage, setMainImage] = useState('')
  const [backendError, setBackendError] = useState('')
  const [cartError, setCartError] = useState('')

  useEffect(() => {
    setLoading(true)
    setNotFound(false)
    setBackendError('')
    setCartError('')

    getProduct(id)
      .then((res) => {
        const p = res.data?.product || res.data

        if (!p || !p.id) {
          setNotFound(true)
        } else {
          setProduct(p)
          setMainImage(p.image || fallbackImage)
          setBackendError('')
        }
      })
      .catch((err) => {
        if (err.response?.status === 404) {
          setNotFound(true)
        } else {
          setBackendError(
            'Cannot connect to backend. Start Django, then open this product again from the Products page.'
          )
          setNotFound(true)
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="container section">
        <div className="loading">Loading product…</div>
      </div>
    )
  }

  if (notFound || !product) {
    return (
      <div className="container section">
        <div className="empty-state">
          {backendError || 'Product not found.'}
        </div>
      </div>
    )
  }

  const productImages = [
    product.image || fallbackImage,
    product.image2,
    product.image3,
  ].filter(Boolean)

  const decreaseQty = () => {
    setQty((prev) => Math.max(1, prev - 1))
  }

  const increaseQty = () => {
    if (qty < Number(product.stock || 1)) {
      setQty((prev) => prev + 1)
    }
  }

  const onAdd = () => {
    setCartError('')

    const token = getAccessToken()

    if (!token) {
      nav('/login', {
        replace: false,
        state: {
          from: location,
          message: 'Please login to add products to cart.',
        },
      })
      return
    }

    if (Number(product.stock || 0) <= 0) {
      setCartError('This product is currently out of stock.')
      return
    }

    addToCart(product, qty)
    nav('/cart')
  }

  return (
    <div className="container section">
      <div className="product-detail-layout">
        <div className="product-detail-left">
          {mainImage && (
            <div className="product-main-image">
              <img
                src={mainImage}
                alt={product.name}
                className="detail-img"
              />
            </div>
          )}

          {productImages.length > 1 && (
            <div className="product-thumbnails">
              {productImages.map((img, index) => (
                <button
                  type="button"
                  key={index}
                  className={`thumb-box ${mainImage === img ? 'active' : ''}`}
                  onClick={() => setMainImage(img)}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-right">
          <span className="detail-category">{product.category}</span>

          <h2>{product.name}</h2>

          <div className="price-tag detail-price">
            {UGX(product.price)}
          </div>

          <div className="detail-info-box">
            {product.brand && (
              <p>
                <strong>Brand:</strong> {product.brand}
              </p>
            )}

            {product.vehicle_compatibility && (
              <p>
                <strong>Vehicle compatibility:</strong>{' '}
                {product.vehicle_compatibility}
              </p>
            )}

            <p>
              <strong>Stock:</strong>{' '}
              {Number(product.stock || 0) > 0
                ? `${product.stock} available`
                : 'Out of stock'}
            </p>

            <p>
              <strong>Vendor:</strong>{' '}
              {product.vendor || product.vendor_name || 'PHAMON Vendor'}
            </p>

            {product.description && (
              <p>
                <strong>Description:</strong> {product.description}
              </p>
            )}

            <p>
              <strong>Delivery:</strong> 1–3 days within Kampala, 3–7 days
              upcountry.
            </p>
          </div>

          {cartError && (
            <div className="error" style={{ marginTop: '1rem' }}>
              {cartError}
            </div>
          )}

          <div className="detail-actions">
            <div className="qty">
              <button type="button" onClick={decreaseQty}>
                -
              </button>

              <span>{qty}</span>

              <button
                type="button"
                onClick={increaseQty}
                disabled={qty >= Number(product.stock || 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn primary"
              onClick={onAdd}
              disabled={Number(product.stock || 0) === 0}
            >
              Add to Cart
            </button>
          </div>

          {Number(product.stock || 0) === 0 && (
            <p className="stock-warning">
              This product is currently out of stock.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}