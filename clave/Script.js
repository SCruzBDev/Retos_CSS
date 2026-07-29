/* ============================================
   Banco Croocs — Datáfono de ingreso
   ============================================
   Dos cosas cambian dinámicamente:

   1) La CLAVE: se genera al azar cada vez que se
      carga la página (y de nuevo en cada intento
      fallido), en vez de estar fija en el código.
      Como es una demo, se muestra en pantalla para
      poder probarla.

   2) El TECLADO: el orden de los números se vuelve
      a mezclar cada vez que se toca CUALQUIER tecla
      (no solo al fallar), para que no se pueda
      memorizar la posición de un dígito.
============================================ */

const LARGO_CLAVE = 5;
const NOMBRE_TITULAR = "Sebastián"; // dato ficticio para la bienvenida

const keypadEl   = document.getElementById("keypad");
const dotsEl     = document.getElementById("pinDots");
const statusEl   = document.getElementById("pinStatus");
const lcdEl      = document.getElementById("pinDisplay");
const demoNoteEl = document.getElementById("demoNote");

let claveIngresada = "";
let claveCorrecta  = "";
let bloqueado = false;

/* ---------- Clave dinámica ---------- */

function generarClave() {
  let clave = "";
  for (let i = 0; i < LARGO_CLAVE; i++) {
    clave += Math.floor(Math.random() * 10);
  }
  return clave;
}

function nuevaClaveDeSesion() {
  claveCorrecta = generarClave();
  demoNoteEl.textContent = `MODO DEMOSTRACIÓN · CLAVE DE ESTA SESIÓN: ${claveCorrecta}`;
}

/* ---------- Mezcla de posiciones ---------- */

function mezclar(arreglo) {
  const copia = [...arreglo];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Reconstruye el teclado con un orden nuevo. Se llama después
// de CADA botón que se toca: número, borrar, limpiar o ingresar
// (en caso de error), para que el patrón nunca sea el mismo.
function construirTeclado() {
  keypadEl.innerHTML = "";

  const digitos = mezclar(["0","1","2","3","4","5","6","7","8","9"]);

  digitos.forEach((digito) => keypadEl.appendChild(crearTecla(digito, "numero")));
  keypadEl.appendChild(crearTecla("⌫", "borrar"));
  keypadEl.appendChild(crearTecla("C", "limpiar"));

  const btnIngresar = document.createElement("button");
  btnIngresar.type = "button";
  btnIngresar.className = "key key--enter";
  btnIngresar.id = "btnIngresar";
  btnIngresar.textContent = "INGRESAR";
  btnIngresar.disabled = claveIngresada.length !== LARGO_CLAVE;
  btnIngresar.addEventListener("click", validarClave);
  keypadEl.appendChild(btnIngresar);
}

function crearTecla(etiqueta, tipo) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = tipo === "numero" ? "key" : "key key--action";
  btn.textContent = etiqueta;

  btn.addEventListener("click", () => {
    if (bloqueado) return;

    if (tipo === "numero") agregarDigito(etiqueta);
    if (tipo === "borrar") borrarDigito();
    if (tipo === "limpiar") limpiarClave();

    // El patrón cambia de posiciones con cada botón presionado.
    construirTeclado();
  });

  return btn;
}

/* ---------- Indicador de progreso (puntos LCD) ---------- */

function construirPuntos() {
  dotsEl.innerHTML = "";
  for (let i = 0; i < LARGO_CLAVE; i++) {
    const punto = document.createElement("span");
    punto.className = "pin-dot";
    dotsEl.appendChild(punto);
  }
}

function actualizarPuntos() {
  dotsEl.querySelectorAll(".pin-dot").forEach((punto, i) => {
    punto.classList.toggle("filled", i < claveIngresada.length);
  });
}

/* ---------- Entrada ---------- */

function agregarDigito(digito) {
  if (claveIngresada.length >= LARGO_CLAVE) return;
  claveIngresada += digito;
  actualizarPuntos();
  actualizarEstado(`${claveIngresada.length}/${LARGO_CLAVE}`);
}

function borrarDigito() {
  claveIngresada = claveIngresada.slice(0, -1);
  actualizarPuntos();
  actualizarEstado(claveIngresada.length ? `${claveIngresada.length}/${LARGO_CLAVE}` : "— — — — —");
}

function limpiarClave() {
  claveIngresada = "";
  actualizarPuntos();
  actualizarEstado("— — — — —");
}

function actualizarEstado(mensaje, tipo) {
  statusEl.textContent = mensaje;
  statusEl.classList.remove("is-success", "is-error");
  if (tipo) statusEl.classList.add(tipo);
}

/* ---------- Validación y navegación ---------- */

function validarClave() {
  if (claveIngresada.length !== LARGO_CLAVE) return;
  bloqueado = true;

  const esCorrecta = claveIngresada === claveCorrecta;

  if (esCorrecta) {
    actualizarEstado("OK · INGRESANDO", "is-success");
    sessionStorage.setItem("croocs_titular", NOMBRE_TITULAR);

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 700);
    return;
  }

  actualizarEstado("CLAVE INCORRECTA", "is-error");
  lcdEl.classList.add("shake");
  lcdEl.addEventListener("animationend", () => lcdEl.classList.remove("shake"), { once: true });

  // Por seguridad: nueva clave, se limpia lo ingresado y se
  // vuelve a mezclar el teclado en cada intento fallido.
  setTimeout(() => {
    limpiarClave();
    nuevaClaveDeSesion();
    construirTeclado();
    bloqueado = false;
  }, 700);
}

/* ---------- Inicio ---------- */

nuevaClaveDeSesion();
construirPuntos();
construirTeclado();