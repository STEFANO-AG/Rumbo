---
paths:
  - "len-*.js"
  - "data-len*.js"
  - "temario-len.js"
  - "len.css"
---
# Lenguaje
- Pruebas: `node pruebas/len-textos.js`, `node pruebas/len-harness.js` (0 fallos, 0 avisos). Tras cambiar preguntas: `OUT=/tmp/x SHUF=1 node pruebas/len-export.js` y revisión ciega (otra pasada que no ve la clave).
- Las opciones van con la correcta primero en `o`; el motor baraja. Cuida que la correcta no sea siempre la más larga.
- En el texto de una pregunta, `{l:cita}` se ve como «línea N» sin la cita: dentro de una oración usa `{v:cita}` («cita» (línea N)).
- Un generador de formato PAA tiene 6 copias ocultas (id + c1…c6) para los simulacros; la práctica no las ve.
- Textos y preguntas originales; datos de los textos expositivos verificados y anotados en `verif`.
