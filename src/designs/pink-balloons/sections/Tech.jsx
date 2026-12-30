import { content } from "@/config/content/pink-balloons";

export function Tech() {
  const { title, groups } = content.tech;
  return (
    <section id="tech" className="dark">
      <div className="in">
        <div className="top">
          <h2>{title}</h2>
          <dl>
            {groups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
