# Matemática adaptativa para la EPN y la PAA de la USFQ (01-12-2026)

Matemática ahora funciona como Física. Tiene un diagnóstico que se adapta, un curso que se ordena solo, tests para saltar temas y ejercicios que cambian en cada intento. Un solo temario sirve para los dos exámenes.

## Qué subir a tu repositorio
Súbelos con Add file > Upload files. Los que ya existen se reemplazan.

| Archivo | Qué es |
|---|---|
| `index.html` (**reemplaza**) | Carga los archivos nuevos. **Hay que subirlo.** |
| `app.js` (reemplaza) | Conecta los dos cursos, el objetivo (EPN, USFQ o Ambos) y los simulacros nuevos. |
| `style.css` (reemplaza) | Estilos del editor de respuestas, la cuadrícula PAA, las figuras y el informe. |
| `data-mat.js` (reemplaza) | Todo el contenido nuevo de Matemática. |
| `temario-mat.js` (nuevo) | **El temario en un solo archivo de configuración**, con las etiquetas [EPN], [PAA] o [AMBOS] de cada subtema. |
| `mat-motor.js` (nuevo) | Aritmética exacta, figuras de matemática, soluciones tipo pizarra y el editor de respuestas. |
| `mat-curso.js` (nuevo) | Diagnóstico, informe y simulacros de Matemática. |
| `curso.js` (nuevo) | El motor del curso adaptativo, ahora compartido por Física y Matemática. |
| `fis-curso.js`, `fis-motor.js`, `temario-fis.js` (reemplazan) | Física sobre el motor compartido. El contenido de Física no cambia. |

No toques `data-fis.js`, `data-qui.js`, `data-len.js`, `katex.min.js` ni `katex.css`: no cambiaron.

**`data-paa.js` ya no se usa.** La parte matemática de la PAA está dentro de Matemática. Puedes borrarlo o dejarlo: `index.html` ya no lo carga.

**Tu progreso no se pierde**, pero **tienes que repetir el diagnóstico de Matemática**. El anterior medía la Matemática vieja. En tu historial queda como "versión anterior".

## 1. Objetivo y temario
En la página de Matemática eliges **EPN**, **USFQ (PAA)** o **Ambos**. Ambos viene marcado por defecto.
- Con **Ambos**, la ruta pone primero lo que entra en los dos exámenes y después lo propio de cada uno.
- Con **EPN** o con **USFQ**, la ruta deja fuera lo del otro examen. Se mantiene si es prerrequisito de algo que sí necesitas.

Cada subtema muestra su etiqueta.

| Parte | Subtemas | Etiquetas |
|---|---|---|
| Nivel 0 · Bases | 5 | Ambos |
| Unidad 1 · Números y aritmética | 7 | 3 Ambos, 4 PAA |
| Unidad 2 · Expresiones algebraicas | 5 | 1 Ambos, 2 EPN, 2 PAA |
| Unidad 3 · Ecuaciones e inecuaciones | 6 | 4 Ambos, 1 EPN, 1 PAA |
| Unidad 4 · Funciones | 3 | PAA |
| Unidad 5 · Geometría plana | 10 | 3 Ambos, 2 EPN, 5 PAA |
| Unidad 6 · Trigonometría y geometría analítica | 6 | EPN |
| Unidad 7 · Estadística y probabilidad | 3 | PAA |
| Nivel 2 · Integración tipo examen | 1 | Ambos |

Son **46 subtemas y 299 plantillas**. Todo es sin calculadora.

Las identidades de suma y de ángulo doble están apagadas porque la guía 2026-B no las pide. Se encienden en `temario-mat.js`, en `activar`, y suman 2 plantillas más.

Lo que apruebes en Matemática cuenta para el Nivel 0 de Física: despejes, proporciones, notación científica y trigonometría.

## 2. Diagnóstico
- Está inspirado en cómo miden ALEKS, ACCUPLACER, MDTP y el índice de certeza (CRI). **No se copió ninguna pregunta**: todas son originales y miden lo mismo.
- Dura **75 minutos como máximo** y se puede pausar para seguir otro día. Tiene **35 preguntas como máximo**, y en la mayoría escribes la respuesta.
- Tiene 6 niveles: Bases, Aritmética y datos, Álgebra elemental, Álgebra intermedia y funciones, Geometría, y Trigonometría y analítica.
  - Empieza en Álgebra elemental.
  - Si vas bien sube; si vas mal baja.
  - Cada subtema se prueba con 3 preguntas.
- **Inferencia:**
  - Si dominas un tema avanzado, sus prerrequisitos se dan por probables y se confirman con 1 pregunta.
  - Si fallas una base, no se evalúan los temas que dependen de ella.
- En cada respuesta marcas tu certeza del 1 al 5. El error se clasifica como conceptual, de procedimiento, de signo, de lectura o de cálculo.
- **Ubicación de cada subtema:**
  - menos de 60 % → empiezas por la teoría;
  - de 60 % a 84 % → práctica guiada;
  - 85 % o más → dominado.

  Un error conceptual dado con certeza alta impide el "dominado".

