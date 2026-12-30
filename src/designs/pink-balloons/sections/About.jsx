import { content } from "@/config/content/pink-balloons";

export function About() {
  const { title, lead, paragraphs } = content.about;
  return (
    <section id="about">
      <div className="stick" aria-hidden="true"><i className="slot" data-l="about0" /></div>
      <div>
        <h2>{title}</h2>
        <p id="say">{lead}</p>
        <div className="two">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
    </section>
  );
}
