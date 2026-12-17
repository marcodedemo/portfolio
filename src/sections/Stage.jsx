import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { MarkIntro } from "../common/Logo";
import { MARK, MARK_BOX } from "../common/logoPaths";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "../common/gsap";
import { useMedia } from "../common/useMedia";
import { useLang } from "../context/LanguageContext";
import projects from "../data/projects";

// Sotto queste altezze testo e logo non stanno insieme: i lavori vanno in sequenza
const PINNED = `(min-height: 540px) and ${MOTION_OK}, (min-height: 480px) and (orientation: landscape) and ${MOTION_OK}`;

// Percorso di scroll del palco, in unità da UNIT_VH. La stessa misura è usata
// per l'altezza della sezione, l'ancora #portfolio e il calcolo del progetto.
const UNIT_VH = 70;
const ZOOM = 0.9; // fin qui la m cresce fino a riempire lo schermo
const FIRST = 0.95; // poi entra il primo progetto
const NEXT = 1.2; // i successivi entrano a NEXT + indice
const UNITS = projects.length + 1;

const stepAt = (units) =>
  units < FIRST ? -1 : Math.min(projects.length - 1, Math.max(0, Math.floor(units - NEXT)));
const unitsFor = (step) => (step === 0 ? 1.6 : step + NEXT + 0.5);

// La m della hero passa dal blu ai colori dei clienti. Solo quelli scuri:
// gli altri non si staccano dal fondo chiaro.
const BLUE = "#1f4fd8";
const MARK_COLORS = projects.filter(({ ink }) => ink === "#ffffff").map(({ ground }) => ground);

const localized = (project, lang) => ({
  title: project.title,
  description: lang === "en" ? project.shortDescriptionEn : project.shortDescription,
  href: project.liveUrl,
});

// alt vuoto: il nome del cliente è nel titolo accanto
function ClientLogo({ logo, eager, className }) {
  return <img {...logo} style={{ "--ratio": logo.width / logo.height }} alt="" loading={eager ? "eager" : "lazy"} decoding="async" className={className} />;
}

