import "./style.css";

let rangoMaximo = 100;
let numeroSecreto = generarNumero(rangoMaximo);

const inputNumero = document.getElementById("numero");
const botonAdivinar = document.getElementById("adivinar");
const mensaje = document.getElementById("mensaje");
const instrucciones = document.getElementById("instrucciones");
const botonesDificultad = document.querySelectorAll(".btn-dif");

function generarNumero(max) {
  return Math.floor(Math.random() * max) + 1;
}

// Lógica para cambiar dificultad
botonesDificultad.forEach((boton) => {
  boton.addEventListener("click", () => {
    // Actualizar UI de botones
    botonesDificultad.forEach((b) => b.classList.remove("active"));
    boton.classList.add("active");

    // Configurar nuevo rango
    rangoMaximo = parseInt(boton.dataset.rango);
    instrucciones.textContent = `Rango actual: 1 a ${rangoMaximo}`;
    reiniciarJuego();
  });
});

function reiniciarJuego() {
  numeroSecreto = generarNumero(rangoMaximo);
  mensaje.textContent = "¡Número nuevo generado! Prueba tu suerte.";
  inputNumero.value = "";
}

botonAdivinar.addEventListener("click", () => {
  const numeroJugador = parseInt(inputNumero.value);

  if (
    isNaN(numeroJugador) ||
    numeroJugador < 1 ||
    numeroJugador > rangoMaximo
  ) {
    mensaje.textContent = `Por favor, ingresa un número válido entre 1 y ${rangoMaximo}.`;
  } else if (numeroJugador === numeroSecreto) {
    mensaje.innerHTML =
      "¡Felicidades! 🎉 <br> Cambia la dificultad o sigue jugando.";
  } else if (numeroJugador < numeroSecreto) {
    mensaje.textContent = "El número es más alto. ↑";
  } else {
    mensaje.textContent = "El número es más bajo. ↓";
  }
});
