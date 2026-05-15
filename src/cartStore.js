const KEY = 'phamon_cart'
export const getCart = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
export const saveCart = (c) => localStorage.setItem(KEY, JSON.stringify(c))
export const addToCart = (product, qty=1) => {
  const cart = getCart()
  const existing = cart.find(i => i.id === product.id)
  if (existing) existing.qty += qty
  else cart.push({ id: product.id, name: product.name, price: product.price, vendor: product.vendor, qty })
  saveCart(cart); return cart
}
export const updateQty = (id, qty) => {
  const cart = getCart().map(i => i.id === id ? { ...i, qty } : i).filter(i => i.qty > 0)
  saveCart(cart); return cart
}
export const removeItem = (id) => { const c = getCart().filter(i => i.id !== id); saveCart(c); return c }
export const clearCart = () => saveCart([])
export const cartTotal = (cart=getCart()) => cart.reduce((s,i)=>s+i.price*i.qty,0)
