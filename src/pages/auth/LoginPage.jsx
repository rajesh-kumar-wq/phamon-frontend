import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi.js'
import { setAuth } from '../../authStore.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const redirectByRole = (user) => {
    const requestedPath = location.state?.from?.pathname
    if (requestedPath) return navigate(requestedPath, { replace: true })
    if (user.role === 'ADMIN') return navigate('/admin', { replace: true })
    if (user.role === 'VENDOR') return navigate('/vendor', { replace: true })
    return navigate('/products', { replace: true })
  }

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
      setAuth(access, refresh, user)
      redirectByRole(user)
    } catch (error) {
      setErr(error.response?.data?.detail || 'Login failed. Check your email and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>Login</h2>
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

      <Link to="/forgot-password" className="form-link">Forgot password?</Link>
      <Link to="/register" className="form-link">Create new account</Link>
      <Link to="/vendor/register" className="form-link">Become a Vendor</Link>
    </form>
  )
}
