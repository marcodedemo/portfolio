import ContactForm from "../components/ContactForm";
import { useLang } from "../context/LanguageContext";

function Contacts() {
  const { t } = useLang();

  return (
    <section id="contacts" className="contacts" aria-labelledby="contacts-title">
      <div className="wrap contacts-grid">
        <h2 id="contacts-title">
          {t.contacts.title} <span>{t.contacts.titleAccent}</span>
        </h2>
        <ContactForm />
      </div>
    </section>
  );
}

export default Contacts;
