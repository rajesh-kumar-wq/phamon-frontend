import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import VendorStats from '../../components/vendor/VendorStats.jsx'
import { UGX } from '../../mockData.js'
import { vendorDashboard } from '../../api/vendorApi.js'

export default function VendorDashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Orders', value: 0 },
    { label: 'Pending Orders', value: 0 },
    { label: 'Wallet Balance', value: UGX(0) },
    { label: 'Low Stock', value: 0 },
  ])
  const [vendor, setVendor] = useState(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    vendorDashboard()
      .then((res) => {
        const data = res.data?.stats || {}
        setVendor(res.data?.vendor || null)
        setStats([
          { label: 'Total Orders', value: data.total_orders || 0 },
          { label: 'Pending Orders', value: data.pending_orders || 0 },
          { label: 'Wallet Balance', value: UGX(data.wallet_balance || 0) },
          { label: 'Low Stock', value: data.low_stock || 0 },
        ])
      })
      .catch((error) => {
        setErr(error.response?.data?.detail || 'Unable to load vendor dashboard.')
      })
  }, [])

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        <h2>Vendor Dashboard</h2>
        {vendor && <p style={{ color: 'var(--muted)' }}>Business: {vendor.business_name}</p>}
        {err && <div className="error">{err}</div>}
        <VendorStats stats={stats} />
        <div className="row">
          <Link to="/vendor/products/new" className="btn primary">Add Product</Link>
          <Link to="/vendor/orders" className="btn">View Orders</Link>
          <Link to="/vendor/wallet" className="btn outline">Wallet</Link>
        </div>
      </div>
    </div>
  )
}
