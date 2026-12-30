import { Motion } from "./motion/Motion";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Work } from "./sections/Work";
import { Experience } from "./sections/Experience";
import { Tech } from "./sections/Tech";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/intro.css";
import "./styles/work.css";
import "./styles/experience-tech.css";
import "./styles/faq-contact.css";

export { fontClassName } from "./fonts";
export { content } from "@/config/content/dark-particles";

export function Portfolio() {
  return (
    <>
      <canvas id="gl" aria-hidden="true" />
      <Header />
      <main>
        <div className="dark zone">
          <Hero />
          <About />
        </div>
        <Work />
        <div className="dark zone">
          <Experience />
          <Tech />
        </div>
        <Faq />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
