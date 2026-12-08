import { site } from '../content'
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
          {site.title.split('|')[0]}{' '}
          <br />
          <span className="grad">{site.title.split('|')[1]}</span>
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
        <div className="mock">
          <img
            className="poster-img"
            src={`${import.meta.env.BASE_URL}poster.jpg`}
            alt="ЖИВА — живая встреча 2 декабря, Анапа, Варваровка"
          />
        </div>
      </div>
      <Metrics />
    </header>
  )
}
