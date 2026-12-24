---
paths:
  - "index.html"
---
# Carga de scripts
- El orden de `<script>` importa: cada archivo comprueba los anteriores y, si faltan, escribe un error en la consola.
- Todos los archivos van sueltos en la raíz (sin carpetas `js/` ni `css/`).
- Datos y temarios en `.js` con globales, nunca `.json`: abriendo `index.html` como `file://` no se puede leer JSON.
- `mat-escalera.js` va después de los cuatro `*-curso.js`: se engancha a cada materia al cargar y, si una llega después, se queda sin refuerzo sin dar error (pasó con Química y Lenguaje).
