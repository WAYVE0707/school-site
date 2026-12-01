import { site, nav } from '../content'

export default function Nav() {
  return (
    <nav>
      <div className="wrap nav-in">
        <a className="logo" href="#top">
          <span className="logo-mark" />
          {site.name}
        </a>
        <div className="links">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-cta">
          <a className="btn btn-link" href="#">
            Войти
          </a>
          <a className="btn btn-ghost" href="#courses">
            Начать учиться
          </a>
        </div>
      </div>
    </nav>
  )
}
