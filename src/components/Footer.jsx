import { useEffect, useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLang } from "../context/LanguageContext";
import { EMAIL, GITHUB, LINKEDIN, whatsappUrl, trackWhatsApp } from "../data/contact";

function resetConsent() {
  try {
    localStorage.removeItem("cookie-consent");
  } catch {
    // storage bloccato: il banner ricompare comunque al prossimo caricamento
  }
  window.location.reload();
}

function Footer() {
  const { t } = useLang();
  const root = useRef(null);
  const external = { target: "_blank", rel: "noopener noreferrer" };
  const contacts = [
    { label: "WhatsApp", href: whatsappUrl(t.whatsappText), ...external, onClick: () => trackWhatsApp("footer") },
    { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    { label: "LinkedIn", href: LINKEDIN, ...external },
    { label: "GitHub", href: GITHUB, ...external },
  ];

  // Oltre il fondo il rimbalzo dello scroll mostra lo sfondo di <html>: quando
  // il footer è in vista è blu come lui, altrove resta quello della pagina.
  // I 160px servono alla 404, dove in cima il footer tocca già il bordo.
  useEffect(() => {
    const { style } = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      style.background = entry.isIntersecting ? "var(--blue)" : "var(--ground)";
    }, { rootMargin: "0px 0px -160px 0px" });
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      style.background = "var(--ground)";
    };
  }, []);

  return (
    <footer className="footer" ref={root}>
      <div className="wrap footer-grid">
        <p className="footer-tagline">{t.footer.tagline}</p>
        <ul className="footer-contacts" aria-label={t.footer.contactLabel}>
          {contacts.map(({ label, value, ...link }) => (
            <li key={label}>
              <a {...link}>
                <span>{label}</span>
                {value && <span className="footer-value">{value}</span>}
                <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="footer-copy">© {new Date().getFullYear()} Marco De Demo. {t.footer.copyright}</p>
        <div className="footer-legal">
          <a href="/privacy">{t.footer.privacy}</a>
          <button type="button" onClick={resetConsent}>{t.footer.manageCookies}</button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
