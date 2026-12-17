import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";
import { MARK, MARK_BOX } from "./logoPaths";

// La m dei contatti, su schermi larghi: ogni campo del form ne riempie una gamba, dal basso.
// levels: riempimento delle tre gambe, da 0 a 1
// leaving: il messaggio è partito, la m cresce fino a coprire la sezione
const [, , , MARK_HEIGHT] = MARK_BOX.split(" ").map(Number);
// Le tre fasce si sovrappongono appena, così non resta una riga tra l'una e l'altra
const LEGS = [
  { x: -1, width: 51.2 },
  { x: 50, width: 74.2 },
  { x: 124, width: 51 },
];
// Punto della gamba centrale da cui parte la crescita, e sua larghezza nella m
const ORIGIN_Y = 0.8;
const LEG_WIDTH = 26 / 174;

function ContactMark({ levels, leaving, onCovered }) {
  const svg = useRef(null);
  const shown = useRef([0, 0, 0]);

  useGSAP(
    () => {
      const still = !window.matchMedia(MOTION_OK).matches;
      const legs = svg.current.querySelectorAll("rect");
      const wasFull = shown.current.every((level) => level === 1);

      levels.forEach((level, i) => {
        if (level === shown.current[i]) return;
        const full = level === 1;
        gsap.to(legs[i], {
          attr: { y: MARK_HEIGHT - (MARK_HEIGHT + 1) * level },
          duration: still ? 0 : leaving ? 0.3 : full ? 0.9 : 0.6,
          ease: full && !leaving ? "back.out(1.1)" : "power3.out",
          overwrite: true,
        });
      });
      shown.current = levels;

      if (!still && !leaving && !wasFull && levels.every((level) => level === 1)) {
        gsap.to(svg.current.querySelector("g"), {
          keyframes: { y: [0, -7, 0] },
          duration: 0.6,
          delay: 0.45,
          ease: "power2.inOut",
          overwrite: true,
        });
      }
    },
    { dependencies: levels }
  );

  useGSAP(
    () => {
      if (!leaving) return;
      if (!window.matchMedia(MOTION_OK).matches) {
        onCovered();
        return;
      }
      const mark = svg.current.getBoundingClientRect();
      const area = svg.current.closest("section").getBoundingClientRect();
      const x = mark.left + mark.width / 2;
      const y = mark.top + mark.height * ORIGIN_Y;
      const side = Math.max(area.right - x, x - area.left) / ((mark.width * LEG_WIDTH) / 2);
      const down = (area.bottom - y) / (mark.height * (1 - ORIGIN_Y));
      const up = (y - area.top) / (mark.height * (ORIGIN_Y - 0.2));
      gsap.to(svg.current, {
        scale: 1.1 * Math.max(side, down, up),
        transformOrigin: `50% ${ORIGIN_Y * 100}%`,
        duration: 1.1,
        ease: "power3.in",
        onComplete: onCovered,
      });
    },
    // Alla fine la trasformazione va tolta: il form può essere riusato
    { dependencies: [leaving], revertOnUpdate: true }
  );

  return (
    <div className={leaving ? "contact-mark is-leaving" : "contact-mark"} aria-hidden="true">
      <svg ref={svg} viewBox={MARK_BOX} focusable="false">
        <clipPath id="contact-mark-legs">
          {LEGS.map((leg) => (
            <rect key={leg.x} {...leg} y={MARK_HEIGHT} height={MARK_HEIGHT * 1.5} />
          ))}
        </clipPath>
        <path d={MARK} />
        <g>
          <path d={MARK} clipPath="url(#contact-mark-legs)" />
        </g>
      </svg>
    </div>
  );
}

export default ContactMark;
