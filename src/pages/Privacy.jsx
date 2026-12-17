import { useEffect } from "react";
import { EMAIL } from "../data/contact";

function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Privacy() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

  return (
    <main id="main" tabIndex={-1} className="wrap prose">
      <h1>Privacy Policy</h1>
      <p>Ultimo aggiornamento: dicembre 2026</p>

      <Section title="1. Titolare del trattamento">
        <p>
          Marco De Demo, Follina (TV), Italia.
          <br />
          Email: {mail}
        </p>
      </Section>

      <Section title="2. Modulo di contatto e WhatsApp">
        <p>
          Se mi scrivi tramite il modulo di contatto raccolgo <strong>nome, email e messaggio</strong>.
          Li uso solo per rispondere alla tua richiesta e, se lavoreremo insieme, per gestire il
          rapporto professionale.
        </p>
        <p>
          Il messaggio viene recapitato alla mia casella email tramite il servizio{" "}
          <strong>EmailJS</strong>. La base giuridica è l&apos;esecuzione di misure precontrattuali
          su tua richiesta (art. 6, par. 1, lett. b GDPR). Conservo i dati per il tempo necessario
          a gestire la richiesta e gli eventuali obblighi di legge successivi.
        </p>
        <p>
          Se mi scrivi su <strong>WhatsApp</strong>, il tuo numero e i messaggi sono trattati anche
          da WhatsApp (gruppo Meta) secondo la sua informativa. Li uso solo per rispondere alla tua
          richiesta, con la stessa base giuridica e gli stessi tempi di conservazione del modulo.
        </p>
      </Section>

      <Section title="3. Statistiche di visita">
        <p>
          Il sito usa <strong>Vercel Web Analytics</strong> e{" "}
          <strong>Vercel Speed Insights</strong> per statistiche aggregate e anonime. Questi
          strumenti non usano cookie. I dati raccolti sono:
        </p>
        <ul>
          <li>pagina visitata e sito di provenienza</li>
          <li>paese e area geografica approssimativa</li>
          <li>tipo di dispositivo, sistema operativo e browser</li>
          <li>tempi di caricamento della pagina</li>
          <li>clic su WhatsApp e invio del modulo, senza il contenuto del messaggio</li>
        </ul>
        <p>
          Il visitatore è riconosciuto solo tramite un codice ricavato dalla richiesta, che viene
          scartato entro 24 ore. Non è possibile risalire alla tua identità. Le statistiche
          riguardano solo questo sito e non servono a profilarti né a mostrarti pubblicità: per
          questo sono equiparate agli strumenti tecnici e non richiedono il consenso. Se in
          passato le avevi rifiutate dal banner, la tua scelta resta valida.
        </p>
      </Section>

      <Section title="4. Hosting e dati tecnici">
        <p>
          Il sito è ospitato da <strong>Vercel Inc.</strong> Per erogare le pagine e proteggere il
          sito da abusi, il server tratta dati tecnici come l&apos;indirizzo IP. La base giuridica
          è il legittimo interesse al funzionamento e alla sicurezza del sito (art. 6, par. 1,
          lett. f GDPR).
        </p>
      </Section>

      <Section title="5. Destinatari e trasferimenti">
        <p>
          I dati sono trattati dai fornitori citati sopra: Vercel (hosting e statistiche), EmailJS
          (invio dei messaggi del modulo), WhatsApp del gruppo Meta (se mi contatti su WhatsApp) e
          Google (casella email del titolare). Alcuni di questi fornitori possono trasferire dati
          fuori dall&apos;Unione Europea, sulla base delle garanzie previste dal GDPR, come le
          clausole contrattuali standard o il Data Privacy Framework UE-USA. I dati non vengono
          venduti né usati per profilazione o pubblicità.
        </p>
      </Section>

      <Section title="6. Cookie e memoria del browser">
        <p>
          Il sito non usa cookie di profilazione o di marketing. Salva nel tuo
          browser solo il punto della pagina in cui eri arrivato, fino alla chiusura della scheda.
        </p>
      </Section>

      <Section title="7. I tuoi diritti">
        <p>
          Puoi chiedere in qualsiasi momento di:
        </p>
        <ul>
          <li>accedere ai tuoi dati, rettificarli o cancellarli</li>
          <li>limitare il trattamento od opporti</li>
          <li>ricevere i dati in un formato portabile</li>
          <li>proporre reclamo al Garante per la protezione dei dati personali</li>
        </ul>
        <p>
          Per esercitare questi diritti scrivi a {mail}.
        </p>
      </Section>

      <p>
        <a href="/">Torna al sito</a>
      </p>
    </main>
  );
}

export default Privacy;
