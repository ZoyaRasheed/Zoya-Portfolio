import { site } from "@/config/site";

const contact = site.nav.find((l) => l.href === "#contact");
const links = site.nav.filter((l) => l !== contact);

export function Header() {
  return (
    <header id="bar">
      <a className="logo" href="#hero" aria-label={`${site.name}, back to top`}>
        <span>{site.logo}</span>
      </a>
      <button id="menu" type="button" aria-expanded="false" aria-controls="nav">Explore</button>
      <div className="panel" id="nav">
        <nav aria-label="Sections">
          {links.map((l, i) => (
            <a className="roll" key={l.href} href={l.href} style={{ "--i": i }}>
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
        </nav>
        <div className="side">
          <a className="roll" href={site.handle.href} style={{ "--i": links.length }}>
            <span data-text={site.handle.label}>{site.handle.label}</span>
          </a>
          <a className="cta" href={contact.href} style={{ "--i": links.length + 1 }}>{contact.label}</a>
        </div>
      </div>
    </header>
  );
}
