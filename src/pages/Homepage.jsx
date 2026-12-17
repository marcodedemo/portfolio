import { useLayoutEffect } from "react";
import { ScrollTrigger } from "../common/gsap";
import Stage from "../sections/Stage";
import Services from "../sections/Services";
import HowIWork from "../sections/HowIWork";
import HomeAbout from "../sections/HomeAbout";
import Contacts from "../sections/Contacts";

const SCROLL_KEY = "home-scroll";
const RETURNING =
  typeof window !== "undefined" &&
  window.location.pathname === "/" &&
  ["reload", "back_forward"].includes(performance.getEntriesByType("navigation")[0]?.type);

function savedScroll() {
  try {
    return sessionStorage.getItem(SCROLL_KEY);
  } catch {
    return null;
  }
}

function Homepage() {
  // Al caricamento le sezioni non sono ancora disposte, quindi il browser non può
  // raggiungere /#contacts da solo. Se invece si ricarica, l'ancora rimasta
  // nell'indirizzo non conta: si torna dove si era. Non basta il ripristino del
  // browser, perché ScrollTrigger misurando la pagina può annullarlo.
  useLayoutEffect(() => {
    const saved = RETURNING ? savedScroll() : null;
    const id = window.location.hash.slice(1);
    if (saved !== null) window.scrollTo({ top: Number(saved), behavior: "instant" });
    else if (id && !RETURNING) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    // Il palco si dispone sul punto giusto prima del primo fotogramma
    ScrollTrigger.refresh();

    const save = () => {
      try {
        sessionStorage.setItem(SCROLL_KEY, window.scrollY);
      } catch {
        // Memoria bloccata: resta il ripristino del browser
      }
    };
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, []);

  return (
    <main id="main" tabIndex={-1}>
      <Stage />
      <Services />
      <HowIWork />
      <HomeAbout />
      <Contacts />
    </main>
  );
}

export default Homepage;
