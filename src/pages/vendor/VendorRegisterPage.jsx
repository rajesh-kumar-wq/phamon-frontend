import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getApiErrorMessage } from '../../api/axios.js'

export default function VendorRegisterPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    business_name: '',
    email: '',
    phone: '',
    password: '',
    mobile_money_number: '',
    national_id_document: null,
    business_registration_document: null,
  })

  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const handleChange = (e) => {
    const { name, value, files } = e.target

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    })
  }

  const validateForm = () => {
    if (!form.business_name.trim()) return 'Business name is required.'
    if (!form.email.trim()) return 'Email is required.'
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email address.'
    if (!form.phone.trim()) return 'Phone number is required.'
    if (!/^[0-9]{10}$/.test(form.phone)) return 'Phone number must be 10 digits.'
    if (!form.password) return 'Password is required.'
    if (form.password.length < 8) return 'Password must be at least 8 characters.'
    if (!form.mobile_money_number.trim()) return 'Mobile money number is required.'
    if (!form.national_id_document) return 'National ID document is required.'
    if (!form.business_registration_document) return 'Business registration document is required.'

    return ''
  }

  const createUsername = () => {
    const cleanName = form.business_name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 20)

    return `${cleanName}${Date.now().toString().slice(-5)}`
  }

  const submit = async (e) => {
    e.preventDefault()
    setErr('')

    const validationError = validateForm()

    if (validationError) {
      setErr(validationError)
      return
    }

    setLoading(true)

    try {
      const payload = new FormData()

      payload.append('username', createUsername())
      payload.append('business_name', form.business_name)
      payload.append('email', form.email)
      payload.append('phone', form.phone)
      payload.append('password', form.password)
      payload.append('mobile_money_number', form.mobile_money_number)
      payload.append('role', 'VENDOR')
      payload.append('national_id_document', form.national_id_document)
      payload.append(
        'business_registration_document',
        form.business_registration_document
      )

      const response = await fetch('http://127.0.0.1:8000/api/auth/register/', {
        method: 'POST',
        body: payload,
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.detail || 'Vendor registration failed.')
      }

      navigate('/vendor/login', {
        replace: true,
        state: {
          message:
            'Vendor registration and KYC submitted successfully. Please wait for admin approval before login.',
        },
      })
    } catch (error) {
      setErr(error.message || getApiErrorMessage(error, 'Vendor registration failed.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form" onSubmit={submit} encType="multipart/form-data">
      <h2>Vendor Registration</h2>

      <p className="form-subtitle">
        Submit your vendor account details and KYC documents. You can login only after admin approval.
      </p>

      {err && <div className="error">{err}</div>}

      <div className="form-group">
        <label>Business Name</label>
        <input
          name="business_name"
          value={form.business_name}
          onChange={handleChange}
          placeholder="Enter your business name"
          required
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter business email"
          required
        />
      </div>

      <div className="form-group">
        <label>Phone</label>
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter 10 digit phone number"
          required
        />
      </div>

      <div className="form-group">
        <label>Mobile Money Number</label>
        <input
          name="mobile_money_number"
          type="tel"
          value={form.mobile_money_number}
          onChange={handleChange}
          placeholder="MTN / Airtel mobile money number"
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create password"
          required
        />
        <small>Password must be at least 8 characters.</small>
      </div>

      <div className="form-group">
        <label>National ID Document</label>
        <input
          name="national_id_document"
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Business Registration Document</label>
        <input
          name="business_registration_document"
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={handleChange}
          required
        />
      </div>

      <button className="btn primary block" disabled={loading}>
        {loading ? 'Submitting KYC...' : 'Register & Submit KYC'}
      </button>

      <Link to="/vendor/login" className="form-link">
        Already a vendor? Login
      </Link>
    </form>
  )
}