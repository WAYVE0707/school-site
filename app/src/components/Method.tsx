import { method } from '../content'

export default function Method() {
  return (
    <section className="dark-sec" id="how">
      <div className="wrap">
        <span className="mono">Методика</span>
        <h2>Четыре шага, которые не дают бросить на середине</h2>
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
