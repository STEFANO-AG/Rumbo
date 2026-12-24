---
paths:
  - "*-guia-*.js"
  - "guia.js"
  - "expl-cursos.js"
---
# Lecciones, fichas y explicaciones de Física, Química y Lenguaje
- Siguen `GUIA-EXPLICACIONES.md`; el formato de estas tres materias está en la sección 15.
- Tras cada cambio: `node pruebas/cursos-verificar.js --tema <id>` y, al final, sin filtros (0 fallos).
- Un subtema o una plantilla nuevos no están listos sin lección, ficha y explicación: el verificador lo marca como fallo.
- Archivos de menos de 100 KB: si crece, divide por unidad y agrégalo en `index.html` después de `guia.js`.
- Un dato que cambia (formato de examen, fechas) se toma de `temario-*.js`, no de la memoria.
