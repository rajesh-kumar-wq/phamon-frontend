import { useEffect, useState } from 'react'
import VendorSidebar from '../../components/vendor/VendorSidebar.jsx'
import VendorStats from '../../components/vendor/VendorStats.jsx'
import { UGX } from '../../mockData.js'
import { vendorWallet } from '../../api/vendorApi.js'

export default function VendorWalletPage() {
  const [stats, setStats] = useState([
    { label: 'Current Balance', value: UGX(0) },
    { label: 'Pending Earnings', value: UGX(0) },
    { label: 'Paid Earnings', value: UGX(0) },
  ])
  const [txs, setTxs] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    vendorWallet()
      .then((res) => {
        const wallet = res.data?.wallet || {}
        setStats([
          { label: 'Current Balance', value: UGX(wallet.current_balance || 0) },
          { label: 'Pending Earnings', value: UGX(wallet.pending_earnings || 0) },
          { label: 'Paid Earnings', value: UGX(wallet.paid_earnings || 0) },
        ])
        setTxs(res.data?.transactions || [])
      })
      .catch((error) => setErr(error.response?.data?.detail || 'Unable to load wallet.'))
  }, [])

  return (
    <div className="dash-layout">
      <VendorSidebar />
      <div className="dash-content">
        <h2>Wallet</h2>
        {err && <div className="error">{err}</div>}
        <VendorStats stats={stats} />
        <h3>Transactions</h3>
        {txs.length === 0 ? (
          <div className="empty-state">No wallet transactions yet.</div>
        ) : (
          <table className="table">
            <thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Description</th></tr></thead>
            <tbody>
              {txs.map((t, i) => (
                <tr key={i}>
                  <td>{t.date}</td>
                  <td>{t.type}</td>
                  <td>{UGX(t.amount)}</td>
                  <td>{t.desc || t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
