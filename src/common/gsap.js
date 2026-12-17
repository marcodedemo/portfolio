import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Il font cambia le altezze del testo: ricalcola le posizioni quando è pronto
if (typeof document !== "undefined") document.fonts?.ready.then(() => ScrollTrigger.refresh());

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
