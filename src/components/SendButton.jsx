import { PaperPlaneRight } from "@phosphor-icons/react";
import { FACES } from "../common/paperPlane";

// Un foglio di carta: ogni campo completo ne piega un po' l'angolo.
// All'invio takeOff (src/common/takeOff.js) lo piega in un aeroplanino.
// done: campi completi, da 0 a 3
function SendButton({ done, busy, flying, label, busyLabel }) {
  return (
    <button
      type="submit"
      className={`button send${busy ? " is-busy" : ""}${flying ? " is-flying" : ""}`}
      style={{ "--done": done }}
      disabled={busy}
    >
      <span className="send-sheet" aria-hidden="true">
        <span className="send-fold" />
      </span>
      <svg className="send-plane" viewBox="-190 -160 380 320" aria-hidden="true" focusable="false">
        {Array.from({ length: FACES }, (_, i) => <path key={i} />)}
      </svg>
      <span className="send-label">
        {label}
        <PaperPlaneRight size={20} weight="bold" aria-hidden="true" />
      </span>
      <span className="send-label send-label-busy">{busyLabel}</span>
    </button>
  );
}

export default SendButton;
