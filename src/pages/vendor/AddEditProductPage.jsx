import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import { categories } from '../../mockData.js'
import {
  vendorCreateProduct,
  vendorProductDetail,
  vendorUpdateProduct,
} from '../../api/productApi.js'

export default function AddEditProductPage() {
  const nav = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const [form, setForm] = useState({
    name: '',
    category: 'Brakes',
    brand: '',
    vehicle_compatibility: '',
    description: '',
    price: '',
    stock: '',
    image: null,
  })
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    if (!isEdit) return

    setLoading(true)
    vendorProductDetail(id)
      .then((res) => {
        const product = res.data?.product
        if (!product) return
        setForm((prev) => ({
          ...prev,
          name: product.name || '',
          category: product.category || 'Brakes',
          brand: product.brand || '',
          vehicle_compatibility: product.vehicle_compatibility || '',
          description: product.description || '',
          price: product.price || '',
          stock: product.stock || '',
        }))
      })
      .catch((error) => {
        setErr(error.response?.data?.detail || 'Unable to load product.')
      })
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const ch = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErr('')
  }

  const save = (status) => async (e) => {
    e.preventDefault()
    setErr('')

    if (!form.name.trim()) {
      setErr('Product name is required.')
      return
    }

    if (!form.price || Number(form.price) <= 0) {
      setErr('Enter a valid product price.')
      return
    }

    const payload = new FormData()
    payload.append('name', form.name)
    payload.append('category', form.category)
    payload.append('brand', form.brand)
    payload.append('vehicle_compatibility', form.vehicle_compatibility)
    payload.append('description', form.description)
    payload.append('price', form.price)
    payload.append('stock', form.stock || 0)
    payload.append('status', status)

    if (form.image) {
      payload.append('image', form.image)
    }

    try {
      setLoading(true)
      if (isEdit) {
        await vendorUpdateProduct(id, payload)
      } else {
        await vendorCreateProduct(payload)
      }
      nav('/vendor/products')
    } catch (error) {
      setErr(error.response?.data?.detail || 'Product save failed. Check backend server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        <form className="form" style={{ margin: 0, maxWidth: 'none' }}>
          <h2>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
          {err && <div className="error">{err}</div>}
          {loading && <div className="loading">Loading...</div>}

          <div className="form-group">
            <label>Product Name</label>
            <input value={form.name} onChange={(e) => ch('name', e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={(e) => ch('category', e.target.value)}>
              {categories.map((c) => (
                <option key={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Brand</label>
            <input value={form.brand} onChange={(e) => ch('brand', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Vehicle Compatibility</label>
            <input value={form.vehicle_compatibility} onChange={(e) => ch('vehicle_compatibility', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea rows="4" value={form.description} onChange={(e) => ch('description', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Price UGX</label>
            <input type="number" value={form.price} onChange={(e) => ch('price', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input type="number" value={form.stock} onChange={(e) => ch('stock', e.target.value)} />
          </div>

          <div className="form-group">
            <label>Image</label>
            <input type="file" onChange={(e) => ch('image', e.target.files?.[0] || null)} />
          </div>

          <div className="row">
            <button className="btn outline" onClick={save('DRAFT')} disabled={loading}>
              Save as Draft
            </button>
            <button className="btn primary" onClick={save('PENDING')} disabled={loading}>
              Submit for Approval
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
