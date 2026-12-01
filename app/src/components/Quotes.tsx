import { quotes } from '../content'

export default function Quotes() {
  return (
    <section className="wrap">
      <div className="sec-head">
        <span className="mono">Отзывы</span>
        <h2>Что говорят участники</h2>
        <p>Отзывы появятся после первых встреч — здесь показан формат блока.</p>
      </div>
      <div className="quotes">
        {quotes.map((q) => (
          <article className="q" key={q.who}>
            <p>{q.text}</p>
            <div className="who">
              <span className="av">{q.initial}</span>
              {q.who}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
