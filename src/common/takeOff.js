import { gsap } from "./gsap";
import { flatSheet, paperFaces, PLANE } from "./paperPlane";

// Angolo piegato del pulsante a form completo, come in style.css (.send)
const CORNER = 26;
const STROKE = 0.6;
const HEADER = 64;

const bezier = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};
const slope = (a, b, c, d, t) => {
  const u = 1 - t;
  return u * u * (b - a) + 2 * u * t * (c - b) + t * t * (d - c);
};

// Il pulsante si piega in un aeroplanino e vola via; il blu del piè di pagina
// sale dietro di lui fino a coprire la sezione (cover).
export function takeOff(button, cover) {
  const svg = button.querySelector(".send-plane");
  const paths = svg.querySelectorAll("path");
  const box = button.getBoundingClientRect();
  const area = cover.getBoundingClientRect();

  // Rotta: un tuffo leggero, poi su e fuori dal bordo destro
  const start = { x: -20, y: 5 };
  const right = area.right - (box.left + box.width / 2) + 110;
  const end = { x: right, y: -gsap.utils.clamp(150, 400, Math.min(box.top - HEADER - 40, right * 0.8)) };
  const bends = [
    { x: end.x * 0.36, y: 30 },
    { x: end.x * 0.64, y: end.y * 0.34 },
  ];
  const route = (axis) => [start[axis], bends[0][axis], bends[1][axis], end[axis]];

  // Il bordo delle facce (stroke-width di .send-plane) sporge di metà: si toglie dal foglio
  const pose = flatSheet(box.width - STROKE, box.height - STROKE, CORNER);
  const move = { x: 0, y: 0, height: 0, flight: 0, tilt: 0 };

  const draw = () => {
    const { flight } = move;
    let { x, y } = move;
    let heading = move.tilt;
    if (flight > 0) {
      x = bezier(...route("x"), flight);
      y = bezier(...route("y"), flight);
      // Il muso segue la rotta, entrandoci senza scatti
      const along = Math.atan2(slope(...route("y"), flight), slope(...route("x"), flight));
      const join = gsap.utils.clamp(0, 1, flight / 0.16);
      heading += (along - heading) * join * join * (3 - 2 * join);
    }
    const faces = paperFaces({ ...pose, heading });
    paths.forEach((path, i) => {
      const { d = "", fill = "none" } = faces[i] ?? {};
      path.setAttribute("d", d);
      path.setAttribute("fill", fill);
      path.setAttribute("stroke", fill);
    });
    svg.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    svg.style.setProperty("--height", move.height);
  };
  draw();

  const launch = 1.12;
  const flight = gsap.utils.clamp(1.05, 1.35, end.x / 640);
  return gsap.timeline({ onUpdate: draw })
    // Si piega l'altro angolo, e insieme fanno la punta
    .to(pose, { corner: 1, radius: 2, duration: 0.3, ease: "power2.out" }, 0.08)
    .to(pose, { turn: 1, duration: 0.42, ease: "power2.inOut" }, 0.08)
    // La piega in lungo, le ali, e il foglio si stacca dalla pagina
    .to(pose, { ...PLANE, duration: 0.6, ease: "power3.inOut" }, 0.4)
    .to(move, { height: 1, duration: 0.6, ease: "power2.inOut" }, 0.42)
    // La rincorsa
    .to(move, { ...start, tilt: -0.16, duration: 0.3, ease: "power2.inOut" }, launch - 0.3)
    // Il lancio: scatta subito, poi accelera piano
    .to(move, { flight: 1, duration: flight, ease: (t) => t ** 1.45 }, launch)
    .to(move, { height: 2.4, duration: flight, ease: "power1.in" }, launch)
    .to(pose, { roll: 0.34, duration: flight * 0.45, ease: "sine.inOut" }, launch)
    .to(pose, { roll: 0.82, scale: 0.74, duration: flight * 0.55, ease: "sine.inOut" }, launch + flight * 0.45)
    // Il blu gli sale dietro, senza raggiungerlo
    .fromTo(
      cover,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.72, ease: "power2.inOut" },
      launch + flight - 0.42
    );
}
