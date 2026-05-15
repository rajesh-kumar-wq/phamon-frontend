import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getUser, logout } from '../../authStore.js'

export default function Header() {
  const user = getUser()
  const navigate = useNavigate()

  const onLogout = () => {
    logout()
    navigate('/')
  }

  const onSearch = (e) => {
    e.preventDefault()
    const q = e.target.q.value.trim()

    if (q) {
      navigate('/products?search=' + encodeURIComponent(q))
    } else {
      navigate('/products')
    }
  }

  const getDisplayName = () => {
    if (!user) return ''
    return user.username || user.name || user.email || 'User'
  }

  const getInitial = () => {
    const name = getDisplayName()
    return name.charAt(0).toUpperCase()
  }

  const getProfilePath = () => {
    if (!user) return '/login'

    if (user.role === 'CUSTOMER') return '/orders'
    if (user.role === 'VENDOR') return '/vendor'
    if (user.role === 'ADMIN') return '/admin'

    return '/'
  }

  const navClass = ({ isActive }) => {
    return isActive ? 'active' : ''
  }

  const cartClass = ({ isActive }) => {
    return isActive ? 'cart-link active' : 'cart-link'
  }

  return (
    <header className="site-header">
      <div className="inner">
        <Link to="/" className="brand">
          PH<span className="accent">A</span>MON
        </Link>

        <form className="search-box" onSubmit={onSearch}>
          <input name="q" placeholder="Search parts, make, model..." />
          <button type="submit">Search</button>
        </form>

        <nav className="nav-links">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>

          <NavLink to="/cart" className={cartClass}>
            Cart
          </NavLink>

          {!user && (
            <NavLink to="/login" className={navClass}>
              Login
            </NavLink>
          )}

          {!user && (
            <NavLink to="/register" className={navClass}>
              Register
            </NavLink>
          )}

          {user && user.role === 'CUSTOMER' && (
            <NavLink to="/orders" className={navClass}>
              Orders
            </NavLink>
          )}

          {user && (
            <div className="profile-menu">
              <NavLink
                to={getProfilePath()}
                className={({ isActive }) =>
                  isActive ? 'profile-link profile-active' : 'profile-link'
                }
              >
                <div className="profile-avatar">
                  {user.profile_image ? (
                    <img src={user.profile_image} alt={getDisplayName()} />
                  ) : (
                    <span>{getInitial()}</span>
                  )}
                </div>

                <div className="profile-info">
                  <strong>{getDisplayName()}</strong>
                  <small>{user.role}</small>
                </div>
              </NavLink>

              <button type="button" className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}