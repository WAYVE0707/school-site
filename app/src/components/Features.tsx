import { features } from '../content'

export default function Features() {
  return (
    <section className="wrap">
      <div className="sec-head">
        <span className="mono">Темы встречи</span>
        <h2>Три темы, которые разбираем за один день</h2>
        <p>
          Каждая тема — короткая основа и практика сразу на месте. Не конспект на будущее, а то, что
          можно применить в тот же вечер.
        </p>
      </div>
      <div className="bento">
        {features.map((f) =>
          f.kind === 'dark' ? (
            <article className="bcard dark tall" key={f.title}>
              <span className="mono">{f.tag}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <div className="bviz">
                <i style={{ height: '38%' }} />
                <i style={{ height: '62%' }} />
                <i style={{ height: '48%' }} />
                <i style={{ height: '86%' }} />
                <i style={{ height: '70%' }} />
                <i style={{ height: '94%' }} />
              </div>
            </article>
          ) : (
            <article className="bcard" key={f.title}>
              <span className="mono" style={{ color: '#93a2b7' }}>
                {f.tag}
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              {f.chips ? (
                <div className="chips">
                  {f.chips.map((c) => (
                    <span className="chip" key={c}>
                      {c}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="mini-ui">
                  <div className="mini-row">
                    <span className="d on" />Модуль 1 · основы
                    <span className="sp">
                      <i style={{ width: '100%' }} />
                    </span>
                  </div>
                  <div className="mini-row">
                    <span className="d on" />Модуль 2 · практика
                    <span className="sp">
                      <i style={{ width: '64%' }} />
                    </span>
                  </div>
                  <div className="mini-row">
                    <span className="d" />Модуль 3 · проект
                    <span className="sp">
                      <i style={{ width: '0' }} />
                    </span>
                  </div>
                </div>
              )}
            </article>
          ),
        )}
      </div>
    </section>
  )
}
