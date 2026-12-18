import logo from '../assets/images/logo.webp';
import { NAV_LINKS } from '../data/content.js';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#home" className="site-header__logo">
          <img src={logo} alt="SAARTHI LOGISTICS" width="174" height="52" fetchpriority="high" />
        </a>
        <nav className="site-nav" aria-label="Main">
          <div className="site-nav__links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="nav-a">{l.label}</a>
            ))}
          </div>
          <a href="#quote" className="btn btn-amber site-nav__cta">Get a Quote</a>
        </nav>
      </div>
    </header>
  );
}
