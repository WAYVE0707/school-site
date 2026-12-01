import { stats } from '../content'

export default function Metrics() {
  return (
    <div className="metrics">
      <div className="wrap metrics-in">
        {stats.map((s) => (
          <div className="metric" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
