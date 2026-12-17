import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { List, X } from "@phosphor-icons/react";
import Logo from "../common/Logo";
import links from "../data/nav";
import { SHOW_SWITCHES } from "../data/features";
import { useLang } from "../context/LanguageContext";

// Sezione a metà schermo. "home" contiene "portfolio": vince l'ultima in ordine di pagina.
function useCurrentSection(pathname) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) =>
          isIntersecting ? visible.add(target.id) : visible.delete(target.id)
        );
        setCurrent(links.findLast(({ id }) => visible.has(id))?.id ?? "");
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return current;
}

function Header() {
  const { lang, toggleLang, t } = useLang();
  const { pathname } = useLocation();
  const current = useCurrentSection(pathname);
  const menu = useRef(null);

  const closeMenu = () => menu.current?.close();

  const navLinks = (onClick) =>
    links.map(({ id, navKey }) => (
      <a key={id} href={`/#${id}`} onClick={onClick} aria-current={current === id ? "true" : undefined}>
        {t.nav[navKey]}
      </a>
    ));

  const langButton = SHOW_SWITCHES && (
    <button type="button" className="lang" onClick={toggleLang} aria-label={t.a11y.switchLanguage}>
      {lang === "it" ? "EN" : "IT"}
    </button>
  );

  return (
    <header className="header">
      <a className="header-home" href="/#home" aria-label={`Marco De Demo, ${t.nav.home}`}>
        <Logo intro />
      </a>

      <nav className="header-nav" aria-label={t.a11y.mainNav}>
        {navLinks()}
        {langButton}
      </nav>

      <button
        type="button"
        className="icon-button header-toggle"
        aria-label={t.a11y.openMenu}
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        <List size={26} aria-hidden="true" />
      </button>

      <dialog className="menu" ref={menu} aria-label={t.a11y.mainNav}>
        <div className="menu-top">
          <Logo />
          <button type="button" className="icon-button" aria-label={t.a11y.closeMenu} onClick={closeMenu}>
            <X size={26} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t.a11y.mainNav}>
          {navLinks(closeMenu)}
          {langButton}
        </nav>
      </dialog>
    </header>
  );
}

export default Header;
