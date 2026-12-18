import { useEffect, useRef, useState } from 'react';
import logo from '../assets/images/logo.webp';
import { NAV_LINKS } from '../data/content.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpen = useRef(false);

  // Mobile menu: lock page scroll, close on Escape, move focus in/out.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      document.body.style.overflow = 'hidden';
      closeRef.current?.focus();
      const onKey = (e) => e.key === 'Escape' && setOpen(false);
      document.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      };
    }
    if (wasOpen.current) burgerRef.current?.focus({ preventScroll: true });
  }, [open]);

  // Close the menu if the screen is resized to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 861px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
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
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile slide-in menu, docked on the right side. Kept outside <header> so it covers the full screen. */}
      <div className={`mnav${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="mnav__overlay" onClick={close} />
        <nav id="mobile-menu" className="mnav__panel" aria-label="Mobile">
          <div className="mnav__top">
            <a href="#home" className="mnav__logo" onClick={close} tabIndex={open ? 0 : -1}>
              <img src={logo} alt="SAARTHI LOGISTICS" width="134" height="40" />
            </a>
            <button ref={closeRef} type="button" className="mnav__close" aria-label="Close menu" onClick={close} tabIndex={open ? 0 : -1}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ul className="mnav__links">
            {[{ href: '#home', label: 'Home' }, ...NAV_LINKS].map((l, i) => (
              <li key={l.href} style={{ '--i': i }}>
                <a href={l.href} onClick={close} tabIndex={open ? 0 : -1}>
                  {l.label}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <a href="#quote" className="btn btn-amber mnav__cta" onClick={close} tabIndex={open ? 0 : -1}>Get a Quote</a>
          <p className="mnav__tagline">CONNECTING WORLDWIDE.</p>
        </nav>
      </div>
    </>
  );
}
