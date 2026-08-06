// Menú mobile: muestra/oculta la navegación en pantallas chicas.
// Es lo único que hace este archivo, a propósito, para que sea
// fácil de leer aunque no tengas mucha experiencia con JS.

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });

  // Cierra el menú cuando se hace click en un link (mobile)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("is-open"));
  });
}
