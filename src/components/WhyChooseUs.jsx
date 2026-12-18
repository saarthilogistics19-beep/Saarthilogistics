const ICON_PROPS = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#F5A623',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
};

const REASONS = [
  {
    title: '01. Diverse Fleet Options',
    text: 'Access to a wide range of vehicle categories and carrying capacities.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M2 7h11v9H2zM13 10h4l3 3v3h-7z" />
        <circle cx="6" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    )
  },
  {
    title: '02. Flexible Transportation',
    text: 'Transportation arrangements tailored to your specific business requirements.',
    icon: (
      <svg {...ICON_PROPS} strokeLinejoin={undefined}>
        <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" />
        <circle cx="16" cy="6" r="2" />
        <circle cx="10" cy="12" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    )
  },
  {
    title: '03. Local to Long-Distance',
    text: 'Vehicle deployment for local, regional and long-distance transportation.',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <path d="M8.5 18H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.5" />
      </svg>
    )
  },
  {
    title: '04. Professional Coordination',
    text: 'Dedicated coordination to simplify your transportation operations.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="2.5" y="13" width="4" height="6" rx="1.5" />
        <rect x="17.5" y="13" width="4" height="6" rx="1.5" />
      </svg>
    )
  },
  {
    title: '05. Reliable Operations',
    text: 'A strong focus on delivery timelines, operational efficiency and service reliability.',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  },
  {
    title: '06. Flexible Engagement Models',
    text: 'Regular, contractual and on-demand transportation solutions.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    )
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why">
      <div className="section-inner stack-48">
        <div className="section-head">
          <p className="eyebrow">WHY CHOOSE SAARTHI LOGISTICS?</p>
          <h2 className="section-title">Transportation Made Simpler. Business Made Easier.</h2>
          <p className="section-lead">
            We understand that every business has different transportation requirements. Our approach focuses on providing
            suitable vehicles, flexible arrangements and dependable coordination.
          </p>
        </div>
        <div className="why__grid">
          {REASONS.map((r) => (
            <div className="why" key={r.title}>
              <div className="ic">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
