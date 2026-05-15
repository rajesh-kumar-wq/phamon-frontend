import api from './axios'

export const createOrder = (data) => {
  return api.post('/orders/create/', data)
}

export const listOrders = () => {
  return api.get('/orders/')
}

export const getOrderDetail = (id) => {
  return api.get(`/orders/${id}/`)
}

export const adminOrders = () => {
  return api.get('/admin/orders/')
}

export const requestReturn = (orderId, data) => {
  return api.post(`/orders/${orderId}/returns/`, data)
}

// Keep these only if you later create cart backend APIs.
export const getCart = () => {
  return api.get('/cart/')
}

export const addToCart = (data) => {
  return api.post('/cart/add/', data)
}

export const updateCartItem = (id, data) => {
  return api.put(`/cart/items/${id}/`, data)
}

export const removeCartItem = (id) => {
  return api.delete(`/cart/items/${id}/`)
}

export const initiatePayment = (data) => {
  return api.post('/payments/initiate/', data)
}

export const paymentStatus = (orderId) => {
  return api.get(`/payments/status/${orderId}/`)
}
