import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { $, $$, box } from "./dom";

export function createStage({ duration, offset = () => 0, onNavigate = () => {} }) {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const abort = new AbortController();
  const cleanups = [];
  const ctx = gsap.context(() => {});
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stage = {
    still,
    signal: abort.signal,
    get dead() {
      return abort.signal.aborted;
    },
    animate: (fn) => ctx.add(fn),
    tick(fn) {
      gsap.ticker.add(fn);
      cleanups.push(() => gsap.ticker.remove(fn));
    },
    onCleanup: (fn) => cleanups.push(fn),
    dispose() {
      abort.abort();
      cleanups.reverse().forEach((fn) => fn());
      ctx.revert();
    },
  };

  let lenis = null;
  if (!still) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    stage.tick((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    stage.onCleanup(() => lenis.destroy());
  }
  stage.go = (y) => (lenis ? lenis.scrollTo(y, { duration }) : scrollTo(0, y));

  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        onNavigate();
        const id = a.getAttribute("href");
        stage.go(box($(id)).top + scrollY + offset(id));
      },
      { signal: stage.signal },
    ),
  );

  return stage;
}
