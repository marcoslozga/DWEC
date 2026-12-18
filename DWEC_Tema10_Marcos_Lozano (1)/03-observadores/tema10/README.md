# Tarea 10 · Cafetería con patrones

**Autor:** Marcos Lozano Gálvez · 2.º DAW · DWEC · Curso 2026-27

La práctica consiste en una cafetería donde se pueden elegir bebidas y extras, y gestionar un pedido. Para abrirla hay que usar Live Server, ya que el JavaScript está dividido en módulos.

## Capturas

### a) Ejercicio 1: los módulos

![Cafetería y consola](capturas/a-modulos.png)

La página carga `app.js` como módulo. Al escribir `crearBebida("cafe")` en la consola aparece un `ReferenceError` porque la función pertenece a un módulo, no al ámbito global del navegador.

### b) Ejercicio 2: mi bebida y mi extra

![Bebida especial y caramelo](capturas/b-especial.png)

Mi bebida es Especial Marcos y cuesta 1,60 €, porque mi nombre tiene seis letras. Le he añadido el extra de caramelo por 0,30 €, así que con ese extra cuesta 1,90 €.

### c) Ejercicio 3: el pedido avisa

![Pedido, firma y registro de avisos](capturas/c-firma.png)

Al quitar una bebida, el pedido avisa a los cuatro observadores. Se actualizan la lista y el total, el contador, el registro de avisos y la firma con mi nombre y el número de bebidas.

## Uso de IA

He utilizado ChatGPT para preparar una propuesta de cambios en la plantilla del profesor y un borrador de estas explicaciones. Quedan pendientes mi revisión del código, las pruebas en mi equipo y las capturas propias.
