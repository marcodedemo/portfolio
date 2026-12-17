import { track } from "@vercel/analytics";

// Solo WhatsApp: il numero non va pubblicato come telefono da chiamare
export const whatsappUrl = (text) =>
  `https://wa.me/393465222074?text=${encodeURIComponent(text)}`;

export const trackWhatsApp = (location) => track("whatsapp_click", { location });

export const EMAIL = "marco.dedemo@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/marcodedemo/";
export const GITHUB = "https://github.com/marcodedemo";
