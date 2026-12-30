import { content } from "@/config/content/dark-particles";
import { Preview } from "../components/Preview";

export function Work() {
  const { title, text, projects } = content.work;
  return (
    <section id="work" className="light">
      <div className="top">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {projects.map((p) => (
        <article className="case" key={p.name}>
          <div className="art"><Preview preview={p.preview} /></div>
          <div className="txt">
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <small>{p.stack.join(", ")}</small>
            <a className="link" href={p.link.href}>{p.link.label}</a>
          </div>
        </article>
      ))}
    </section>
  );
}
