---
paths:
  - "index.html"
---
# Carga de scripts
- El orden de `<script>` importa: cada archivo comprueba los anteriores y, si faltan, escribe un error en la consola.
- Carpetas: `css/`, `vendor/katex/`, `js/` (app.js, curso.js) y `js/<materia>/` (Química con `catalogos/` y `datos/`). `index.html` queda en la raíz (GitHub Pages).
- Archivo nuevo o movido: añade su ruta a `index.html` y, si su carpeta es nueva, a `CARPETAS` en `pruebas/rutas.js`.
- Datos y temarios en `.js` con globales, nunca `.json`: abriendo `index.html` como `file://` no se puede leer JSON.
