import { clearCart } from './cartStore.js'

const ACCESS_TOKEN = 'access_token'
const REFRESH_TOKEN = 'refresh_token'
const USER = 'phamon_user'

export const setAuth = (accessToken, refreshToken, user) => {
  localStorage.setItem(ACCESS_TOKEN, accessToken)
  localStorage.setItem(REFRESH_TOKEN, refreshToken)
  localStorage.setItem(USER, JSON.stringify(user))
}

export const updateAccessToken = (accessToken) => {
  localStorage.setItem(ACCESS_TOKEN, accessToken)
}

export const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN)

export const getRefreshToken = () => localStorage.getItem(REFRESH_TOKEN)

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER))
  } catch {
    return null
  }
}

export const logout = () => {
  localStorage.removeItem(ACCESS_TOKEN)
  localStorage.removeItem(REFRESH_TOKEN)
  localStorage.removeItem(USER)

  // Logout panna cart items full remove aagum
  clearCart()
}

// Backward-compatible export for older code in this project.
export const getToken = getAccessToken