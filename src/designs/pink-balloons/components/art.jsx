const BURG = "var(--burg)", PINK = "var(--pink)", LIME = "var(--lime)";
const BARS = [70, 150, 240, 130, 290, 180, 90, 210, 110];

const Svg = ({ label, children }) => (
  <svg viewBox="0 0 560 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>{children}</svg>
);

const Bowl = () => (
  <Svg label="A steaming bowl">
    <g fill="none" stroke={BURG} strokeWidth="26" strokeLinecap="round">
      <path className="steam" d="M190 215c-40-40 40-70 0-120" />
      <path className="steam" style={{ animationDelay: "-.8s" }} d="M280 215c-40-40 40-70 0-120" />
      <path className="steam" style={{ animationDelay: "-1.6s" }} d="M370 215c-40-40 40-70 0-120" />
    </g>
    <path d="M80 270h400c0 130-80 210-200 210S80 400 80 270Z" fill={BURG} />
    <rect x="50" y="244" width="460" height="52" rx="26" fill={PINK} />
    <circle cx="220" cy="365" r="17" fill={LIME} />
    <circle cx="340" cy="365" r="17" fill={LIME} />
    <path d="M250 392q30 30 60 0" fill="none" stroke={LIME} strokeWidth="12" strokeLinecap="round" />
  </Svg>
);

const Wave = () => (
  <Svg label="A sound wave">
    <circle cx="280" cy="280" r="214" fill={PINK} />
    <g className="wave" fill={BURG}>
      {BARS.map((h, i) => (
        <rect key={i} x={132 + i * 34} y={280 - h / 2} width="22" height={h} rx="11" style={{ animationDelay: `${(-i * 0.23).toFixed(2)}s` }} />
      ))}
    </g>
  </Svg>
);

const Coin = () => (
  <Svg label="A coin cut into slices">
    <g className="spin">
      <circle cx="280" cy="280" r="205" fill={BURG} />
      <path d="M280 280 280 75A205 205 0 0 1 457.500 382.500Z" fill={PINK} transform="translate(26 -15)" />
      <path d="M280 280 75 280" stroke={LIME} strokeWidth="14" />
      <circle cx="280" cy="280" r="30" fill={LIME} />
    </g>
  </Svg>
);

const Calendar = () => (
  <Svg label="A booking calendar with a ball hopping on it">
    <g>
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={64 + (i % 4) * 112} y={64 + Math.floor(i / 4) * 112} width="96" height="96" rx="28" fill={i === 6 ? LIME : PINK} />
      ))}
    </g>
    <circle className="hop" cx="355" cy="196" r="34" fill={LIME} />
  </Svg>
);

export const ART = { bowl: Bowl, wave: Wave, coin: Coin, calendar: Calendar };

export const Star = () => (
  <svg viewBox="0 0 100 100">
    <path d="M50 0c6 30 14 38 50 50-36 12-44 20-50 50-6-30-14-38-50-50C36 38 44 30 50 0Z" />
  </svg>
);
