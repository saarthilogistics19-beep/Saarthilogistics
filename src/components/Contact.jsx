import { EMAIL, EMAIL_HREF, LOCATION, PHONE, PHONE_HREF, WHATSAPP_DISPLAY, waLink } from '../data/content.js';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-inner stack-48">
        <div className="section-head">
          <p className="eyebrow">CONTACT US</p>
          <h2 className="section-title">Let's Get Your Business Moving.</h2>
          <p className="section-lead">
            Have a transportation requirement or looking for a dependable fleet partner? Connect with SAARTHI LOGISTICS. Our team
            would be happy to understand your requirements and provide suitable transportation solutions.
          </p>
        </div>
        <div className="contact__grid">
          <div className="contact-card lift">
            <span className="contact-card__label">MOBILE</span>
            <a href={PHONE_HREF} className="contact-card__value">{PHONE}</a>
          </div>
          <div className="contact-card lift">
            <span className="contact-card__label">WHATSAPP</span>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="contact-card__value">{WHATSAPP_DISPLAY}</a>
          </div>
          <div className="contact-card lift">
            <span className="contact-card__label">EMAIL</span>
            <a href={EMAIL_HREF} className="contact-card__value">{EMAIL}</a>
          </div>
          <div className="contact-card lift">
            <span className="contact-card__label">LOCATION</span>
            <span className="contact-card__value">{LOCATION}</span>
          </div>
        </div>
        <div>
          <a href={EMAIL_HREF} className="btn btn-navy">Contact Our Team</a>
        </div>
      </div>
    </section>
  );
}
