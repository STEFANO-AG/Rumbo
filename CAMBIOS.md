# Bienvenida animada y nuevo lema (28-11-2026)

## Qué subir a tu repositorio
- `app.js` (reemplaza)
- `style.css` (reemplaza)

Ya incluyen las materias bloqueadas y la revisión de diseño, así que si no subiste esos zips,
con este basta.

## Cambios en `index.html` (los haces tú)
Busca estas dos líneas y cambia solo el texto:

1. En `<head>`:
   - Antes: `<title>Rumbo · Preuniversitario USFQ + EPN</title>`
   - Después: `<title>Rumbo · Tu preparación para la universidad</title>`
2. En el menú (`<div class="logo">`):
   - Antes: `<div class="logo">Rumbo<small>Preuniversitario USFQ + EPN</small></div>`
   - Después: `<div class="logo">Rumbo<small>Tu preparación para la universidad</small></div>`

Si tu `README.md` también dice "Preuniversitario", cámbialo ahí. En `app.js` ya no aparece.

## Qué cambió

### 1. Bienvenida en tres pasos
La primera vez que se abre Rumbo sale una pantalla completa, sin el menú, con fondo azul y
una tarjeta:

1. **Tu nombre.** Mientras escribes aparece "Mucho gusto, Stefano." Sin nombre no avanza.
2. **Qué es Rumbo.** Un programa gratis para prepararte para la universidad, en cuatro puntos:
   diagnóstico y materias que se desbloquean, la misión de cada día, los repasos y los
   simulacros.
3. **Elige tu curso.** Por ahora solo está el **Curso mixto USFQ + EPN**, con sus materias.
   El botón "Empezar" se activa cuando lo eliges.

Al tocar "Empezar", la bienvenida se desvanece y entras a Hoy. Hasta elegir un curso no se
puede entrar a ninguna otra pantalla.

- Hay botón **Atrás** en los pasos 2 y 3.
- Funciona igual en el celular, con el teclado (Tab, Enter y Espacio) y en modo oscuro.
- **Ya tenías nombre de antes:** verás la bienvenida una vez, con tu nombre ya puesto, para
  elegir el curso. Tu progreso no cambia.
- **Ajustes > Perfil** muestra tu curso y tiene un botón "Ver la bienvenida otra vez".

### 2. Animaciones
- La tarjeta y el logo suben y aparecen suavemente al abrir.
- En cada paso el texto entra escalonado, un bloque tras otro.
- Al avanzar, el paso sale hacia la izquierda y el nuevo entra desde la derecha. Al ir hacia
  atrás es al revés.
- La tarjeta cambia de alto con una transición, sin saltos.
- Detrás hay un brillo grande que se mueve muy despacio. Solo usa `transform`, así que no pone
  lenta la compu.
- Si tu sistema tiene activado "reducir movimiento", todo aparece con un fundido corto, sin
  desplazamientos.

`vista-bienvenida-animada.gif` muestra el recorrido completo.

## Dónde está en el código
- `app.js`, sección **Bienvenida**: `COURSES` (la lista de cursos, para agregar otros después)
  y `routes.bienvenida` (los tres pasos, `goStep` para cambiar de paso y `finish` para entrar).
- `app.js`, `render()`: si no hay curso elegido, muestra la bienvenida.
- `style.css`, sección **Bienvenida**: el fondo, la tarjeta, los pasos y las animaciones
  (`@keyframes intro-in`, `intro-drift`, `app-in`).
