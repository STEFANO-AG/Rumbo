# Diseño 1 · Pulido con Impeccable y las skills de Emil Kowalski (28-11-2026)

## Qué subir a tu repositorio
Súbelos en la página principal con Add file > Upload files (reemplazan a los actuales):

- `app.js` (reemplaza): íconos nuevos, menú del celular, tarjetas y accesibilidad.
- `style.css` (reemplaza): colores con mejor contraste, celular, modo oscuro y animaciones.

**Esta vez no tienes que tocar `index.html`.** El ícono del menú (☰) lo cambia `app.js`
solo, y el color de la barra del navegador en el celular también lo pone `app.js`.
Los archivos `data-*.js` no cambian. Tu progreso guardado no se pierde.

## Cómo se hizo
1. **Auditoría (Impeccable):** se revisaron 14 pantallas en computadora, celular y modo
   oscuro, y se midió el contraste de cada color. El lanzador automático de Impeccable
   no pudo correr (necesita internet que este entorno no tiene), así que la auditoría se
   hizo leyendo el código y las capturas.
2. **Pulido (Impeccable, modo "Operate"):** Rumbo es una herramienta de estudio, así que
   el diseño debe ser tranquilo: color solo para lo importante, movimiento solo para
   mostrar un cambio, todo consistente.
3. **Detalles (skills de Emil):** respuesta al tocar botones, celular, casos extremos
   (nombres largos, pantallas de 360 px) y movimiento reducido.

### Puntaje de la auditoría (0 a 4 en cada área)
| Área | Antes | Después | Qué faltaba |
|---|---|---|---|
| Accesibilidad | 2 | 3 | Tarjetas que no se podían abrir con el teclado, botón "Restaurar copia" inalcanzable, etiquetas con poco contraste |
| Rendimiento | 4 | 4 | Ya era liviano; sigue sin librerías ni fuentes externas |
| Tema y colores | 2 | 4 | Íconos emoji distintos en cada sistema, modo oscuro con barras de desplazamiento claras |
| Celular | 2 | 4 | Tablas que se salían de la pantalla, menú sin fondo ni forma de cerrarlo tocando fuera |
| Coherencia del diseño | 3 | 4 | Bordes de color solo a un lado, etiquetas encima de los títulos, dificultad 1–3 dibujada sobre 5 |

Accesibilidad queda en 3 porque falta probarla con un lector de pantalla de verdad.

## Qué cambió (antes, después y por qué)
| Antes | Después | Por qué |
|---|---|---|
| Íconos emoji en el menú (☀📚⏱…) | Íconos de línea propios, todos del mismo grosor | Los emoji cambian según Windows, Mac o celular y no toman el color del tema |
| Tarjetas con un borde grueso de color a la izquierda y una etiqueta encima del título | Título primero y debajo un cuadrito de color con la materia | Se lee mejor: primero qué es, después de qué materia |
| "Cómo vas" con 5 tarjetas con un número grande (casi siempre 0) | Una lista con barra por materia | Muestra lo mismo ocupando la mitad y se compara mejor |
| Al corregir, solo verde y rojo | Además ✓ "Correcta" y ✗ "Tu respuesta" | Quien no distingue rojo de verde también entiende el resultado |
| Dificultad (1 a 3) dibujada con 5 cuadritos | 3 cuadritos | Antes parecía que todo era fácil |
| Tablas de Progreso y Ajustes se salían de la pantalla del celular | Se deslizan de lado dentro de su tarjeta | La página ya no se mueve de lado |
| Menú del celular sin fondo; no se cerraba tocando fuera | Fondo oscuro, se cierra tocando fuera o con Esc | Comportamiento normal de un menú en el celular |
| En el examen, los 25–30 números ocupaban media pantalla del celular y quedaban tapados por la barra superior | Una sola fila que se desliza y siempre muestra la pregunta actual | Más espacio para la pregunta |
| Los botones no reaccionaban al presionarlos | Se encogen un poco (3%) al presionar, en 0,16 s | Se siente que la app respondió |
| Efectos de "pasar el mouse" también en el celular (se quedaban pegados) | Solo con mouse | En pantallas táctiles no existe "pasar el mouse" |
| Tema claro u oscuro | Claro, oscuro o **según el sistema** (nuevo por defecto para perfiles nuevos) | Para estudiar de noche sin acordarte de cambiarlo |
| Algunos colores con poco contraste (Física, Química, enlaces) | Colores un poco más oscuros en modo claro | Todos los textos pasan el mínimo de contraste (4,5 a 1) |
| "Nivel medio 0.2" | "nivel 0,2" | Igual que los decimales de los ejercicios |
| Con "reducir movimiento" activado, se quitaban todas las transiciones | Se quitan solo los movimientos; los cambios de color siguen | Así lo recomiendan las guías de accesibilidad |

### Para quien usa el teclado
- Al elegir una opción, el foco se queda en esa opción (antes se perdía al inicio de la página).
- Al comprobar, la vista baja a la corrección (en el celular quedaba escondida abajo).
- Los números del examen dicen "Pregunta 3, contestada, marcada para revisar".

## Para que lo entiendas en el código
- **Íconos:** en `app.js`, busca `ICON_PATHS`. Cada ícono es un dibujo SVG de 24×24 hecho
  con líneas. La función `icon('hoy')` lo convierte en HTML. Para cambiar un ícono solo
  cambias su dibujo ahí.
- **Colores:** en `style.css`, al inicio, están todos los colores como variables
  (`--accent`, `--mat`, `--mat-soft`…). El bloque `[data-theme="dark"]` repite las mismas
  variables con los valores del modo oscuro. Si cambias un color ahí, cambia en toda la app.
- **Animaciones:** `--dur:160ms` y `--ease-out` en `style.css`. La regla
  `.btn:active{transform:scale(.97)}` es la que encoge el botón al presionarlo.
- **Celular:** todo lo que está dentro de `@media (max-width:820px)` solo se aplica en
  pantallas angostas, y `@media (hover:hover) and (pointer:fine)` solo cuando hay mouse.
