import { content } from "@/config/content/dark-particles";
import { DOTS } from "../lib/dots";

export function Hero() {
  const { headline: h, text } = content.hero;
  return (
    <section id="hero">
      <div className="stick">
        <h1 id="head" aria-label={`${h.first} ${h.middle.join(" ")} ${h.last}`}>
          <span className="l" aria-hidden="true"><span>{h.first} </span></span>
          <span className="l" aria-hidden="true">
            <span>
              {h.middle[0]}{" "}
              <i className="chip" id="hole">
                <svg viewBox="0 0 100 100">
                  <rect x="2" y="2" width="96" height="96" rx="26" fill="var(--black)" stroke="var(--white)" strokeWidth="2.5" />
                  <g className="mess" id="mess" fill="var(--white)">
                    {DOTS.map((d, i) => <circle key={i} {...d} />)}
                  </g>
                </svg>
              </i>
              {" "}{h.middle[1]}{" "}
            </span>
          </span>
          <span className="l" aria-hidden="true">
            <span>
              <i className="chip">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="49" fill="var(--pink)" />
                  <path id="tick" d="M28 52 44 68 73 35" fill="none" stroke="var(--ink)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </i>
              {" "}{h.last}
            </span>
          </span>
        </h1>
        <p className="sub">{text}</p>
      </div>
    </section>
  );
}
