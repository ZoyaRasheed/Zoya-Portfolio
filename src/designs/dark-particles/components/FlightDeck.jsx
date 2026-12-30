const Radar = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22" /><circle cx="24" cy="24" r="12" /><path d="M24 2v44M2 24h44" />
    <path className="hot turn" d="M24 24 24 2A22 22 0 0 1 43 13Z" />
  </svg>
);
const Orbit = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22" strokeDasharray="2 4" /><circle cx="24" cy="24" r="13" /><circle className="hot" cx="24" cy="24" r="4" />
    <g className="turn"><circle className="hot" cx="37" cy="24" r="2.500" /></g>
  </svg>
);
const Gauge = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="22" /><path d="M10 34a17 17 0 1 1 28 0" strokeDasharray="2 3.500" strokeWidth="4" />
    <path className="needle" d="M24 26V11" /><circle className="hot" cx="24" cy="26" r="3" />
  </svg>
);
const DIALS = [Radar, Orbit, Gauge];

export function FlightDeck({ roles }) {
  return (
    <ul className="deck fade" aria-label="Roles">
      {roles.map((role, i) => {
        const Dial = DIALS[i % DIALS.length];
        return <li key={role} style={{ "--i": i }}><Dial /><span>{role}</span></li>;
      })}
    </ul>
  );
}