## 3. Informe del diagnóstico
- **Mapa de prerrequisitos** por nivel, con cada subtema marcado como dominado, dominado probable, listo para aprender o bloqueado. Los bloqueados esperan a sus prerrequisitos.
- Tus **errores típicos**: cada idea equivocada sale con su explicación y un botón "Corregir esta idea".
- El **plan**: por dónde empiezas, los primeros subtemas y las horas estimadas.
- Una **estimación EPN** sobre 1000 y una **estimación PAA** en aciertos sobre 50, como rango. Las dos dicen **"orientativa, no oficial"**. La de la PAA no se convierte a la escala oficial porque no hay una tabla validada.
- Puedes **repetir el diagnóstico por unidad** cuando quieras medir tu avance.

## 4. Curso
- Cada subtema tiene 8 pasos:
  1. clase tipo pizarra;
  2. ejemplos resueltos;
  3. preguntas de comprensión;
  4. práctica guiada con pistas;
  5. práctica independiente en 3 niveles;
  6. errores frecuentes;
  7. test del subtema;
  8. repasos a los 1, 3, 7 y 14 días.
- **"Hacer test para saltar este tema"** aparece en cada subtema y en la tarjeta de tu ruta.
  - El test tiene al menos una pregunta de comprensión, una de procedimiento y una de aplicación con varios pasos.
  - Se aprueba con 85 % y sin errores conceptuales dados con certeza alta.
- Se puede **exonerar una unidad entera**. Si fallas algunos subtemas, solo esos quedan por estudiar. Puedes reintentar después de 24 horas o después de practicar.

## 5. Ejercicios
- **Son originales**, en el estilo de Stewart (precálculo), Moise y Downs (geometría) y Lehmann (analítica). No se copió ningún enunciado de libros ni de pruebas oficiales.
- **Los datos cambian en cada intento** y la respuesta se calcula exacta, con fracciones, radicales y π. **Nunca se repite un ejercicio para el mismo usuario.**
- **Los distractores salen de errores típicos**, por ejemplo (a + b)² = a² + b², olvidar el signo o usar el diámetro como radio.
- **El editor de respuestas funciona como en papel**:
  - número, fracción apilada, radical, π, grados, par ordenado, conjunto de soluciones o intervalo con corchetes y ∞;
  - acepta formas equivalentes: 0,5 = 1/2 y 2√3 = √12, si el enunciado no pide una forma;
  - si prefieres, puedes ver opciones.
- Cada solución sigue este orden: qué piden → estrategia → pasos con la operación anotada → resultado → comprobación.

## 6. Simulacros
- **EPN Matemática:** 30 preguntas, 90 minutos y 4 opciones. El resultado sale sobre 1000 puntos.
- **PAA Razonamiento Matemático:**
  - 2 secciones de 25 preguntas, de 30 y de 35 minutos;
  - 5 opciones (A–E), más 5 preguntas por sección con **respuesta en cuadrícula de 4 columnas**, que acepta fracción o punto decimal.
- Si tu objetivo es Ambos, el siguiente simulacro sugerido alterna entre EPN y PAA.

## 7. Presentación
- Las fórmulas se ven como en la pizarra. Se escribe "sen".
- En el estilo EPN se usa coma decimal. En la PAA se usa punto, como en el examen.
- Las figuras se dibujan con los datos del ejercicio y tienen texto alternativo. Cuando no están a escala, el enunciado lo dice.
- Se revisaron las 77 figuras en modo claro y oscuro. Ningún rótulo queda encimado ni cortado.
- Funciona en modo oscuro y en celular.

## 8. Cómo se probó
| Criterio | Resultado |
|---|---|
| Un usuario de nivel bajo recibe todo el Nivel 0 | Con 15 preguntas, los 5 subtemas de Bases quedan en "empieza por la teoría". |
| Un usuario avanzado puede saltarse todo | Con 32 preguntas sube hasta Trigonometría y todos los subtemas quedan dominados. Los tests para saltar y la exoneración de unidades funcionan. |
| No se repiten ejercicios | 34 ejercicios seguidos de un mismo subtema: 0 repetidos. |
| Formato de simulacros | EPN: 30 preguntas, 90 min, 4 opciones, sobre 1000. PAA: 2 × 25, 30 y 35 min, 5 opciones y cuadrícula. |
| Respuestas correctas | Se generaron 41 096 ejercicios sin fallas. 31 069 se verificaron con SymPy: 0 incorrectos. |
| Editor | 0 respuestas correctas rechazadas y 0 incorrectas aceptadas. |
| Física sigue igual | 11 pruebas de Física sin errores. |

## Capturas
- `vista-tu-ruta-matematica.png`: selector de objetivo, ruta y etiquetas
- `vista-diagnostico-intro.png` y `vista-diagnostico-celular.png`: diagnóstico
- `vista-informe-diagnostico.png`: informe con mapa, errores típicos y estimaciones
- `vista-subtema-8-pasos.png` y `vista-practica-editor.png`: curso y editor
- `vista-cuadricula-paa-celular.png`: cuadrícula PAA en celular, en modo oscuro
- `vista-figuras-modo-claro.png` y `vista-figuras-modo-oscuro.png`: muestra de las figuras
