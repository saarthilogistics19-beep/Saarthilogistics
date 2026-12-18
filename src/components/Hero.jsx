import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon, ChevronIcon } from './Icons.jsx';
import { ReeferTruck, ContainerTrailer, MiniTruck } from './TruckIllustrations.jsx';

const SLIDES = [
  { label: '01 / 03 · REFRIGERATED', title: 'Temperature-controlled reefer trucks', Art: ReeferTruck },
  { label: '02 / 03 · HEAVY TRANSPORT', title: 'Container trailers for long-haul cargo', Art: ContainerTrailer },
  { label: '03 / 03 · LOCAL DELIVERY', title: 'Mini trucks for everyday city runs', Art: MiniTruck }
];
const COUNT = SLIDES.length;
const INTERVAL = 4500;

const FEATURES = ['Flexible Fleet Solutions', 'Local & Long-Distance Transportation', 'Dedicated Coordination'];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const timer = useRef(null);
  const reduceMotion = useRef(null);

  // Auto-advance every 4.5s, unless the visitor prefers reduced motion.
  const restart = useCallback(() => {
    clearInterval(timer.current);
    timer.current = null;
    if (reduceMotion.current && !reduceMotion.current.matches) {
      timer.current = setInterval(() => setSlide((s) => (s + 1) % COUNT), INTERVAL);
    }
  }, []);

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mq = reduceMotion.current;
    mq.addEventListener('change', restart);
    restart();
    return () => {
      clearInterval(timer.current);
      mq.removeEventListener('change', restart);
    };
  }, [restart]);

  const go = (i) => {
    setSlide((i + COUNT) % COUNT);
    restart();
  };

  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <div className="hero__content rise">
          <p className="hero__kicker">CONNECTING WORLDWIDE.</p>
          <h1 className="hero__title">Moving Businesses Forward. Delivering Possibilities.</h1>
          <p className="hero__subtitle">Reliable Transportation &amp; Comprehensive Fleet Solutions.</p>
          <p className="hero__text">
            From local deliveries to long-distance transportation and specialised cargo movement, SAARTHI LOGISTICS connects
            businesses with the right vehicles and dependable transportation solutions.
          </p>
          <div className="hero__actions">
            <a href="#quote" className="btn btn-amber hero__btn">Get a Transportation Quote</a>
            <a href="#services" className="arrow hero__btn-outline">Explore Our Services</a>
          </div>
          <div className="hero__features">
            {FEATURES.map((f) => (
              <span key={f}><CheckIcon />{f}</span>
            ))}
          </div>
        </div>

        <div className="slider rise" aria-roledescription="carousel" aria-label="Our vehicles">
          <div className="slider__track" style={{ transform: `translateX(${-slide * 33.3333}%)` }}>
            {SLIDES.map(({ label, title, Art }, i) => (
              <div className="slide" key={label} aria-hidden={i !== slide}>
                <p className="slide__label">{label}</p>
                <p className="slide__title">{title}</p>
                <Art />
              </div>
            ))}
          </div>
          <div className="slider__controls">
            <div className="slider__dots">
              {SLIDES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  className={`slider__dot${i === slide ? ' is-active' : ''}`}
                  aria-label={`Show slide ${i + 1}`}
                  aria-current={i === slide}
                  onClick={() => go(i)}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className="slider__arrows">
              <button type="button" className="arrow slider__arrow" aria-label="Previous vehicle" onClick={() => go(slide - 1)}>
                <ChevronIcon dir="left" />
              </button>
              <button type="button" className="arrow slider__arrow" aria-label="Next vehicle" onClick={() => go(slide + 1)}>
                <ChevronIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
