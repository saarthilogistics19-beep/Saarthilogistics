import { SERVICES } from '../data/content.js';

export default function Services({ onPickVehicle }) {
  return (
    <section id="services" className="services">
      <div className="section-inner stack-48">
        <div className="section-head">
          <p className="eyebrow">OUR TRANSPORTATION SERVICES</p>
          <h2 className="section-title">One Partner. Multiple Transportation Solutions.</h2>
          <p className="section-lead">
            A diverse range of vehicles to meet your transportation requirements, regardless of cargo type, distance or carrying capacity.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s) => (
            <article className="service-card lift" key={s.num}>
              {s.image ? (
                <div className="service-card__media">
                  <img
                    className="zoom"
                    src={s.image.src}
                    srcSet={`${s.image.srcSm} 800w, ${s.image.src} 1536w`}
                    sizes="(max-width: 600px) 100vw, (max-width: 1240px) 50vw, 600px"
                    alt={s.image.alt}
                    width="1536"
                    height="864"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="service-card__media service-card__media--placeholder">{s.placeholder}</div>
              )}
              <div className="service-card__body">
                <p className="service-card__num">{s.num}</p>
                <h3 className="service-card__title">{s.title}</h3>
                <p>{s.text}</p>
                <ul className="service-card__list">
                  {s.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                <a href="#quote" className="service-card__link" onClick={() => onPickVehicle(s.vehicle)}>
                  Request this vehicle →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div>
          <a href="#quote" className="btn btn-navy">Request a Vehicle / Get a Quote</a>
        </div>
      </div>
    </section>
  );
}
