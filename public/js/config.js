// Datos de contacto de la página. Es el único lugar donde se cambian.
export const siteConfig = {
  brandName: "TodoEnvíos",
  contactEmail: "contacto@todoenvios.co",
  // Número de contacto: solo dígitos, con el indicativo 57 (por ejemplo, 573001234567).
  // Provisional: el del CEO, mientras llega el número oficial. Aparece como teléfono en los documentos legales.
  whatsappNumber: "573028591569",
  // WhatsApp en la página (botón flotante y canal de la sección de contacto). En false mientras se configura
  // WhatsApp Business (2026-12-02); al pasarlo a true vuelven los dos.
  whatsappEnabled: false,
  whatsappMessage: "Hola, quiero más información sobre TodoEnvíos.",
  // Clave de acceso de Web3Forms. Es pública por diseño (no es un secreto). Sale del formulario creado en el
  // panel de web3forms.com, que entrega los mensajes en contacto@todoenvios.co. Vacía = el formulario no envía.
  web3formsAccessKey: "bbfc101d-4301-49fa-a7ea-043c022a406a",
};

export function getWhatsAppUrl() {
  if (!siteConfig.whatsappEnabled) return "";
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(siteConfig.whatsappMessage);
  return digits ? `https://wa.me/${digits}?text=${encodedMessage}` : "";
}

// 573001234567 -> +57 300 123 4567. Otros formatos se muestran con un + delante.
export function getDisplayPhone() {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) return "";
  const match = digits.match(/^57(\d{3})(\d{3})(\d{4})$/);
  return match ? `+57 ${match[1]} ${match[2]} ${match[3]}` : `+${digits}`;
}
