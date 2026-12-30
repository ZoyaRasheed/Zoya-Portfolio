import { content } from "@/config/content/pink-balloons";
import { Slot } from "./components/Slots";
import { Motion } from "./motion/Motion";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { About } from "./sections/About";
import { Work } from "./sections/Work";
import { Experience } from "./sections/Experience";
import { Tech } from "./sections/Tech";
import { Contact } from "./sections/Contact";
import "./styles/base.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/work.css";
import "./styles/experience.css";
import "./styles/tech-contact.css";

const Wipe = ({ id }) => <div className="gap wipe" id={id} aria-hidden="true" />;

export { fontClassName } from "./fonts";
export { content } from "@/config/content/pink-balloons";

export function Portfolio() {
  return (
    <>
      <canvas id="gl" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <div className="gap" id="dive" aria-hidden="true">
          <div className="in"><Slot name="dive1" /></div>
        </div>
        <Work />
        <Wipe id="g1" />
        <Experience />
        <Wipe id="g2" />
        <Tech />
        <Wipe id="g3" />
        <Contact />
      </main>
      <Motion techBalls={content.tech.balls} />
    </>
  );
}
