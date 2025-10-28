// Datos del juego: niveles y preguntas
const niveles = [
  {
    titulo: "Nivel 1: Alan Turing y el origen de la informática",
    pregunta: "¿Quién fue Alan Turing?",
    opciones: [
      "Un futbolista inglés",
      "Un pionero de la computación y creador de la máquina teórica de Turing",
      "Un programador moderno de videojuegos"
    ],
    correcta: 1
  },
  {
    titulo: "Nivel 2: Arquitectura y organización de computadoras",
    pregunta: "¿Qué describe la arquitectura de una computadora?",
    opciones: [
      "El diseño lógico y cómo se conectan sus componentes",
      "El color del gabinete",
      "La marca del microprocesador"
    ],
    correcta: 0
  },
  {
    titulo: "Nivel 3: Microprocesador",
    pregunta: "¿Cuál es la función del microprocesador?",
    opciones: [
      "Almacenar datos a largo plazo",
      "Procesar instrucciones y coordinar las operaciones del sistema",
      "Controlar los periféricos de entrada"
    ],
    correcta: 1
  },
  {
    titulo: "Nivel 4: Memorias RAM y ROM",
    pregunta: "¿Qué diferencia a la memoria RAM de la ROM?",
    opciones: [
      "La RAM es volátil y la ROM es permanente",
      "La ROM es más rápida",
      "La RAM contiene el sistema operativo"
    ],
    correcta: 0
  },
  {
    titulo: "Nivel 5: Memoria caché y virtual",
    pregunta: "¿Para qué sirve la memoria caché?",
    opciones: [
      "Guardar copias rápidas de datos usados frecuentemente",
      "Almacenar fotos y videos",
      "Ejecutar programas del sistema"
    ],
    correcta: 0
  },
  {
    titulo: "Nivel 6: Periféricos",
    pregunta: "¿Cuál de los siguientes es un periférico de salida?",
    opciones: [
      "Teclado",
      "Monitor",
      "Escáner"
    ],
    correcta: 1
  },
  {
    titulo: "Nivel 7: Sistema de arranque (boot)",
    pregunta: "¿Qué hace la BIOS durante el arranque?",
    opciones: [
      "Verifica los componentes y carga el sistema operativo",
      "Abre el navegador web",
      "Apaga la computadora"
    ],
    correcta: 0
  }
];

// Elementos del DOM
const startBtn = document.getElementById("startBtn");
const game = document.getElementById("game");
const levelTitle = document.getElementById("level-title");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

let nivelActual = 0;
let puntaje = 0;

// Iniciar el juego
startBtn.addEventListener("click", () => {
  startBtn.classList.add("hidden");
  document.getElementById("intro").classList.add("hidden");
  game.classList.remove("hidden");
  cargarNivel();
});

function cargarNivel() {
  const nivel = niveles[nivelActual];
  levelTitle.textContent = nivel.titulo;
  question.textContent = nivel.pregunta;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");

  answers.innerHTML = "";
  nivel.opciones.forEach((opcion, i) => {
    const btn = document.createElement("button");
    btn.textContent = opcion;
    btn.onclick = () => verificarRespuesta(i);
    answers.appendChild(btn);
  });
}

function verificarRespuesta(indice) {
  const nivel = niveles[nivelActual];
  if (indice === nivel.correcta) {
    feedback.textContent = "✅ ¡Correcto!";
    puntaje++;
  } else {
    feedback.textContent = "❌ Incorrecto. La respuesta era: " + nivel.opciones[nivel.correcta];
  }
  nextBtn.classList.remove("hidden");
  answers.querySelectorAll("button").forEach(b => b.disabled = true);
}

nextBtn.addEventListener("click", () => {
  nivelActual++;
  if (nivelActual < niveles.length) {
    cargarNivel();
  } else {
    finalizarJuego();
  }
});

function finalizarJuego() {
  game.innerHTML = `
    <h2>🎉 ¡Misión completada!</h2>
    <p>Puntaje final: ${puntaje} / ${niveles.length}</p>
    <p>Gracias por ayudar a Alan a reconstruir la computadora.</p>
  `;
}
