---
paths:
  - "repaso.js"
  - "curso.js"
  - "temario-*.js"
  - "mat-escalera.js"
---
# Repasos espaciados
- Hay dos versiones. La v2 (`repaso.js`) se activa solo si el temario trae el bloque `"repaso"`; hoy solo `temario-mat.js`. Fís, Quí y Len siguen con la v1 (1, 3, 7, 14 días y «repasos completos»).
- Reglas = funciones puras en `repaso.js`; las sesiones y pantallas en `curso.js` (bloque `if (RV)`). Cambia una regla en `repaso.js` y corre `node pruebas/mat-repasos.js`; la UI con `node pruebas/mat-repasos-navegador.js` (Playwright).
- En v2 `rev[tid].due` nunca es `null` (mantenimiento). `migrate()` de una materia devuelve true si cambió algo y `app.js` guarda: sin eso una migración con fecha relativa se repetiría en cada carga.
- Fechas: sumar días con `addDays` (calendario), no `n * DAY`.
- Matemática tiene además la escalera (`mat-escalera.js`). Un subtema está en un solo sistema a la vez: `EXT.enEscalera(tid)` pausa su repaso espaciado y `EXT.escDominado(tid)` lo devuelve. Las sesiones de repaso v2 llevan `sinEscalera: true`. Prueba: `node pruebas/mat-integracion-navegador.js`.
- Fecha del examen: solo `S.profile.examDate`, y se cambia solo con `A.setExamDate(v)` (avisa a cada materia con `onExamDate`).
