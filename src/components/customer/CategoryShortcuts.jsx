import { Link } from 'react-router-dom'
import { categories } from '../../mockData.js'

const EMOJI = {
  'Brakes': '🛑',
  'Engine Oils': '🛢️',
  'Batteries': '🔋',
  'Filters': '🔩',
  'Suspension': '⚙️',
  'Ignition': '⚡',
  'Tyres': '🔘',
  'Lighting': '💡',
}

export default function CategoryShortcuts() {
  return (
    <section className="section container">
      <div className="section-header">
        <h2>Shop by Category</h2>
        <Link to="/products" className="see-all">See all →</Link>
      </div>
      <div className="category-grid">
        {categories.map((c, i) => (
          <Link
            key={c.id}
            to={`/products?category=${encodeURIComponent(c.name)}`}
            className="category-card anim-scale-in"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="swatch">{EMOJI[c.name] || '🔧'}</div>
            <div>{c.name}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}
