import salis from "../assets/projects/salis.webp";
import sciclubmiane from "../assets/projects/sciclubmiane.svg";
import allenove from "../assets/projects/allenove.webp";
import zamai from "../assets/projects/zamai.svg";

// logo: marchio del cliente con sfondo trasparente, preso dai sorgenti del suo sito.
// Zamai non ha un file: zamai.svg ricompone il monogramma della testata del sito.
// ground/ink: sfondo e testo del palco mentre il progetto è in scena.
// Servono colori con contrasto di almeno 4,5:1 tra loro.
const projects = [
  {
    slug: "salis",
    logo: { src: salis, width: 534, height: 748 },
    ground: "#3b2331",
    ink: "#ffffff",
    title: "Salís Ristorante Enoteca",
    shortDescription: "Sito in italiano e inglese per un ristorante di Valdobbiadene: menu, carta dei vini, richieste di prenotazione e gift card acquistabili online, con area riservata per la gestione.",
    shortDescriptionEn: "Italian and English website for a restaurant in Valdobbiadene: menus, wine list, booking requests and gift cards sold online, with a private management area.",
    type: "Full-stack",
    technologies: ["Astro", "GSAP", "Stripe", "Neon Postgres"],
    liveUrl: "https://www.salisristorante.it/",
  },
  {
    slug: "sciclubmiane",
    logo: { src: sciclubmiane, width: 956, height: 956 },
    ground: "#c4203a",
    ink: "#ffffff",
    title: "Sci Club Miane",
    shortDescription: "Sito dello storico sci club di Miane: programma di corsi e gite, news, gallery e iscrizione online per tutta la famiglia, con area riservata per la gestione di soci e contenuti.",
    shortDescriptionEn: "Website for the long-standing ski club of Miane: courses and trips calendar, news, gallery and online membership for the whole family, with a private area to manage members and content.",
    type: "Full-stack",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Neon Postgres"],
    liveUrl: "https://www.sciclubmiane.org/",
  },
  {
    slug: "allenove",
    logo: { src: allenove, width: 1376, height: 977 },
    ground: "#1a5442",
    ink: "#ffffff",
    title: "Allenovesenonpiove",
    shortDescription: "Sito per un gruppo di mountain bike: tour guidati, percorsi e foto della settimana.",
    shortDescriptionEn: "Website for a mountain-bike group: guided tours, routes and photo of the week.",
    type: "Frontend",
    technologies: ["Vue.js", "SCSS", "Bootstrap"],
    repositoryUrl: "https://github.com/paolodedemo/allenovesenonpiove",
    liveUrl: "https://allenovesenonpiove.it/",
  },
  {
    slug: "vitozamai",
    logo: { src: zamai, width: 640, height: 640 },
    ground: "#ddd9d1",
    ink: "#1a1917",
    title: "Vito Zamai - Dottore Commercialista",
    shortDescription: "Presenza online per uno studio commercialista: design istituzionale, contenuti chiari e struttura orientata alla fiducia del cliente.",
    shortDescriptionEn: "Online presence for an accounting firm: institutional design, clear content and a structure built to inspire client trust.",
    type: "Frontend",
    technologies: ["React.js", "Tailwind", "CSS"],
    liveUrl: "https://zamai.it",
  },
];

export default projects;
