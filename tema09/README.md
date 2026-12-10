# Tarea 9 · Laboratorio de eventos

Marcos Lozano Gálvez · 2.º DAW · DWEC · Curso 2026-27

La página reúne seis ejercicios sobre eventos, expresiones regulares y cookies. Para abrirla, se abre la carpeta en Visual Studio Code y se pulsa **Go Live**. La consola del navegador se puede abrir con F12.

## Capturas

### a) Página inicial

![Página inicial del laboratorio](capturas/a-pagina.png)

Aquí se ve la página al cargar, con mi nombre, los seis ejercicios y sin preferencias guardadas.

### b) Eventos y teclado

![Botones y teclado](capturas/b-ej1-ej2.png)

El registro muestra las tres formas de añadir eventos y el botón que solo responde una vez. En el teclado se escribió una A con Mayús; al hacer la captura quedó registrada la tecla Shift.

Con `onclick`, la segunda asignación sustituye a la primera. Con `addEventListener`, los dos manejadores se ejecutan. `e.key` indica el valor de la tecla y `e.code`, la tecla física. `preventDefault()` evita que se escriba una letra en la casilla de cifras.

### c) Captura, burbujeo y lista

![Captura, burbujeo y lista de ideas](capturas/c-ej3-ej4.png)

En la imagen están activados los dos interruptores, se ha pulsado la caja interior y hay una idea nueva tachada.

La captura va de exterior a medio y luego a interior. El burbujeo empieza en interior y se detiene en medio. `target` es el elemento pulsado y `currentTarget` es la caja que escucha. La lista usa un solo manejador también para las ideas nuevas.

### d) Expresiones regulares

![Comprobador de expresiones regulares](capturas/d-ej5-regex.png)

Hay tres campos correctos, dos incorrectos y tres teléfonos ocultados. El código postal 99000 falla por la provincia y la matrícula 1234 AEA porque contiene vocales.

Los símbolos `^` y `$` obligan a comprobar el texto completo. La `g` permite ocultar todos los teléfonos; sin ella solo se sustituye el primero.

### e) Cookies

![Preferencias guardadas en tema oscuro](capturas/e-ej6-cookies.png)

Después de guardar mi nombre y el tema oscuro, se recargó la página y siguieron apareciendo el saludo y las cookies.

Las cookies duran 30 días. `max-age` indica la duración en segundos, `path=/` permite usarlas en el sitio y `SameSite=Lax` limita su envío en algunas peticiones de otros sitios. Se borran usando `max-age=0` y el mismo `path`.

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

He utilizado ChatGPT para preparar el código y un borrador de las explicaciones, y para realizar comprobaciones de la página. He hecho las capturas en mi equipo.
