import { ArrowLeft } from "@phosphor-icons/react";
import t from "../data/texts";

function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="wrap not-found">
      <p className="not-found-code" aria-hidden="true">404</p>
      <h1>{t.notFound.title}</h1>
      <p className="lead">{t.notFound.description}</p>
      <a className="button" href="/">
        <ArrowLeft size={20} weight="bold" aria-hidden="true" />
        {t.notFound.back}
      </a>
    </main>
  );
}

export default NotFound;
