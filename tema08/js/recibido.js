/*
  Tarea 8 · DWEC · Marcos Lozano Gálvez
  Lee los datos que han llegado por GET y los muestra en la tabla.
*/

console.log("recibido.js cargado");

const consulta = document.querySelector("#consulta");
const cuerpoTabla = document.querySelector("#datos");
const avisoDatos = document.querySelector("#avisoDatos");
const parametros = new URLSearchParams(location.search);

console.log("Ha llegado:", location.search);
consulta.textContent = location.search || "(nada)";

let totalDatos = 0;
for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const celdaCampo = document.createElement("th");
  const celdaValor = document.createElement("td");

  celdaCampo.scope = "row";
  celdaCampo.textContent = campo;
  celdaValor.textContent = valor === "" ? "(vacío)" : valor;
  fila.append(celdaCampo, celdaValor);
  cuerpoTabla.append(fila);
  totalDatos += 1;
}

if (totalDatos === 0) {
  avisoDatos.textContent = "No ha llegado ningún dato. Vuelve al formulario para hacer una inscripción.";
  avisoDatos.classList.remove("d-none");
  console.log("No llegaron datos por GET");
} else {
  console.log("Datos recibidos en la tabla:", totalDatos);
}
