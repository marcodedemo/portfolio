import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Router from "./router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import t from "./data/texts";

// Chi aveva rifiutato le statistiche dal vecchio banner resta escluso
function optedOut() {
  try {
    return localStorage.getItem("cookie-consent") === "rejected";
  } catch {
    return false;
  }
}
const STATS = !optedOut();

function App() {
  return (
    <>
      {STATS && <Analytics />}
      {STATS && <SpeedInsights />}
      <a className="skip-link" href="#main">{t.a11y.skip}</a>
      <Header />
      <Router />
      <Footer />
    </>
  );
}

export default App;
