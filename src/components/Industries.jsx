import { useState } from 'react';
import { INDUSTRIES, pad } from '../data/content.js';
import { ChevronIcon } from './Icons.jsx';

export default function Industries({ onPickVehicle }) {
  const [active, setActive] = useState(0);
  const cur = INDUSTRIES[active];

  return (
    <section id="industries" className="industries">
      <div className="section-inner stack-48">
        <div className="industries__head">
          <div className="section-head">
            <p className="eyebrow eyebrow--light">INDUSTRIES WE SERVE</p>
            <h2 className="section-title">Supporting Businesses Across Industries.</h2>
          </div>
          <p className="industries__intro">
            Every industry has unique transportation requirements. SAARTHI LOGISTICS aims to provide flexible fleet solutions
            that support different supply chain, distribution and cargo movement needs.
          </p>
        </div>

        <div className="industries__body">
          <div role="tablist" aria-label="Industries" className="industries__tabs">
            {INDUSTRIES.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                id={`ind-tab-${i}`}
                aria-selected={i === active}
                aria-controls="ind-panel"
                className={`ind${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="ind__num">{pad(i + 1)}</span>
                <span className="ind__name">{x.name}</span>
                <ChevronIcon />
              </button>
            ))}
          </div>

          <div className="ind-card rise" role="tabpanel" id="ind-panel" aria-labelledby={`ind-tab-${active}`}>
            <div className="ind-card__blob" aria-hidden="true" />
            <div className="ind-card__icon">
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={cur.icon} />
              </svg>
            </div>
            <div className="ind-card__text">
              <p className="ind-card__label">INDUSTRY {pad(active + 1)} / 06</p>
              <h3 className="ind-card__title">{cur.name}</h3>
              <p className="ind-card__desc">{cur.text}</p>
            </div>
            <div className="ind-card__vehicles">
              <p className="ind-card__vehicles-title">Suitable vehicles</p>
              <div className="chips">
                {cur.vehicles.map((v) => (
                  <span className="chip" key={v}>{v}</span>
                ))}
              </div>
            </div>
            <div className="ind-card__cta">
              <a href="#quote" className="btn btn-amber" onClick={() => onPickVehicle(cur.vehicle)}>
                Get a quote for {cur.short}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
