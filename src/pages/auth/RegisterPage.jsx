import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../api/authApi.js'
import { getApiErrorMessage } from '../../api/axios.js'

export default function RegisterPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    full_name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    terms: false,
  })

  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const validateForm = () => {
    const fullName = form.full_name.trim()
    const username = form.username.trim()
    const email = form.email.trim()
    const phone = form.phone.trim()

    if (!fullName) return 'Full name is required.'
    if (!username) return 'Username is required.'
    if (username.length < 3) return 'Username must be at least 3 characters.'

    if (!email) return 'Email is required.'
    if (!/\S+@\S+\.\S+/.test(email)) return 'Enter a valid email address.'

    if (!phone) return 'Phone number is required.'
    if (!/^[0-9]{10}$/.test(phone)) return 'Phone number must be 10 digits.'

    if (!form.password) return 'Password is required.'
    if (form.password.length < 8) return 'Password must be at least 8 characters.'

    if (!form.confirm_password) return 'Confirm password is required.'
    if (form.password !== form.confirm_password) {
      return 'Password and confirm password do not match.'
    }

    if (!form.terms) return 'Please accept the terms and conditions.'

    return ''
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
      await register({
        full_name: form.full_name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        role: 'CUSTOMER',
      })

      // Important:
      // setAuth() call panna koodathu.
      // Register apram direct login page-ku than pogum.
      navigate('/login', {
        replace: true,
        state: {
          message: 'Account created successfully. Please login now.',
          email: form.email.trim(),
        },
      })
    } catch (error) {
      setErr(getApiErrorMessage(error, 'Registration failed. Please try again.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <h2>Create Customer Account</h2>

      <p className="form-subtitle">
        Register to browse products, place orders, and manage your account.
      </p>

      {err && <div className="error">{err}</div>}

      <div className="form-group">
        <label htmlFor="full_name">Full Name</label>
        <input
          id="full_name"
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          placeholder="Enter your full name"
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Choose a username"
          autoComplete="username"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          autoComplete="email"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter 10 digit phone number"
          autoComplete="tel"
          maxLength={10}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          autoComplete="new-password"
          required
        />
        <small>Password must be at least 8 characters.</small>
      </div>

      <div className="form-group">
        <label htmlFor="confirm_password">Confirm Password</label>
        <input
          id="confirm_password"
          name="confirm_password"
          type="password"
          value={form.confirm_password}
          onChange={handleChange}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          required
        />
      </div>

      <div className="terms-row">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          checked={form.terms}
          onChange={handleChange}
        />

        <label htmlFor="terms">
          I agree to the terms and conditions.
        </label>
      </div>

      <button
        type="submit"
        className="btn primary block"
        disabled={loading}
      >
        {loading ? 'Creating account...' : 'Register'}
      </button>

      <Link to="/login" className="form-link">
        Already have an account? Login
      </Link>
    </form>
  )
}