import { useRef, useState } from "react";
import { gsap, useGSAP, MOTION_OK } from "../common/gsap";
import { useLang } from "../context/LanguageContext";

// Deve coincidere con la soglia di .process in style.css
const WIDE = "(min-width: 1100px)";

// La linea passa tra una fase e l'altra: sale e scende in archi come quelli
// della m, oppure scende a serpentina quando le fasi sono in colonna.
// Le misure delle celle vengono dal CSS, qui si ricava solo il tracciato.
function linePath({ width, height, stroke, steps, wide }) {
  const edge = stroke / 2;

  if (wide) {
    const pitch = (width - stroke) / steps;
    const r = pitch / 2;
    const top = edge + r;
    const bottom = height - edge - r;
    let d = `M${edge} ${height}`;
    for (let i = 0; i < steps; i++) {
      const x = edge + (i + 1) * pitch;
      d += i % 2 ? `V${bottom}A${r} ${r} 0 0 0 ${x} ${bottom}` : `V${top}A${r} ${r} 0 0 1 ${x} ${top}`;
    }
    return `${d}V${steps % 2 ? height : 0}`;
  }

  const pitch = (height - stroke) / steps;
  const r = Math.min(pitch / 2, width < 600 ? 54 : 80);
  const corner = `A${r} ${r} 0 0`;
  let d = `M0 ${edge}`;
  for (let i = 0; i < steps; i++) {
    const from = edge + i * pitch;
    const to = from + pitch;
    const side = i % 2 ? edge : width - edge;
    const inner = i % 2 ? side + r : side - r;
    const sweep = i % 2 ? 0 : 1;
    d += `H${inner}${corner} ${sweep} ${side} ${from + r}V${to - r}${corner} ${sweep} ${inner} ${to}`;
  }
  return `${d}H${steps % 2 ? 0 : width}`;
}

function HowIWork() {
  const { t } = useLang();
  const { steps } = t.howIWork;
  const root = useRef(null);
  // Fasi già raggiunte dalla linea; senza animazioni lo sono tutte
  const [reached, setReached] = useState(steps.length);

  useGSAP(
    () => {
      const list = root.current.querySelector("ol");
      const paths = root.current.querySelectorAll("path");
      const line = paths[1];

      const layout = () => {
        const d = linePath({
          width: list.offsetWidth,
          height: list.offsetHeight,
          stroke: parseFloat(getComputedStyle(line).strokeWidth),
          steps: steps.length,
          wide: window.matchMedia(WIDE).matches,
        });
        paths.forEach((path) => path.setAttribute("d", d));
      };
      layout();
      const observer = new ResizeObserver(layout);
      observer.observe(list);

      gsap.matchMedia().add(MOTION_OK, () => {
        const light = (progress) => setReached(steps.filter((_, i) => progress > i / steps.length + 0.1).length);
        light(0);
        gsap.fromTo(
          line,
          { strokeDashoffset: 1.002 },
          {
            strokeDashoffset: 0,
            // Il valore va da 1 a 0: arrotondato al pixel salterebbe da vuota a piena
            autoRound: false,
            ease: "none",
            onUpdate() {
              light(this.progress());
            },
            scrollTrigger: {
              trigger: list,
              start: "top 72%",
              end: () => (window.matchMedia(WIDE).matches ? "bottom 88%" : "bottom 62%"),
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
        return () => setReached(steps.length);
      });

      return () => observer.disconnect();
    },
    { scope: root }
  );

  return (
    <section className="section wrap" aria-labelledby="how-title" ref={root}>
      <h2 id="how-title">{t.howIWork.title}</h2>
      <p className="lead">{t.howIWork.subtitle}</p>
      <div className="process">
        <svg aria-hidden="true" focusable="false">
          <path />
          <path className="process-line" pathLength="1" strokeDasharray="1 2" />
        </svg>
        <ol>
          {steps.map((step, i) => (
            <li key={step.title} className={i < reached ? "is-reached" : undefined}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowIWork;
