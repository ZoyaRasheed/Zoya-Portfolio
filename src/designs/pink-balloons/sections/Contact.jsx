import { CopyButton } from "@/components/CopyButton";
import { content } from "@/config/content/pink-balloons";
import { site } from "@/config/site";
import { Slots } from "../components/Slots";

export function Contact() {
  const { title, text, copy } = content.contact;
  return (
    <section id="contact">
      <Slots name="con" />
      <div className="row">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="acts">
            <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
            <CopyButton className="btn b" text={site.email} labels={copy} />
          </div>
          <div className="links">
            {site.contactLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
