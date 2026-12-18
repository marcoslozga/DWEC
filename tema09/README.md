# Tarea 9 · Laboratorio de eventos

**Marcos Lozano Gálvez** · 2.º DAW · DWEC · Curso 2026-27

En esta práctica hay seis ejercicios sobre eventos, expresiones regulares y cookies. Para ver la página, abro la carpeta en Visual Studio Code y pulso **Go Live**. La consola se puede abrir con F12.

## Capturas

### a) Página al empezar

![Página inicial del laboratorio](capturas/a-pagina.png)

Aquí se ve la página al abrirla, con mi nombre arriba y los seis ejercicios. Todavía no hay preferencias guardadas.

### b) Botones y teclado

![Botones y teclado](capturas/b-ej1-ej2.png)

En la captura se ve lo que escribe cada botón. También escribí una A con Mayús; al hacer la captura, la última tecla que quedó marcada fue Shift.

Con `onclick` sale una línea porque la segunda asignación sustituye a la primera. Con `addEventListener` salen dos porque se guardan los dos eventos. `e.key` muestra el valor de la tecla y `e.code`, la tecla física. En la casilla de números, `preventDefault()` impide que se escriban letras.

### c) Captura, burbujeo y lista de ideas

![Captura, burbujeo y lista de ideas](capturas/c-ej3-ej4.png)

Aquí están los dos interruptores activados, el resultado de pulsar en la caja interior y una idea nueva tachada.

Primero la captura pasa por exterior, medio e interior. Después empieza el burbujeo desde interior, pero se para en medio. `target` es donde he pulsado y `currentTarget` es la caja que está escuchando. Las ideas nuevas también funcionan porque el clic se controla desde la lista.

### d) Expresiones regulares

![Comprobador de expresiones regulares](capturas/d-ej5-regex.png)

Se ven tres campos correctos, dos incorrectos y los tres teléfonos ocultos. El código postal 99000 no vale porque empieza por 99, y la matrícula 1234 AEA falla porque tiene vocales.

`^` y `$` sirven para comprobar el texto entero. Con la `g` se ocultan todos los teléfonos; si la quitamos, solo se cambia el primero.

### e) Cookies

![Preferencias guardadas en tema oscuro](capturas/e-ej6-cookies.png)

Después de guardar mi nombre y el tema oscuro, se recargó la página y siguieron apareciendo el saludo y las cookies.

Las cookies duran 30 días. `max-age` marca el tiempo en segundos, `path=/` permite usarlas en el sitio y `SameSite=Lax` limita cuándo se envían desde otros sitios. Para borrarlas se usa `max-age=0` con el mismo `path`.

## Reflexión

El burbujeo hace que el clic de una idea llegue hasta la lista.  
Gracias a eso, con la delegación se puede usar un solo evento para todas las ideas, incluso las nuevas.  
Así no hace falta poner un evento en cada una.  
Comprobar los datos en el navegador viene bien, pero el servidor también tiene que revisarlos.  
En una cookie guardaría preferencias, como el tema claro u oscuro.  
No guardaría contraseñas ni datos sensibles en cookies accesibles desde JavaScript.

## Fuentes

- [Plantilla del tema 9 del profesor](https://github.com/DRodero/DWEC_2627/tree/main/tema09_plantilla).
- Enunciado de la tarea 9 facilitado en el campus.

## Uso de IA

He utilizado ChatGPT para preparar el código y un borrador de las explicaciones, y para realizar comprobaciones de la página. He hecho las capturas en mi equipo.
