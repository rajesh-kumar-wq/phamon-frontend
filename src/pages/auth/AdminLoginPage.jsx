import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi.js'
import { setAuth } from '../../authStore.js'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)

    try {
      const response = await login({
        email: form.email,
        password: form.password,
      })

      const { access, refresh, user } = response.data

      if (user.role !== 'ADMIN') {
        setErr('This login page is only for admin users.')
        return
      }

      setAuth(access, refresh, user)
      navigate('/admin', { replace: true })
    } catch (error) {
      setErr(error.response?.data?.detail || 'Admin login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form admin-login-card" onSubmit={submit}>
      <p className="eyebrow">PHAMON CONTROL CENTER</p>
      <h2>Admin Login</h2>
      <p className="form-help">
        Sign in with a Django superuser, staff account, or user whose role is ADMIN.
      </p>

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
        {loading ? 'Checking access...' : 'Open Admin Panel'}
      </button>

      <Link to="/login" className="form-link">Use normal user login</Link>
    </form>
  )
}
