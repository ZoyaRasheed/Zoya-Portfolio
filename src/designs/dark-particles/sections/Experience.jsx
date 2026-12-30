import { content } from "@/config/content/dark-particles";

export function Experience() {
  const { title, jobs } = content.experience;
  return (
    <section id="experience">
      <div className="stick">
        <h2>{title}</h2>
        <div id="deck">
          {jobs.map((j) => (
            <article className="job" key={j.company}>
              <time>{j.dates}</time>
              <h3>{j.company}</h3>
              <b>{j.role}</b>
              <p>{j.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
