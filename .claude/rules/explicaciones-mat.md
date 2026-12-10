---
paths:
  - "data-mat.js"
  - "mat-expl.js"
  - "mat-fichas.js"
  - "mat-glosario.js"
---
# Explicaciones de Matemática
- Toda explicación nueva o rehecha va en formato 2 (`sol.v === 2`) y sigue `GUIA-EXPLICACIONES.md`.
- No se cambian enunciados, opciones, claves ni dificultad: `node pruebas/mat-verificar.js` lo compara con `pruebas/mat-huella.json`. No regeneres la huella sin aprobación de Stefano.
- Cuentas y símbolos siempre dentro de `$…$`: así se verifican y tienen burbuja.
- KaTeX: `\htmlData` solo se confía con el dato `data-g` (TRUST en fis-motor.js). No abras más el TRUST.
- Al terminar un lote: `node pruebas/mat-verificar.js --avance`.
