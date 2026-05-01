/* ================================================
   ATELIER NM · SCRIPT
   ================================================
   Secciones:
     1. CONFIGURACIÓN (WhatsApp, cuenta regresiva)
     2. NAV móvil + scroll
     3. Reveal on scroll
     4. Cuenta regresiva demo
     5. FAQ accordion exclusivo
     6. Botones de WhatsApp
     7. Footer (año actual)
   ================================================ */


/* =============================================================
   1. CONFIGURACIÓN RÁPIDA — edita estos valores y listo
   ============================================================= */
const CONFIG = {
  // Número de WhatsApp con código de país, SIN "+" ni espacios.
  // Ej.: Bolivia +591 XXXXXXXX → "591XXXXXXXX"
  whatsapp: "59171234567",

  // Mensaje que se envía al abrir WhatsApp desde los botones generales
  whatsappMessage: "¡Hola Nicole! Quisiera información sobre las invitaciones web para mi evento 💌",

  // Fecha de la cuenta regresiva del mockup del celular.
  // Formato: YYYY-MM-DDTHH:MM:SS
  // Déjalo en el futuro para que siempre muestre números positivos.
  demoEventDate: "2026-09-27T17:00:00"
};


/* =============================================================
   2. NAV — efecto scroll + menú móvil
   ============================================================= */
const nav        = document.getElementById("nav");
const burger     = document.getElementById("navBurger");
const navLinks   = document.getElementById("navLinks");

// Cambia estilo al hacer scroll
const onScroll = () => {
  if (window.scrollY > 40) nav.classList.add("is-scrolled");
  else                     nav.classList.remove("is-scrolled");
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Toggle menú hamburguesa
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});

// Cerrar menú al clicar en un enlace (mobile)
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    if (navLinks.classList.contains("is-open")) {
      navLinks.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });
});


/* =============================================================
   3. REVEAL ON SCROLL — aparece suavemente al entrar en vista
   ============================================================= */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Pequeño stagger cuando hay varios elementos juntos
        const siblings = entry.target.parentElement?.children || [];
        const idx = Array.prototype.indexOf.call(siblings, entry.target);
        entry.target.style.transitionDelay = `${Math.min(idx, 6) * 80}ms`;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  revealEls.forEach(el => io.observe(el));
} else {
  // Fallback si el navegador no soporta IO
  revealEls.forEach(el => el.classList.add("is-visible"));
}


/* =============================================================
   4. CUENTA REGRESIVA DE DEMOSTRACIÓN (mockup del celular)
   ============================================================= */
const target = new Date(CONFIG.demoEventDate).getTime();
const elD = document.getElementById("mcD");
const elH = document.getElementById("mcH");
const elM = document.getElementById("mcM");
const elS = document.getElementById("mcS");

function pad(n){ return String(n).padStart(2, "0"); }

function tick() {
  const now = Date.now();
  let diff  = Math.max(0, target - now);

  const days = Math.floor(diff / 86400000); diff -= days * 86400000;
  const hrs  = Math.floor(diff / 3600000);  diff -= hrs  * 3600000;
  const min  = Math.floor(diff / 60000);    diff -= min  * 60000;
  const sec  = Math.floor(diff / 1000);

  if (elD) elD.textContent = days;
  if (elH) elH.textContent = pad(hrs);
  if (elM) elM.textContent = pad(min);
  if (elS) elS.textContent = pad(sec);
}
tick();
setInterval(tick, 1000);


/* =============================================================
   5. FAQ ACCORDION — abrir una a la vez
   ============================================================= */
document.querySelectorAll(".faq__item").forEach(item => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      document.querySelectorAll(".faq__item[open]").forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});


/* =============================================================
   6. BOTONES DE WHATSAPP — arma el link dinámicamente
   ============================================================= */
function buildWaLink(message = CONFIG.whatsappMessage) {
  const msg = encodeURIComponent(message);
  return `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
}

// Botones generales (CTA final + footer + flotante)
["waMain", "waFoot", "waFloat"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.setAttribute("href", buildWaLink());
});

// Botones por paquete (mensaje personalizado según el paquete)
document.querySelectorAll(".pkg__cta").forEach(btn => {
  const pkg = btn.getAttribute("data-pkg") || "";
  const customMsg = pkg
    ? `¡Hola Nicole! Me interesa el Paquete ${pkg} de invitaciones web. ¿Podrías enviarme más detalles? 💌`
    : CONFIG.whatsappMessage;
  btn.setAttribute("href", buildWaLink(customMsg));
});


/* =============================================================
   7. AÑO DINÁMICO EN EL FOOTER
   ============================================================= */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