// Nel palco fisso .hero-mark è solo un segnaposto: dà misura e posizione di
// partenza alla m a tutto schermo
function Hero() {
  const { t } = useLang();
  return (
    <>
      <div className="hero-content">
        <h1 className="hero-title" id="home-title">
          {t.jumbo.headline.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <p>
          {t.jumbo.intro} <strong>Marco De Demo</strong>, {t.jumbo.description}
        </p>
        <a className="button" href="#contacts">
          {t.jumbo.cta}
          <ArrowRight size={20} weight="bold" aria-hidden="true" />
        </a>
      </div>
      <svg className="hero-mark" viewBox={MARK_BOX} aria-hidden="true" focusable="false">
        <path d={MARK} />
      </svg>
    </>
  );
}

function ProjectInfo({ project }) {
  const { lang, t } = useLang();
  const { title, description, href } = localized(project, lang);
  return (
    <>
      <h3>{title}</h3>
      <p>{description}</p>
      <a className="link" href={href} target="_blank" rel="noopener noreferrer">
        {t.portfolio.visit}
        <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
        <span className="sr-only">{`${title}, ${t.a11y.newTab}`}</span>
      </a>
    </>
  );
}

function PinnedStage() {
  const { lang, t } = useLang();
  const root = useRef(null);
  const pin = useRef(null);
  const mark = useRef(null);
  const shownStep = useRef(-1);
  const [step, setStep] = useState(-1); // -1 è la hero

  useGSAP(
    () => {
      const page = document.documentElement.classList;
      const content = root.current.querySelector(".hero-content");
      const slot = root.current.querySelector(".hero-mark");
      const shape = mark.current.querySelector("g");
      const zoom = { k: 0 }; // 0: m ferma nella hero, 1: riempie lo schermo
      let target = 0;
      let pending = -1; // progetto scelto dallo scroll
      let resting = null; // true: m ferma, i colori girano
      let colors;
      let size;

      const measure = () => {
        const stage = pin.current.getBoundingClientRect();
        const box = slot.getBoundingClientRect();
        const scale = box.width / 174;
        size = {
          unit: (root.current.offsetHeight - stage.height) / UNITS,
          scale,
          x: box.left - stage.left + box.width / 2,
          y: box.top - stage.top + 80 * scale,
          center: stage.width / 2,
          // La gamba centrale è larga 26 e piena per 60 sopra il punto fermo
          full: Math.max((stage.width * 1.15) / 26, (stage.height * 1.1) / 60),
        };
      };

      const rest = (isResting) => {
        if (resting === isResting) return;
        resting = isResting;
        colors?.kill();
        if (!isResting) {
          gsap.to(mark.current, { color: projects[0].ground, duration: 0.4, overwrite: true });
          return;
        }
        gsap.to(mark.current, { color: BLUE, duration: 0.6, overwrite: true });
        colors = gsap.timeline({ repeat: -1, delay: 0.6 });
        [...MARK_COLORS, BLUE].forEach((color) =>
          colors.to(mark.current, { color, duration: 1.6, ease: "sine.inOut" }, "+=3.5")
        );
      };

      // La m cresce attorno alla gamba centrale, che intanto va a metà schermo
      const draw = () => {
        const { k } = zoom;
        const eased = k * k * (3 - 2 * k);
        const scale = size.scale * (size.full / size.scale) ** eased;
        const x = gsap.utils.interpolate(size.x, size.center, Math.min(1, eased * 1.6));
        shape.setAttribute("transform", `translate(${x} ${size.y}) scale(${scale}) translate(-87 -80)`);
        gsap.set(content, { autoAlpha: Math.max(0, 1 - k * 3.2), y: -70 * k });
        // A metà zoom testata e m si sovrappongono: la testata torna a schermo pieno
        page.toggle("stage-zoom", k > 0.25 && shownStep.current === -1);
        rest(k < 0.03);
      };

      // Il primo progetto entra solo quando la m ha coperto tutto
      const settle = () => {
        if (pending === -1 || zoom.k > 0.999) setStep(pending);
      };
      // Aspetta che lo scroll si fermi su un progetto: saltando a una sezione
      // lontana non scorrono tutti i colori uno dopo l'altro
      const wait = gsap.delayedCall(0.07, settle).pause();

      const follow = (units, jump) => {
        const k = gsap.utils.clamp(0, 1, units / ZOOM);
        const next = stepAt(units);
        const changed = next !== pending;
        pending = next;
        if (jump) {
          gsap.killTweensOf(zoom);
          zoom.k = target = k;
          draw();
          settle();
          return;
        }
        if (k !== target) {
          target = k;
          gsap.to(zoom, { k, duration: 0.35, ease: "power2.out", overwrite: true, onUpdate: draw, onComplete: settle });
        }
        if (!changed) return;
        if (next === -1) settle();
        else wait.restart(true);
      };

      measure();
      draw();

      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => follow((self.scroll() - self.start) / size.unit),
      });

      // Cambiano le misure: si ridisegna senza animare
      const remeasure = () => {
        measure();
        follow((trigger.scroll() - trigger.start) / size.unit, true);
      };
      ScrollTrigger.addEventListener("refresh", remeasure);

      // Sul palco la testata è trasparente, oltre torna neutra
      page.add("on-stage");
      ScrollTrigger.create({
        trigger: root.current,
        start: "bottom 72px",
        onEnter: () => page.remove("on-stage"),
        onLeaveBack: () => page.add("on-stage"),
      });

      return () => {
        ScrollTrigger.removeEventListener("refresh", remeasure);
        colors?.kill();
        gsap.killTweensOf([zoom, mark.current]);
        page.remove("on-stage", "stage-zoom");
      };
    },
    { scope: root }
  );

  // Colore del palco. Tra la hero e un progetto lo schermo è coperto dalla m:
  // il fondo le subentra di colpo, con lo stesso colore.
  useLayoutEffect(() => {
    const previous = shownStep.current;
    if (step === previous) return;
    shownStep.current = step;

    const { classList, style } = document.documentElement;
    const paint = (project) => {
      if (project) {
        style.setProperty("--stage", project.ground);
        style.setProperty("--stage-ink", project.ink);
      } else {
        style.removeProperty("--stage");
        style.removeProperty("--stage-ink");
      }
    };
    const paintNow = (project) => {
      pin.current.style.transition = "none";
      paint(project);
      pin.current.getBoundingClientRect(); // applica il colore prima di riattivare la transizione
      pin.current.style.transition = "";
    };

    if (step === -1) {
      paintNow(null);
      gsap.set(mark.current, { color: projects[previous].ground, visibility: "visible" });
      gsap.to(mark.current, { color: projects[0].ground, duration: 0.4, overwrite: true });
      classList.add("stage-zoom");
      return;
    }
    if (previous === -1) {
      paintNow(projects[0]);
      gsap.set(mark.current, { visibility: "hidden" });
      classList.remove("stage-zoom");
    }
    paint(projects[step]);
  }, [step]);

  useLayoutEffect(
    () => () => {
      document.documentElement.style.removeProperty("--stage");
      document.documentElement.style.removeProperty("--stage-ink");
    },
    []
  );

  const goTo = (index) => {
    const { top, height } = root.current.getBoundingClientRect();
    const unit = (height - pin.current.offsetHeight) / UNITS;
    window.scrollTo({ top: top + window.scrollY + unitsFor(index) * unit });
  };

  const current = projects[Math.max(0, step)];
  const stateOf = (i) => (i === step ? "is-active" : i < step ? "is-past" : "");

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="stage"
      ref={root}
      style={{ "--track": `${UNITS * UNIT_VH}svh` }}
    >
      <div id="portfolio" className="stage-anchor" style={{ top: `${unitsFor(0) * UNIT_VH}svh` }} />
      <div className="stage-pin" data-step={step} ref={pin}>
        <svg className="stage-mark" ref={mark} aria-hidden="true" focusable="false">
          <g>
            <MarkIntro />
            {/* Le gambe continuano sotto il bordo dello schermo */}
            <path d="M0 92H26V400H0ZM74 92H100V400H74ZM148 92H174V400H148Z" />
          </g>
        </svg>

        <div className="hero">
          <Hero />
        </div>

        <div className="works">
          <h2 className="sr-only">{t.portfolio.title}</h2>
          <div className="works-info">
            {projects.map((project, i) => (
              <article key={project.slug} className={`project ${stateOf(i)}`}>
                <ProjectInfo project={project} />
              </article>
            ))}
          </div>
          {/* Doppione comodo per il mouse: da tastiera c'è il link nel testo */}
          <a
            className="works-logos"
            href={localized(current, lang).href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
          >
            {projects.map((project, i) => (
              <ClientLogo key={project.slug} logo={project.logo} eager={i === 0} className={stateOf(i)} />
            ))}
          </a>
        </div>

        <nav className="works-index" aria-label={t.a11y.chooseProject}>
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              aria-current={i === step ? "true" : undefined}
              onClick={() => goTo(i)}
            >
              <span>{localized(project, lang).title.split(" - ")[0]}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}

// Senza palco fisso: movimenti ridotti e telefoni in orizzontale
function StackedStage() {
  const { t } = useLang();
  return (
    <>
      <section id="home" aria-labelledby="home-title" className="hero hero-stacked">
        <Hero />
      </section>
      <section id="portfolio" aria-labelledby="portfolio-title">
        <h2 id="portfolio-title" className="sr-only">{t.portfolio.title}</h2>
        {projects.map((project, i) => (
          <article
            key={project.slug}
            className="project-block"
            style={{ "--stage": project.ground, "--stage-ink": project.ink }}
          >
            <ClientLogo logo={project.logo} eager={i === 0} />
            <div className="project">
              <ProjectInfo project={project} />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function Stage() {
  return useMedia(PINNED) ? <PinnedStage /> : <StackedStage />;
}

export default Stage;
