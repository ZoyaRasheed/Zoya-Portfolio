import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { $, $$, box, clamp } from "@/lib/dom";
import { createStage } from "@/lib/stage";

const phone = () => innerWidth <= 760;

export function startMotion({ techBalls }) {
  const stage = createStage({ duration: 1.6 });
  const { signal, still } = stage;
  const root = document.documentElement;
  stage.onCleanup(() => root.classList.remove("nogl"));

  const work = $("#work"), track = $("#track"), cards = $$(".card");
  let travel = 0;
  const sizeWork = () => {
    travel = phone() ? 0 : track.scrollWidth - innerWidth;
    work.style.height = travel ? `${travel + innerHeight}px` : "";
    if (!travel) cards.forEach((c) => { c.style.transform = ""; });
  };
  const slide = () => {
    track.style.transform = travel ? `translate3d(${-clamp(-box(work).top / travel) * travel}px,0,0)` : "";
  };
  track.addEventListener("focusin", (e) => {
    const c = e.target.closest(".card");
    if (!c || !travel || !e.target.matches(":focus-visible")) return;
    $("#work .pin").scrollLeft = 0;
    stage.go(work.offsetTop + clamp(c.offsetLeft - innerWidth * 0.13, 0, travel));
  }, { signal });

  const line = $("#line path"), jobs = $("#jobs");
  let lineLen = 0;
  const drawLine = () => {
    const w = $("#line").clientWidth, n = 12, s = jobs.clientHeight / n;
    let d = `M${w / 2} 0`;
    for (let i = 0; i < n; i++) d += ` Q${i % 2 ? 7 : w - 7} ${s * (i + 0.5)} ${w / 2} ${s * (i + 1)}`;
    line.setAttribute("d", d);
    lineLen = line.getTotalLength();
    line.style.strokeDasharray = lineLen;
  };
  const measure = () => { sizeWork(); drawLine(); };

  const textMotion = () => {
    if (still) return;
    $$("h2").forEach((h) => {
      const s = new SplitText(h, { type: "chars", mask: "chars" });
      s.masks.forEach((m) => { m.style.padding = ".12em .04em .2em"; m.style.margin = "-.12em -.04em -.2em"; });
      gsap.from(s.chars, { yPercent: 130, rotation: 14, duration: 1, ease: "back.out(1.8)", stagger: 0.045, scrollTrigger: { trigger: h, start: "top 84%", toggleActions: "play none none reverse" } });
    });
    const say = new SplitText("#say", { type: "words" });
    gsap.fromTo(say.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "#say", start: "top 78%", end: "bottom 45%", scrub: 0.6 } });
    gsap.from("#hero h1", { yPercent: 60, scaleY: 0.4, transformOrigin: "50% 100%", opacity: 0, duration: 1.1, delay: 0.5, ease: "elastic.out(1,.6)" });
    $$("#jobs article").forEach((a) => gsap.from(a, { xPercent: 34, rotation: 5, transformOrigin: "0 100%", ease: "none", scrollTrigger: { trigger: a, start: "top 100%", end: "top 62%", scrub: 0.8 } }));
    if (phone()) cards.slice(0, -1).forEach((c, i) => gsap.to(c, { scale: 0.9, rotation: i % 2 ? 3 : -3, ease: "none", scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true } }));
    gsap.to("#hero .foot", { yPercent: -40, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
  };

  const motion = { vel: 0 }, navs = $$("nav a"), mq = $("#mq");
  let mqX = 0, lastY = scrollY;
  stage.tick((t, dt) => {
    const y = scrollY;
    motion.vel += ((y - lastY) / Math.max(dt, 8) - motion.vel) * 0.12;
    lastY = y;
    slide();
    if (!still) {
      mqX -= (0.07 + Math.abs(motion.vel) * 0.22) * dt;
      const w = mq.scrollWidth / 4;
      if (w) mq.style.transform = `translate3d(${mqX % w}px,0,0)`;
      if (travel) cards.forEach((c) => { c.style.transform = `skewX(${clamp(motion.vel * -1.6, -7, 7)}deg)`; });
      const r = box(jobs);
      line.style.strokeDashoffset = lineLen * (1 - clamp((innerHeight * 0.72 - r.top) / r.height));
    }
    let on = -1;
    navs.forEach((a, i) => { if (box($(a.getAttribute("href"))).top < innerHeight * 0.5) on = i; });
    navs.forEach((a, i) => {
      a.classList.toggle("on", i === on);
      if (i === on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  });

  measure();
  document.fonts.ready.then(() => {
    if (stage.dead) return;
    measure();
    stage.animate(textMotion);
    ScrollTrigger.refresh();
  });

  let timer;
  addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { measure(); ScrollTrigger.refresh(); }, 150);
  }, { signal });
  stage.onCleanup(() => clearTimeout(timer));

  import("./scene")
    .then(({ createScene }) => { if (!stage.dead) createScene(stage, { motion, phone, techBalls }); })
    .catch((err) => {
      if (stage.dead) return;
      console.warn("3D scene unavailable", err);
      root.classList.add("nogl");
      measure();
      ScrollTrigger.refresh();
    });

  return stage.dispose;
}
