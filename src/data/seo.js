import t from "./texts";
import { EMAIL, GITHUB, LINKEDIN } from "./contact";

export const SITE = "https://www.marcodedemo.it";

// Pagine create dalla build. Senza title restano titolo e descrizione di index.html.
// La 404 non va nell'indice di Google e non ha un indirizzo suo.
export const pages = [
  { path: "/", file: "index.html" },
  {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy Policy | Marco De Demo",
    description: "Quali dati raccoglie il sito di Marco De Demo, per cosa li usa, per quanto tempo li conserva e come esercitare i tuoi diritti.",
  },
  {
    path: "/404",
    file: "404.html",
    title: `${t.notFound.title} | Marco De Demo`,
    description: t.notFound.description,
    noindex: true,
  },
];

const address = {
  "@type": "PostalAddress",
  addressLocality: "Follina",
  addressRegion: "TV",
  addressCountry: "IT",
};
const profiles = [LINKEDIN, GITHUB];
const person = { "@id": `${SITE}/#marco` };

// Dati strutturati per Google: i servizi sono gli stessi della pagina
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#sito`,
      name: "Marco De Demo",
      url: `${SITE}/`,
      inLanguage: "it",
      publisher: person,
    },
    {
      "@type": "Person",
      ...person,
      name: "Marco De Demo",
      url: `${SITE}/`,
      email: EMAIL,
      jobTitle: "Sviluppatore web freelance",
      address,
      sameAs: profiles,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#attivita`,
      name: "Marco De Demo, sviluppatore web",
      description: "Siti vetrina, landing page, gestionali e assistenti AI per studi professionali e PMI in provincia di Treviso.",
      url: `${SITE}/`,
      image: `${SITE}/og-image.png`,
      email: EMAIL,
      priceRange: "€€",
      founder: person,
      address,
      areaServed: [
        ...["Follina", "Vittorio Veneto", "Conegliano", "Treviso"].map((name) => ({ "@type": "City", name })),
        ...["Provincia di Treviso", "Veneto"].map((name) => ({ "@type": "AdministrativeArea", name })),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: t.services.title,
        itemListElement: t.services.items.map(({ title, description }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: title, description },
        })),
      },
      sameAs: profiles,
    },
  ],
};
