import { CopyButton } from "@/components/CopyButton";
import { content } from "@/config/content/dark-particles";
import { site } from "@/config/site";

export function Contact() {
  const { title, text, copy } = content.contact;
  return (
    <footer className="dark zone">
      <section id="contact">
        <div className="stick">
          <h2>{title}</h2>
          <div className="bt">
            <div>
              <p>{text}</p>
              <div className="acts">
                <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
                <CopyButton className="btn w" text={site.email} labels={copy} />
              </div>
            </div>
            <div className="ls">
              {site.contactLinks.map((l) => <a className="link" key={l.label} href={l.href}>{l.label}</a>)}
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
