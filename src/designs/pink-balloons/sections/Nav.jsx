import { site } from "@/config/site";

export function Nav() {
  return (
    <nav aria-label="Sections">
      {site.nav.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
    </nav>
  );
}
