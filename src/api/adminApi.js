import api from './axios'

export const adminDashboard = () => {
  return api.get('/admin/dashboard/')
}

export const pendingVendors = () => {
  return api.get('/admin/vendors/pending/')
}

export const approveVendor = (id) => {
  return api.post(`/admin/vendors/${id}/approve/`)
}

export const rejectVendor = (id, remarks) => {
  return api.post(`/admin/vendors/${id}/reject/`, { remarks })
}

export const adminProducts = (status = '') => {
  const query = status ? `?status=${encodeURIComponent(status)}` : ''
  return api.get(`/admin/products/${query}`)
}

export const pendingProducts = () => {
  return adminProducts('PENDING')
}

export const approveProduct = (id) => {
  return api.post(`/admin/products/${id}/approve/`)
}

export const rejectProduct = (id, reason) => {
  return api.post(`/admin/products/${id}/reject/`, { reason })
}

export const adminOrders = () => {
  return api.get('/admin/orders/')
}

export const adminRefunds = () => {
  return api.get('/admin/refunds/')
}

export const approveRefund = (id) => {
  return api.post(`/admin/refunds/${id}/approve/`)
}

export const rejectRefund = (id) => {
  return api.post(`/admin/refunds/${id}/reject/`)
}

export const adminWallets = () => {
  return api.get('/admin/wallets/')
}

export const initiatePayout = (data) => {
  return api.post('/admin/payouts/', data)
}

export const adminTrade = () => {
  return api.get('/admin/trade/')
}