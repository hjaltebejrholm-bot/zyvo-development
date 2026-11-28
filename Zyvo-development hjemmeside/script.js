// Zyvo Development – interaktioner

// Årstal i footer
document.getElementById("year").textContent = new Date().getFullYear();

// Kant under navigationen ved scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobilmenu
const toggle = document.getElementById("nav-toggle");
const links = document.getElementById("nav-links");

function setMenu(open) {
  links.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Luk menu" : "Åbn menu");
}
toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Fade-in ved scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Kontaktformular: validerer og åbner brugerens mailprogram.
// Udskift med en rigtig formular-tjeneste (fx Formspree eller Netlify Forms), når siden går live.
const CONTACT_EMAIL = "kontakt@zyvo-development.dk";
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["navn", "email", "besked"].map((id) => document.getElementById(id));
  let valid = true;

  fields.forEach((field) => {
    const ok = field.value.trim() !== "" && (field.type !== "email" || /^\S+@\S+\.\S+$/.test(field.value));
    field.classList.toggle("is-invalid", !ok);
    field.setAttribute("aria-invalid", String(!ok));
    if (!ok) valid = false;
  });

  status.className = "form__status";
  if (!valid) {
    status.textContent = "Udfyld venligst navn, en gyldig e-mail og en besked.";
    status.classList.add("is-error");
    return;
  }

  const [navn, email, besked] = fields.map((f) => f.value.trim());
  const type = document.getElementById("type").value;
  const subject = encodeURIComponent(`Henvendelse: ${type} – ${navn}`);
  const body = encodeURIComponent(`Navn: ${navn}\nE-mail: ${email}\nType: ${type}\n\n${besked}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  status.textContent = "Tak! Dit mailprogram åbner nu, så du kan sende beskeden.";
  status.classList.add("is-success");
  form.reset();
});
