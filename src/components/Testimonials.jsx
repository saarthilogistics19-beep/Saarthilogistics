import { QuoteMark } from './Icons.jsx';

// Placeholder testimonials – replace with real client reviews (with their permission).
const TESTIMONIALS = [
  { quote: '[Add a real review from a client, in their own words, with their permission.]', name: '[Client name]', role: '[Role], [Company name]' },
  { quote: '[Add a real review from a client, in their own words, with their permission.]', name: '[Client name]', role: '[Role], [Company name]' },
  { quote: '[Add a real review from a client, in their own words, with their permission.]', name: '[Client name]', role: '[Role], [Company name]' }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="section-inner stack-48">
        <div className="section-head">
          <p className="eyebrow">TESTIMONIALS</p>
          <h2 className="section-title">What Our Clients Say.</h2>
          <p className="section-lead">Feedback from businesses that move their cargo with SAARTHI LOGISTICS.</p>
        </div>
        <div className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <figure className="testimonial lift" key={i}>
              <QuoteMark />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <div className="testimonial__logo">Logo</div>
                <div className="testimonial__who">
                  <span className="testimonial__name">{t.name}</span>
                  <span className="testimonial__role">{t.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
