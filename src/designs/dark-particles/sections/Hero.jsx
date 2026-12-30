import { content } from "@/config/content/dark-particles";
import { FlightDeck } from "../components/FlightDeck";
import { DOTS } from "../lib/dots";

const MessyBox = () => (
  <i className="chip" id="hole">
    <svg viewBox="0 0 100 100">
      <rect id="window" x="2" y="2" width="96" height="96" rx="26" fill="var(--black)" stroke="var(--white)" strokeWidth="2.5" />
      <g className="mess" id="mess" fill="var(--white)">
        {DOTS.map((d, i) => <circle key={i} {...d} />)}
      </g>
    </svg>
  </i>
);

const Tick = () => (
  <i className="chip">
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="49" fill="var(--pink)" />
      <path id="tick" d="M28 52 44 68 73 35" fill="none" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </i>
);

export function Hero() {
  const { headline, text, roles, mission } = content.hero;
  const [before, after] = headline.first;
  return (
    <section id="hero">
      <div className="stick">
        <div id="head">
          <h1 aria-label={`${before} ${after} ${headline.last}`}>
            <span className="l" aria-hidden="true"><span><b className="fade">{before}</b> <MessyBox /> <b className="fade">{after}</b></span></span>
            <span className="l fade" aria-hidden="true"><span><Tick /> {headline.last}</span></span>
          </h1>
          <p className="sub fade">{text}</p>
          <FlightDeck roles={roles} />
        </div>
        <div className="mission">
          <p>{mission.text}</p>
          <ul>{mission.parts.map((part) => <li key={part}>{part}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
