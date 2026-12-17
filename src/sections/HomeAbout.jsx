import { useRef } from "react";
import photo from "../assets/marco-de-demo.webp";
import { gsap, useGSAP, MOTION_OK } from "../common/gsap";
import { useLang } from "../context/LanguageContext";

function HomeAbout() {
  const { t } = useLang();
  const arch = useRef(null);

  // Sale prima l'arco, poi la persona
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            defaults: { yPercent: 100, ease: "power2.out" },
            scrollTrigger: { trigger: arch.current, start: "top 92%", end: "top 25%", scrub: 0.5 },
          })
          .from("span", { duration: 0.8 }, 0)
          .from("img", { duration: 0.75 }, 0.25);
      });
    },
    { scope: arch }
  );

  return (
    <section id="about" className="about wrap" aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title">{t.about.title}</h2>
        <p>
          {t.about.intro} <strong>{t.about.body1}</strong> {t.about.body2}
        </p>
        <p>{t.about.body3}</p>
        <p>
          <strong>{t.about.body4}</strong> {t.about.body5}
        </p>
      </div>
      <div className="about-arch" ref={arch}>
        <span aria-hidden="true" />
        {/* Niente loading="lazy": ritagliata fuori vista, partirebbe solo ad animazione iniziata */}
        <img src={photo} width={1086} height={1432} alt={t.about.photoAlt} decoding="async" />
      </div>
    </section>
  );
}

export default HomeAbout;
