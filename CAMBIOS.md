# Revisión con la skill "design-taste-frontend" (28-11-2026)

La skill está hecha para páginas de empresas, con fotos, efectos 3D y animaciones al hacer
scroll. Para Rumbo usé solo las reglas que sirven en una app de estudio que tiene que funcionar
sin internet y en una compu modesta. No agregué fotos, efectos ni nada que pese.

## Qué subir a tu repositorio
- `app.js` (reemplaza)
- `style.css` (reemplaza)

Ya incluyen las materias bloqueadas, así que si no subiste `rumbo-bloqueo`, sube estos y listo.
**No tienes que tocar `index.html`.**

## Qué cambió

### 1. "Saltar al contenido" (teclado)
- El primer Tab de la página muestra arriba a la izquierda un botón "Saltar al contenido".
  Con Enter vas directo a la pantalla sin pasar por los 8 botones del menú.
- Al cambiar de sección, el teclado sigue en la pantalla nueva en vez de perderse.
- Se agrega desde `app.js`, por eso no hay que tocar `index.html`.

### 2. Una sola escala de esquinas
Había 7 tamaños distintos de esquinas redondeadas. Ahora hay 5, como variables al inicio de
`style.css`:

| Variable | Tamaño | Dónde |
|---|---|---|
| `--r-xs` | 3px | cuadritos de nivel y de materia |
| `--r-sm` | 8px | letras de las opciones, números del examen, aviso del mouse |
| `--r-md` | 12px | botones, opciones, avisos, campos |
| `--r-lg` | 16px | tarjetas |
| `--r-pill` | redondo | etiquetas y barras |

Si quieres Rumbo más cuadrado o más redondo, cambias esos 5 valores y cambia toda la app.

### 3. Una sola escala de espacios
Los márgenes y rellenos usan solo 4, 8, 12, 16, 24, 32, 48 y 64 px. Antes había valores
sueltos como 6, 10, 14, 18, 20 y 22. Se nota poco: las tarjetas y las opciones respiran un poco
más y todo queda alineado igual en todas las pantallas.

### 4. Detalles
- Las palabras largas de los títulos se cortan con guion en pantallas angostas (en los
  navegadores que lo permiten), en vez de partirse en cualquier letra.
- "Hoy llevas 1 ejercicio" (antes decía "1 ejercicios").

## Lo que no usé de la skill, y por qué
- Fotos reales en cada sección: pesan y necesitan internet.
- Efectos 3D y escenas animadas: tu compu se pondría lenta y no ayudan a estudiar.
- "Una sección por pantalla": es para páginas de presentación, no para una app con listas y
  ejercicios.
- Su revisor de textos: solo entiende inglés.
