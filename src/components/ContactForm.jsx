import { useEffect, useRef, useState } from "react";
import { WarningCircle } from "@phosphor-icons/react";
import emailjs from "@emailjs/browser";
import { track } from "@vercel/analytics";
import SendButton from "./SendButton";
import ContactMark from "../common/ContactMark";
import { gsap, useGSAP, MOTION_OK } from "../common/gsap";
import { takeOff } from "../common/takeOff";
import { useMedia } from "../common/useMedia";
import { useLang } from "../context/LanguageContext";
import { EMAIL, LINKEDIN, whatsappUrl, trackWhatsApp } from "../data/contact";

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// In sviluppo (npm run dev) l'invio è simulato: non parte nessuna email
const sendMessage = (form) =>
  import.meta.env.DEV
    ? Promise.resolve()
    : emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });

const initialValues = { name: "", email: "", message: "" };
const initialErrors = { name: "", email: "", message: "" };
const initialTouched = { name: false, email: false, message: false };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MIN = 20;
// Come in style.css: qui c'è la m, e all'invio è lei a coprire la sezione
const WIDE = "(min-width: 900px), (min-width: 640px) and (orientation: landscape)";
const SENDING_MIN = 600; // ms: anche se l'invio è immediato, si fa in tempo a leggere "Invio in corso"

function validate(values, errs) {
  const errors = { ...initialErrors };
  if (!values.name.trim()) errors.name = errs.nameRequired;
  if (!values.email.trim()) {
    errors.email = errs.emailRequired;
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = errs.emailInvalid;
  }
  if (!values.message.trim()) errors.message = errs.messageRequired;
  else if (values.message.trim().length < MESSAGE_MIN) errors.message = errs.messageTooShort;
  return errors;
}

// Quanto è a posto ogni campo mentre si scrive, da 0 a 1: 1 solo se è valido.
// Il nome conta da tre lettere, o appena lo si lascia.
function fillLevels({ name, email, message }, touched) {
  const letters = name.trim().length;
  const nameLevel = letters > 2 || (letters > 0 && touched.name) ? 1 : letters * 0.35;
  const emailLevel = EMAIL_PATTERN.test(email)
    ? 1
    : email.includes("@") ? 0.6 : Math.min(0.4, email.trim().length * 0.07);
  return [nameLevel, emailLevel, Math.min(1, message.trim().length / MESSAGE_MIN)];
}

