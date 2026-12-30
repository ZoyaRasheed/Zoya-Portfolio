import { content } from "@/config/content/dark-particles";

export function Faq() {
  const { title, items } = content.faq;
  return (
    <section id="faq" className="light">
      <h2>{title}</h2>
      <div>
        {items.map((f, i) => (
          <details key={f.question} open={i === 0}>
            <summary>
              {f.question}
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path d="M9 1v16M1 9h16" stroke="currentColor" strokeWidth="2" />
              </svg>
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
