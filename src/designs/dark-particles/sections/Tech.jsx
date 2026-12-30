import { content } from "@/config/content/dark-particles";

export function Tech() {
  const { title, groups } = content.tech;
  return (
    <section id="tech">
      <div className="stick">
        <div>
          <h2>{title}</h2>
          {groups.map((g, i) => (
            <div className={i === 0 ? "grp on" : "grp"} key={g.name}>
              <h3>{g.name}</h3>
              <p>{g.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
