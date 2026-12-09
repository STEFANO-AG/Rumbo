# Matemática: repasos que no terminan, segunda oportunidad y repaso mezclado (09-12-2026)

Antes, un subtema de Matemática dejaba de repasarse a los 14 días y no volvía nunca, salvo en un simulacro. En 3 o 4 meses de estudio eso significa olvidar lo del principio. Ahora los repasos siguen hasta el examen y aprovechan lo que la investigación sobre aprendizaje dice que funciona. **Solo cambia Matemática:** Física, Química y Lenguaje siguen con 1, 3, 7 y 14 días.

## Qué cambia para el estudiante
- **Los repasos no terminan.** Cada subtema aprobado vuelve a los 1, 3, 7, 14, 30 y 60 días, y después cada 60 días (mantenimiento).
- **Fecha del examen** (en Repasos). Con ella ningún repaso cae después del examen: los que caerían después se adelantan a su última semana (entre 7 y 3 días antes), repartidos en varios días.
- **Segunda oportunidad.** Si fallas un ejercicio en un repaso, ves la solución y la idea clave del subtema (la idea y la regla de la clase). Al final del repaso te toca otro ejercicio de ese subtema, con otros datos.
- **La certeza cuenta.** Todo bien y seguro: subes un paso. Bien pero dudando: repites el intervalo, y la próxima vez que salga bien subes. Una mal: bajas un paso y vuelve en 2 días. Todo mal: vuelve mañana. El subtema solo se reabre si también fallas la segunda oportunidad (antes bastaba un fallo).
- **Siempre mezclado.** Si hoy te tocan menos de 3 subtemas, se suma uno aprobado (primero de la misma unidad) para que haya que distinguir qué método usar. Si sale bien no cambia su calendario; si sale mal, vuelve pronto.
- **Repaso mezclado** (`#/mezcla/mat`): un ejercicio de cada subtema aprobado, empezando por los más débiles, con corrección inmediata y segunda oportunidad. Hoy lo recomienda cada semana desde 4 semanas antes del examen y cada 3 días en la última semana; sin fecha, cada 2 semanas.

