---
paths:
  - "qui-*.js"
  - "data-qui*.js"
  - "temario-qui.js"
  - "pruebas/**"
---
# Química
- Pruebas: `node pruebas/qui-pruebas.js --semillas 200` y `node pruebas/qui-t-regresion.js` (Mat y Fís deben salir idénticas). Con 20 semillas fallan 2 pruebas de variedad: sus umbrales son para 200; no es un error.
- `qui-mol.css` ya no existe (se unió a `qui.css`); las menciones en comentarios son inofensivas.
- Los datos (masas, electronegatividades, radios) se escribieron de memoria y no se han cotejado con Chang.
