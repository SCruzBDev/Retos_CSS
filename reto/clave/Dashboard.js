/* ============================================
   Banco Croocs — Página de bienvenida
   ============================================ */

const SALDO_FICTICIO = 1284503.32;

const MOVIMIENTOS_FICTICIOS = [
  { tipo:"ingreso", titulo:"Transferencia recibida · J. Peralta", fecha:"Hoy, 09:14", monto:85000 },
  { tipo:"egreso",  titulo:"Pago de servicios · Luz y gas",        fecha:"Ayer, 18:40", monto:23150.5 },
  { tipo:"egreso",  titulo:"Compra · Supermercado Central",        fecha:"Ayer, 12:05", monto:41230.9 },
  { tipo:"ingreso", titulo:"Acreditación de sueldo",                fecha:"Lun 21, 08:00", monto:620000 },
  { tipo:"egreso",  titulo:"Suscripción · Streaming mensual",       fecha:"Dom 20, 03:12", monto:5990 },
  { tipo:"egreso",  titulo:"Transferencia enviada · Alquiler",      fecha:"Sáb 19, 10:22", monto:180000 },
];

const formatoMoneda = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  minimumFractionDigits: 2,
});

/* ---------- Saludo con el nombre guardado en el login ---------- */

function mostrarSaludo() {
  const titular = sessionStorage.getItem("croocs_titular") || "Sebastián";
  document.getElementById("saludo").textContent = `Hola, ${titular}`;
}

/* ---------- Saldo con animación de conteo ---------- */

function animarSaldo(destino, duracion = 900) {
  const saldoEl = document.getElementById("saldoTotal");
  const inicio = performance.now();

  function paso(ahora) {
    const progreso = Math.min((ahora - inicio) / duracion, 1);
    saldoEl.textContent = formatoMoneda.format(destino * progreso);
    if (progreso < 1) requestAnimationFrame(paso);
  }

  requestAnimationFrame(paso);
}

/* ---------- Listado de movimientos ---------- */

function renderizarMovimientos() {
  const lista = document.getElementById("listaMovimientos");
  lista.innerHTML = "";

  MOVIMIENTOS_FICTICIOS.forEach((mov) => {
    const item = document.createElement("li");
    item.className = `movimiento movimiento--${mov.tipo}`;

    const signo = mov.tipo === "ingreso" ? "+" : "−";
    const icono = mov.tipo === "ingreso" ? "↓" : "↑";

    item.innerHTML = `
      <div class="movimiento__icono">${icono}</div>
      <div class="movimiento__info">
        <p class="movimiento__titulo">${mov.titulo}</p>
        <p class="movimiento__fecha">${mov.fecha}</p>
      </div>
      <div class="movimiento__monto">${signo} ${formatoMoneda.format(mov.monto)}</div>
    `;

    lista.appendChild(item);
  });
}

/* ---------- Cerrar sesión ---------- */

document.getElementById("btnSalir").addEventListener("click", () => {
  sessionStorage.removeItem("croocs_titular");
  window.location.href = "index.html";
});

/* ---------- Inicio ---------- */

mostrarSaludo();
animarSaldo(SALDO_FICTICIO);
renderizarMovimientos();