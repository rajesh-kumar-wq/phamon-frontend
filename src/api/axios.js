import axios from 'axios'
import {
  getAccessToken,
  getRefreshToken,
  logout,
  updateAccessToken,
} from '../authStore.js'

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api'

const api = axios.create({
  baseURL: API_BASE,
})

const refreshApi = axios.create({
  baseURL: API_BASE,
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refresh = getRefreshToken()

        if (!refresh) {
          throw new Error('Missing refresh token')
        }

        const response = await refreshApi.post('/auth/token/refresh/', {
          refresh,
        })

        const newAccessToken = response.data.access

        updateAccessToken(newAccessToken)

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return api(originalRequest)
      } catch (refreshError) {
        logout()
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export const getApiErrorMessage = (error, fallback = 'Request failed. Please try again.') => {
  if (!error.response) {
    return 'Cannot connect to backend. Start Django with: python manage.py runserver 127.0.0.1:8000'
  }

  const data = error.response.data

  if (!data) {
    return `${fallback} Server returned status ${error.response.status}.`
  }

  if (typeof data === 'string') {
    return data.includes('<!DOCTYPE') || data.includes('<html')
      ? `${fallback} Backend returned status ${error.response.status}. Check Django terminal for the exact error.`
      : data
  }

  if (data.detail) return data.detail
  if (data.message) return data.message

  const values = Object.values(data).flat().filter(Boolean)
  return values.length ? values.join(' ') : fallback
}

export default api