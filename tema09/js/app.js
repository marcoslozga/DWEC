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
// La segunda asignación sustituye a la primera.
btnPropiedad.onclick = () => anotar1("propiedad onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "segundo manejador");

const btnListener = document.querySelector("#btnListener");
// Con addEventListener se mantienen los dos eventos.
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

// Con once: true el botón solo funciona la primera vez.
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

// Ejercicio 2: teclado
const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log("Tecla:", e.key, "Código:", e.code);
});

document.querySelector("#soloCifras").addEventListener("keydown", (e) => {
  const aviso = document.querySelector("#aviso2");
  // Las teclas como borrar o las flechas siguen funcionando.
  if (e.key.length === 1 && !/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    aviso.textContent = `${e.key} no es una cifra: no se escribe.`;
    console.log("Tecla no permitida:", e.key);
  } else {
    aviso.textContent = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "-";
    codigo.textContent = "-";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Registros limpiados con Escape");
  }
});

// Ejercicio 3: captura y burbujeo
const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

function anotar3(e, fase) {
  // Si es un clic nuevo, empieza un registro nuevo.
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 - ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" - stopPropagation()");
      console.log("Propagación detenida en medio");
    }
  });
});

// Ejercicio 4: delegación en la lista
const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");
  // El clic se controla desde la lista, también para las ideas nuevas.
  li.append(span, boton);
  ideas.append(li);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("La idea está vacía");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
  console.log("Idea añadida:", texto);
});

idea.addEventListener("input", () => idea.classList.remove("is-invalid"));
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }
  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Estado de la idea cambiado");
  }
  actualizarTotal();
});
actualizarTotal();

// Ejercicio 5: expresiones regulares
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i
};

document.querySelector("#comprobador").addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  if (!regla) {
    return;
  }
  document.querySelector("#patron").textContent = String(regla);
  const valor = campo.value.trim();
  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }
  const valido = regla.test(valor);
  campo.classList.toggle("is-valid", valido);
  campo.classList.toggle("is-invalid", !valido);
  console.log("Campo:", campo.id, "válido:", valido);
});

document.querySelector("#ocultar").addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const expresion = /[6789][0-9]{8}/g;
  // match devuelve null cuando no encuentra ningún teléfono.
  const coincidencias = texto.match(expresion);
  let total = 0;
  if (coincidencias !== null) {
    total = coincidencias.length;
  }
  document.querySelector("#resultado5").textContent = texto.replace(expresion, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Teléfonos ocultados:", total);
});

// Ejercicio 6: preferencias con cookies
const TREINTA_DIAS = 60 * 60 * 24 * 30;
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const comienzo = `${nombre}=`;
  const cookie = document.cookie.split("; ").find((parte) => parte.startsWith(comienzo));
  if (cookie === undefined) {
    return null;
  }
  // Cogemos todo el valor después del nombre y el signo igual.
  return decodeURIComponent(cookie.slice(comienzo.length));
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  let tema = leerCookie("tema");
  if (tema !== "oscuro") {
    tema = "claro";
  }
  aplicarTema(tema);
  if (tema === "oscuro") {
    document.querySelector("#temaOscuro").checked = true;
  } else {
    document.querySelector("#temaClaro").checked = true;
  }
  nombre6.value = nombre || "";
  if (nombre) {
    document.querySelector("#saludo").textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  } else {
    document.querySelector("#saludo").textContent = "No hay preferencias guardadas.";
  }
  document.querySelector("#verCookies").textContent = document.cookie || "(vacío)";
  console.log("Preferencias mostradas");
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Falta el nombre");
    return;
  }
  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  mostrarPreferencias();
  console.log("Preferencias guardadas");
});

nombre6.addEventListener("input", () => nombre6.classList.remove("is-invalid"));
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
  console.log("Preferencias borradas");
});

mostrarPreferencias();
