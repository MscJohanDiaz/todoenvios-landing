import { siteConfig } from "../config.js";
import { qsa, qs } from "../utils/dom.js";
import { validateField, setFieldError } from "../utils/validation.js";
import { trackEvent } from "../utils/analytics.js";

// Web3Forms recibe el formulario y lo reenvía por correo a contacto@todoenvios.co. No guarda los envíos.
const ENDPOINT = "https://api.web3forms.com/submit";

async function sendContactRequest(form) {
  if (!siteConfig.web3formsAccessKey) throw new Error("missing_access_key");

  const data = Object.fromEntries(new FormData(form));
  delete data.botcheck;
  const payload = {
    ...data,
    access_key: siteConfig.web3formsAccessKey,
    subject: `Contacto desde todoenvios.co (${data.perfil || "sin perfil"})`,
    from_name: "Formulario de todoenvios.co",
  };

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) throw new Error(`http_${response.status}`);
}

export function initContactForm(root = document) {
  const form = qs("[data-contact-form]", root);
  if (!form) return;

  const status = qs("[data-form-status]", form);
  const submitButton = qs("[data-submit-button]", form);
  const submitLabel = submitButton.innerHTML;
  const fields = qsa("input, select, textarea", form).filter((field) => field.name !== "botcheck");

  const setStatus = (message, kind = "") => {
    status.textContent = message;
    status.className = kind ? `contact-form__status contact-form__status--${kind}` : "contact-form__status";
  };

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    const revalidate = () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    };
    field.addEventListener("input", revalidate);
    field.addEventListener("change", revalidate);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("");

    // Una persona no ve ni marca esta casilla: si viene marcada, es un robot.
    if (qs('[name="botcheck"]', form)?.checked) return;

    const isValid = fields.map(validateField).every(Boolean);
    if (!isValid) {
      trackEvent("contact_form_error", { reason: "validation" });
      fields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";
    trackEvent("submit_contact_form");

    try {
      await sendContactRequest(form);
      form.reset();
      fields.forEach((field) => setFieldError(field, ""));
      setStatus("Gracias. Recibimos tu mensaje y te responderemos al correo que nos dejaste.", "ok");
      trackEvent("contact_form_success");
    } catch (error) {
      setStatus(`No pudimos enviar tu mensaje. Escríbenos a ${siteConfig.contactEmail}.`, "error");
      trackEvent("contact_form_error", { reason: error.message });
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = submitLabel;
    }
  });
}
