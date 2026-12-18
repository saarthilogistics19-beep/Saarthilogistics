import { useState } from 'react';
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF, VEHICLE, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, waLink } from '../data/content.js';
import { CheckIcon, MailIcon, PhoneIcon, WhatsAppIcon } from './Icons.jsx';
import { track } from '../analytics.js';

// [form field name, label used in the WhatsApp message]
const FORM_FIELDS = [
  ['name', 'Name'],
  ['company', 'Company'],
  ['mobile', 'Mobile'],
  ['email', 'Email'],
  ['pickup', 'Pickup Location'],
  ['delivery', 'Delivery Location'],
  ['vehicle', 'Vehicle Requirement'],
  ['cargo', 'Type of Cargo'],
  ['frequency', 'Frequency'],
  ['notes', 'Additional Requirements']
];

const VEHICLE_OPTIONS = [VEHICLE.REEFER, VEHICLE.TRAILER, VEHICLE.COMMERCIAL, VEHICLE.GENERAL, 'Not sure – help me choose'];
const FREQUENCY_OPTIONS = ['One-Time', 'Daily', 'Weekly', 'Monthly', 'Contractual'];

export default function QuoteForm({ vehicle, setVehicle }) {
  const [sent, setSent] = useState(false);

  // Sends the enquiry to WhatsApp as a pre-filled message (filled fields only).
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = FORM_FIELDS
      .map(([key, label]) => [label, String(data.get(key) || '').trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `*${label}:* ${value}`);
    const message = [WHATSAPP_MESSAGES.formIntro, '', ...lines].join('\n');
    track('generate_lead', {
      form_name: 'quote_form',
      vehicle_requirement: String(data.get('vehicle') || ''),
      frequency: String(data.get('frequency') || '')
    });
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const reset = () => {
    setSent(false);
    setVehicle('');
  };

  return (
    <section id="quote" className="quote">
      <div className="section-inner quote__inner">
        <div className="quote__intro">
          <p className="eyebrow eyebrow--light">GET A QUOTE</p>
          <h2 className="quote__title">Looking for the Right Transportation Solution?</h2>
          <p className="quote__lead">
            Tell us what you need to transport. We'll help you explore the right vehicle and transportation arrangement for your business.
          </p>
          <div className="quote__contacts">
            <a href={PHONE_HREF}><PhoneIcon />{PHONE}</a>
            <a href={waLink(WHATSAPP_MESSAGES.quote)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={EMAIL_HREF}><MailIcon />{EMAIL}</a>
          </div>
        </div>

        <div className="quote__card">
          {sent ? (
            <div className="quote__success" role="status">
              <div className="quote__success-icon">
                <CheckIcon size={28} stroke="#142B50" width={2.6} />
              </div>
              <h3>Thank you — enquiry received.</h3>
              <p>Your details have opened in WhatsApp — just tap send. Our team will get in touch shortly to understand your requirements.</p>
              <button type="button" className="quote__reset" onClick={reset}>Send another enquiry</button>
            </div>
          ) : (
            <form className="quote__form" onSubmit={handleSubmit}>
              <label>Full Name<input type="text" name="name" autoComplete="name" required /></label>
              <label>Company Name<input type="text" name="company" autoComplete="organization" /></label>
              <label>Mobile Number<input type="tel" name="mobile" autoComplete="tel" inputMode="tel" required /></label>
              <label>Email Address<input type="email" name="email" autoComplete="email" required /></label>
              <label>Pickup Location<input type="text" name="pickup" /></label>
              <label>Delivery Location<input type="text" name="delivery" /></label>
              <label>
                Vehicle Requirement
                <select name="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                  <option value="">Select a category</option>
                  {VEHICLE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>Type of Cargo<input type="text" name="cargo" /></label>
              <label className="quote__full">
                Transportation Frequency
                <select name="frequency" defaultValue="">
                  <option value="">Select frequency</option>
                  {FREQUENCY_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="quote__full">Additional Requirements<textarea name="notes" rows="4" /></label>
              <button type="submit" className="btn quote__submit">Get My Transportation Quote</button>
              <p className="quote__note"><WhatsAppIcon size={16} color="#25D366" />Your enquiry will be sent to us on WhatsApp.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