function ContactForm() {
  const { t } = useLang();
  const wide = useMedia(WIDE);
  const formRef = useRef(null);
  const coverRef = useRef(null);
  const doneRef = useRef(null);

  const [values, setValues]   = useState(initialValues);
  const [errors, setErrors]   = useState(initialErrors);
  const [status, setStatus]   = useState("idle"); // idle | sending | leaving | success | closing | error
  const [touched, setTouched] = useState(initialTouched);

  useEffect(() => {
    if (status !== "success") return;
    doneRef.current.focus({ preventScroll: true });
    doneRef.current.scrollIntoView({ block: "center" });
  }, [status]);

  useGSAP(
    () => {
      if (status !== "leaving" && status !== "closing") return;
      if (status === "leaving" && wide) return; // ci pensa ContactMark
      const next = status === "leaving" ? "success" : "idle";
      if (!window.matchMedia(MOTION_OK).matches) {
        setStatus(next);
        return;
      }
      const cover = coverRef.current;
      const timeline = status === "leaving"
        ? takeOff(formRef.current.querySelector(".send"), cover)
        // Si ricomincia: il blu torna giù e scopre il form vuoto
        : gsap.timeline()
            .to(cover.children, { opacity: 0, duration: 0.18 })
            .fromTo(cover, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.65, ease: "power3.inOut" }, 0.08);
      timeline.eventCallback("onComplete", () => setStatus(next));
    },
    { dependencies: [status, wide], revertOnUpdate: true }
  );

  // Finito di ricominciare, si riparte dal primo campo
  const restarting = useRef(false);
  useEffect(() => {
    if (status === "closing") restarting.current = true;
    if (status !== "idle" || !restarting.current) return;
    restarting.current = false;
    formRef.current.name.focus();
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...values, [name]: value }, t.form.errors);
      setErrors((err) => ({ ...err, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(values, t.form.errors);
    setErrors((err) => ({ ...err, [name]: newErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    const validationErrors = validate(values, t.form.errors);
    setErrors(validationErrors);
    const firstInvalid = Object.keys(validationErrors).find((name) => validationErrors[name]);
    if (firstInvalid) {
      formRef.current[firstInvalid].focus();
      return;
    }

    // Honeypot: un utente vero non vede il campo "website", un bot lo compila.
    // Al bot mostriamo il successo senza inviare nulla.
    if (formRef.current.website.value) {
      setStatus("leaving");
      return;
    }

    setStatus("sending");
    const [sending] = await Promise.allSettled([
      sendMessage(formRef.current),
      new Promise((resolve) => setTimeout(resolve, SENDING_MIN)),
    ]);
    if (sending.status === "rejected") {
      setStatus("error");
      return;
    }
    track("contact_form_submit");
    setStatus("leaving");
  };

  const handleReset = () => {
    setValues(initialValues);
    setTouched(initialTouched);
    setStatus("closing");
  };

  const field = (name) => {
    const error = touched[name] && errors[name];
    return {
      control: {
        id: `contact-${name}`,
        name,
        value: values[name],
        onChange: handleChange,
        onBlur: handleBlur,
        required: true,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `contact-${name}-error` : undefined,
      },
      label: <label htmlFor={`contact-${name}`}>{t.form[name]}</label>,
      error: error && <p className="field-error" id={`contact-${name}-error`}>{error}</p>,
    };
  };
  const name = field("name");
  const email = field("email");
  const message = field("message");

  const levels = fillLevels(values, touched);
  const leaving = status === "leaving";
  const flying = leaving && !wide;
  const sent = leaving || status === "success" || status === "closing";
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <>
      <form className="form" ref={formRef} onSubmit={handleSubmit} noValidate aria-labelledby="contacts-title" inert={sent ? "" : undefined}>
        <div className="form-trap" aria-hidden="true">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="field">
          {name.label}
          <input type="text" autoComplete="name" {...name.control} />
          {name.error}
        </div>
        <div className="field">
          {email.label}
          <input type="email" autoComplete="email" inputMode="email" spellCheck={false} {...email.control} />
          {email.error}
        </div>
        <div className="field">
          {message.label}
          <textarea rows={2} placeholder={t.form.messagePlaceholder} {...message.control} />
          {message.error}
        </div>

        <div role="alert">
          {status === "error" && (
            <p className="form-alert">
              <WarningCircle size={22} weight="fill" aria-hidden="true" />
              {t.form.errorMsg}
            </p>
          )}
        </div>

        <div className="form-actions">
          <SendButton
            done={levels.filter((level) => level === 1).length}
            busy={status === "sending" || leaving}
            flying={flying}
            label={t.form.submit}
            busyLabel={t.form.sending}
          />
          <ul className="form-links">
            <li><a href={whatsappUrl(t.whatsappText)} {...external} onClick={() => trackWhatsApp("contacts")}>WhatsApp</a></li>
            <li><a href={`mailto:${EMAIL}`}>{t.form.email}</a></li>
            <li><a href={LINKEDIN} {...external}>LinkedIn</a></li>
          </ul>
        </div>

        <p className="form-note">
          {t.form.replyNote} {t.form.privacyNote} <a href="/privacy">Privacy Policy</a>.
        </p>
      </form>

      {wide && <ContactMark levels={levels} leaving={leaving} onCovered={() => setStatus("success")} />}

      {sent && !(leaving && wide) && (
        <div className="form-done" ref={coverRef}>
          {!flying && (
            <div className="wrap">
              <h3 ref={doneRef} tabIndex={-1}>{t.form.successTitle}</h3>
              <p>{t.form.successDesc}</p>
              <button type="button" className="button" onClick={handleReset} disabled={status === "closing"}>
                {t.form.successBtn}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default ContactForm;
