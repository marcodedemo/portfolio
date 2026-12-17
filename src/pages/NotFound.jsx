import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "@phosphor-icons/react";
import { useLang } from "../context/LanguageContext";

function NotFound() {
  const { t } = useLang();

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, []);

  return (
    <main id="main" tabIndex={-1} className="wrap not-found">
      <p className="not-found-code" aria-hidden="true">404</p>
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.description}</p>
      <Link className="button" to="/">
        <ArrowLeft size={20} weight="bold" aria-hidden="true" />
        {t.notFound.back}
      </Link>
    </main>
  );
}

export default NotFound;
