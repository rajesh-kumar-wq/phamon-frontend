export default function VendorStats({ stats }) {
  return (
    <div className="stats-grid">
      {stats.map((s,i)=>(
        <div className="stat-card" key={i}>
          <div className="label">{s.label}</div>
          <div className="value">{s.value}</div>
        </div>
      ))}
    </div>
  )
}
