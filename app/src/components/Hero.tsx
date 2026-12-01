import { site } from '../content'
import Mock from './Mock'
import Metrics from './Metrics'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-bg" />
      <div className="wrap hero-in">
        <span className="pill">
          <b>{site.badge.label}</b> {site.badge.text}
        </span>
        <h1>
          Учим <span className="grad">делать</span>,<br />а не&nbsp;слушать лекции
        </h1>
        <p className="sub">{site.lead}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={site.primaryCta.href}>
            {site.primaryCta.label}
          </a>
          <a className="btn btn-ghost" href={site.secondaryCta.href}>
            {site.secondaryCta.label}
          </a>
        </div>
        <p className="hero-note">
          {site.notes.map((note, i) => (
            <span key={note}>
              {note}
              {i < site.notes.length - 1 && <i />}
            </span>
          ))}
        </p>
        <Mock />
      </div>
      <Metrics />
    </header>
  )
}
