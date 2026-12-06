# Rumbo
App de estudio para el ingreso a la universidad.
Pruébala: https://stefano-ag.github.io/Rumbo/

## Cómo está organizado
```
index.html            la página (se queda en la raíz para GitHub Pages)
css/                  estilos: style.css (general) y qui.css (Química)
vendor/katex/         KaTeX y mhchem (fórmulas; código de terceros, no se edita)
js/app.js             la aplicación: pantallas, progreso, simulacros
js/curso.js           motor de cursos compartido por todas las materias
js/matematica/        temario, motor, curso y banco de preguntas
js/fisica/            ídem (fis-motor.js también lo usa Química)
js/quimica/           motor, nomenclatura, editor, figuras, diagnóstico, curso
  catalogos/          elementos, especies, moléculas y reacciones
  datos/              plantillas de preguntas por unidad + ensamblador (data-qui.js)
js/lenguaje/          banco de Lenguaje
pruebas/              pruebas de node: node pruebas/qui-pruebas.js
```
`js/matematica/data-paa.js` no se carga (la PAA matemática está dentro de Matemática).

## Sobre mí
Me llamo *Stefano Ávila* actualmente tengo 20 años. Quiero estudiar computer science porque toda mi vida me ha llamado la atención la tecnología como: las computadoras y los celulares, este interés con los años se fue desarrollando hasta el punto de fascinarme por las apps y programas. Siempre soñé con crear mis propias ideas y esa es la razón de este proyecto para seguir mi camino y mi rumbo para cumplir ese sueño. 

## Diario de aprendizaje
### Día 1 (27-11-2026)
- Aprendí qué son Git, GitHub y un commit.
- Publiqué mi web con GitHub Pages.
- Escribí mi primer archivo en Markdown.
