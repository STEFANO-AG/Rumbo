# Explicaciones de Matemática: fundaciones del formato nuevo (10-12-2026)

Fases 1 y 2 del encargo «Explicaciones que cualquiera pueda entender (v3)». Los ejercicios no cambiaron (la verificación lo comprueba).

## Muestras (Fase 2)
- `mt15-2` porcentajes sucesivos, `mt31-4` problema de planteamiento (4 variantes) y `mt53-5` triángulo isósceles, con la figura junto a los pasos.
- Orden de las explicaciones elegible en `temario-mat.js` (`explicaciones.orden`: `general` o `concreto`). Los casos que no se hacen de cabeza usan siempre `concreto`.
- Fichas: cambios porcentuales sucesivos, porcentaje como multiplicador, plantear una ecuación de primer grado y triángulo isósceles.

## Qué trae
- **Formato 2 de explicación** (`mat-expl.js`): Qué piden, Método enlazado a su ficha, pasos cortos con un «¿Por qué?» plegado en cada uno, Respuesta tomada de la opción correcta (siempre con su formato), Estrategia de examen, Comprobación y «Si elegiste…» por opción con el paso marcado («Aquí estuvo el error», sin abrir nada solo). Si aciertas, los errores van en «Errores comunes», plegado. Orden `general` o `concreto` para comparar en la Fase 2. Las 328 explicaciones viejas siguen funcionando hasta migrarlas.
- **Burbujas de símbolos** (`mat-glosario.js`): ∠, m∠, △, segmento, recta, ≅, ∼, ∥, ⊥, √, π, |x|, sen, cos, tan. Se marcan solas dentro de las fórmulas. Subrayado punteado; mouse, teclado (Esc cierra) y toque; una sola a la vez; no tapan el símbolo.
- **Fichas** (`mat-fichas.js`) en un panel: al costado en computadora (el ejercicio sigue usable), desde abajo en el celular con botón grande. El botón «atrás» del navegador cierra el panel; las relacionadas se abren en el mismo panel con «← Ficha anterior». Dos fichas de ejemplo.
- **Formulario** (`#/formulario`, en el menú): todas las fichas con búsqueda y filtros por tema y examen.
- **«¿Te quedó claro? Sí / Me perdí en el paso N»** al final de cada explicación nueva. Se guarda en tu progreso (sin servidor) y la lista sale en el Formulario.
- **Verificación automática** (`node pruebas/mat-verificar.js`): recorre las 299 plantillas con 40 semillas, evalúa con aritmética exacta cada igualdad numérica de las explicaciones y fichas, revisa partes obligatorias, enlaces, burbujas y KaTeX, y compara enunciados, opciones, claves y dificultad con `pruebas/mat-huella.json`. Avisa por frases largas, palabras prohibidas, más de 6 pasos y «¿Por qué?» largos.
- **Guía de redacción** (`GUIA-EXPLICACIONES.md`) y **registro de avance** (`AVANCE-EXPLICACIONES.md`, se genera con `--avance`).

## Cambios en archivos existentes
- `fis-motor.js`: KaTeX confía en `\htmlData` solo con el dato `data-g` (KaTeX 0.16.47, posterior a la 0.16.21).
- `app.js`: cada opción guarda su id de error (`err`); `msol(q, sel)` pasa la opción elegida; Formulario en el menú.
- `curso.js`: pasa la opción elegida a la explicación y no repite el aviso de error si la explicación nueva ya lo explica.
- `data-mat.js`: los distractores aceptan `e` (id de error); pistas para el formato nuevo.

## Límites conocidos
- Las igualdades con letras (`2x = 10`) no se pueden evaluar solas: las protege la comprobación en el enunciado.
- Dentro de las fórmulas, el lector de pantalla lee la versión MathML; la burbuja es visual y por teclado.
