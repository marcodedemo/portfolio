import allenove from "../assets/projects/allenove.webp";
import zamai from "../assets/projects/zamai.webp";
import sciclubmiane from "../assets/projects/sciclubmiane.webp";
import salis from "../assets/projects/salis.webp";
import assistenteAi from "../assets/projects/assistente-ai-logo.webp";
import assistenteAiDark from "../assets/projects/assistente-ai-logo-dark.webp";

const projects = [
  {
    slug: "assistente-ai",
    image: assistenteAi,
    imageDark: assistenteAiDark, // mostrata quando il sito è in tema scuro
    title: "Assistente AI per siti web",
    titleEn: "AI assistant for websites",
    shortDescription: "Assistente virtuale che risponde ai visitatori a qualsiasi ora sui servizi offerti e raccoglie le richieste di contatto. Provalo come chat a schermo intero o come widget su un sito.",
    shortDescriptionEn: "Virtual assistant that answers visitors' questions about the services offered at any hour and collects contact requests. Try it as a full-screen chat or as a widget on a website.",
    type: "Full-stack",
    technologies: ["Next.js", "Vercel AI SDK", "Claude", "Resend"],
    liveUrl: "https://assistente-demo.netlify.app/",
    isDemo: true, // link "Prova la demo", che apre la demo con lo stesso tema (chiaro/scuro) del sito
  },
  {
    slug: "sciclubmiane",
    image: sciclubmiane,
    title: "Sci Club Miane",
    shortDescription: "Sito dello storico sci club di Miane: programma di corsi e gite, news, gallery e iscrizione online per tutta la famiglia, con area riservata per la gestione di soci e contenuti.",
    shortDescriptionEn: "Website for the long-standing ski club of Miane: courses and trips calendar, news, gallery and online membership for the whole family, with a private area to manage members and content.",
    type: "Full-stack",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Neon Postgres"],
    liveUrl: "https://www.sciclubmiane.org/",
  },
  {
    slug: "salis",
    image: salis,
    title: "Salís Ristorante Enoteca",
    shortDescription: "Sito in italiano e inglese per un ristorante di Valdobbiadene: menu, carta dei vini, richieste di prenotazione e gift card acquistabili online, con area riservata per la gestione.",
    shortDescriptionEn: "Italian and English website for a restaurant in Valdobbiadene: menus, wine list, booking requests and gift cards sold online, with a private management area.",
    type: "Full-stack",
    technologies: ["Astro", "GSAP", "Stripe", "Neon Postgres"],
    liveUrl: "https://www.salisristorante.it/",
  },
  {
    slug: "allenove",
    image: allenove,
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
    image: zamai,
    title: "Vito Zamai - Dottore Commercialista",
    shortDescription: "Presenza online per uno studio commercialista: design istituzionale, contenuti chiari e struttura orientata alla fiducia del cliente.",
    shortDescriptionEn: "Online presence for an accounting firm: institutional design, clear content and a structure built to inspire client trust.",
    type: "Frontend",
    technologies: ["React.js", "Tailwind", "CSS"],
    liveUrl: "https://zamai.it",
  },
];

export default projects;
