import { site, footer } from '../content'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="logo" href="#top">
              <span className="logo-mark" />
              {site.name}
            </a>
            <p>Практические курсы с разбором работ и живыми встречами.</p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="bottom">
          <span>© 2026 {site.name}</span>
          <span className="demo-note">{footer.note}</span>
        </div>
      </div>
    </footer>
  )
}
