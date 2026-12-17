/* eslint-disable react-refresh/only-export-components */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export { SITE, pages, structuredData } from "./data/seo";

// Usato solo dalla build (scripts/prerender.mjs)
export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );
