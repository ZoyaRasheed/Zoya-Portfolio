import { content } from "@/config/content/pink-balloons";
import { ART } from "../components/art";

export function Work() {
  const { title, text, projects } = content.work;
  return (
    <section id="work" className="dark">
      <div className="pin">
        <div id="track">
          <header>
            <h2>{title}</h2>
            <p>{text}</p>
          </header>
          {projects.map((p) => {
            const Art = ART[p.art];
            return (
              <article className="card" key={p.name}>
                <div className="art">{Art && <Art />}</div>
                <div className="txt">
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <small>{p.stack.join(", ")}</small>
                  <div className="acts">
                    <a className="btn b" href={p.link.href} aria-label={`${p.link.label}: ${p.name}`}>{p.link.label}</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
