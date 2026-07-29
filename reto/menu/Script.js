/* ============================================
   Banco Croocs — Menú de navegación
   ============================================
   Reto: menú de navegación con scroll hacia una
   subsección de la misma página, usando JavaScript.

   No se usa `scroll-behavior: smooth` de CSS: el
   desplazamiento se calcula y anima a mano, con una
   función de easing, para tener control total del
   movimiento (duración, curva, cancelación).
============================================ */

const enlaces    = document.querySelectorAll(".nav-link");
const secciones  = document.querySelectorAll(".section");
const navbar     = document.getElementById("navbar");
const pill       = document.getElementById("navPill");

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function scrollSuaveHacia(destinoY, duracion = 650) {
  const inicioY = window.scrollY;
  const distancia = destinoY - inicioY;
  const inicioTiempo = performance.now();

  function paso(ahora) {
    const transcurrido = ahora - inicioTiempo;
    const progreso = Math.min(transcurrido / duracion, 1);
    const factor = easeInOutCubic(progreso);

    window.scrollTo(0, inicioY + distancia * factor);

    if (progreso < 1) requestAnimationFrame(paso);
  }

  requestAnimationFrame(paso);
}

function irASeccion(idSeccion) {
  const destino = document.getElementById(idSeccion);
  if (!destino) return;

  const offsetNavbar = navbar.offsetHeight + 4;
  const destinoY = destino.getBoundingClientRect().top + window.scrollY - offsetNavbar;

  scrollSuaveHacia(destinoY);
}

enlaces.forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    evento.preventDefault();
    const idSeccion = enlace.dataset.target;

    marcarActivo(enlace);
    irASeccion(idSeccion);

    history.pushState(null, "", `#${idSeccion}`);
  });
});

/* ---------- Píldora deslizante detrás del link activo ---------- */

function moverPill(enlace) {
  if (!enlace) return;
  pill.style.width  = `${enlace.offsetWidth}px`;
  pill.style.height = `${enlace.offsetHeight}px`;
  pill.style.transform = `translateX(${enlace.offsetLeft}px)`;
}

function marcarActivo(enlaceActivo) {
  enlaces.forEach((enlace) => enlace.classList.remove("is-active"));
  enlaceActivo.classList.add("is-active");
  moverPill(enlaceActivo);
}

/* ---------- Resaltado automático al hacer scroll ---------- */

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const enlaceCorrespondiente = document.querySelector(
        `.nav-link[data-target="${entrada.target.id}"]`
      );
      if (enlaceCorrespondiente) marcarActivo(enlaceCorrespondiente);
    });
  },
  { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
);

secciones.forEach((seccion) => observador.observe(seccion));

/* ---------- Inicio ---------- */

window.addEventListener("load", () => {
  moverPill(document.querySelector(".nav-link.is-active"));
});
window.addEventListener("resize", () => {
  moverPill(document.querySelector(".nav-link.is-active"));
});