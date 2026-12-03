import { initNavbar, updateCurrentYear } from "./components/navbar.js";
import { initAccordion } from "./components/accordion.js";
import { initScrollAnimations } from "./components/scroll-animations.js";
import { initThemeToggle } from "./components/theme-toggle.js";
import { initComparison, initQuoteNavigation } from "./components/comparison.js?v=2";
import { initMotionEffects } from "./components/motion-effects.js";
import { bindAnalyticsEvents } from "./utils/analytics.js";
import { initContactChannels } from "./components/contact-channels.js";
import { initContactForm } from "./components/contact-form.js";

// Las tres páginas comparten esta entrada. Cada inicializador comprueba si existe su contenido.
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initAccordion();
  initScrollAnimations();
  initThemeToggle();
  initComparison();
  initQuoteNavigation();
  initMotionEffects();
  updateCurrentYear();
  bindAnalyticsEvents();
  initContactChannels();
  initContactForm();
});
