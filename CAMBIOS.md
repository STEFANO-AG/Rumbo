# Materias bloqueadas hasta hacer su diagnóstico (28-11-2026)

## Qué subir a tu repositorio
Súbelos en la página principal con Add file > Upload files (reemplazan a los actuales):

- `app.js` (reemplaza): ya incluye todo lo de la Entrega 2 y Diseño 1.
- `style.css` (reemplaza): estilos del candado, las tarjetas grises y el aviso.

**No tienes que tocar `index.html`** ni los `data-*.js`. Si todavía no subiste la Entrega 2,
sube también su `data-mat.js`.

## Qué cambió

### 1. Cada materia empieza bloqueada
- Se abre cuando terminas **su** diagnóstico. Si haces el de Matemática, se abre Matemática.
- Si ya habías hecho un diagnóstico antes de esta versión (aunque sea el viejo), esa materia
  ya está abierta.
- Si ya habías practicado una materia que ahora sale bloqueada, tu avance no se borra: vuelve a
  aparecer al hacer su diagnóstico.

### 2. Cómo se ve
- **Materias:** las bloqueadas salen en gris, con borde punteado, un candado y el texto
  "Bloqueada. Se desbloquea con su diagnóstico de N preguntas".
- **Al pasar el mouse** aparece el aviso "Primero haz el diagnóstico de Matemática" (o de
  la materia que sea). También aparece si llegas con la tecla Tab.
- **En el celular no se puede pasar el mouse**, por eso el mismo mensaje está escrito en la
  tarjeta. Al tocarla se abre la pantalla de la materia bloqueada.
- **Pantalla de materia bloqueada:** explica qué falta, tiene el botón "Hacer el diagnóstico"
  y muestra con candado los temas que vas a desbloquear.
- Al terminar el primer diagnóstico de una materia sale **"Desbloqueaste Matemática"**,
  con un botón para ir a la materia.

### 3. Qué se bloquea y qué no
| Se bloquea hasta el diagnóstico | Sigue libre |
|---|---|
| Lecciones, práctica y mini simulacro de esa materia | Los diagnósticos |
| Las misiones de esa materia en Hoy | Simulacro EPN completo y simulacros PAA |
| | Repasos y registro de errores |

Si entras a una lección bloqueada con un enlace (por ejemplo, desde Progreso), te lleva a la
pantalla de la materia bloqueada.

### 4. Hoy
- Sin ninguna materia abierta, arriba sale "Desbloquea tu primera materia" con un botón por
  materia.
- Con alguna abierta, los diagnósticos pendientes entran al plan como misiones. Por ejemplo,
  con Matemática abierta: misión principal de Matemática y misión secundaria "Diagnóstico de
  Física".
- En "Cómo vas" las materias cerradas salen con candado.

## Dónde está en el código
- `app.js`, sección **Materias bloqueadas**: la regla `isUnlocked` (busca un diagnóstico
  terminado de esa materia).
- `app.js`, `lockedSubject()`: la pantalla de materia bloqueada.
  `routes.materia`, `routes.tema` y `routes.practica` la llaman si la materia está cerrada.
- `app.js`, `routes.materias` y `routes.hoy`: tarjetas grises y misiones de diagnóstico.
- `app.js`, `unlockBanner()`: el aviso de "Desbloqueaste…" en el resultado.
- `style.css`, sección **Materias bloqueadas**: gris, candado y el aviso `[data-tip]`.
  El aviso solo existe en pantallas con mouse; en celular no aparece.
