console.log("Laboratorio de eventos cargado");

// Ejercicio 1: formas de añadir un evento
const registro1 = document.querySelector("#registro1");

function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 - ${forma}: ${texto}`);
}

function formaAtributo() {
  anotar1("atributo onclick", "El evento está escrito en el HTML");
}

const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "segundo manejador");

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  anotar1("una vez", "Este botón ya no responderá");
  console.log("Elemento pulsado:", e.target, "Botón:", e.currentTarget);
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Registro 1 limpiado");
});
