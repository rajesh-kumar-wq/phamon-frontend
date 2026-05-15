import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi.js'
import { setAuth } from '../../authStore.js'

export default function VendorLoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)

    try {
      const response = await login({ email: form.email, password: form.password })
      const { access, refresh, user } = response.data

      if (user.role !== 'VENDOR') {
        setErr('This login is not a vendor account.')
        return
      }

      setAuth(access, refresh, user)
      navigate('/vendor', { replace: true })
    } catch (error) {
      setErr(error.response?.data?.detail || 'Vendor login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>Vendor Login</h2>
      {err && <div className="error">{err}</div>}

      <div className="form-group">
        <label>Email</label>
        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
      </div>

      <button className="btn primary block" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign In'}
      </button>

      <Link to="/vendor/register" className="form-link">Become a Vendor</Link>
      <Link to="/forgot-password" className="form-link">Forgot password?</Link>
    </form>
  )
}