## En qué se basa
- **Espaciado** (efecto muy probado): el mejor intervalo entre repasos crece con el tiempo que falta para el examen; para un examen a un año, entre 5 y 10 % de ese tiempo ([Cepeda y otros, 2008](https://pubmed.ncbi.nlm.nih.gov/19076480/)). La guía del IES pide volver a lo importante después de varias semanas e idealmente varios meses ([Pashler y otros, 2007](https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf)). Un metaanálisis no encontró ventaja clara de intervalos que crecen frente a intervalos iguales, pero sí una fuerte de espaciar frente a amontonar ([Latimier y otros, 2021](https://link.springer.com/10.1007/s10648-020-09572-8)): lo importante es que los repasos sigan, no la escalera exacta.
- **Intercalado en matemática:** en un ensayo con 54 cursos y 787 estudiantes, la práctica mezclada sacó 61 % frente a 38 % de la práctica por bloques en un examen un mes después ([Rohrer y otros, 2020](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf)). La razón principal: mezclar obliga a elegir la estrategia, no solo a ejecutarla. Los autores recomiendan repasos mezclados antes de los exámenes y corrección inmediata.
- **Recuperación sucesiva:** recordar hasta acertar una vez en cada sesión, en varias sesiones espaciadas; lo que se falla se vuelve a estudiar y se intenta de nuevo en la misma sesión ([Dunlosky, Rawson y otros](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf)). Ojo: en problemas de matemática (probabilidad) el efecto medido fue pequeño (d = 0,28); en definiciones, grande.
- **La certeza:** juzgarse justo después de estudiar suele sobrestimar lo aprendido; por eso acertar dudando no sube a la primera.

Lo que es decisión de diseño y no está medido: los valores exactos (60 días de mantenimiento, ventana de 7 a 3 días, bajar un paso al fallar una). Están en `temario-mat.js`, bloque `"repaso"`, para ajustarlos sin tocar código.

## Archivos
- `repaso.js` (**nuevo**): las reglas, como funciones puras. Va antes de `curso.js` en `index.html`.
- `temario-mat.js`: `repasoDias` pasa a `[1, 3, 7, 14, 30, 60]` y se agrega el bloque `"repaso"`.
- `curso.js`: sesiones de repaso v2, repaso mezclado, fecha del examen y tarjeta en Hoy. Solo se activan si el temario trae `"repaso"`. Corrige un error que afectaba a todas las materias: el botón «Repasar hoy» del paso 8 llevaba siempre al repaso de Física.
- `mat-curso.js`: migración del progreso guardado: los subtemas con «repasos completos» pasan al paso de 30 días, repartidos en la semana.
- `app.js`: guarda el progreso si una migración cambió algo; llama a `repasosBind` de cada materia; `#/mezcla` marca Repasos en el menú.
- `style.css`: estilo del campo de fecha y del bloque de la idea clave.
- `pruebas/mat-repasos.js` (26 pruebas de las reglas, incluida una simulación de 5000 estudiantes) y `pruebas/mat-repasos-navegador.js` (recorre la app real con Playwright). `pruebas/qui-t-regresion.js` ahora carga `repaso.js`.

# Verbal y Lenguaje adaptativo para la EPN y la PAA (07-12-2026)

Lenguaje ahora funciona como Matemática, Física y Química: diagnóstico que se adapta, ruta según tu objetivo (EPN, USFQ o ambos), pasos por subtema, tests para saltar, repasos, tarjetas y simulacros. Reemplaza el banco anterior de 49 preguntas fijas.

## Qué trae
- **Temario en un solo archivo** (`temario-len.js`): Nivel 0 (bases), Unidad 1 (comunicación y lógica), Unidad 2 (lectura literal, inferencial y crítica), Unidad 3 (escritura), Nivel 2 (textos largos). Cada subtema lleva su etiqueta EPN, PAA o AMBOS; analogías, sinónimos, ortografía y tablas de verdad están apagados por defecto.
- **Banco de 26 textos originales** con datos verificados (fuentes en `verif` de cada texto): 10 cortos, 8 medios, 4 largos, 4 pares A/B y 2 de ejemplo para la clase. Renglones fijos numerados cada 5; las preguntas citan las líneas y se calculan solas.
- **Generadores** por subtema con datos que cambian; cada pregunta tiene 3 pistas (qué te piden, dónde está la evidencia, qué descartar) y cada distractor dice qué error representa.
- **Diagnóstico A–D** (bases solo si hacen falta, comprensión con medición de palabras por minuto, razonamiento, escritura indirecta), adaptativo y pausable. Incorrecta con certeza alta = «error de razonamiento arraigado».
- **Pasos del subtema**: clase, ejemplos, práctica guiada, 3 niveles, errores frecuentes, escritura con rúbrica (1.3, 3.1, 3.2), test (80 %) y repasos a 1, 3, 7 y 14 días.
- **Simulacros**: EPN (20 preguntas, 4 opciones), PAA verbal (2 × 30, 35 min), PAA redacción (30, 30 min), 5 opciones y descuento configurable por error. Los textos no se repiten mientras haya textos sin leer.
- **Herramientas de lectura**: pantalla dividida en computadora y pestañas en el celular, tachar opciones, subrayar y resaltar en la práctica, tamaño de letra.

## Validación
- Las 566 preguntas (una instancia de cada pregunta de texto y hasta 6 de cada generador) se resolvieron a ciegas, sin ver la clave, en tres rondas. Todas coinciden después de corregir o reescribir las que no.
- `node pruebas/len-textos.js` (longitudes, legibilidad INFLESZ, etiquetas), `node pruebas/len-harness.js` (300 semillas por plantilla: una sola respuesta, sin opciones repetidas, tipografía) y `node pruebas/len-export.js` (exporta lotes sin clave para una nueva revisión ciega).

## Qué subir
Todo el contenido nuevo (`temario-len.js`, `len-*.js`, `data-len-*.js`, `len.css`) y los que cambian: `index.html`, `app.js`, `curso.js`, `qui-diag.js`, `data-len.js`.

# Química adaptativa para la EPN (03-12-2026)

Química ahora funciona como Matemática y Física. Tiene un diagnóstico que se adapta, un curso que se ordena solo, tests para saltar temas, ejercicios que cambian en cada intento y tarjetas de memoria. Todo está pensado para la guía EPN 2026-B.

## Qué subir a tu repositorio
Súbelos con Add file > Upload files. Los que ya existen se reemplazan. **Son 29 archivos** (puedes subirlos en dos o tres tandas).

| Archivo | Qué es |
|---|---|
| `index.html` (**reemplaza**) | Carga todo lo nuevo, en el orden correcto. **Hay que subirlo.** |
| `app.js` (reemplaza) | Pequeños ajustes para las preguntas de tres niveles (respuesta, razón y seguridad). |
| `curso.js` (reemplaza) | El motor del curso, con las preguntas de tres niveles y las equivalencias entre materias. |
| `fis-motor.js` (reemplaza) | Muestra las soluciones de Química tipo pizarra. Física no cambia. |
| `data-qui.js` (**reemplaza**) | Arma la materia de Química. **El contenido viejo se retira.** |
| `temario-qui.js` (nuevo) | **El temario en un solo archivo de configuración**: subtemas, tiempos, umbrales, tamaño del simulacro y qué temas están activos. |
| `qui.css` (nuevo) | Colores y estilos de Química: figuras, moléculas y editores de respuesta, en modo claro y oscuro. |
| `katex-mhchem.min.js` (nuevo) | Extensión oficial de KaTeX para escribir fórmulas químicas bien (H₂O, SO₄²⁻, flechas de reacción). |
| `qui-cat-elementos.js`, `qui-cat-especies.js`, `qui-cat-moleculas.js`, `qui-cat-reacciones.js` (nuevos) | Los datos de química revisados: elementos, iones y compuestos, moléculas y reacciones. Los ejercicios salen de aquí. |
| `qui-motor.js` (nuevo) | Masas molares, balanceo, estados de oxidación, estequiometría y soluciones tipo pizarra. |
| `qui-nomen.js` (nuevo) | Nomenclatura inorgánica en los tres sistemas. |
| `qui-estructura.js` (nuevo) | Configuración electrónica, números cuánticos, propiedades periódicas, enlaces, geometría y polaridad. |
| `qui-fig-particulas.js`, `qui-fig-moleculas.js` (nuevos) | Dibujos de partículas, tabla periódica, orbitales, Lewis, geometría, dipolos y fuerzas intermoleculares. |
| `qui-editor.js` (nuevo) | Editores para escribir fórmulas, nombres, configuraciones, coeficientes y estructuras de Lewis. |
| `data-qui-comun.js` (nuevo) | Herramientas comunes del contenido y la lista de errores típicos. |
| `data-qui-n0.js`, `data-qui-u1.js`, `data-qui-u2.js`, `data-qui-u2n.js`, `data-qui-u3.js`, `data-qui-u4.js`, `data-qui-n2.js` (nuevos) | Todo el contenido de los 20 subtemas, uno por unidad. |
| `qui-diag.js` (nuevo) | La lógica del diagnóstico. |
| `qui-curso.js` (nuevo) | Pantalla del curso de Química: diagnóstico, informe, simulacros y el interruptor de la tabla periódica. |
| `qui-tarjetas.js` (nuevo) | Tarjetas de memoria con repaso espaciado. |

La carpeta `pruebas/` es opcional: son las pruebas automáticas y la web no la usa.

No toques `style.css`, `data-mat.js`, `data-fis.js`, `data-len.js`, `fis-curso.js`, `mat-curso.js`, `mat-motor.js`, `temario-mat.js`, `temario-fis.js`, `katex.min.js` ni `katex.css`: no cambiaron.

Los estilos de Química están todos en un solo archivo, `qui.css`. **No subas `qui-mol.css` ni `qui-editor.css`**: ya no existen. Si los ves en tu repositorio, no hace falta borrarlos.

**Tu progreso no se pierde**, pero **tienes que repetir el diagnóstico de Química**. El anterior medía la Química vieja. En tu historial queda como "versión anterior".

## 1. Temario
**20 subtemas y 354 plantillas** de ejercicios. Todo es sin calculadora.

| Parte | Subtemas |
|---|---|
| Nivel 0 · Bases | 3: matemática para química, química desde cero, uso de la tabla periódica |
| Unidad 1 · Estructura atómica | 4 |
| Unidad 2 · Tabla periódica moderna | 3, con la nomenclatura inorgánica |
| Unidad 3 · Enlace químico | 5: iónico, covalente, Lewis, geometría y polaridad, fuerzas intermoleculares |
| Unidad 4 · Estequiometría | 4: mol, fórmulas, reacciones y redox, cálculos con limitante, rendimiento y pureza |
| Nivel 2 · Integración tipo examen | 1 |

Quedan **fuera** (la guía no los pide): gases, soluciones, termoquímica, cinética, equilibrio, ácidos y bases, electroquímica, orgánica y nuclear. Algunos temas extra, como la hibridación, están apagados y se encienden en `temario-qui.js`, en `activar`.

El Nivel 0 se comparte con Matemática y Física: si ya aprobaste sus temas de despejes, proporciones y notación científica, ese tema de Química cuenta como hecho.

## 2. Diagnóstico
- Dura **60 minutos como máximo** y se puede pausar. Tiene **54 preguntas como máximo**, y en muchas escribes la respuesta.
- Tiene 4 partes: A (matemática para química), B (química básica), C (conceptos y dibujos) y D (problemas tipo examen).
- En cada pregunta contestas, eliges **por qué** y dices **qué tan seguro estás**. Así se distingue "no sé" de "creo saber y me equivoco".
- Si fallas una base, se baja a evaluar sus prerrequisitos. Si dominas un tema avanzado, sus prerrequisitos se dan por probables.
- **Ubicación de cada subtema:** menos de 60 % empiezas por la teoría; de 60 % a 84 % práctica guiada; 85 % o más dominado. Un error de idea dado con seguridad alta impide el "dominado".
- Todas las preguntas son **originales**. Se inspiran en cómo miden los diagnósticos universitarios de química y los índices de certeza, pero no se copió ninguna.

## 3. Informe del diagnóstico
- Cuánto acertaste por parte y qué tan segura estás de lo que sabes.
- **Ideas equivocadas detectadas**, cada una con su explicación y un botón "Corregir esta idea".
- El nivel de cada subtema, tu **plan**, las horas estimadas y por dónde empiezas.
- Si Matemática todavía no está sólida, el plan te lo dice y le da más tiempo: Matemática va primero.

## 4. Curso
- Cada subtema tiene los mismos 8 pasos que Matemática: clase tipo pizarra, ejemplos, comprensión, práctica guiada, práctica en 3 niveles, errores frecuentes, test y repasos.
- Cada idea de la clase se explica en tres niveles: **lo que se ve, lo que pasa con las partículas y cómo se escribe**.
- **"Hacer test para saltar este tema"** y exoneración por unidad, igual que en las otras materias.
- **Ejercicios:**
  - son originales y los datos cambian en cada intento; nunca se repite un ejercicio;
  - las respuestas se calculan con los datos revisados, y las fórmulas se escriben siempre con formato químico;
  - los errores típicos aparecen como opciones equivocadas;
  - puedes escribir la respuesta (fórmula, nombre, configuración, coeficientes, Lewis) o elegir entre opciones.
- Cada solución sigue el orden de pizarra: datos, qué piden, ecuación balanceada, masas molares, factores en cadena, resultado y verificación.
- **Interruptor "Tabla periódica disponible en el examen"** en la página de Química. Por defecto está apagado: se entrena sin tabla, como en un examen que no la da. Encendido, aparece un botón con la tabla en cada práctica. No cambia los ejercicios.

## 5. Simulacro EPN de Química
- 20 preguntas, 120 minutos, 4 opciones, repartidas entre las 4 unidades y sin Nivel 0.
- El resultado sale sobre 1000 y dice **"estimación orientativa, no oficial"**.
- La guía dice "hasta 120 minutos" pero no el número de preguntas: 20 es lo que ya usaba Rumbo. Si lo confirmas distinto, se cambia en `temario-qui.js`, en `examen`.

## 6. Tarjetas de memoria
- **1136 tarjetas** en 4 mazos: estados de oxidación, iones, nombres de compuestos y ubicación de elementos en la tabla.
- Repaso espaciado a 1, 3, 7 y 14 días. Hoy muestra lo que toca repasar.
- Entras desde `#/tarjetas/qui`, desde Hoy o desde la teoría de uso de la tabla periódica y de nomenclatura.

## 7. Cómo se probó
| Criterio | Resultado |
|---|---|
| Pruebas automáticas de Química | 172 pruebas, 0 fallos, con 200 semillas por plantilla (unas 70 800 instancias revisadas). |
| Fórmulas | Ninguna fórmula en texto plano: todas se dibujan con KaTeX y mhchem. |
| Matemática y Física siguen igual | La regresión genera sus 5082 instancias sin cambios; sus prácticas responden sin errores. |
| Navegador (Chrome) | Cero errores de consola al abrir Hoy, Matemática, Física, Química y las tarjetas. |
| Diagnóstico | Un perfil que falla todo recibe el Nivel 0 completo; uno que acierta todo, todo para saltar con test. Se puede pausar. |
| Una página de cada unidad | qu01, qu11, qu23, qu34, qu44 y qu50 muestran teoría, ejemplos y práctica con figuras. |
| Celular (390 px) | Se revisaron 420 pantallas de práctica, soluciones y clases: ninguna ensancha la página. Las tablas y ecuaciones largas se desplazan de lado. |

Los datos de química (masas, electronegatividades, puntos de ebullición) se escribieron de memoria y están pendientes de una revisión final contra tu libro.

## Capturas
- `vista-informe-diagnostico.png`: informe del diagnóstico de Química
- `vista-qu44-solucion-pizarra.png`: solución tipo pizarra de estequiometría
- `vista-qu34-lewis-geometria.png`: geometría molecular con pares libres y ángulo
- `vista-qu23-nomenclatura.png`: tablas de nomenclatura

---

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
