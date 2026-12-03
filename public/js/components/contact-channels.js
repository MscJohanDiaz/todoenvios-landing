import { qsa } from "../utils/dom.js";
import { getWhatsAppUrl, getDisplayPhone } from "../config.js";

// Pone el número de js/config.js en los documentos legales y, si WhatsApp está activo, en el botón flotante y la
// sección de contacto.
export function initContactChannels(root = document) {
  const phone = getDisplayPhone();
  // Sin número, los legales dicen "Por definir" y los enlaces de WhatsApp siguen ocultos.
  if (!phone) return;
  qsa("[data-contact-phone]", root).forEach((element) => {
    element.textContent = phone;
  });

  const url = getWhatsAppUrl();
  // WhatsApp en pausa (whatsappEnabled: false): el botón y el canal de la sección siguen ocultos.
  if (!url) return;
  qsa("[data-whatsapp-link]", root).forEach((link) => {
    link.href = url;
    link.hidden = false;
  });
  qsa("[data-contact-phone-item]", root).forEach((element) => {
    element.hidden = false;
  });
}
