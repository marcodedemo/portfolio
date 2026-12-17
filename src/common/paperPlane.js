// Un foglio rettangolare che si piega in un aeroplanino, in tre dimensioni.
// Da una posa (quanto è piegato, come è girato) ricava le facce da disegnare.
// Assi: x a destra, y in basso, z verso chi guarda. La punta è a destra.

const FRONT = [31, 79, 216]; // --blue
const BACK = [142, 170, 247]; // --paper-back, il retro del foglio
const LIGHT = [128, 160, 250];
const DEEP = [13, 34, 104];
const BACK_DEEP = [62, 92, 190];
const SUN = [-0.28, -0.6, 0.75]; // direzione della luce, lunghezza 1
const CAMERA = 700;

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Rotazione di un punto attorno alla piega che passa per a e b
function fold(point, a, b, angle) {
  const axis = minus(b, a);
  const length = Math.hypot(...axis);
  const u = axis.map((v) => v / length);
  const v = minus(point, a);
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const w = cross(u, v);
  const k = dot(u, v) * (1 - c);
  return v.map((_, i) => a[i] + v[i] * c + w[i] * s + u[i] * k);
}

// Le facce di una metà del foglio, calcolate per quella bassa e poi ribaltate
function half(pose, side) {
  const { length, width, taper } = pose;
  const x = length / 2;
  const corner = side < 0 ? width * pose.corner : width;
  const turn = side < 0 ? Math.PI : Math.PI * pose.turn;
  const keel = width * 0.32;

  const nose = [x, 0, 0];
  const tail = [-x, 0, 0];
  const crease = [-x, keel, 0];
  const tip = [-x, width, 0];
  const front = [x, width - corner, 0];
  // La spalla scivola sulla linea tra punta e ala: l'ala diventa un triangolo
  const shoulder = mix([x - corner, width, 0], [x - length * 0.58, width * 0.58, 0], taper);
  const flap = mix(fold([x, width, 0], front, [x - corner, width, 0], -turn), [x - length * 0.5, width * 0.3, 0], taper);

  const wingAngle = -(pose.keel + pose.rise);
  const toSpace = (point, onWing) => {
    const [px, py, pz] = onWing ? fold(point, nose, crease, wingAngle) : point;
    const c = Math.cos(pose.keel);
    const s = Math.sin(pose.keel);
    return [px, (py * c + pz * s) * side, pz * c - py * s];
  };

  // L'ombra del lembo sull'ala: lo stesso triangolo, appena più in dentro
  const turned = side < 0 || pose.turn > 0.5;
  const inset = ([px, py]) => [px - 1.6, Math.max(0, py - 1.6), 0];

  const face = (points, round, onWing, turned) => ({
    points: points.map((point) => toSpace(point, onWing)),
    round,
    turned,
  });
  return {
    keel: face([nose, crease, tail], -1, false),
    wing: face([nose, front, shoulder, tip, crease], 3, true),
    flap: face([front, shoulder, flap], 2, true, turned),
    shadow: turned && face([front, shoulder, flap].map(inset), 2, true),
  };
}

function view([x, y, z], { roll, yaw, heading, scale }) {
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const ch = Math.cos(heading), sh = Math.sin(heading);
  const y1 = y * cr - z * sr;
  const z1 = y * sr + z * cr;
  const x2 = x * cy + z1 * sy;
  const z2 = z1 * cy - x * sy;
  return [(x2 * ch - y1 * sh) * scale, (x2 * sh + y1 * ch) * scale, z2 * scale];
}

// Normale di una faccia, dal perimetro: regge anche i lati di lunghezza zero
function normalOf(points) {
  const sum = [0, 0, 0];
  points.forEach((point, i) => {
    cross(point, points[(i + 1) % points.length]).forEach((v, j) => { sum[j] += v; });
  });
  const size = Math.hypot(...sum) || 1;
  return sum.map((v) => v / size);
}

function shade(normal, turned) {
  const light = dot(normal, SUN) * (normal[2] < 0 ? -1 : 1) - SUN[2];
  const color = turned ? BACK : FRONT;
  const result = light > 0
    ? mix(color, LIGHT, Math.min(1, light * 2.6))
    : mix(color, turned ? BACK_DEEP : DEEP, Math.min(1, -light * 1.15));
  return `rgb(${result.map(Math.round).join(" ")})`;
}

// Il contorno sullo schermo. L'angolo tondo si calcola sul foglio, così si piega con lui.
function outline(points, round, pose) {
  const text = (point) => {
    const [x, y, z] = view(point, pose);
    const k = CAMERA / (CAMERA - z);
    return `${(x * k).toFixed(2)} ${(y * k).toFixed(2)}`;
  };
  const towards = (from, to) => mix(from, to, Math.min(0.5, pose.radius / (Math.hypot(...minus(to, from)) || 1)));
  return points.map((point, i) => {
    const command = i ? "L" : "M";
    if (i !== round) return command + text(point);
    const before = towards(point, points[i - 1]);
    const after = towards(point, points[(i + 1) % points.length]);
    return `${command}${text(before)}Q${text(point)} ${text(after)}`;
  }).join("") + "Z";
}

// Le facce in ordine di disegno, dalla più lontana: al massimo FACES
export const FACES = 8;
export function paperFaces(pose) {
  const draw = ({ points, round, turned }) => {
    const seen = points.map((point) => view(point, pose));
    const normal = normalOf(seen);
    return {
      d: outline(points, round, pose),
      fill: shade(normal, turned),
      normal,
      depth: seen.reduce((sum, point) => sum + point[2], 0) / seen.length,
    };
  };
  return [-1, 1]
    .flatMap((side) => {
      const { keel, wing, flap, shadow } = half(pose, side);
      const top = draw(wing);
      // Il lembo piegato sta sopra l'ala: si vede solo se l'ala mostra la faccia di sopra
      const above = top.normal[2] * side > 0;
      const under = shadow ? [{ d: outline(shadow.points, shadow.round, pose), fill: `rgb(${DEEP.join(" ")} / 0.3)` }] : [];
      return [
        { faces: [draw(keel)], depth: null },
        { faces: above ? [top, ...under, draw(flap)] : [draw(flap), top], depth: top.depth },
      ].map((group) => ({ ...group, depth: group.depth ?? group.faces[0].depth }));
    })
    .sort((a, b) => a.depth - b.depth)
    .flatMap((group) => group.faces);
}

// Il pulsante a form completo: foglio piano, primo angolo già piegato
export const flatSheet = (length, height, corner) => ({
  length, width: height / 2, corner: corner / (height / 2),
  turn: 0, taper: 0, keel: 0, rise: 0, radius: 8,
  roll: 0, yaw: 0, heading: 0, scale: 1,
});

export const PLANE = { length: 136, width: 66, taper: 1, keel: 1.35, rise: 0.45, radius: 1.5, roll: 0.6, yaw: -0.2 };
