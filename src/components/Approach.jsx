import { STEPS, pad } from '../data/content.js';

export default function Approach() {
  return (
    <section className="approach">
      <div className="section-inner stack-48">
        <div className="section-head">
          <p className="eyebrow">OUR APPROACH</p>
          <h2 className="section-title">The Right Vehicle. The Right Solution.</h2>
          <p className="section-lead">We make transportation arrangements straightforward with a customer-focused approach.</p>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__num">{pad(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
