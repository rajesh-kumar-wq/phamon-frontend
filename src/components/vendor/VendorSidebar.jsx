import { NavLink } from 'react-router-dom'
export default function VendorSidebar() {
  const link = ({isActive}) => isActive ? 'active' : ''
  return (
    <aside className="sidebar">
      <h3>VENDOR PANEL</h3>
      <NavLink to="/vendor" end className={link}>Dashboard</NavLink>
      <NavLink to="/vendor/products" className={link}>Products</NavLink>
      <NavLink to="/vendor/products/new" className={link}>Add Product</NavLink>
      <NavLink to="/vendor/orders" className={link}>Orders</NavLink>
      <NavLink to="/vendor/wallet" className={link}>Wallet</NavLink>
      <NavLink to="/vendor/kyc" className={link}>KYC</NavLink>
    </aside>
  )
}
