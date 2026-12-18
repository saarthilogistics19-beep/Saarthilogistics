import { EMAIL, EMAIL_HREF, LOCATION, PHONE, PHONE_HREF, WHATSAPP_DISPLAY, waLink } from '../data/content.js';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Our Services' },
  { href: '#why', label: 'Why Choose Us' },
  { href: '#contact', label: 'Contact Us' }
];

const SERVICE_LINKS = ['Refrigerated Transportation', 'Heavy Transportation', 'Commercial Vehicles', 'General Cargo Transportation'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col footer__brand">
          <span className="footer__logo">SAARTHI <span>LOGISTICS</span></span>
          <span className="footer__tagline">CONNECTING WORLDWIDE.</span>
          <span>Comprehensive Transportation &amp; Fleet Solutions.</span>
        </div>
        <nav className="footer__col" aria-label="Quick links">
          <span className="footer__heading">Quick Links</span>
          {QUICK_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="footer__col">
          <span className="footer__heading">Services</span>
          {SERVICE_LINKS.map((s) => <span key={s}>{s}</span>)}
        </div>
        <div className="footer__col">
          <span className="footer__heading">Contact</span>
          <a href={PHONE_HREF}>{PHONE}</a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp: {WHATSAPP_DISPLAY}</a>
          <a href={EMAIL_HREF}>{EMAIL}</a>
          <span>{LOCATION}</span>
        </div>
      </div>
      <div className="footer__bottom">© 2026 SAARTHI LOGISTICS · saarthilogistics.in</div>
    </footer>
  );
}
