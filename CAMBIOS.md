# Revisión con la skill "ui-ux-pro-max" (29-11-2026)

## Qué subir a tu repositorio
- `app.js` (reemplaza)
- `style.css` (reemplaza)

Ya incluyen todo lo anterior: materias bloqueadas, diseño, bienvenida y animaciones.

## Qué revisé
Pasé Rumbo por la lista de control de la skill: accesibilidad, contraste, tamaños táctiles,
celular en vertical y horizontal, texto agrandado al 200 %, modo oscuro y movimiento reducido.

| Punto | Resultado |
|---|---|
| Contraste del texto en claro y oscuro (4.5:1 o más) | Bien |
| Íconos SVG de una sola familia, sin emojis | Bien |
| Celular en horizontal: nada se sale de la pantalla | Bien |
| Texto al 200 %: nada se sale de la pantalla | Bien |
| Movimiento reducido | Bien |
| Etiquetas para lector de pantalla y el color no es la única señal | Bien |
| **Botones que se tocan en el celular (mínimo 44 px)** | **Corregido** |
| **Lo enfocado con Tab tapado por las barras fijas** | **Corregido** |

## Qué cambió
1. **Botones más fáciles de tocar en el celular.** Los botones chicos (mini simulacros,
   filtros de errores, tema), los chips de "¿qué pasó?", el enlace "volver" y los números del
   examen medían de 32 a 40 px. En celular y tablet ahora miden al menos 44 px, que es lo mínimo
   para tocarlos con el dedo sin fallar. En la compu se ven igual que antes.
2. **Lo enfocado ya no queda debajo de las barras fijas.** En el celular la barra de arriba
   (y en el examen, la barra con el tiempo y los números) podía tapar el botón al que llegabas
   con Tab. Ahora la página deja ese espacio libre al desplazarse.

## Dónde está en el código
- `style.css`, sección **Revisión con la skill ui-ux-pro-max**: `scroll-padding-top` y los
  tamaños mínimos táctiles.
- `app.js`, `routes.examen`: guarda el alto real de la barra del examen en `--sticky`, y lo
  borra al salir.
