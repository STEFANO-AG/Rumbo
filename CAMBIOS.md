# Animaciones suaves (29-11-2026)

## Qué subir a tu repositorio
- `app.js` (reemplaza)
- `style.css` (reemplaza)

Ya incluyen todo lo anterior: materias bloqueadas, revisión de diseño y bienvenida. No hay
que tocar `index.html` (solo las dos líneas del lema, si todavía no las cambiaste).

## Dónde hay animación y para qué
Seguí las reglas de animación de Emil Kowalski: animar solo cuando ayuda a entender qué pasó,
que sea corto (menos de 300 ms) y que no frene a quien usa la app todos los días.

| Dónde | Qué hace | Para qué |
|---|---|---|
| Al cambiar de sección (Hoy, Materias, Simulacros...) | Los bloques aparecen de arriba abajo: 220 ms cada uno, 30 ms entre uno y otro | Que el cambio de pantalla no sea un salto brusco |
| Tarjetas (Materias, Simulacros, misiones de Hoy) | Entran una tras otra | Se lee el orden |
| Lecciones | "Al terminar podrás", "Explicación", "Ejemplo" y "Errores frecuentes" entran en ese orden | Acompaña el orden de lectura |
| Práctica | La corrección, la pista y las marcas "Correcta / Tu respuesta" aparecen suave (200 ms) | Se nota que la app respondió |
| Subir de nivel | En el resumen, los cuadritos nuevos se encienden uno tras otro con un pequeño rebote, y sale "¡Subiste al nivel 4!" | Celebrar un logro (pasa pocas veces, por eso aquí sí hay rebote) |
| Tarjetas de Materias al pasar el mouse | Se levantan 2 px | Muestra que se pueden abrir (solo con mouse) |
| Resumen de práctica y de repaso | Entra igual que una sección nueva | Que el resultado no aparezca de golpe |

También corregí la bienvenida: dos transiciones usaban `ease-in`, que se siente lento al
empezar. Ahora usan la misma curva que el resto de la app (`--ease-out`).

## Dónde no puse animación, a propósito
- **Pasar de una pregunta a la siguiente:** lo haces cientos de veces y muchas veces con Enter.
  Con animación se sentiría lento.
- **Números del examen y botones del menú:** se usan todo el tiempo.
- **Barras de progreso y tablas:** son datos que estás leyendo; moverlos solo distrae.
- **Redibujar la misma pantalla** (elegir una opción, marcar "¿qué pasó?"): no repite la entrada.

## Cuidados
- Solo se animan `opacity` y `transform`, que son livianos: no ponen lenta la compu ni el celular.
- Puedes hacer clic mientras algo entra; nada te hace esperar.
- Con "reducir movimiento" activado en tu sistema, todo es solo un fundido, sin desplazamientos,
  y las tarjetas no se levantan.

## Dónde está en el código
- `app.js`: `enterView()` (pone el orden de entrada de cada bloque) y `setView()` (al
  redibujar, quita la entrada). En la práctica, `st.anim` marca el momento en que aparece la
  corrección. `dots()` recibe el nivel anterior para saber qué cuadritos son nuevos.
- `style.css`, sección **Entradas suaves**: `@keyframes page-in`, `pop-in` y `dot-on`.
  Al final del archivo está la versión con movimiento reducido.

`vista-animaciones.gif` muestra el recorrido: Hoy → Materias → Física → lección → práctica →
subir de nivel.
