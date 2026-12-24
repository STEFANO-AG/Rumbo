---
paths:
  - "fis-motor.js"
  - "mat-motor.js"
  - "qui-motor.js"
  - "qui-fig-*.js"
  - "style.css"
---
# Diseño: que nada se vea encimado, pegado ni cortado

- Después de tocar fórmulas, figuras o estilos: `node pruebas/diseno-choques.js --figuras --ancho 360,1366`. Mide la tinta de cada texto en todas las pantallas y preguntas; tiene que salir «Todo limpio». Para ir más rápido: `--solo mat` o `--filtro mt03`.
- Toda fórmula pasa por `RFIS.km` / `RFIS.tex`. Ahí se separan los renglones altos (`aire`), se pega el punto a su fórmula (`pegar`), se decide dónde puede partirse (`agrupar`) y crecen los paréntesis con fracciones (`crecer`). No pongas `\\[6pt]` a mano en los datos: en KaTeX ese espacio es un mínimo, no se suma al alto de la fracción.
- Una frase no va dentro de `\text{…}` en los datos nuevos: no pasa de renglón en el celular. `L.pasos` y `L.tex` convierten las que ya existen.
- Figuras: el tamaño de letra va por clase (`fl-s`), porque `.fl` en el CSS le gana al atributo `font-size`. Las etiquetas se ponen con los ayudantes `lugar`, `muestras` y `muestrasArco` (Matemática) o `dim` (Física), y los números de los ejes se dibujan después de las curvas para que el halo los tape.
