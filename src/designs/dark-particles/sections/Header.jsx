import { site } from "@/config/site";

export function Header() {
  return (
    <header id="bar">
      <div className="in">
        <a className="me" href="#hero">{site.name}</a>
        <button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav id="nav" aria-label="Sections">
          {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
