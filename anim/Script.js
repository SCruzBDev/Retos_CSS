// Sonidos generados con Web Audio API, con técnicas de síntesis más realistas
// (envolventes ADSR, armónicos inarmónicos para la campana, filtro dinámico
// para el viento y un pequeño "reverb" hecho a mano para el sonido del sol).

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function desbloquearAudio() {
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// Crea un impulso de reverb simple (para dar sensación de espacio/eco)
function crearReverb(duracion = 2, decaimiento = 3) {
  const sampleRate = audioCtx.sampleRate;
  const longitud = sampleRate * duracion;
  const impulso = audioCtx.createBuffer(2, longitud, sampleRate);
  for (let canal = 0; canal < 2; canal++) {
    const datos = impulso.getChannelData(canal);
    for (let i = 0; i < longitud; i++) {
      datos[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / longitud, decaimiento);
    }
  }
  const convolver = audioCtx.createConvolver();
  convolver.buffer = impulso;
  return convolver;
}

// ---------- Timbre de bicicleta (archivo de audio real) ----------
const audioTimbre = new Audio("sonidos/timbre-bici.wav");
audioTimbre.volume = 0.7;

function sonidoTimbre() {
  audioTimbre.currentTime = 0; // permite volver a sonar aunque se haga clic rápido varias veces
  audioTimbre.play();
}

// ---------- Viento de la nube (ruido con filtro que "respira") ----------
function sonidoNube() {
  const duracion = 2.5;
  const bufferSize = audioCtx.sampleRate * duracion;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const ruido = audioCtx.createBufferSource();
  ruido.buffer = buffer;

  const filtro = audioCtx.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.Q.value = 0.7;

  // LFO que mueve la frecuencia del filtro, como ráfagas de viento
  const lfo = audioCtx.createOscillator();
  const lfoGain = audioCtx.createGain();
  lfo.frequency.value = 0.3;
  lfoGain.gain.value = 300;
  lfo.connect(lfoGain);
  lfoGain.connect(filtro.frequency);
  filtro.frequency.value = 500;

  const ganancia = audioCtx.createGain();
  const t0 = audioCtx.currentTime;
  ganancia.gain.setValueAtTime(0.0001, t0);
  ganancia.gain.linearRampToValueAtTime(0.35, t0 + 0.3);
  ganancia.gain.linearRampToValueAtTime(0.0001, t0 + duracion);

  ruido.connect(filtro);
  filtro.connect(ganancia);
  ganancia.connect(audioCtx.destination);

  lfo.start(t0);
  ruido.start(t0);
  lfo.stop(t0 + duracion);
  ruido.stop(t0 + duracion);
}

// ---------- Sonido "divino" del sol: pad de coro con reverb y vibrato ----------
function sonidoDivino() {
  const reverb = crearReverb(2.5, 2.5);
  const gananciaReverb = audioCtx.createGain();
  gananciaReverb.gain.value = 0.5;
  reverb.connect(gananciaReverb);
  gananciaReverb.connect(audioCtx.destination);

  const acorde = [261.63, 329.63, 392.0, 523.25]; // Do - Mi - Sol - Do

  acorde.forEach((frecuencia, i) => {
    // Dos osciladores ligeramente desafinados por voz, para efecto "coro"
    [-4, 4].forEach((detune) => {
      const osc = audioCtx.createOscillator();
      const ganancia = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.value = frecuencia;
      osc.detune.value = detune;

      // Vibrato sutil
      const vibrato = audioCtx.createOscillator();
      const vibratoGain = audioCtx.createGain();
      vibrato.frequency.value = 5;
      vibratoGain.gain.value = 3;
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.detune);

      const t0 = audioCtx.currentTime + i * 0.08;
      const duracion = 2.6;

      // Ataque lento (attack), como voces que van entrando, y decaimiento largo
      ganancia.gain.setValueAtTime(0.0001, t0);
      ganancia.gain.linearRampToValueAtTime(0.09, t0 + 0.4);
      ganancia.gain.exponentialRampToValueAtTime(0.0001, t0 + duracion);

      osc.connect(ganancia);
      ganancia.connect(audioCtx.destination);
      ganancia.connect(reverb);

      osc.start(t0);
      vibrato.start(t0);
      osc.stop(t0 + duracion + 0.2);
      vibrato.stop(t0 + duracion + 0.2);
    });
  });
}

// ---------- Ciclo del día ----------
const estados = ["dia", "nublado", "tarde", "noche"];
let indiceEstado = 0;

const paisaje = document.getElementById("paisaje");

function crearEstrellas(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    const estrella = document.createElement("div");
    estrella.className = "estrella";
    estrella.style.top = Math.random() * 70 + "%";
    estrella.style.left = Math.random() * 100 + "%";
    // Retraso aleatorio para que no titilen todas sincronizadas
    estrella.style.animationDelay = (Math.random() * 2.4).toFixed(2) + "s";
    paisaje.appendChild(estrella);
  }
}
crearEstrellas(40);

function avanzarEstado() {
  paisaje.classList.remove(estados[indiceEstado]);
  indiceEstado = (indiceEstado + 1) % estados.length;
  paisaje.classList.add(estados[indiceEstado]);
}

// ---------- Eventos ----------
const sol = document.getElementById("sol");
const luna = document.getElementById("luna");
const bici = document.getElementById("bici");
const nube = document.getElementById("nube");

sol.addEventListener("click", () => {
  desbloquearAudio();
  sonidoDivino();
  avanzarEstado();
});

luna.addEventListener("click", () => {
  desbloquearAudio();
  sonidoDivino();
  avanzarEstado();
});

bici.addEventListener("click", () => {
  desbloquearAudio();
  sonidoTimbre();
});

nube.addEventListener("click", () => {
  desbloquearAudio();
  sonidoNube();
});