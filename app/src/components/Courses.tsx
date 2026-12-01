import { courses } from '../content'

export default function Courses() {
  return (
    <section className="wrap" id="courses">
      <div className="sec-head">
        <span className="mono">Программа</span>
        <h2>Курсы, которые можно пройти целиком</h2>
        <p>Каждый курс — законченный путь: от базовых вещей до результата, который можно показать.</p>
      </div>
      <div className="courses">
        {courses.map((c) => (
          <article className="ccard" key={c.title}>
            <div className="top">
              <span className={c.tagKind === 'green' ? 'tag green' : 'tag'}>{c.tag}</span>
              <span style={{ fontSize: 12, color: '#93a2b7' }}>{c.meta}</span>
            </div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            <ul>
              {c.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="foot">
              <div className="price">
                {c.price}
                <small>{c.priceNote}</small>
              </div>
              <a className={c.ctaKind === 'primary' ? 'btn btn-primary' : 'btn btn-ghost'} href="#">
                {c.cta}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
