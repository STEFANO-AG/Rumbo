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
- Números mixtos dentro de una igualdad se escriben como suma (`2 + \dfrac{7}{20}`): la verificación lee `2\tfrac{7}{20}` como multiplicación. Nombra el mixto fuera de la igualdad («que se escribe …»).
- Pasos con `opcion`: van al final y en el orden de `base.o`, para que el número de paso de «Si elegiste…» no cambie al ocultar opciones.
- La corrida completa de `mat-verificar.js` muestra solo 60 avisos: revisa los avisos con `--tema mtXX` de cada subtema tocado.
- En igualdades, el verificador lee `2\tfrac{1}{2}` como producto. Escribe el mixto como `2 + \dfrac{1}{2}` dentro de la igualdad y usa `\tfrac` solo fuera de ella.
