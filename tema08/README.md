# Tarea 8 · Formulario de inscripción

**Autor:** Marcos Lozano Gálvez · DWEC · 2.º DAW · Curso 2026-27

El formulario sirve para inscribirse en las Jornadas de Desarrollo Web 2026. Está maquetado con Bootstrap y separado en «Tus datos» y «Tu inscripción». Comprueba campos obligatorios, formatos, longitudes, patrones y que los correos coincidan. Los mensajes aparecen junto a los campos. El resumen se obtiene con `FormData`; el envío GET se muestra en `recibido.html`. Para abrirlo, inicia Live Server desde `index.html`.

## Capturas

### a) Página recién cargada

<img src="capturas/a-pagina.png" alt="Formulario vacío con el nombre del autor" width="700">

Formulario completo con el nombre visible y sus dos apartados.

### b) Validación del navegador

<img src="capturas/b-ej2-navegador.png" alt="Mensaje nativo de validación" width="700">

El navegador señala un campo obligatorio. Al quitar `required` con F12, ese campo vacío deja de bloquear por sí mismo; los demás campos obligatorios aún se validan. El servidor debe comprobar todos los datos de nuevo.

### c) Datos recibidos por GET

<img src="capturas/c-ej3-recibido.png" alt="Datos recibidos y URL visibles" width="700">

La URL y la tabla muestran los datos. «Repite el correo» no llega porque carece de `name`; una contraseña no debe viajar por GET porque queda visible en la URL.

### d) Errores junto a los campos

![Mensajes de error en varios campos](capturas/d-ej4-errores.png)

Se ven cuatro errores distintos y el campo al que corresponde cada uno.

### e) Eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="Contador, nivel, correos y resumen" width="700">

El contador, el nivel, la coincidencia de correos y el resumen de `FormData`.

## Reflexión

- JavaScript permite dar mensajes claros junto a cada campo y dirigir el foco al primer error.
- También permite comprobar relaciones entre valores, como que los correos coincidan.
- La validación HTML5 detecta errores comunes antes de enviar el formulario.
- Un usuario puede desactivar las comprobaciones del cliente o enviar otra petición.
- Por eso el servidor debe volver a validar los datos antes de procesarlos.
- En un callback flecha, `this` no representa el formulario; uso `e.target`.

## Fuentes

- [Validación de formularios · MDN](https://developer.mozilla.org/es/docs/Web/HTML/Guides/Constraint_validation)
- [URLSearchParams · MDN](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [FormData · MDN](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Validación de formularios · Bootstrap 5.3](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

Se utilizó ChatGPT en Codex para interpretar el enunciado y preparar la estructura y el código. Después, la práctica se ejecutó en Microsoft Edge y se comprobaron los mensajes, el resumen, el reset y el envío GET.
