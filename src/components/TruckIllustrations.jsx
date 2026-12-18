import logo from '../assets/images/logo.webp';

function Wheel({ cx, cy, r = 24, hub = 11 }) {
  return (
    <g className="wheel">
      <circle cx={cx} cy={cy} r={r} fill="#151A24" />
      <circle cx={cx} cy={cy} r={hub} fill="#9AA4B2" />
      <path d={`M${cx - hub} ${cy} H${cx + hub} M${cx} ${cy - hub} V${cy + hub}`} stroke="#151A24" strokeWidth="3" />
    </g>
  );
}

function Road({ shadowRx }) {
  return (
    <>
      <rect x="0" y="258" width="640" height="42" fill="#0E1F3B" />
      <line className="road" x1="0" y1="280" x2="640" y2="280" stroke="#F5A623" strokeWidth="4" strokeDasharray="24 16" />
      <ellipse cx="320" cy="258" rx={shadowRx} ry="8" fill="#0A1730" opacity="0.6" />
    </>
  );
}

export function ReeferTruck() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="SAARTHI LOGISTICS branded refrigerated truck">
      <Road shadowRx="290" />
      <g className="bob">
        <rect x="40" y="70" width="390" height="142" rx="10" fill="#FFFFFF" />
        <rect x="40" y="196" width="390" height="8" fill="#F5A623" />
        <rect x="408" y="80" width="20" height="56" rx="4" fill="#C9D0DA" />
        <image href={logo} x="62" y="86" width="330" height="88" preserveAspectRatio="xMidYMid meet" />
        <text x="227" y="190" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" letterSpacing="3" fill="#142B50">TEMPERATURE CONTROLLED</text>
        <rect x="40" y="212" width="530" height="12" fill="#252B35" />
        <path d="M436 220 V112 q0-12 12-12 H520 q14 0 22 12 l26 40 q6 9 6 20 V220 Z" fill="#142B50" stroke="#2C4A7A" strokeWidth="2" />
        <path d="M500 114 H528 q6 0 10 6 l22 34 H500 Z" fill="#A9C4E8" />
        <rect x="452" y="114" width="38" height="40" rx="4" fill="#A9C4E8" />
        <rect x="564" y="190" width="12" height="9" rx="2" fill="#F5A623" />
        <rect x="436" y="164" width="140" height="6" fill="#F5A623" />
      </g>
      <Wheel cx={110} cy={236} />
      <Wheel cx={168} cy={236} />
      <Wheel cx={512} cy={236} />
    </svg>
  );
}

export function ContainerTrailer() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="SAARTHI LOGISTICS branded container trailer">
      <Road shadowRx="300" />
      <g className="bob">
        <rect x="20" y="58" width="440" height="154" rx="4" fill="#DCE3EC" />
        <path d="M50 62 V208 M80 62 V208 M410 62 V208 M440 62 V208" stroke="#C2CCD9" strokeWidth="3" />
        <rect x="96" y="84" width="296" height="104" rx="6" fill="#FFFFFF" />
        <image href={logo} x="106" y="92" width="276" height="88" preserveAspectRatio="xMidYMid meet" />
        <rect x="20" y="212" width="580" height="12" fill="#252B35" />
        <path d="M474 220 V96 q0-12 12-12 H556 q12 0 18 10 l24 40 q6 9 6 20 V220 Z" fill="#F5A623" />
        <path d="M538 98 H560 q5 0 8 5 l20 32 H538 Z" fill="#142B50" />
        <rect x="490" y="98" width="38" height="38" rx="4" fill="#142B50" />
        <rect x="474" y="160" width="130" height="6" fill="#142B50" />
        <rect x="594" y="188" width="10" height="9" rx="2" fill="#FFFFFF" />
      </g>
      <Wheel cx={80} cy={236} />
      <Wheel cx={138} cy={236} />
      <Wheel cx={400} cy={236} />
      <Wheel cx={550} cy={236} />
    </svg>
  );
}

export function MiniTruck() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="SAARTHI LOGISTICS branded mini truck">
      <Road shadowRx="200" />
      <g className="bob">
        <rect x="130" y="100" width="280" height="112" rx="8" fill="#FFFFFF" />
        <rect x="130" y="196" width="280" height="6" fill="#F5A623" />
        <image href={logo} x="146" y="112" width="248" height="78" preserveAspectRatio="xMidYMid meet" />
        <rect x="130" y="212" width="380" height="12" fill="#252B35" />
        <path d="M414 220 V134 q0-10 10-10 H468 q10 0 16 9 l20 30 q5 8 5 17 V220 Z" fill="#142B50" stroke="#2C4A7A" strokeWidth="2" />
        <path d="M458 136 H470 q4 0 7 4 l16 24 H458 Z" fill="#A9C4E8" />
        <rect x="426" y="136" width="24" height="28" rx="3" fill="#A9C4E8" />
        <rect x="414" y="176" width="95" height="5" fill="#F5A623" />
        <rect x="500" y="194" width="9" height="8" rx="2" fill="#F5A623" />
      </g>
      <Wheel cx={196} cy={238} r={22} hub={10} />
      <Wheel cx={462} cy={238} r={22} hub={10} />
    </svg>
  );
}
