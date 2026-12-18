/*
  Tarea 8 · DWEC · Marcos Lozano Gálvez
  Validación, eventos y resumen del formulario de inscripción.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");
const email = form.querySelector("#email");
const email2 = form.querySelector("#email2");
const comentarios = form.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = form.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");


// Muestra un error en el campo y en su bloque de ayuda de Bootstrap.
function mostrarError(campo, mensaje) {
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.add("is-invalid");
    });
  } else {
    campo.classList.add("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");
}

// Quita el error del campo; si es un radio, limpia el grupo completo.
function quitarError(campo) {
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// Mensajes específicos para los campos obligatorios.
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Repite tu correo electrónico.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige uno de los talleres de la tarde.",
  condiciones: "Debes aceptar las condiciones para inscribirte."
};

function mensajeDe(campo) {
  const validez = campo.validity;

  if (validez.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (validez.typeMismatch) {
    return "Escribe un correo electrónico válido.";
  }
  if (validez.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (validez.patternMismatch || validez.rangeUnderflow || validez.rangeOverflow) {
    return campo.title;
  }
  if (validez.customError) {
    return campo.validationMessage;
  }

  return "Revisa el valor de este campo.";
}


// Comprueba que los dos correos coincidan sin sustituir la validación requerida.
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

console.log("Validación preparada");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  comprobarCorreos();
  console.log("Envío solicitado; se comprueban los campos");

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerError = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerError === null) {
        primerError = campo;
      }
    }
  });

  if (primerError !== null) {
    primerError.focus();
    console.log("Validación terminada con errores");
    return;
  }

  console.log("Formulario válido; se envía por GET");
  e.target.submit();
});


// Actualiza el contador de comentarios mientras se escribe.
comentarios.addEventListener("input", (e) => {
  contador.textContent = `${e.target.value.length} de 200 caracteres`;
  if (e.target.checkValidity()) {
    quitarError(e.target);
  }
});

// Actualiza el valor visible del control de nivel.
nivel.addEventListener("input", (e) => {
  valorNivel.value = e.target.value;
  valorNivel.textContent = e.target.value;
});

// Muestra el error de coincidencia inmediatamente y lo quita al corregirlo.
function actualizarCorreo(e) {
  comprobarCorreos();

  if (e.target.checkValidity()) {
    quitarError(e.target);
  } else if (e.target.id === "email2" && e.target.validity.customError) {
    mostrarError(e.target, mensajeDe(e.target));
  }

  if (e.target.id === "email" && email2.classList.contains("is-invalid")) {
    if (email2.checkValidity()) {
      quitarError(email2);
    } else if (email2.validity.customError) {
      mostrarError(email2, mensajeDe(email2));
    }
  }
}

email.addEventListener("input", actualizarCorreo);
email2.addEventListener("input", actualizarCorreo);

// Al corregir cualquier campo válido, desaparece su mensaje.
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", (e) => {
    if (e.target.checkValidity()) {
      quitarError(e.target);
    }
  });
});

// El evento reset ocurre antes de que el navegador aplique los valores iniciales.
form.addEventListener("reset", () => {
  form.querySelectorAll("input, select, textarea").forEach((campo) => {
    quitarError(campo);
  });
  email2.setCustomValidity("");
  contador.textContent = "0 de 200 caracteres";
  valorNivel.value = "5";
  valorNivel.textContent = "5";
  document.querySelector("#resumen").replaceChildren();
  document.querySelector("#avisoResumen").textContent = "";
  console.log("Formulario restablecido");
});


// Pinta los pares enviados con FormData sin insertar datos como HTML.
document.querySelector("#verResumen").addEventListener("click", () => {
  const datos = new FormData(form);
  const resumen = document.querySelector("#resumen");
  const aviso = document.querySelector("#avisoResumen");
  resumen.replaceChildren();

  let total = 0;
  for (const [campo, valor] of datos) {
    const elemento = document.createElement("li");
    elemento.className = "list-group-item";
    elemento.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
    resumen.append(elemento);
    total += 1;
  }

  aviso.textContent = `Se enviarían ${total} datos. «Repite el correo» no aparece porque no tiene atributo name.`;
  console.log("Resumen actualizado con FormData:", total, "datos");
});

console.log("Eventos del formulario preparados");
