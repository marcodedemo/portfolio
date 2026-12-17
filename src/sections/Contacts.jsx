import ContactForm from "../components/ContactForm";
import t from "../data/texts";

function Contacts() {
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
