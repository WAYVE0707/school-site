import { cta } from '../content'

export default function Cta() {
  return (
    <section className="wrap">
      <div className="cta">
        <h2>{cta.title}</h2>
        <p>{cta.text}</p>
        <a className="btn btn-primary" href={cta.href ?? '#'}>
          {cta.button}
        </a>
      </div>
    </section>
  )
}
