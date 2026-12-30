import { content } from "@/config/content/dark-particles";

export function About() {
  return (
    <section id="about">
      <div className="stick">
        <div className="mid">
          <h2>{content.about.title}</h2>
          <p id="say">{content.about.text}</p>
        </div>
      </div>
    </section>
  );
}
