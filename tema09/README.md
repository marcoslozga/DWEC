# Tarea 9 · Laboratorio de eventos

Marcos Lozano Gálvez · 2.º DAW · DWEC · Curso 2026-27

Esta página reúne seis ejercicios sobre eventos, expresiones regulares y cookies. Para abrirla, se abre la carpeta en Visual Studio Code y se pulsa **Go Live**. La consola del navegador se puede abrir con F12.

## Capturas

Las cinco capturas propias están pendientes de añadir.

### a) Página inicial

La página muestra el nombre en la barra superior y los seis ejercicios.

### b) Eventos y teclado

Con `onclick`, la segunda asignación sustituye a la primera. Con `addEventListener`, los dos manejadores se ejecutan. `e.key` indica el valor de la tecla y `e.code`, la tecla física. `preventDefault()` evita que se escriba una letra en la casilla de cifras.

### c) Captura, burbujeo y lista

Al pulsar en la caja interior con los dos interruptores activados, la captura va de exterior a medio y luego a interior. El burbujeo empieza en interior y se detiene en medio. `target` es el elemento pulsado y `currentTarget` es la caja que escucha el evento. La lista usa un solo manejador para las ideas nuevas y las que ya estaban.

### d) Expresiones regulares

Los símbolos `^` y `$` obligan a comprobar el texto completo. Por ejemplo, el código postal 99000 falla porque no empieza por un número entre 01 y 52. La `g` permite ocultar todos los teléfonos; sin ella solo se sustituye el primero.

### e) Cookies

Las cookies guardan el nombre y el tema durante 30 días. `max-age` indica la duración en segundos, `path=/` permite usarlas en el sitio y `SameSite=Lax` limita su envío en algunas peticiones de otros sitios. Se borran usando `max-age=0` y el mismo `path`.

## Reflexión

El burbujeo hace que un clic llegue desde una idea hasta la lista.
Así, la delegación permite usar un solo manejador también para las ideas nuevas.
Esto evita añadir un manejador a cada elemento.
La comprobación en el navegador ayuda, pero también hay que validar los datos en el servidor.
Una cookie puede guardar una preferencia como el tema de la página.
No se deben guardar contraseñas ni datos sensibles en cookies accesibles desde JavaScript.

## Fuentes

- [Plantilla del tema 9 del profesor](https://github.com/DRodero/DWEC_2627/tree/main/tema09_plantilla).
- Enunciado de la tarea 9 facilitado en el campus.

## Uso de IA

Se ha utilizado ChatGPT para preparar el código y este borrador de explicaciones. La revisión personal, las capturas y la comprobación de las cookies están pendientes.
