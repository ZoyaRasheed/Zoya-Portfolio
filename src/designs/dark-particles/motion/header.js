import { $, $$, box } from "@/lib/dom";

export function createHeader({ signal, zones }) {
  const bar = $("#bar"), menu = $("#menu"), spied = $$('#bar .panel a[href^="#"]');
  const middle = 38, step = 6;
  let lastY = scrollY;

  const setMenu = (open) => {
    bar.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    menu.textContent = open ? "Close" : "Explore";
  };

  menu.addEventListener("click", () => setMenu(!bar.classList.contains("open")), { signal });
  bar.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bar.classList.contains("open")) { setMenu(false); menu.focus(); }
  }, { signal });
  matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false), { signal });

  const update = () => {
    const y = scrollY;
    bar.classList.toggle("scrolled", y > 40);
    if (Math.abs(y - lastY) > step) {
      bar.classList.toggle("away", y > lastY && y > innerHeight * 0.4);
      lastY = y;
    }

    let on = -1;
    spied.forEach((a, i) => { if (box($(a.getAttribute("href"))).top < innerHeight * 0.45) on = i; });
    spied.forEach((a, i) => (i === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    bar.classList.toggle("on-light", !zones.some((z) => { const b = box(z); return b.top < middle && b.bottom > middle; }));
  };

  return { update, close: () => setMenu(false) };
}
