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
      <p>Ultimo aggiornamento: novembre 2026</p>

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

      <Section title="3. Assistente AI (demo)">
        <p>
          Dal portfolio puoi aprire la demo di un <strong>assistente virtuale basato
          sull&apos;intelligenza artificiale</strong>, pubblicata su assistente-demo.netlify.app.
          Le risposte sono generate automaticamente e possono contenere errori.
        </p>
        <p>
          I messaggi che scrivi in chat vengono inviati ad <strong>Anthropic</strong>, che fornisce
          il modello di intelligenza artificiale (Claude) e genera le risposte. Non salvo le
          conversazioni: nei log del server registro solo la quantità di testo elaborato (token),
          per stimare i costi, senza il contenuto dei messaggi. Anthropic tratta i messaggi secondo
          i propri termini commerciali e non li usa per addestrare i suoi modelli. Ti chiedo di non
          scrivere in chat dati personali o sensibili. La base giuridica è l&apos;esecuzione di
          misure precontrattuali su tua richiesta, cioè rispondere alle tue domande sui miei servizi
          (art. 6, par. 1, lett. b GDPR).
        </p>
        <p>
          Se usi il pulsante <strong>«Lascia un contatto»</strong> raccolgo{" "}
          <strong>nome, recapito (email o telefono) e messaggio</strong>, insieme alla{" "}
          <strong>conversazione avuta in chat</strong>, così posso risponderti sapendo cosa hai già
          chiesto. I dati vengono recapitati alla mia casella email tramite il servizio{" "}
          <strong>Resend</strong>. Base giuridica e tempi di conservazione sono gli stessi del modulo
          di contatto (sezione 2).
        </p>
      </Section>

      <Section title="4. Statistiche di visita">
        <p>
          Solo se accetti dal banner, il sito usa <strong>Vercel Web Analytics</strong> e{" "}
          <strong>Vercel Speed Insights</strong> per statistiche aggregate e anonime. Questi
          strumenti non usano cookie. I dati raccolti sono:
        </p>
        <ul>
          <li>pagina visitata e sito di provenienza</li>
          <li>paese e area geografica approssimativa</li>
          <li>tipo di dispositivo, sistema operativo e browser</li>
          <li>tempi di caricamento della pagina</li>
        </ul>
        <p>
          Il visitatore è riconosciuto solo tramite un codice ricavato dalla richiesta, che viene
          scartato entro 24 ore. Non è possibile risalire alla tua identità. La base giuridica è
          il consenso (art. 6, par. 1, lett. a GDPR), revocabile in qualsiasi momento.
        </p>
      </Section>

      <Section title="5. Hosting e dati tecnici">
        <p>
          Il sito è ospitato da <strong>Vercel Inc.</strong>, la demo dell&apos;assistente AI da{" "}
          <strong>Netlify, Inc.</strong> Per erogare le pagine e proteggerle da abusi, i server
          trattano dati tecnici come l&apos;indirizzo IP. La base giuridica
          è il legittimo interesse al funzionamento e alla sicurezza del sito (art. 6, par. 1,
          lett. f GDPR).
        </p>
      </Section>

      <Section title="6. Destinatari e trasferimenti">
        <p>
          I dati sono trattati dai fornitori citati sopra: Vercel (hosting e statistiche), Netlify
          (hosting della demo), Anthropic (risposte dell&apos;assistente AI), Resend (invio delle
          richieste lasciate nella demo), EmailJS (invio dei messaggi del modulo), WhatsApp del
          gruppo Meta (se mi contatti su WhatsApp) e Google (casella email del titolare). Alcuni di questi fornitori
          possono trasferire dati fuori dall&apos;Unione Europea, sulla base delle garanzie previste
          dal GDPR, come le clausole contrattuali standard o il Data Privacy Framework UE-USA. I
          dati non vengono venduti né usati per profilazione o pubblicità.
        </p>
      </Section>

      <Section title="7. Cookie e memoria del browser">
        <p>
          Il sito non usa cookie di profilazione o di marketing. Salva nel browser, tramite
          localStorage, solo le tue preferenze di tema, di lingua e la scelta fatta sul banner. La
          demo dell&apos;assistente AI non usa cookie e non salva dati nel browser.
        </p>
      </Section>

      <Section title="8. I tuoi diritti">
        <p>
          Puoi chiedere in qualsiasi momento di:
        </p>
        <ul>
          <li>accedere ai tuoi dati, rettificarli o cancellarli</li>
          <li>limitare il trattamento od opporti</li>
          <li>ricevere i dati in un formato portabile</li>
          <li>revocare il consenso alle statistiche</li>
          <li>proporre reclamo al Garante per la protezione dei dati personali</li>
        </ul>
        <p>
          Per esercitare questi diritti scrivi a {mail}. Per cambiare la scelta sulle statistiche
          usa il link &quot;Gestisci cookie&quot; nel footer.
        </p>
      </Section>

      <p>
        <a href="/">Torna al sito</a>
      </p>
    </main>
  );
}

export default Privacy;
