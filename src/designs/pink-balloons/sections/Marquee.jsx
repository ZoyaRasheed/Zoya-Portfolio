import { Fragment } from "react";
import { content } from "@/config/content/pink-balloons";
import { Star } from "../components/art";

export function Marquee() {
  return (
    <div className="mq" aria-hidden="true">
      <div id="mq">
        {[0, 1, 2, 3].map((k) => (
          <span key={k}>
            {content.marquee.map((t) => <Fragment key={t}>{t}<Star /></Fragment>)}
          </span>
        ))}
      </div>
    </div>
  );
}
