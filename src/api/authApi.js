import api from './axios'

export const login = (data) => {
  return api.post('/auth/login/', data)
}

export const register = (data) => {
  return api.post('/auth/register/', data)
}

export const refreshToken = (refresh) => {
  return api.post('/auth/token/refresh/', { refresh })
}

export const me = () => {
  return api.get('/auth/me/')
}