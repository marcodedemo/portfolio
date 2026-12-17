import { useRef, useState } from "react";
import ServiceFigure from "../common/ServiceFigure";
import { ScrollTrigger, useGSAP, MOTION_OK } from "../common/gsap";
import { useMedia } from "../common/useMedia";
import { useLang } from "../context/LanguageContext";

// Soglia da tenere uguale a quella dei Servizi in style.css
const WIDE = "(min-width: 900px), (min-width: 640px) and (orientation: landscape)";
// Sotto questa altezza testo e figura non stanno insieme in una schermata
const PINNED = `(min-height: 540px) and (orientation: portrait) and ${MOTION_OK}`;

function Head() {
  const { t } = useLang();
  return (
    <div className="services-head">
      <h2 id="services-title">{t.services.title}</h2>
      <p>{t.services.subtitle}</p>
    </div>
  );
}

function ServiceText({ item }) {
  return (
    <>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <ul>
        {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
    </>
  );
}

function More() {
  const { t } = useLang();
  return (
    <p className="services-more">
      <strong>{t.services.ctaTitle}</strong> {t.services.ctaDesc}{" "}
      <a className="link" href="#contacts">{t.services.ctaBtn}</a>
    </p>
  );
}

// Schermi larghi: la figura resta ferma, i servizi scorrono accanto
function SideBySide() {
  const { t } = useLang();
  const list = useRef(null);
  const [step, setStep] = useState(-1);

  // Attivo è l'ultimo blocco che ha superato la metà dello schermo
  useGSAP(() => {
    const pick = () => {
      const line = window.innerHeight * 0.5;
      setStep([...list.current.children].filter((block) => block.getBoundingClientRect().top < line).length - 1);
    };
    ScrollTrigger.create({
      trigger: list.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: pick,
      onRefresh: pick,
    });
  });

  return (
    <div className="services-beside">
      <div className="services-side">
        <Head />
        <div className="services-figure"><ServiceFigure step={step} /></div>
      </div>
      <div className="services-list" ref={list}>
        {t.services.items.map((item, i) => (
          <article key={item.title} className={i === step ? "is-active" : undefined}>
            <ServiceText item={item} />
          </article>
        ))}
        <More />
      </div>
    </div>
  );
}

// Telefono: una schermata ferma, scorrendo cambiano insieme testo e figura
function PinnedServices() {
  const { t } = useLang();
  const { items } = t.services;
  const track = useRef(null);
  const pin = useRef(null);
  const [step, setStep] = useState(-1); // -1: la figura è ancora la m

  useGSAP(() => {
    const pick = () => {
      const passed = parseFloat(getComputedStyle(pin.current).top) - track.current.getBoundingClientRect().top;
      const unit = (track.current.offsetHeight - pin.current.offsetHeight) / items.length;
      const entered = passed > -window.innerHeight * 0.45;
      setStep(entered ? Math.max(0, Math.min(items.length - 1, Math.floor(passed / unit))) : -1);
    };
    ScrollTrigger.create({
      trigger: track.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: pick,
      onRefresh: pick,
    });
  });

  const shown = Math.max(0, step);
  return (
    <>
      <Head />
      <div className="services-track" ref={track} style={{ "--count": items.length }}>
        <div className="services-pin" ref={pin}>
          <div className="services-swap">
            {items.map((item, i) => (
              <article key={item.title} className={i === shown ? "is-active" : i < shown ? "is-past" : undefined}>
                <ServiceText item={item} />
              </article>
            ))}
          </div>
          <div className="services-figure"><ServiceFigure step={step} /></div>
        </div>
      </div>
      <More />
    </>
  );
}

// Schermi bassi e movimenti ridotti: niente di fisso, ogni servizio ha la sua figura
function StackedServices() {
  const { t } = useLang();
  return (
    <>
      <Head />
      <div className="services-stack">
        {t.services.items.map((item, i) => (
          <article key={item.title}>
            <div className="services-figure"><ServiceFigure step={i} /></div>
            <ServiceText item={item} />
          </article>
        ))}
      </div>
      <More />
    </>
  );
}

function Services() {
  const wide = useMedia(WIDE);
  const pinned = useMedia(PINNED);
  return (
    <section id="services" className="services wrap" aria-labelledby="services-title">
      {wide ? <SideBySide /> : pinned ? <PinnedServices /> : <StackedServices />}
    </section>
  );
}

export default Services;
