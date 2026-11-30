# Física EPN completa: diagnóstico con certeza, curso adaptativo y exoneración (30-11-2026)

## Qué subir a tu repositorio
Súbelos en la página principal con Add file > Upload files. Los que ya existen se reemplazan:

| Archivo | Qué es |
|---|---|
| `index.html` (**reemplaza**) | Carga los archivos nuevos de Física y las fórmulas. **Esta vez sí hay que subirlo.** |
| `app.js` (reemplaza) | Conecta el curso de Física, los tiempos EPN de 120 min y limpia los datos de la Física anterior. |
| `style.css` (reemplaza) | Estilos de fórmulas, figuras, certeza 1–5, pistas y reporte. |
| `data-fis.js` (reemplaza) | Todo el contenido nuevo de Física. |
| `temario-fis.js` (nuevo) | **El temario en un solo archivo de configuración.** |
| `fis-motor.js` (nuevo) | Dibuja figuras y escribe fórmulas y soluciones como en la pizarra. |
| `fis-curso.js` (nuevo) | El curso adaptativo: diagnóstico, 8 pasos, exoneración y repasos. |
| `katex.min.js` y `katex.css` (nuevos) | Fórmulas con fracciones apiladas. Funcionan sin internet. |

No toques `data-mat.js`, `data-qui.js`, `data-paa.js` ni `data-len.js`. Matemática queda igual que en la entrega anterior.

**El temario es un `.js` y no un `.json`.** Así funciona abriendo `index.html` sin servidor ni internet. Por dentro es un objeto JSON. Cuando la EPN publique otra guía, cambias solo ese archivo.

**Tu progreso no se pierde**, pero **tienes que repetir el diagnóstico de Física**. El diagnóstico anterior medía la Física vieja y ya no desbloquea la materia. En tu historial queda como "versión anterior".

## 1. Temario (guía EPN 2026-B)
| Parte | Subtemas |
|---|---|
| Nivel 0 · Herramientas (0.1–0.6) | Despejes, proporciones, notación científica, unidades, trigonometría y gráficas. Solo aparecen si el diagnóstico las pide; si ya aprobaste lo mismo en Matemática, cuentan como aprobadas. |
| Unidad 1 · Inercia y movimiento (1.1–1.6) | Primera ley, vectores, equilibrio, MRU/MRUV y gráficas, caída libre, proyectiles y satélites |
| Unidad 2 · Newton (2.1–2.6) | Segunda ley y DCL, gravitación, rozamiento, tercera ley, MCU, momento y choques en 1D |
| Unidad 3 · Energía (3.1–3.5) | Trabajo y potencia, trabajo-energía, energía potencial, conservación, fuentes de energía (con ejemplos de Ecuador) |
| Nivel 2 · Integración | Problemas combinados tipo examen y simulacros |

No incluye nada fuera del temario: ni cálculo, torque, MAS, fluidos, calor, ondas, electricidad, óptica, física moderna ni choques en 2D. **No se usan derivadas ni integrales**: las áreas se calculan con figuras.

## 2. Contenido
- **155 plantillas originales y más de 43 000 ejercicios distintos.** Las respuestas las calcula el código, con valores realistas, y cada ejercicio dice qué g usar.
- Las preguntas conceptuales siguen el estilo de Hewitt y los problemas, el de Serway y Vuille. **No se copió ningún enunciado.**
- Los distractores salen de errores reales, por ejemplo olvidar el coseno, usar la masa como peso o la fuerza centrífuga.
- Cada solución sigue este orden: Datos → Incógnita → figura → Principio → ecuación → despeje → sustitución → resultado en recuadro → Verificación.
- Las fórmulas se escriben así: fracciones apiladas, unidades rectas, coma decimal, 6,67 × 10⁻¹¹, sen, rumbos como N 37° E, y ninguna "mts", "seg" ni "Kg".
- Las figuras siguen las mismas reglas en todo el curso:
  - fuerza en rojo, velocidad en azul, aceleración en verde y componentes punteadas;
  - nunca hay "fuerza centrífuga";
  - cuando no están a escala, lo dicen;
  - tienen texto alternativo y funcionan en modo claro, en modo oscuro y en el celular.

## 3. Diagnóstico de Física (unos 60 min, se puede pausar)
- **Parte A** mide las herramientas, **B** las ideas conceptuales con figuras y **C** los problemas. Son al menos 3 preguntas por subtema.
- **Se adapta:** empieza en dificultad media, sube si aciertas y baja si fallas. Si fallas un subtema, revisa la herramienta que ese subtema necesita.
- **Certeza 1–5 en cada respuesta** (índice CRI):
  - acierto seguro = domina;
  - acierto inseguro = frágil;
  - fallo inseguro = falta conocimiento;
  - **fallo seguro = concepción errónea**, que va primero en tu plan.
