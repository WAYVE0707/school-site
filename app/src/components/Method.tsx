import { method } from '../content'

export default function Method() {
  return (
    <section className="dark-sec" id="how">
      <div className="wrap">
        <span className="mono">Как проходит</span>
        <h2>Что будет, если придёте</h2>
        <div className="steps">
          {method.map((m) => (
            <div className="step" key={m.step}>
              <b>{m.step}</b>
              <h4>{m.title}</h4>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
