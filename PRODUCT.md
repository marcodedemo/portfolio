# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 18, Vite, React Router, CSS nativo, GSAP. Deploy su Vercel. EmailJS per il modulo, Vercel Analytics senza cookie né banner.

## Users

Titolari di studi professionali e PMI del Trevigiano. Arrivano spesso da telefono, durante la giornata di lavoro, e devono capire in pochi secondi se Marco è affidabile e fa al caso loro.

## Purpose

Presentare Marco De Demo, sviluppatore web freelance a Follina (TV), e far partire una richiesta: modulo, WhatsApp o email.

## Positioning

Un unico interlocutore, dal primo incontro alla messa online: si parla sempre con chi scrive il codice.

## Evidence

Quattro lavori verificabili online: Salís Ristorante Enoteca, Sci Club Miane, Allenovesenonpiove, Vito Zamai. Nessuna testimonianza o metrica: non inventarne.

## Constraints

- Restano stabili: ancore (#home, #about, #services, #portfolio, #contacts), eventi Analytics, SEO e JSON-LD, testo della privacy.
- Sito solo in italiano; tutti i testi sono in `src/data/texts.js`.
- La build scrive home, privacy e 404 con i testi già nell'HTML (`scripts/prerender.mjs`). Titoli, dati strutturati e sitemap partono da `src/data/seo.js`: una pagina nuova va aggiunta lì e in `src/router.jsx`.
- Il numero di telefono è pubblicato solo come WhatsApp.
- WCAG AA, uso completo da tastiera, `prefers-reduced-motion` rispettato.

## Brand commitments

- Logo: la m formata da due D girate verso l'alto (De Demo, Marco).
- Voce diretta, in prima persona, senza gergo tecnico.
