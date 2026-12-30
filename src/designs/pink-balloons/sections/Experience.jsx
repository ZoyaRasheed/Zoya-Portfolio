import { content } from "@/config/content/pink-balloons";

export function Experience() {
  const { title, jobs } = content.experience;
  return (
    <section id="experience">
      <div className="stick">
        <h2>{title}</h2>
        <i className="slot" data-l="exp2" aria-hidden="true" />
      </div>
      <div id="jobs">
        <svg id="line" aria-hidden="true">
          <path fill="none" stroke="var(--burg)" strokeWidth="14" strokeLinecap="round" />
        </svg>
        {jobs.map((j) => (
          <article key={j.company}>
            <b>{j.dates}</b>
            <h3>{j.company}</h3>
            <p>{j.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
