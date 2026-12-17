import { ARCH, MARK, MARK_BOX, STEM } from "./logoPaths";

// Le due D che all'apertura ruotano e si uniscono nella m: il movimento è in CSS
export function MarkIntro() {
  return (
    <>
      {["first", "second"].map((name) => (
        <g key={name} className={`mark-d mark-${name}`}>
          <path d={ARCH} />
          <path className="mark-stem" d={STEM} />
        </g>
      ))}
      {/* A fine movimento copre la giuntura tra i due archi */}
      <path className="mark-whole" d={MARK} />
    </>
  );
}

function Logo({ intro }) {
  return (
    <svg className="logo" viewBox={MARK_BOX} aria-hidden="true" focusable="false">
      {intro ? <MarkIntro /> : <path d={MARK} />}
    </svg>
  );
}

export default Logo;
