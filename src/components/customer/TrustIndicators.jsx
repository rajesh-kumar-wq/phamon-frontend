const ICONS = ['📱', '🔒', '✅', '↩️']

export default function TrustIndicators() {
  const items = [
    { t: 'Mobile Money', d: 'MTN MoMo and Airtel Money supported', icon: ICONS[0] },
    { t: 'Secure Payments', d: 'Confirmed via webhook before fulfillment', icon: ICONS[1] },
    { t: 'Verified Vendors', d: 'All vendors complete KYC before listing', icon: ICONS[2] },
    { t: 'Easy Returns', d: 'Request returns within the eligible window', icon: ICONS[3] },
  ]
  return (
    <section className="section container">
      <div className="section-header">
        <h2>Why Shop With Us</h2>
      </div>
      <div className="trust-grid">
        {items.map((it, i) => (
          <div className="trust-item anim-fade-up" key={i} style={{ animationDelay: `${i * 80}ms` }}>
            <div className="icon">{it.icon}</div>
            <h4>{it.t}</h4>
            <p>{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
