import { useEffect, useState } from "react";
import { useLang } from "../context/LanguageContext";

function CookieConsent({ onConsent }) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored = null;
    try {
      stored = localStorage.getItem("cookie-consent");
    } catch {
      // storage bloccato: chiediamo il consenso a ogni visita
    }
    if (stored) return;
    const id = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(id);
  }, []);

  const choose = (value) => {
    try {
      localStorage.setItem("cookie-consent", value);
    } catch {
      // storage bloccato: la scelta vale solo per questa visita
    }
    onConsent?.(value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <section className="consent" aria-labelledby="consent-title">
      <h2 id="consent-title">{t.cookie.title}</h2>
      <p>
        {t.cookie.body} <a href="/privacy">{t.cookie.privacy}</a>
      </p>
      <div>
        <button type="button" className="button button-small" onClick={() => choose("accepted")}>{t.cookie.accept}</button>
        <button type="button" className="button button-small button-quiet" onClick={() => choose("rejected")}>{t.cookie.reject}</button>
      </div>
    </section>
  );
}

export default CookieConsent;
