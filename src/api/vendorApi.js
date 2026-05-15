import api from './axios'

export const submitKYC = (data) => {
  return api.post('/vendor/kyc/', data)
}

export const getKYC = () => {
  return api.get('/vendor/kyc/')
}

export const vendorDashboard = () => {
  return api.get('/vendor/dashboard/')
}

export const vendorOrders = (params = {}) => {
  return api.get('/vendor/orders/', { params })
}

export const vendorOrderUpdateStatus = (id, data) => {
  return api.put(`/vendor/orders/${id}/status/`, data)
}

export const vendorWallet = () => {
  return api.get('/vendor/wallet/')
}
