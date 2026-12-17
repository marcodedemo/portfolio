# Redesign "La m diventa il portfolio"

Scelte approvate il 16 dicembre 2026. Branch: `test`. Sostituisce la versione con le graffe del 15 dicembre.

## Logo

Due D, per De Demo, girate verso l'alto: insieme formano la m di Marco. Tracciati in `src/common/logoPaths.js`, componente in `src/common/Logo.jsx`. Lo stesso segno è in testata, menu, favicon, icona Apple e anteprima social.

## Idea

Nella hero una grande m sta in piedi sul bordo inferiore e passa piano dal blu ai colori dei clienti. Con lo scroll cresce fino a riempire lo schermo e diventa lo sfondo del primo lavoro. Da lì lo scroll cambia progetto, colore e logo del cliente.

## Aspetto

- Tema unico chiaro: fondo `#e6e9ee`, inchiostro `#14171c`, blu `#1f4fd8`. Versione scura provata e scartata il 17/12/2026.
- Durante i lavori lo sfondo prende il colore del cliente (definito in `src/data/projects.js`).
- Mona Sans variabile: larga nei titoli, normale nei testi. Raggio unico di 8px.

## Pagina

1. Hero e Portfolio condividono un palco fisso: `src/sections/Stage.jsx`.
2. Servizi: i pezzi della m, fermi a lato, si ricompongono in una figura per ogni voce: due vetrine, un bersaglio, un interruttore, due frecce. Accanto all'invito a scrivere torna la m. Figure in `src/common/ServiceFigure.jsx`, nello stesso ordine dei servizi in `texts.js`. Su telefono una schermata resta ferma, testo sopra e figura sotto entro gli stessi margini, e scorrendo cambiano insieme.
3. Come lavoro: una linea blu sola attraversa le quattro fasi, in archi come quelli della m su schermi larghi e a serpentina da 1100px in giù. Avanza con lo scroll e accende il titolo della fase raggiunta; con movimenti ridotti è già completa. Tracciato calcolato in `src/sections/HowIWork.jsx` sulle misure date dal CSS.
4. Chi sono: testo a sinistra e ritratto scontornato dentro un arco blu come quelli della m, con la testa che esce dal bordo. L'arco poggia sul bordo dei Contatti. Con lo scroll sale prima l'arco, poi la persona; con movimenti ridotti sono già al loro posto. Su telefono il ritratto sta sotto il testo. Componente: `src/sections/HomeAbout.jsx`.
5. Contatti: fondo quasi bianco (`#f7f8fa`), titolo e tre campi a linea. L'animazione cambia con lo schermo. Su schermi larghi il pulsante resta fermo, titolo e form stanno a sinistra e a destra c'è la m grande, grigia, in piedi sul footer: nome, email e messaggio ne riempiono ciascuno una gamba di blu, e all'invio la m cresce fino a coprire la sezione. Su telefono la m non c'è e il pulsante è un foglio di carta: ogni campo completo ne piega un po' l'angolo, e all'invio si piega in un aeroplanino e vola via, e il blu del footer sale a coprire la sezione. In entrambi i casi segue il ringraziamento, e "Invia un altro messaggio" fa scendere il blu e riapre il form vuoto. Se l'invio fallisce il testo non si perde. Con movimenti ridotti si passa subito al ringraziamento. In sviluppo l'invio è simulato e non parte nessuna email. Componenti: `src/components/ContactForm.jsx`, `src/components/SendButton.jsx`, `src/common/ContactMark.jsx`; aeroplanino in `src/common/paperPlane.js` e `src/common/takeOff.js`.
6. Footer: blu pieno, lo stesso che riempie la m dei Contatti, così su schermi larghi, a form completo, la lettera e il fondo sono un pezzo solo. A sinistra la frase, a destra i contatti, uno per riga, con linee sottili larghe quanto la m; sotto, copyright e privacy. Su telefono tutto in colonna. Niente menu: è già nella testata, sempre visibile. Componente: `src/components/Footer.jsx`.

## Movimento

- Palco fisso su computer, tablet e telefono, da 540px di altezza (480px in orizzontale). Lo scroll guida la crescita della m; il cambio di progetto ha tempi propri e non resta mai a metà.
- Su finestre più basse, telefoni in orizzontale o con movimenti ridotti: m ferma e progetti in sequenza. Negli stessi casi su telefono ogni servizio ha la sua figura e scorre normalmente; con movimenti ridotti le figure cambiano senza animazione.
- Al ricaricamento la pagina torna dov'era: la posizione è ripristinata in `src/pages/Homepage.jsx`.

## Invariati

Testi, ancore, eventi Analytics, SEO, EmailJS. La versione inglese, che era nascosta, è stata tolta: il sito è solo in italiano.
