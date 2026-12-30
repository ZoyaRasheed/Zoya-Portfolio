import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { $, $$, box, clamp, screens, smooth, span, through } from "@/lib/dom";
import { createStage } from "@/lib/stage";
import { createHeader } from "./header";

export function startMotion() {
  const root = document.documentElement;
  const zones = $$(".zone");

  const stage = createStage({
    duration: 1.8,
    offset: (id) => (id === "#about" ? innerHeight * 0.75 : id === "#contact" ? innerHeight : 0),
    onNavigate: () => header.close(),
  });
  const { signal, still } = stage;
  const header = createHeader({ signal, zones });

  root.classList.add("js");
  stage.onCleanup(() => root.classList.remove("js", "nogl"));

  const textMotion = () => {
    if (still) return;
    gsap.from("h1 .l>span", { yPercent: 115, duration: 1.2, ease: "power4.out", stagger: 0.1, delay: 0.15 });
    gsap.from("#tick", { strokeDasharray: 80, strokeDashoffset: 80, duration: 0.6, delay: 1.2, ease: "power2.out" });
    gsap.from("#hero .sub", { y: 20, duration: 0.8, delay: 1 });
    $$(".light h2,#experience h2,#tech h2,#contact h2").forEach((h) => {
      const s = new SplitText(h, { type: "chars", mask: "chars" });
      s.masks.forEach((m) => { m.style.padding = ".1em .06em .3em"; m.style.margin = "-.1em -.06em -.3em"; });
      gsap.from(s.chars, { yPercent: 125, duration: 0.9, ease: "power4.out", stagger: 0.035, scrollTrigger: { trigger: h, start: "top 88%", toggleActions: "play none none reverse" } });
    });
    const w = new SplitText("#say", { type: "words" });
    gsap.fromTo(w.words, { opacity: 0.2 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#about", start: "top -45%", end: "bottom 135%", scrub: 0.4 } });
    const cases = $$(".case");
    cases.forEach((c, i) => {
      gsap.fromTo(c.querySelector(".ui"), { rotateX: 38, rotateY: i % 2 ? 24 : -24, y: 110, scale: 0.86 }, { rotateX: 0, rotateY: 0, y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top 95%", end: "top 12%", scrub: 0.5 } });
      if (cases[i + 1]) gsap.to(c, { scale: 0.92, ease: "none", scrollTrigger: { trigger: cases[i + 1], start: "top bottom", end: "top 80px", scrub: true } });
    });
  };

  const jobs = $$(".job"), groups = $$(".grp");
  const head = $("#head"), hole = $("#hole"), mess = $("#mess"), porthole = $("#window"), fading = $$("#head .fade");
  let org = null, dive = null;
  const measure = () => {
    head.style.transform = "";
    const h = box(head), c = box(hole);
    head.style.transformOrigin = `${c.left + c.width / 2 - h.left}px ${c.top + c.height / 2 - h.top}px`;
    org = {
      dx: innerWidth / 2 - (c.left + c.width / 2),
      dy: innerHeight / 2 - (c.top + c.height / 2) + box($("#hero .stick")).top,
      s: (Math.hypot(innerWidth, innerHeight) * 1.35) / c.width,
    };
  };
  const layout = () => {
    if (process.env.NODE_ENV === "development" && !hole.isConnected) return location.reload();
    const target = clamp(screens("#hero") / 1.72);
    dive = dive === null || still ? target : dive + (target - dive) * 0.14;
    if (Math.abs(target - dive) < 0.0005) dive = target;
    const p = dive, move = smooth(span(p, 0, 0.6));
    const s = Math.pow(org.s, p * p * p * 0.4 + p * p * 0.6);
    head.style.transform = p > 0 ? `translate(${org.dx * move}px,${org.dy * move}px) scale(${s})` : "";
    head.style.visibility = p > 0.985 ? "hidden" : "";
    mess.style.opacity = 1 - span(p, 0.55, 0.85);
    porthole.style.fillOpacity = 1 - span(p, 0.3, 0.7);
    fading.forEach((el, i) => {
      const start = 0.3 - i * 0.055;
      el.style.opacity = 1 - smooth(span(p, start, start + 0.22));
    });

    const k = clamp((through("#experience") - 0.04) / 0.88) * (jobs.length - 1);
    jobs.forEach((j, i) => {
      const d = i - k, a = Math.abs(d);
      j.style.transform = `translateX(${d * (innerWidth < 820 ? 88 : 72)}%) translateZ(${-a * 230}px) rotateY(${clamp(-d * 34, -70, 70)}deg)`;
      j.style.opacity = clamp(1.35 - a * 0.42);
      j.style.visibility = a > 3 ? "hidden" : "";
      j.style.zIndex = 10 - Math.round(a);
    });

    const t = through("#tech"), g = t < 0.34 ? 0 : t < 0.68 ? 1 : 2;
    groups.forEach((x, i) => x.classList.toggle("on", i === g));

    header.update();
  };

  measure();
  stage.tick(layout);
  document.fonts.ready.then(() => {
    if (stage.dead) return;
    measure();
    stage.animate(textMotion);
    ScrollTrigger.refresh();
  });

  let timer, resizeScene = () => {};
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { measure(); ScrollTrigger.refresh(); resizeScene(); }, 160);
  }, { signal });
  stage.onCleanup(() => clearTimeout(timer));

  import("./scene")
    .then(async ({ createScene }) => { if (!stage.dead) resizeScene = await createScene(stage); })
    .catch((err) => {
      if (stage.dead) return;
      console.warn("3D scene unavailable", err);
      root.classList.add("nogl");
    });

  return stage.dispose;
}
