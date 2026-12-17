import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

// I pezzi della m (due archi e una base) si ricompongono in una figura per
// ogni servizio. step: -1 e dopo l'ultimo servizio = m, altrimenti indice del
// servizio. L'ordine di FIGURES segue quello dei servizi in translations.js.
//
// x, y, turn: posizione e rotazione dei due archi, speculari
// leg: lunghezza delle gambe; cut: arco accorciato, in radianti; tip: punta di freccia
// bar*: centro, misure e raggio della base; spin, size: rotazione e scala dell'insieme
const M = {
  x: 37, y: 4, turn: 0, leg: 42, cut: 0, tip: 0,
  barX: 0, barY: 46, barW: 174, barH: 0, barR: 0,
  spin: 0, size: 1.2,
};
const RING = { ...M, x: 0, y: 0, turn: 90, leg: 0.4, barY: 0 };
const FIGURES = [
  { ...M, barY: 33, barH: 26, barW: 173 }, // due vetrine
  { ...RING, barW: 24, barH: 24, barR: 12, size: 1.75 }, // un bersaglio
  { ...RING, x: 38, leg: 38.4, barX: 38, barW: 30, barH: 30, barR: 15, size: 1.2 }, // un interruttore
  { ...RING, leg: 0, cut: 0.95, tip: 1, barW: 0, spin: 180, size: 1.6 }, // due frecce
  { ...M, spin: 360 }, // di nuovo la m
];

const at = (angle, radius) => `${radius * Math.cos(angle)} ${-radius * Math.sin(angle)}`;

// Stesso tracciato di ARCH in logoPaths.js, centrato sulla curva
function archPath({ leg, cut }) {
  const outer = -50 * Math.sin(cut);
  const inner = -24 * Math.sin(cut);
  return `M-50 ${leg}V0A50 50 0 0 1 ${at(cut, 50)}V${outer + leg}L${24 * Math.cos(cut)} ${inner + leg}V${inner}A24 24 0 0 0 -24 0V${leg}Z`;
}

function tipPath({ tip, cut }) {
  if (tip < 0.01) return "";
  return `M${at(cut + 0.03, 37 + 25 * tip)}L${at(cut + 0.03, 37 - 25 * tip)}L${at(cut - 0.72 * tip, 37)}Z`;
}

function draw(svg, f) {
  const [whole, left, right] = svg.querySelectorAll("g");
  whole.setAttribute("transform", `rotate(${f.spin}) scale(${f.size})`);
  [[left, -1], [right, 1]].forEach(([side, sign]) => {
    side.setAttribute("transform", `translate(${sign * f.x} ${f.y}) rotate(${sign * f.turn})`);
    side.children[0].setAttribute("d", archPath(f));
    side.children[1].setAttribute("d", tipPath(f));
  });
  const bar = svg.querySelector("rect");
  const width = Math.max(0, f.barW);
  const height = Math.max(0, f.barH);
  bar.setAttribute("x", f.barX - width / 2);
  bar.setAttribute("y", f.barY - height / 2);
  bar.setAttribute("width", width);
  bar.setAttribute("height", height);
  bar.setAttribute("rx", f.barR);
}

function ServiceFigure({ step }) {
  const svg = useRef(null);
  const figure = useRef({ ...M });
  const motion = useRef(null);

  useGSAP(
    () => {
      const f = figure.current;
      const onUpdate = () => draw(svg.current, f);
      const { barX, ...target } = step < 0 ? M : FIGURES[step];

      motion.current?.kill();
      onUpdate();
      if (!window.matchMedia(MOTION_OK).matches) {
        Object.assign(f, target, { barX });
        onUpdate();
        return;
      }
      const tl = gsap.timeline({ defaults: { duration: 0.95, ease: "power3.inOut" }, onUpdate });
      motion.current = tl;
      tl.to(f, target, 0);
      // L'interruttore nasce spento, poi si accende
      if (barX > 0) tl.to(f, { barX: -barX }, 0).to(f, { barX, duration: 0.5 }, 1.1);
      else tl.to(f, { barX }, 0);
    },
    { dependencies: [step] }
  );

  return (
    <svg ref={svg} viewBox="-110 -92 220 184" aria-hidden="true" focusable="false">
      <g>
        <g><path /><path /></g>
        <g><path /><path /></g>
        <rect />
      </g>
    </svg>
  );
}

export default ServiceFigure;
