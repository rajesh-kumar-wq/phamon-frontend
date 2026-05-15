import api from './axios'

export const listProducts = (params = {}) => {
  return api.get('/products/', { params })
}

export const getProduct = (id) => {
  return api.get(`/products/${id}/`)
}

export const adminApproveProduct = (id) => {
  return api.post(`/admin/products/${id}/approve/`)
}

export const adminRejectProduct = (id, reason) => {
  return api.post(`/admin/products/${id}/reject/`, { reason })
}

export const vendorProducts = () => {
  return api.get('/vendor/products/')
}

export const vendorProductDetail = (id) => {
  return api.get(`/vendor/products/${id}/`)
}

export const vendorCreateProduct = (data) => {
  return api.post('/vendor/products/', data)
}

export const vendorUpdateProduct = (id, data) => {
  // Django parses multipart form data reliably on POST. The backend accepts POST here for updates.
  return api.post(`/vendor/products/${id}/`, data)
}

export const vendorDeleteProduct = (id) => {
  return api.delete(`/vendor/products/${id}/`)
}
