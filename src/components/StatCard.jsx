import './StatCard.css'

export default function StatCard({ title, value, sub, icon: Icon, color, trend }) {
  return (
    <div className="stat-card" style={{ '--card-color': color }}>
      <div className="stat-card-top">
        <div className="stat-card-icon">
          <Icon size={20} />
        </div>
        {trend && (
          <span className={`stat-trend ${trend > 0 ? 'up' : 'down'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-title">{title}</div>
      {sub && <div className="stat-card-sub">{sub}</div>}
    </div>
  )
}
