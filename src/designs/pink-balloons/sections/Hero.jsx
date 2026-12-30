import { content } from "@/config/content/pink-balloons";
import { Slots } from "../components/Slots";

export function Hero() {
  const { firstName, lastName, text, actions } = content.hero;
  return (
    <section id="hero">
      <Slots name="hero" />
      <div className="foot">
        <h1><span className="sr show">{firstName} </span>{lastName}</h1>
        <div>
          <p>{text}</p>
          <div className="acts">
            {actions.map((a) => <a className={a.dark ? "btn b" : "btn"} href={a.href} key={a.href}>{a.label}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
