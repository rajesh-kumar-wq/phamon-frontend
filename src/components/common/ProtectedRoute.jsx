import { Navigate, useLocation } from 'react-router-dom'
import { getAccessToken, getUser } from '../../authStore.js'

export default function ProtectedRoute({ role, children }) {
  const location = useLocation()
  const user = getUser()
  const token = getAccessToken()

  if (!user || !token) {
    const loginPath = role === 'ADMIN' ? '/admin/login' : '/login'
    return <Navigate to={loginPath} replace state={{ from: location }} />
  }

  if (role && user.role !== role) {
    if (user.role === 'ADMIN') return <Navigate to="/admin" replace />
    if (user.role === 'VENDOR') return <Navigate to="/vendor" replace />
    return <Navigate to="/products" replace />
  }

  return children
}