- **Ubicación por subtema:** con menos de 60 % empiezas por la teoría. De 60 a 84 % vas a la práctica guiada. Con 85 % o más y sin ideas erróneas, queda dominado.
- **El reporte muestra:**
  - tu comprensión newtoniana (60 % es el umbral y 85 % el dominio, como en el FCI);
  - tus respuestas según la certeza;
  - las concepciones erróneas;
  - el nivel de cada subtema;
  - tu plan y las horas estimadas.
- Se inspira en FCI, FMCE, TUG-K, TUV, EMCS, MBT y CRI, pero **las preguntas son originales.**

## 4. Curso adaptativo: 8 pasos por subtema
1. Clase tipo pizarra.
2. Ejemplos resueltos.
3. Preguntas conceptuales con certeza.
4. Práctica guiada con pistas en orden: principio, planteamiento y despeje. La respuesta es abierta: escribes número y unidad, con ±2 % y coma o punto.
5. Práctica independiente en 3 niveles de 5 ejercicios.
6. Errores frecuentes.
7. Test del subtema (aprueba con 80 %).
8. Repasos a los 1, 3, 7 y 14 días, mezclados con otros subtemas.

Además:
- **Si fallas dos veces seguidas el mismo tipo de ejercicio**, aparece una microlección.
- **Si aciertas los tres primeros con certeza alta**, aceleras.
- **Tu ruta** sigue el mapa de prerrequisitos y tu diagnóstico. Mientras Matemática no sea competente, Rumbo le da el 70 % del tiempo y a Física el 30 %.

## 5. Exoneración ("Hacer test para saltar este tema")
- Está en cada subtema, cada unidad y cada nivel, y siempre trae preguntas nuevas.
- Cada test incluye al menos una pregunta conceptual, una de gráfica o diagrama y un problema de varios pasos.
- **Apruebas con 85 % o más y sin ninguna respuesta incorrecta dada con certeza 4 o 5.**
- En la unidad, los subtemas que respondes perfecto se aprueban aunque la unidad no. Si no apruebas, se habilitan solo los que fallaste. Puedes reintentar en 24 horas o después de practicar.
- Lo que saltas igual aparece en repasos y simulacros. **Si lo fallas allí, se reabre.**

## 6. Exámenes de unidad y simulacros
- **Examen de unidad** al completar cada unidad. Vuelve a medirla y calcula tu ganancia normalizada g = (después − antes) / (100 − antes).
- **Simulacro EPN de Física:** 20 preguntas, 120 min y sin calculadora. Se sugiere cada 2 semanas o al terminar una unidad.
- En el simulacro EPN completo, Física, Química y Lenguaje pasan de 40 a 120 min.

## 7. Qué probé (en Chrome, en computadora y celular, en modo claro y oscuro)
- **Usuario de nivel bajo:** con todo mal, su ruta incluye las 6 herramientas del Nivel 0.
- **Usuario avanzado:** con todo bien y seguro, todo queda "dominado" y exonera el Nivel 0, las 3 unidades y el Nivel 2.
- **El recorrido completo de un subtema funciona:**
  - sus 8 pasos, las pistas, la respuesta abierta, la microlección y la aceleración;
  - el test, los repasos, la reapertura al fallar un repaso y la misión de idea errónea;
  - el examen de unidad con g y el simulacro con su puntaje correcto.
- **Ejercicios repetidos:** Rumbo recuerda qué versiones viste y prefiere las que no. Lo probé con 30 sesiones seguidas del mismo subtema (174 ejercicios). En 1.4 se repitieron solo 4. En subtemas muy conceptuales, como 1.1 y 2.2, se repitió cerca de un tercio, porque tienen menos versiones posibles.
- **Revisión automática de los 155 tipos de ejercicio:** respuesta correcta, unidades coherentes, valores realistas y ningún distractor igual a la respuesta. Todos aprobaron.
- **Los datos guardados de la versión anterior no rompen nada.** No hubo errores en la consola.

## Para tener en cuenta
- **Tiempo del examen:** la especificación dice 90 min para Matemática y 120 para cada otra área. La guía 2026-B que encontré dice "hasta 60 minutos" por área. Usé 90/120 como pediste. Si la EPN confirma 60, cámbialo en `temario-fis.js` (`"minutos"`) y en Ajustes.
- Las preguntas conceptuales tienen menos versiones que los problemas, porque cada una es una situación escrita a mano. Con un uso normal (cada paso una o dos veces) no deberías ver repetidos. Si practicas un subtema conceptual muchísimas veces, algunas vuelven: primero las que viste hace más tiempo.
