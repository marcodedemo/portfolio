import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Router from "./router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import { useLang } from "./context/LanguageContext";

function savedConsent() {
  try {
    return localStorage.getItem("cookie-consent");
  } catch {
    return null;
  }
}

function App() {
  const { t } = useLang();
  const [consent, setConsent] = useState(savedConsent);

  return (
    <>
      {consent === "accepted" && <Analytics />}
      {consent === "accepted" && <SpeedInsights />}
      <a className="skip-link" href="#main">{t.a11y.skip}</a>
      <Header />
      <Router />
      <Footer />
      <CookieConsent onConsent={setConsent} />
    </>
  );
}

export default App;
