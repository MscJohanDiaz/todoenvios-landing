import { qsa } from "../utils/dom.js";
import { getWhatsAppUrl, getDisplayPhone } from "../config.js";

// Pone el número de js/config.js en el botón de WhatsApp, la sección de contacto y los documentos legales.
export function initContactChannels(root = document) {
  const url = getWhatsAppUrl();
  // Sin número, los enlaces siguen ocultos y los legales dicen "Por definir".
  if (!url) return;
  const phone = getDisplayPhone();

  qsa("[data-whatsapp-link]", root).forEach((link) => {
    link.href = url;
    link.hidden = false;
  });
  qsa("[data-contact-phone]", root).forEach((element) => {
    element.textContent = phone;
  });
  qsa("[data-contact-phone-item]", root).forEach((element) => {
    element.hidden = false;
  });
}
