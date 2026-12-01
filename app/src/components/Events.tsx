import { events } from '../content'

export default function Events() {
  return (
    <section className="wrap" id="events">
      <div className="sec-head">
        <span className="mono">Афиша</span>
        <h2>Живые встречи и интенсивы</h2>
        <p>Оффлайн-формат для тех, кому нужна практика рядом с преподавателем и живая группа.</p>
      </div>
      <div className="events">
        {events.map((e) => (
          <article className="ev" key={e.title}>
            <div className="date">
              <b>{e.date}</b>
              <span>{e.weekday}</span>
            </div>
            <div>
              <h4>{e.title}</h4>
              <p>{e.text}</p>
              <div className="where">
                {e.meta.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
            <a className="btn btn-ghost" href={e.href ?? '#'}>
              {e.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
