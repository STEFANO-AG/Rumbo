# Rumbo · Documento maestro del proyecto

**Estado al 4 de diciembre de 2026.** Escrito a partir del repositorio [STEFANO-AG/Rumbo](https://github.com/STEFANO-AG/Rumbo) (código, 29 commits y 2 PR), de la especificación inicial (`Pre Proyecto_Promt Inicial_Fase 0.1.txt`), de los `CAMBIOS.md` de las 15 entregas y de las conversaciones del proyecto en Claude.

## Cómo leer este documento

Cada dato importante lleva una marca de qué tan seguro es:

| Marca | Significa |
|---|---|
| ✅ **Verificado** | Lo comprobé hoy en el código, en el historial de git, ejecutando la app o las pruebas, o en una fuente oficial. |
| 📄 **Documentado** | Lo dice un `CAMBIOS.md`, un PR o un mensaje del proyecto, pero hoy no lo volví a medir. |
| 🔎 **Inferido** | Es mi interpretación a partir de las pistas. Puede estar mal. |
| ⚠️ **Problema o pendiente** | Algo que no cuadra, que falta o que conviene decidir. |

Contenido:

1. [Resumen en 15 líneas](#1-resumen-en-15-líneas)
2. [Qué es Rumbo y para qué existe](#2-qué-es-rumbo-y-para-qué-existe)
3. [Los exámenes que prepara](#3-los-exámenes-que-prepara)
4. [La especificación original frente a lo construido](#4-la-especificación-original-frente-a-lo-construido)
5. [Recorrido completo por la app](#5-recorrido-completo-por-la-app)
6. [El motor del curso adaptativo (compartido)](#6-el-motor-del-curso-adaptativo-compartido)
7. [Las materias, una por una](#7-las-materias-una-por-una)
8. [Diseño, colores, animaciones y accesibilidad](#8-diseño-colores-animaciones-y-accesibilidad)
9. [Arquitectura técnica](#9-arquitectura-técnica)
10. [Cómo se ejecuta, se publica y se actualiza](#10-cómo-se-ejecuta-se-publica-y-se-actualiza)
11. [Cómo se trabaja con Claude y El Portero](#11-cómo-se-trabaja-con-claude-y-el-portero)
12. [Historia completa, día por día](#12-historia-completa-día-por-día)
13. [Estado actual: hecho, a medias y sin empezar](#13-estado-actual-hecho-a-medias-y-sin-empezar)
14. [Problemas conocidos e inconsistencias](#14-problemas-conocidos-e-inconsistencias)
15. [Próximos pasos recomendados](#15-próximos-pasos-recomendados)
16. [Glosario](#16-glosario)
17. [Fuentes de este documento](#17-fuentes-de-este-documento)

---

## 1. Resumen en 15 líneas

- **Qué es:** una app web gratuita, en español, para prepararse para el ingreso a **Ingeniería en Ciencias de la Computación** en la **EPN** (examen de Matemática, Física, Química y Lenguaje) y en la **USFQ** (PAA de College Board).
- **Para quién:** para Stefano Ávila (20 años, Ecuador), que quiere estudiar computer science, tiene una computadora de bajos recursos y no puede pagar herramientas.
- **Cómo está hecha:** HTML, CSS y JavaScript puros, sin servidor, sin base de datos y sin instalar nada. Funciona sin internet abriendo `index.html`. El progreso se guarda en el navegador. ✅
- **Dónde está:** código en GitHub (público) y publicada gratis con GitHub Pages en `https://stefano-ag.github.io/Rumbo/`. 📄 (Desde aquí no pude abrir la URL: la red de este entorno la bloquea.)
- **Contenido hoy:** ✅ 4 materias en la app.
  - Matemática: 46 subtemas y 299 plantillas de ejercicios.
  - Física: 24 subtemas y 155 plantillas.
  - Química: 20 subtemas y 354 plantillas.
  - Verbal y Lenguaje: 6 temas y 49 preguntas fijas.
- **Lo más fuerte:** Matemática, Física y Química comparten un motor adaptativo. Tienen diagnóstico que se adapta, una ruta que se arma sola, 8 pasos por subtema, tests para saltar temas, ejercicios que cambian en cada intento, repasos espaciados, soluciones tipo pizarra, figuras SVG y fórmulas con KaTeX.
- **Lo más débil:** Lenguaje sigue con el motor viejo (49 preguntas fijas). Faltan todos los módulos de la visión original que no son de estudio: calendario, planificador, ruta de programación, tutor IA, becas y cuentas.
- **Estado del código:** la app abre sin errores de consola en 13 pantallas. Las 187 pruebas automáticas de Química pasan con 200 semillas por plantilla y la regresión de Matemática y Física da 6 de 6. ✅ (lo ejecuté hoy).
- **Pendiente urgente:** ⚠️ los tiempos del simulacro EPN no coinciden con los documentos oficiales (sección 14.1). Además, el [PR #2](https://github.com/STEFANO-AG/Rumbo/pull/2) sigue abierto aunque su contenido ya está en `main` (solo le falta la carpeta `pruebas/`).
- **Tiempo invertido:** 8 días de calendario (27-11 → 04-12-2026), 15 entregas y 2 PR.

---

## 2. Qué es Rumbo y para qué existe

### 2.1 El propósito

La especificación inicial (versión 2.0, 25-11-2026) lo define así:

> "Rumbo convierte tus objetivos de admisión en una ruta de aprendizaje concreta, medible y adaptable. Te enseña desde tu nivel real, organiza el estudio alrededor de tu vida, identifica debilidades y te permite comprobar lo que sabes."

Rumbo persigue tres objetivos a la vez. Los tres salen de lo que Stefano pidió en el proyecto: 📄

1. **Aprobar el ingreso** a Ciencias de la Computación en la EPN, en la USFQ o en ambas.
2. **Aprender computer science construyendo Rumbo.** Stefano lo pidió el 27-11: *"si tú haces toda la app no aprendo nada"*. Se acordó el rol de **"tú programas, yo soy tu mentor"**.
3. **Tener un portafolio** para postular y buscar becas: repositorio público con historial, web publicada y diario de aprendizaje en el README.

### 2.2 Restricciones que definieron todo

| Restricción | Consecuencia en el diseño |
|---|---|
| Computadora de bajos recursos | Sin frameworks ni servidor. Animaciones solo con `opacity` y `transform`. Sin fotos ni efectos 3D. |
| Costo cero | GitHub Pages gratis, por eso el repositorio es público. Sin base de datos ni hosting de pago. |
| Funcionar sin internet | KaTeX y sus fuentes van dentro del repositorio. Los temarios son `.js` y no `.json` porque un `.json` no se puede leer abriendo `index.html` como archivo. |
| Las materias que más le cuestan son Matemática, Física y Química | Esas tres recibieron el motor adaptativo completo. |

### 2.3 Lo que Rumbo no es (según la especificación)

- No es una página de enlaces ni un chatbot que reemplace el currículo.
- No promete admisión ni beca. Toda estimación de puntaje dice **"orientativa, no oficial"**. ✅
- No copia preguntas oficiales ni enunciados de libros. Todo es original, en el estilo de la bibliografía oficial. ✅ (lo dicen las cabeceras del código).
- No es infantil: se descartó una paleta morada con letra Comic Neue por esa razón.

### 2.4 Perfil académico de partida (de la especificación)

| Área | Nivel inicial registrado |
|---|---|
| Matemática | Básico o básico-intermedio, con lagunas. La especificación dice expresamente que **no se debe clasificar como "bueno"**. En la prueba original respondió 9 de 30 y el resultado no fue concluyente. |
| Lógica | Básico a medio. Acertó 11 de 14 intentadas: es una fortaleza. |
| Programación / C++ | Principiante inicial: 4 de 13. Le cuestan la división entera, los bucles, los índices y los acumuladores. |
| Inglés | Buena comprensión técnica. La producción escrita está por reforzar. |
| Física, Química, Lenguaje, PAA | Sin diagnóstico. |

---

## 3. Los exámenes que prepara

### 3.1 EPN · Ingeniería, Ciencias y Tecnología (ciclo 2026-B)

Fuente: Lineamientos para la admisión a carreras de tercer nivel 2026-B, que consulté hoy. ✅

| Área | Preguntas | Tiempo oficial | Con tiempo adicional del 50 % | Peso |
|---|---|---|---|---|
| Matemática | 30 | 90 min | 135 min | 40 % (400 pts) |
| Física | 20 | **40 min** | 60 min | 20 % (200 pts) |
| Química | 20 | **40 min** | 60 min | 20 % (200 pts) |
| Lenguaje | 20 | **40 min** | 60 min | 20 % (200 pts) |
| **Total** | 90 | | | 1000 pts |

- Las preguntas tienen 4 opciones y una sola correcta. Un acierto suma 1 punto y un error suma 0: no hay descuento. ✅
- **Matemática es habilitante:** solo quien alcanza el mínimo pasa a las otras tres áreas. La EPN fija ese mínimo, y Rumbo no lo inventa: el campo está vacío en Ajustes. ✅
- La **Guía de estudio 2026** dice "hasta sesenta (60) minutos por cada uno de los exámenes", con un total de 240 minutos. No menciona calculadora ni tabla periódica. Solo permite llevar el documento de identidad, el comprobante y un lápiz o esfero. ✅
- 🔎 Los 60 minutos de la guía parecen ser los 40 minutos más el 50 % adicional de los lineamientos. Los lineamientos no dicen quién recibe ese adicional. Ver ⚠️ 14.1.

### 3.2 USFQ · PAA (College Board)

Datos de la especificación y de la Guía de Estudio de la PAA de la USFQ. 📄

- **Puntaje de admisión:** 60 % el promedio de 1.º y 2.º de bachillerato (o la nota de grado) y 40 % la PAA.
- **Escala de la PAA:** Aptitud Verbal (hasta 1200) más Aptitud Matemática (hasta 1200), en total 2400. El mínimo publicado para ingresar es 1650, y para pedir asistencia financiera, 1900.
- **Formato** (guía de la USFQ):
  - Razonamiento Matemático: 2 partes de 25 preguntas.
  - Razonamiento Verbal: 2 partes de 30 preguntas, de 35 minutos cada una.
  - Redacción indirecta: 30 preguntas.
  - Hay preguntas de 5 opciones, comparación cuantitativa y respuestas en cuadrícula.
- La PAA **no evalúa Química**, así que Química en Rumbo es solo para la EPN.

### 3.3 Bibliografía oficial que usa Rumbo como estilo

- **Matemática:** Stewart, Redlin y Watson (*Precálculo*); Moise y Downs (*Geometría moderna*); Lehmann (*Geometría analítica*).
- **Física:** Hewitt (*Física conceptual*, 12.ª ed.) para las preguntas conceptuales; Serway y Vuille (*Fundamentos de física*, 10.ª ed.) para los problemas.
- **Química:** Chang y Goldsby (*Química*, 12.ª ed.); Hein, Willard y Arena (*Fundamentos de química*).

---

## 4. La especificación original frente a lo construido

### 4.1 La gran decisión del día 1

La especificación v2.0 pedía una app "real" con Next.js, React, TypeScript, PostgreSQL, Supabase, Vercel, autenticación, una API y un tutor IA. El 27-11 Claude advirtió que eso sería pesado y costoso para la computadora de Stefano, y le pidió elegir. **Stefano eligió una "app local sin internet".** 📄

| | Especificación v2.0 | Rumbo real |
|---|---|---|
| Frontend | Next.js + React + TypeScript + Tailwind | HTML, CSS y JS sin framework ni compilación |
| Datos | PostgreSQL + Prisma/Drizzle | `localStorage` del navegador (clave `rumbo.v1`) |
| Cuentas | Supabase Auth | No hay: un solo usuario por navegador |
| Respaldo | Backups automáticos | Botón "Descargar copia" (JSON) y "Restaurar copia" |
| Despliegue | Vercel | GitHub Pages, o abrir `index.html` con doble clic |
| Pruebas | Vitest/Playwright | Pruebas en Node (Química) y Playwright usado por Claude al probar cada entrega |

🔎 **Valoración:** la decisión fue correcta para las restricciones (costo cero, PC modesta, empezar ya). Su costo es que no hay sincronización entre dispositivos, el progreso puede perderse si se borran los datos del navegador, y nunca podrá haber tutor IA ni varios usuarios sin agregar un servidor.

### 4.2 Módulos de la especificación: estado

| Módulo de la especificación | Estado | Comentario |
|---|---|---|
| Diagnóstico por materia | ✅ Hecho | Adaptativo en Mat, Fís y Quí. Simple en Lenguaje. |
| Currículo con prerrequisitos | ✅ Hecho | Temarios configurables en `temario-*.js`. |
| Lecciones con objetivo, explicación, ejemplos y práctica | ✅ Hecho | 8 pasos por subtema (sección 6). |
| Banco de ejercicios con datos que cambian | ✅ Hecho | Plantillas con semilla. |
| Dominio 0–5 y estados | ✅ Hecho | Nivel 0–5 y etiquetas como dominado, guiada o teoría. |
| Registro de errores y repaso espaciado | ✅ Hecho | Repasos a 1, 3, 7 y 14 días en el curso; a 1, 3, 7, 14 y 30 en el registro antiguo. |
| Simulacros EPN y PAA con su formato | ✅ Hecho | ⚠️ con tiempos EPN que no coinciden (14.1). |
| Panel "Hoy" con la misión del día | ✅ Hecho | |
| Separar escalas EPN y PAA | ✅ Hecho | EPN sobre 1000; PAA en aciertos sobre 50, sin convertir a la escala oficial. |
| Centro de universidades con fuentes y fecha | 🟡 Parcial | Pantalla "Universidades" con datos verificados al 27-11-2026. No hay checklist de postulación. |
| Modo claro/oscuro, celular, accesibilidad | ✅ Hecho | |
| **Calendario inteligente con tiempos asociados** (gimnasio, traslados, ducha…) | ❌ No empezado | Era uno de los "diferenciadores principales" de la especificación. |
| **Planificador automático** | ❌ No empezado | "Hoy" recomienda misiones, pero no arma horarios. |
| **Ruta Computer Science** (C++, Python, Rumbo RPG, proyectos) | ❌ No empezado | |
| **Tutor IA** | ❌ No empezado | Imposible sin servidor. |
| **Centro de becas** | ❌ No empezado | |
| Modo administrador para editar el currículo | 🟡 Sustituido | Se editan los archivos `temario-*.js`. No hay interfaz. |
| Reportes semanales y mensuales | ❌ No empezado | Solo existe la pantalla "Progreso". |
| Autenticación, seguridad del servidor | ➖ No aplica | No hay servidor. |

---

## 5. Recorrido completo por la app

✅ Lo comprobé abriendo la app en Chromium: la bienvenida y 13 pantallas cargan sin un solo error de consola.

### 5.1 Bienvenida (primera vez)

Es una pantalla completa sin menú, con fondo azul, una tarjeta y un brillo grande que se mueve muy despacio detrás. Tiene tres pasos:

1. **"Hola. ¿Cómo te llamas?"** Mientras escribes aparece "Mucho gusto, *nombre*". Sin nombre no se puede seguir.
2. **Qué es Rumbo**, en 4 puntos: diagnóstico y materias que se desbloquean, la misión del día, los repasos y los simulacros.
3. **Elige tu curso.** Solo existe el **"Curso mixto USFQ + EPN"**, y el botón "Empezar" se activa al elegirlo. La lista de cursos está en `COURSES` de `app.js`, pensada para agregar otros.

Detalles:

- Los pasos 2 y 3 tienen botón "Atrás".
- Al avanzar, el paso sale hacia la izquierda y el nuevo entra por la derecha. Al retroceder es al revés.
- La tarjeta cambia de alto con una transición y el texto entra escalonado.
- Mientras no hay curso elegido, cualquier ruta lleva a la bienvenida (`render()`, línea 527 de `app.js`).
- Se puede volver a ver desde Ajustes > "Ver la bienvenida otra vez".
- El lema "Preuniversitario USFQ + EPN" se reemplazó en todos lados por **"Tu preparación para la universidad"**.

### 5.2 Navegación

El menú lateral tiene 8 secciones con íconos SVG propios: **Hoy, Materias, Repasos** (con un contador de pendientes), **Simulacros, Registro de errores, Progreso, Universidades y Ajustes**.

- En el celular el menú se abre con ☰ sobre un fondo oscuro. Se cierra tocando fuera, con Esc o al elegir una sección.
- El primer Tab muestra un botón **"Saltar al contenido"**.

### 5.3 Hoy

- Saludo según la hora ("Buenas tardes, *nombre*").
- **Misión principal y secundarias**, elegidas según el peso de cada materia, el nivel y la ruta.
- **Prioridad a Matemática:** mientras Matemática no sea "competente" (nivel medio menor que 3 de 5), el plan reparte el tiempo 70 % Matemática y 30 % la otra materia. Lo hacen Física y Química. ✅ (`fis-curso.js`, `qui-curso.js`).
- Si no hay ninguna materia abierta, muestra **"Desbloquea tu primera materia"**. Los diagnósticos que faltan aparecen como misiones.
- Avisos de **"Tienes el diagnóstico de … a medias. Continuar"**. Solo salen si de verdad tocaste "Empezar" (corrección del 30-11). El botón "Continuar" es redondeado, con flecha y sin subrayado.
- "Cómo vas": una lista con una barra por materia. Las materias cerradas salen con candado.
- Lo que toca repasar hoy, incluidas las tarjetas de Química.

### 5.4 Materias y bloqueo "tipo videojuego"

Idea de Stefano del 28-11.

- **Cada materia empieza bloqueada** y se abre al terminar **su** diagnóstico.
- Las tarjetas bloqueadas son grises, con borde punteado y candado, y dicen "Bloqueada. Se desbloquea con su diagnóstico de N preguntas".
- Con mouse, al pasar encima aparece el aviso "Primero haz el diagnóstico de …" (también con Tab). En el celular el mismo texto va escrito en la tarjeta.
- La pantalla de una materia bloqueada explica qué falta, tiene el botón "Hacer el diagnóstico" y muestra los temas con candado.
- Al terminar el primer diagnóstico sale **"Desbloqueaste *materia*"**.
- **Se bloquea:** lecciones, práctica, mini simulacro y misiones de esa materia.
- **Queda libre:** los diagnósticos, el simulacro EPN completo, los simulacros PAA, los repasos y el registro de errores.

### 5.5 Simulacros

| Simulacro | Formato en Rumbo |
|---|---|
| EPN completo | 4 secciones: Mat 30 preguntas en 90 min, y Fís, Quí y Len 20 preguntas en **120 min** cada una (⚠️ 14.1). Sobre 1000. Matemática va primero. Editable en Ajustes. |
| EPN Matemática | 30 preguntas, 90 min, 4 opciones, sobre 1000. |
| EPN Física | 20 preguntas, 120 min, sin calculadora. Se sugiere cada 2 semanas. |
| EPN Química | 20 preguntas, 120 min, 4 opciones, 5 por unidad, sin Nivel 0. Dificultad: 4 fáciles, 10 medias y 6 difíciles. |
| PAA Matemático | 2 secciones de 25 preguntas (30 y 35 min), 5 opciones (A–E) y 5 por sección con respuesta en **cuadrícula de 4 columnas**. Usa punto decimal, como en el examen. |
| PAA Verbal | 30 preguntas en 35 min. |
| Mini simulacros | 10 preguntas en 25 min por materia. |
| Examen de unidad | Al completar una unidad. Calcula la **ganancia normalizada** g = (después − antes) / (100 − antes). |

**Modo examen:**

- Sin pistas ni respuestas hasta entregar, con temporizador.
- Las respuestas se guardan solas aunque se cierre el navegador.
- Una fila deslizable muestra los números de pregunta; se puede marcar para revisar.
- El lector de pantalla anuncia "Pregunta 3, contestada, marcada para revisar".
- Si el objetivo es "Ambos", el siguiente simulacro sugerido alterna entre EPN y PAA.

### 5.6 Repasos, registro de errores y progreso

- **Repasos:** a 1, 3, 7 y 14 días, mezclados entre subtemas. Si fallas en un repaso un tema que habías saltado, **se reabre**.
- **Registro de errores:** cada fallo guarda la categoría (no sabía, concepto, cálculo, lectura, tiempo, adiviné, fallada en simulacro). Se puede filtrar y volver a practicar con un problema equivalente, no el mismo.
- **Progreso:** nivel 0–5 por tema y tablas por materia que se deslizan de lado en el celular.

### 5.7 Universidades

Muestra los datos oficiales de la USFQ y la EPN, con la fecha de consulta ("27-11-2026") y los enlaces oficiales. Avisa que hay que confirmarlos en cada ciclo. Ya advierte la discrepancia de tiempos de la EPN.

### 5.8 Ajustes

- **Perfil:** nombre; tema claro, oscuro o **"según el sistema"** (el predeterminado); objetivo de Matemática (EPN, USFQ o **Ambos**, el predeterminado); curso elegido.
- **Copia de seguridad:**
  - "Descargar copia" baja el archivo `rumbo-copia-AAAA-MM-DD.json`.
  - "Restaurar copia" valida el formato y pide confirmación antes de reemplazar.
- **Formato del simulacro EPN:** ciclo, preguntas, minutos y peso por área, y el mínimo habilitante de Matemática. Tiene un botón "Restaurar 2026-B".
- **Zona de peligro:** borrar todo el progreso.

### 5.9 Tarjetas de memoria (Química)

- Se abren en `#/tarjetas/qui`, desde Hoy o desde la teoría.
- Hay **1136 tarjetas** en 4 mazos: estados de oxidación (38), iones (166), nombres de compuestos (868) y ubicación en la tabla (64). ✅ (contadas por las pruebas).
- Repaso espaciado tipo Leitner: un fallo devuelve la tarjeta a la caja 0, que vuelve a salir mañana.
- Las tarjetas no se escribieron a mano: salen del catálogo y de las reglas de nomenclatura.

---

## 6. El motor del curso adaptativo (compartido)

> Lo usan las tres materias principales. Está en `curso.js` (`window.RumboCurso(cfg)`). Cada materia le pasa su configuración desde `fis-curso.js`, `mat-curso.js` o `qui-curso.js`.

### 6.1 Diagnóstico

Hay un patrón común con variantes por materia:

- **Adaptativo:** empieza en dificultad media, sube si aciertas y baja si fallas. Si fallas un tema, baja a evaluar sus prerrequisitos. Si dominas un tema avanzado, sus prerrequisitos se dan por "probables" y se confirman con menos preguntas.
- **Certeza 1–5 en cada respuesta**, con el índice CRI:

  | | Seguro | Inseguro |
  |---|---|---|
  | **Acierto** | domina | conocimiento frágil |
  | **Fallo** | **concepción errónea** (va primero en el plan) | le falta conocimiento |

- **Ubicación por subtema:** con menos de 60 % empieza por la teoría; de 60 % a 84 %, práctica guiada; con 85 % o más, dominado. **Un error conceptual dado con certeza alta (4 o 5) impide el "dominado".**
- Se puede pausar y seguir otro día. Tiene botón "No lo sé" y no muestra si acertaste hasta el final.
- El **informe** incluye:
  - un mapa de prerrequisitos (dominado, dominado probable, listo para aprender, bloqueado);
  - las ideas equivocadas detectadas, cada una con su botón "Corregir esta idea";
  - el plan con las horas estimadas;
  - estimaciones "orientativas, no oficiales".
- **Regla de oro** (desde la Entrega 2): la práctica manda sobre el diagnóstico.

### 6.2 Tu ruta

- La ruta se arma con el mapa de prerrequisitos y el diagnóstico.
- El Nivel 0 solo aparece si el diagnóstico lo pide.
- Las bases que faltan van justo antes del tema que las necesita, y lo aprobado sale de la ruta.
- En Matemática, el objetivo (EPN, USFQ o Ambos) filtra y ordena los subtemas por su etiqueta.

### 6.3 Los 8 pasos de cada subtema

1. **Clase tipo pizarra.**
2. **Ejemplos resueltos.**
3. **Preguntas de comprensión**, con certeza.
4. **Práctica guiada con pistas** en orden. En Física: principio, planteamiento y despeje.
5. **Práctica independiente en 3 niveles**, de 5 ejercicios cada uno:
   - si fallas **dos veces seguidas** el mismo tipo de ejercicio, aparece una **microlección**;
   - si aciertas los tres primeros con certeza alta, **aceleras**.
6. **Errores frecuentes.**
7. **Test del subtema**: se aprueba con 80 %.
8. **Repasos** a 1, 3, 7 y 14 días.

### 6.4 "Hacer test para saltar este tema" (exoneración)

- Está en cada subtema, unidad y nivel, y siempre trae preguntas nuevas.
- Incluye al menos una pregunta conceptual, una de gráfica o diagrama y un problema de varios pasos.
- **Se aprueba con 85 % o más y sin ninguna respuesta incorrecta dada con certeza 4 o 5.**
- En la exoneración de una unidad, los subtemas respondidos perfecto se aprueban aunque la unidad no. Si no apruebas, solo se habilitan los subtemas fallados. Se puede reintentar a las **24 horas** o después de practicar.
- Lo que saltas sigue saliendo en repasos y simulacros, y se reabre si lo fallas.

### 6.5 Ejercicios que no se repiten

- Cada plantilla es una función `gen(R)`. `R` da números al azar **reproducibles a partir de una semilla** (`rng(seed)` en `app.js`).
- La misma semilla da el mismo ejercicio, así que un examen guardado se ve igual al recargar.
- Cada instancia tiene una `key`. Rumbo recuerda las que viste y prefiere las que no.
- La respuesta se calcula con código y los distractores salen de **errores típicos reales** (catálogo `MIS`). Por eso la opción que eliges delata el error.

### 6.6 Equivalencias entre materias

Los temas de Nivel 0 se comparten. Si apruebas despejes, proporciones, notación científica o trigonometría en Matemática, cuentan en Física y en Química, y viceversa (`window.RUMBO_EQUIV`, en ambos sentidos).

---

## 7. Las materias, una por una

### 7.1 Matemática (EPN + PAA)

✅ Comprobado en `temario-mat.js` y al ejecutar la app.

- **46 subtemas** con etiqueta **[EPN]**, **[PAA]** o **[AMBOS]**:

  | Parte | Subtemas |
  |---|---|
  | Nivel 0 · Bases | mt01–mt05: naturales y división larga, jerarquía, fracciones desde cero, prealgebra, plano y áreas básicas (todo AMBOS) |
  | U1 · Números y aritmética | 7: enteros, teoría de números, racionales, reales, razones y porcentajes, conjuntos y Venn, conteo |
  | U2 · Expresiones algebraicas | 5: lenguaje algebraico, polinomios y Ruffini, factorización, fracciones algebraicas, patrones |
  | U3 · Ecuaciones e inecuaciones | 6: lineales, sistemas 2×2 y 3×3, cuadráticas, racionales y radicales, inecuaciones, valor absoluto |
  | U4 · Funciones | 3 (PAA) |
  | U5 · Geometría plana | 10: incluye congruencia con demostraciones en dos columnas, Tales y Pitágoras, círculo, sólidos y transformaciones |
  | U6 · Trigonometría y analítica | 6 (EPN): radianes, razones, identidades, ley de senos (caso ambiguo) y cosenos, rectas, circunferencia |
  | U7 · Estadística y probabilidad | 3 (PAA) |
  | Nivel 2 · Integración tipo examen | mt80 |

- **299 plantillas**, más 393 variantes internas que solo usan los simulacros (versiones de 4 o 5 opciones y 166 de cuadrícula PAA). ✅
- **Aritmética exacta** con fracciones, radicales y π (`mat-motor.js`): nunca se redondea un resultado exacto.
- **Editor de respuestas "como en papel"**:
  - escribe fracción apilada, radical, π, ±, grados, par ordenado, conjunto o intervalo con corchetes y ∞;
  - acepta formas equivalentes (0,5 = 1/2; 2√3 = √12) salvo que el enunciado pida una forma;
  - también se pueden ver opciones.
- **Diagnóstico:**
  - inspirado en ALEKS, ACCUPLACER, MDTP y el CRI;
  - hasta 75 min y 35 preguntas;
  - 6 niveles, empieza en Álgebra elemental y usa 3 preguntas por subtema.
- **Estimaciones:** EPN sobre 1000 y PAA en aciertos sobre 50, como rango. La de la PAA no se convierte a la escala oficial porque no hay una tabla validada.
- **Apagado por defecto:** las identidades de suma y ángulo doble (`activar.identidadesSumaYAnguloDoble`).
- **Presentación:** se escribe "sen". Coma decimal en el estilo EPN y punto en la PAA. 77 figuras revisadas en modo claro y oscuro. 📄
- **Calidad** 📄: se generaron 41 096 ejercicios sin fallas. 31 069 respuestas se verificaron con SymPy y ninguna estaba mal. El editor tuvo 0 falsos positivos y 0 falsos negativos.

### 7.2 Física (solo EPN)

- **24 subtemas** ✅:

  | Parte | Subtemas |
  |---|---|
  | Nivel 0 · Herramientas | f01–f06: despejes, proporcionalidad, notación científica, unidades SI, trigonometría, gráficas |
  | U1 · Inercia y movimiento | f11–f16: primera ley, vectores, equilibrio, MRU/MRUV, caída libre, proyectiles y satélites |
  | U2 · Segunda y tercera leyes | f21–f26: segunda ley y DCL, gravitación, rozamiento, acción y reacción, MCU, momento y choques 1D |
  | U3 · Energía | f31–f35: trabajo y potencia, trabajo-energía, potencial, conservación, fuentes de energía (con ejemplos de Ecuador) |
  | Nivel 2 | f40: problemas combinados |

- **155 plantillas** ✅. Según `CAMBIOS.md`, dan más de 43 000 ejercicios distintos. 📄
- **Sin calculadora:** sen 37° = 0,6 y cos 37° = 0,8. Cada ejercicio dice qué g usar. **No usa derivadas ni integrales**: las áreas bajo gráficas se calculan con figuras.
- **Solución tipo pizarra:** Datos → Incógnita → figura → Principio → ecuación → despeje → sustitución → resultado en recuadro → Verificación.
- **Notación:** unidades rectas, 6,67 × 10⁻¹¹, rumbos como N 37° E, y nunca "mts", "seg" ni "Kg".
- **Figuras** con colores fijos: fuerza en rojo, velocidad en azul, aceleración en verde y componentes punteadas. **Nunca hay "fuerza centrífuga".**
- **Diagnóstico:**
  - unos 60 min, en tres partes: A herramientas, B conceptual con figuras y C problemas;
  - inspirado en FCI, FMCE, TUG-K, TUV, EMCS, MBT y CRI;
  - el informe muestra la "comprensión newtoniana", con 60 % de umbral, como en el FCI.
- **Respuesta abierta:** número y unidad, con ±2 % de tolerancia. Acepta coma o punto.
- **Fuera de alcance:** cálculo, torque, MAS, fluidos, calor, ondas, electricidad, óptica, física moderna y choques 2D.

### 7.3 Química (solo EPN)

✅ Comprobado en el código y con las pruebas.

- **20 subtemas activos**, más 10 adicionales **apagados** (qx01–qx10: gases, soluciones, termoquímica, cinética, equilibrio, ácidos y bases, electroquímica, orgánica, nuclear, enlace metálico):

  | Parte | Subtemas |
  |---|---|
  | Nivel 0 · Bases | qu01–qu03: matemática para química, química desde cero, uso de la tabla periódica |
  | U1 · Estructura atómica | qu11–qu14: unidades y densidad, clasificación de la materia, partículas e isótopos, configuración electrónica |
  | U2 · Tabla periódica | qu21–qu23: estructura, propiedades periódicas, nomenclatura en los tres sistemas |
  | U3 · Enlace | qu31–qu35: iónico, covalente, Lewis, RPECV y polaridad, fuerzas intermoleculares |
  | U4 · Estequiometría | qu41–qu44: mol, fórmulas empíricas, reacciones y redox, limitante, rendimiento y pureza |
  | Nivel 2 | qu50 |

- **354 plantillas** ✅.
- **Catálogo curado:** 47 elementos, 63 iones, 234 compuestos, 52 moléculas y 67 reacciones. Ningún ejercicio sale de fuera del catálogo. ✅ (los conteos los dan las pruebas).
- **Motor químico** (`qui-motor.js`):
  - masas molares exactas;
  - **balanceo por álgebra lineal con racionales BigInt**;
  - números de oxidación;
  - estequiometría con tabla Inicial/Cambio/Final.
- **Nomenclatura por reglas** en los sistemas sistemático, Stock y tradicional (`qui-nomen.js`). Hay 289 especies con nombres verificados por reglas.
- **Estructura** (`qui-estructura.js`): configuración electrónica por diagonales, excepciones de Cr y Cu, iones de transición (4s antes que 3d), números cuánticos, RPECV y polaridad.
- **Teoría en los 3 niveles de Johnstone:** lo que se ve, lo que pasa con las partículas y cómo se escribe.
- **Diagnóstico A–D:**
  - hasta 60 min y unos 54 ítems;
  - ítems de **tres niveles**: respuesta, razón y seguridad;
  - detecta las 19 concepciones erróneas de la especificación;
  - inspirado en el ACS California Diagnostic, el ACS Toledo, CCI, BRI, Treagust y el triángulo de Johnstone.
- **Editores de respuesta:** número con unidad, fórmula, nombre, configuración, diagrama de orbitales, coeficientes y estructura de Lewis.
- **Figuras:** partículas, laboratorio, tabla periódica, tendencias, orbitales, diagonales, Lewis, geometría con cuñas, dipolos, fuerzas intermoleculares, cruce de cargas y redox.
- **Interruptor "Tabla periódica disponible en el examen":** apagado por defecto, para entrenar sin tabla. Encendido, aparece un botón con la tabla en cada práctica.
- **Opciones desactivadas en `temario-qui.js`:** radiación EM, hibridación, orbitales moleculares, ion-electrón y vista 3D. El análisis por combustión está **activado**.
- ⚠️ Las masas, electronegatividades, radios y puntos de ebullición **se escribieron de memoria**. Están pendientes de compararse con el libro (Chang).

### 7.4 Verbal y Lenguaje (EPN Lenguaje + PAA verbal)

✅ Comprobado en `data-len.js`.

- **6 temas y 49 preguntas fijas**, ninguna generada:
  - comprensión lectora con 3 lecturas originales;
  - completar oraciones;
  - analogías;
  - razonamiento lógico-verbal y falacias;
  - puntuación y concordancia;
  - párrafo, conectores y redacción.
- Las preguntas estilo PAA tienen 5 opciones y las estilo EPN, 4.
- Usa el **motor antiguo** de la Entrega 2: 2 preguntas por tema en el diagnóstico, ruta rápida, lección normal o empezar por las bases.
- ⚠️ Es la materia más débil. El simulacro EPN de Lenguaje pide 20 preguntas de un banco de 49, así que en pocas semanas se memorizan. No hay ejercicios que cambien. Tampoco hay contenido para Redacción indirecta de la PAA.

### 7.5 PAA Matemático (histórico)

Fue una materia aparte (`data-paa.js`) del 27-11 al 01-12. Desde la Matemática adaptativa, la PAA matemática está **dentro de Matemática**. ⚠️ `data-paa.js` sigue en el repositorio, pero `index.html` ya no lo carga (sección 14.4).

---

## 8. Diseño, colores, animaciones y accesibilidad

### 8.1 Dirección visual

El diseño es tranquilo, de herramienta de estudio, siguiendo el modo **"Operate"** de Impeccable: color solo para lo importante y movimiento solo para mostrar un cambio. Se usaron estas skills:

- **Impeccable** (auditoría y pulido);
- las **skills de Emil Kowalski** (animación, celular, casos extremos);
- **design-taste-frontend** (solo las reglas útiles);
- **ui-ux-pro-max** (accesibilidad y paleta).

### 8.2 Paleta "Azul enfoque"

Stefano la eligió el 29-11 entre 4 opciones.

- **Fondo:** gris azulado muy claro, que hace resaltar las tarjetas blancas. Antes era beige.
- **Menú y barra del celular:** azul marino (`--chrome`).
- **Botones y enlaces:** azul vivo (`--accent`).
- **Repasos pendientes:** ámbar.
- **Correcto, incorrecto y aviso:** verde, rojo y ámbar, cada uno con su fondo suave.
- **Colores por materia:** Matemática **índigo**, Física **naranja**, Química **verde azulado**, Lenguaje **morado** y PAA **frambuesa**.
- **Modo oscuro:** azul noche, con las mismas variables en tonos claros (`[data-theme="dark"]`).
- **Contraste:** se midieron 1272 textos en 12 pantallas y todos cumplen 4,5:1 o más. 📄
- Todo está en variables al inicio de `style.css`. Química tiene su propia paleta en `qui.css` (`--at-*`, `--q-*`).

### 8.3 Sistema de diseño

- **Esquinas:** 5 tamaños (`--r-xs` 3 px, `--r-sm` 8 px, `--r-md` 12 px, `--r-lg` 16 px, `--r-pill`). Antes había 7.
- **Espacios:** solo 4, 8, 12, 16, 24, 32, 48 y 64 px.
- **Íconos:** SVG de línea de 24×24, todos del mismo grosor (`ICON_PATHS` e `icon()`). Reemplazaron a los emoji, que cambiaban según el sistema.
- **Tarjetas:** primero el título y debajo un cuadrito con la materia.
- **Dificultad:** 3 cuadritos.
- **Corrección:** además del color, dice ✓ "Correcta" y ✗ "Tu respuesta", para quien no distingue rojo de verde.

### 8.4 Animaciones

Reglas: menos de 300 ms, solo `opacity` y `transform`, y nunca obligan a esperar.

| Dónde | Qué hace |
|---|---|
| Cambio de sección | Los bloques aparecen de arriba abajo: 220 ms cada uno, con 30 ms entre uno y otro. |
| Tarjetas | Entran una tras otra. Con mouse, se levantan 2 px al pasar encima. |
| Lecciones | "Al terminar podrás", "Explicación", "Ejemplo" y "Errores" entran en orden de lectura. |
| Corrección y pista | Aparecen con un fundido de 200 ms. |
| Subir de nivel | Los cuadritos se encienden uno tras otro con un pequeño rebote y sale "¡Subiste al nivel 4!". |
| Botones | Se encogen un 3 % en 0,16 s al presionarlos. |
| Bienvenida | `intro-in`, `intro-drift` (el brillo) y `app-in`. |

- **Sin animación, a propósito:** pasar de una pregunta a otra, los números del examen, el menú, las barras y las tablas.
- **"Reducir movimiento":** queda solo un fundido; los cambios de color se mantienen.
- **Variables:** `--dur:160ms` y `--ease-out`.

### 8.5 Accesibilidad y celular

- El celular usa la **misma URL**: la web se adapta a pantallas desde 320 px (`@media (max-width:820px)`).
- Las tablas se deslizan dentro de su tarjeta.
- Los efectos de "pasar el mouse" solo existen con mouse (`@media (hover:hover) and (pointer:fine)`).
- **Botones táctiles de 44 px o más** en celular y tablet.
- `scroll-padding-top` evita que las barras fijas tapen lo enfocado. La barra del examen guarda su alto en `--sticky`.
- **Teclado:**
  - el foco se queda en la opción elegida;
  - al comprobar, la vista baja a la corrección;
  - en la práctica, A, B, C y D eligen y Enter comprueba.
- Las palabras largas se cortan con guion. "1 ejercicio" en singular.
- **Puntaje de la auditoría** (Diseño 1): accesibilidad 3 de 4, rendimiento 4, tema 4, celular 4 y coherencia 4. ⚠️ Falta probarla con un lector de pantalla real.
- Funciona con texto al 200 % y en horizontal. 📄
- **Instalarla como app:** Chrome > ⋮ > "Agregar a la pantalla principal". El progreso **no** se pasa solo entre la compu y el celular.

### 8.6 Notación matemática y química

- **KaTeX** local (`katex.min.js` y `katex.css` con sus fuentes, unos 630 KB) da fracciones apiladas, radicales y exponentes.
- **mhchem** (`katex-mhchem.min.js`) escribe fórmulas químicas como `\ce{SO4^2-}`. Ninguna fórmula química sale en texto plano: lo exige una prueba. ✅
- Matemática "como en la pizarra": 3/4 se ve como fracción, √50 con la raya encima y 8^(2/3) con el exponente arriba.

---

## 9. Arquitectura técnica

### 9.1 Principios

- **Sin compilación ni dependencias.** Cada archivo es un script normal que se carga en orden desde `index.html` y se comunica por variables globales de `window`.
- **Contenido separado del motor:** temario (configuración), datos (contenido), motor (cálculo puro, que se puede probar en Node sin navegador) y vista (`app.js`, `*-curso.js`).
- **Temarios como configuración:** cuando cambie una guía, se edita solo `temario-*.js`. Un tema sin contenido aparece como "contenido en preparación".

### 9.2 Orden de carga (`index.html`)

```
katex.css · style.css · qui.css
katex.min.js → katex-mhchem.min.js
temario-fis.js → fis-motor.js → temario-mat.js → mat-motor.js → data-mat.js → data-fis.js
temario-qui.js → qui-cat-elementos/especies/moleculas/reacciones.js → qui-motor.js → qui-nomen.js
  → qui-estructura.js → qui-fig-particulas.js → qui-fig-moleculas.js → qui-editor.js
  → data-qui-comun.js → data-qui-n0/u1/u2/u2n/u3/u4/n2.js → data-qui.js
data-len.js → curso.js → fis-curso.js → mat-curso.js → qui-diag.js → qui-curso.js → qui-tarjetas.js → app.js
```

⚠️ El orden importa: cada archivo comprueba que existan los anteriores y, si no, escribe un error en la consola.

### 9.3 Archivos (rama `main`, hoy)

| Archivo | Tamaño | Líneas | Rol |
|---|---|---|---|
| `index.html` | 4 KB | 57 | Esqueleto (barra, menú, `<main id="app">`) y orden de carga |
| `app.js` | 140 KB | 1748 | Núcleo: índices, generadores con semilla, almacenamiento, migraciones, router, vistas (Hoy, Materias, simulacros, errores, progreso, universidades, ajustes, bienvenida), íconos, tema y animaciones |
| `style.css` | 52 KB | 680 | Diseño general, variables de color, celular, animaciones |
| `curso.js` | 72 KB | 749 | Motor compartido del curso adaptativo (sección 6) |
| `fis-motor.js` | 40 KB | 485 | `window.RFIS`: números con coma, `tex()`, `sol()` (pizarra), `fig()` (figuras SVG) y registro de figuras `RFIS.K`. También lo usan Matemática y Química |
| `temario-fis.js` / `data-fis.js` / `fis-curso.js` | 8 / 352 / 28 KB | | Física: temario, contenido (155 plantillas) y curso |
| `temario-mat.js` / `mat-motor.js` / `data-mat.js` / `mat-curso.js` | 16 / 60 / 600 / 48 KB | | Matemática: temario, aritmética exacta, editor y figuras, contenido, y curso con simulacros EPN y PAA |
| `temario-qui.js` | 12 KB | 126 | Temario, examen, umbrales y el bloque `activar` de Química |
| `qui-cat-*.js` (4) | 144 KB | | Catálogo curado (`RQUI_CAT`) |
| `qui-motor.js`, `qui-nomen.js`, `qui-estructura.js` | 112 KB | | Cálculo puro (`RQUI`, `RQUI.nom`, `RQUI.est`) |
| `qui-fig-particulas.js`, `qui-fig-moleculas.js` | 120 KB | | Figuras (`RQUI_FIG`) |
| `qui-editor.js` | 52 KB | 709 | Editores de respuesta (`RQUI_ED`) |
| `data-qui-comun.js` | 52 KB | 415 | Kit de autoría (`RQUI_K`): teoría de 3 niveles, plantillas, `MIS` (concepciones erróneas), `MICRO` (microlecciones) |
| `data-qui-n0/u1/u2/u2n/u3/u4/n2.js` | 1,16 MB | | Contenido de los 20 subtemas (`RQUI_C.quXX`) |
| `data-qui.js` | 8 KB | 121 | Ensamblador: arma la materia desde el temario y el contenido |
| `qui-diag.js` | 28 KB | 433 | Algoritmo del diagnóstico (puro, guardable en JSON) |
| `qui-curso.js` | 44 KB | 455 | Pantalla del curso de Química, informe, simulacro, interruptor de tabla |
| `qui-tarjetas.js` | 36 KB | 505 | Tarjetas con repaso espaciado (`#/tarjetas/qui`) |
| `qui.css` | 20 KB | 305 | Estilos de Química (claro y oscuro) |
| `data-len.js` | 32 KB | 177 | Verbal y Lenguaje (formato antiguo) |
| `data-paa.js` | 24 KB | 247 | ⚠️ Ya no se carga (sección 14.4) |
| `katex.min.js`, `katex.css`, `katex-mhchem.min.js` | 664 KB | | Librerías de fórmulas, para usarlas sin internet |
| `CAMBIOS.md` | 18 KB | | Notas de las dos últimas entregas (Química y Matemática adaptativa) |
| `README.md` | 1 KB | | Portada, "Sobre mí" y diario (solo el Día 1) |
| `.claude/` | | | El Portero (sección 11) |
| `.gitignore` | | | Ignora `.claude/portero/log.jsonl` y `__pycache__/` |

**Peso total que carga el navegador al abrir:** unos **3,9 MB**. ✅ 🔎 En una PC modesta puede tardar un par de segundos la primera vez. Después lo guarda la caché.

### 9.4 Variables globales (contratos entre archivos)

| Global | Lo define | Qué es |
|---|---|---|
| `RUMBO_SUBJECTS` | `data-*.js`, `data-qui.js` | Lista de materias, cada una con `topics` y `preguntas` |
| `RUMBO_TEMARIO_MAT/FIS/QUI` | `temario-*.js` | Configuración de cada materia |
| `RFIS` | `fis-motor.js` | Utilidades comunes de KaTeX, pizarra y figuras |
| `RMAT` | `mat-motor.js` | Motor de Matemática |
| `RQUI`, `RQUI_CAT`, `RQUI_K`, `RQUI_C`, `RQUI_ED`, `RQUI_FIG` | archivos `qui-*` | Química |
| `RumboCurso(cfg)` y `__rumboCursos` | `curso.js` | Registra el curso de cada materia |
| `RUMBO_EQUIV` | `qui-curso.js` | Equivalencias del Nivel 0 entre materias |

### 9.5 Formato de las preguntas

- **Formato antiguo** (Lenguaje y el núcleo de `app.js`): un arreglo `[dificultad, enunciado, [opciones], solución, pista, meta]`.
  - La opción correcta es la primera (`c = 0`) y se baraja al mostrar.
  - `meta.fixed` y `meta.ans` sirven para la comparación cuantitativa con orden fijo.
  - `meta.lectura` enlaza un texto de lectura.
- **Formato con datos que cambian:** un objeto `{ d, gen, src, tipo, kind, nopt, grid, hidden }`.
  - `gen(R)` devuelve un arreglo (formato viejo) o un objeto con `q`, `o` (opciones con `t`, `v` y `mis`), `sol`, `h` (pistas), `fig`, `num`, `ans` (respuesta abierta), `why` (ítem de tres niveles), `key` y `g`.
  - `instObj()` en `app.js` lo convierte en la pregunta que se muestra.

### 9.6 Almacenamiento

- **Clave:** `localStorage['rumbo.v1']`, un solo objeto JSON `S`. Guarda automáticamente con cada cambio (`save()`).
- **Estructura** (`blank()` en `app.js`):

  ```
  version: 1, created
  profile: { name, theme: 'auto'|'light'|'dark', course: 'mixto', goal: 'EPN'|'USFQ'|'AMBOS' }
  attempts[]            intentos de ejercicios
  lessons{}             lecciones vistas
  errors{}              registro de errores con su próximo repaso
  exams[], active       simulacros terminados y el que está en curso
  placement{}, diag     ubicación por tema y diagnóstico a medias
  passed{}, tests{}     temas saltados con test e historial
  fis{}, matc{}, quic{} estado del curso adaptativo de cada materia (pasos, instancias vistas,
                        concepciones erróneas, repasos, exoneraciones; quic.tabla = interruptor)
  settings.epn          formato editable del simulacro EPN
  ```

- **Migraciones al cargar** (`load()`): agregan la sección de Lenguaje, pasan los 40 min a 120, borran restos de temas que ya no existen y convierten diagnósticos viejos en "versión anterior". Cada materia puede traer su propio `migrate(S)`.
- **Copias:** "Descargar copia" baja `S` en JSON. "Restaurar copia" exige `version === 1` y `attempts` como arreglo.
- ⚠️ **Riesgos:**
  - el progreso vive en **un solo navegador de un solo dispositivo**;
  - "Borrar datos de navegación" lo destruye;
  - `localStorage` suele tener un límite de unos 5 MB por sitio. 🔎 Con meses de uso, el historial de intentos podría acercarse a ese límite. Hoy no hay rotación de datos viejos.

### 9.7 Router

- Usa el hash de la URL: `#/hoy`, `#/materias`, `#/materia/<id>`, `#/tema/<id>`, `#/practica/<id>`, `#/prueba/<id>`, `#/repasos`, `#/repaso`, `#/errores`, `#/diagnostico`, `#/simulacros`, `#/examen`, `#/resultado/<id>`, `#/progreso`, `#/universidades`, `#/ajustes` y `#/bienvenida`.
- Del curso: `#/unidad`, `#/exo/<materia>/<unidad>`, `#/idea`, `#/frepaso` y `#/tarjetas/qui[/mazo|/hoy]`.
- `curso.js` reparte las rutas por materia. Las rutas viejas sin materia se tratan como de Física.

### 9.8 Pruebas automáticas

- Están en la rama del **PR #2**, carpeta `pruebas/` (18 archivos de Química). **No están en `main`.**
- Se ejecutan con:
  - `node pruebas/qui-pruebas.js --semillas 200`: ✅ hoy dio **187 ok, 0 fallos** en 57 s;
  - `node pruebas/qui-t-regresion.js`: ✅ **6 de 6** (Matemática y Física generan exactamente lo mismo).
- Con solo 20 semillas, 2 pruebas de variedad fallan porque sus umbrales están pensados para 200 semillas. No es un error.
- Las pruebas de Matemática (SymPy) y Física (11 pruebas) que se mencionan en sus entregas **no están en el repositorio**: se corrieron en el entorno de Claude. 📄 ⚠️

---

## 10. Cómo se ejecuta, se publica y se actualiza

### 10.1 Usarla

- **En la computadora, sin internet:** descarga el repositorio (Code > Download ZIP), descomprímelo y haz doble clic en `index.html`.
- **En línea:** `https://stefano-ag.github.io/Rumbo/`, la misma dirección en la computadora y en el celular.
- **Progreso:** se guarda en cada navegador por separado. Conviene descargar una copia cada semana desde Ajustes.

### 10.2 Publicación

- GitHub Pages está configurado con Branch `main` y carpeta `/ (root)`.
- El repositorio debe ser **público**, porque Pages es gratis solo así. Los 48 USD al año que vio Stefano son de GitHub Pro.
- Después de subir cambios, la web tarda 1 o 2 minutos en actualizarse. Para ver la versión nueva: Ctrl + Shift + R o una ventana de incógnito. **No borres los datos de navegación**, porque ahí está el progreso.
- Los archivos van **sueltos en la raíz**, sin carpetas `js/` ni `css/`. Esto viene de un error del 27-11: se subieron sin carpetas y hubo que ajustar `index.html`.

### 10.3 Cómo llegan los cambios al repositorio (dos caminos)

1. **Manual** (hasta el 03-12):
   - Claude entrega un `.zip` y un `CAMBIOS.md` en la carpeta del proyecto.
   - Stefano los sube con *Add file > Upload files*. Por eso hay muchos commits "Add files via upload".
   - Algunas veces también hubo que editar `index.html` a mano.
2. **Por PR** (desde el 30-11): Claude trabaja en una rama y abre un pull request; Stefano revisa y fusiona.
   - Así se instaló El Portero (PR #1, fusionado).
   - Química se hizo así (PR #2), **pero también se subió a mano** el 03-12. Por eso el PR quedó abierto aunque su contenido ya está en `main`.

🔎 Conviene quedarse con un solo camino: el PR. Deja un historial con mensajes que explican cada cambio, sirve como portafolio y evita archivos duplicados o perdidos.

---

## 11. Cómo se trabaja con Claude y El Portero

### 11.1 El proyecto en Claude

- **Proyecto "RUMBO"**, privado, con el repositorio `stefano-ag/rumbo` conectado desde el 01-12.
- Un **coordinador** conversa con Stefano y abre un **hilo** por cada tarea grande.
- Hilos que hubo:
  - "Crear app de estudio para ingreso universitario" (27–29-11);
  - "Retomar la clase con RUMBO" (30-11);
  - "Instalar portero en un proyecto" (30-11 y 01-12);
  - "Rehacer Matemática adaptativa EPN y USFQ" (30-11 y 01-12);
  - "/portero" (Química, 01–03-12, en revisión);
  - este, "Documentar todo el proyecto Rumbo" (04-12).
- **Instrucción permanente del proyecto:** trabajar siempre en el repositorio Rumbo y usar `/portero` en las tareas grandes.
- La memoria del proyecto está **apagada**. Este documento y los `CAMBIOS.md` son la memoria real del proyecto.

### 11.2 El Portero (`/portero`)

- Es la versión 0.1.0, del repositorio `STEFANO-AG/portero`. Se instaló en `.claude/` con el PR #1, fusionado el 01-12.
- **Qué hace:** divide una tarea grande en subtareas. Puntúa cada una de 0 a 12 en seis dimensiones: ambigüedad, alcance, profundidad, riesgo, contexto e intentos previos. Luego la delega al modelo más barato que pueda hacerla bien:

  | Puntaje | Agente | Modelo y esfuerzo |
  |---|---|---|
  | 0–4 | `portero-ligero` | Haiku (low o medium) |
  | 5–8 | `portero-estandar` | Sonnet (medium o high) |
  | 9–12 | `portero-experto` | Opus (high o xhigh) |

- **Reglas principales:**
  - pide confirmación si hay más de 6 subtareas o si usa Opus xhigh o max;
  - escala si una subtarea falla (Haiku pasa a Sonnet, y Sonnet a Opus) y, si Opus falla, se detiene y pregunta;
  - siempre verifica al final;
  - las tareas de riesgo alto tienen revisión final con Opus;
  - seguridad, pagos y borrado de datos van siempre con Opus.
- **Comandos:**
  - `/portero TAREA`;
  - `/portero --plan TAREA` (solo muestra el plan);
  - `/portero --auto TAREA` (sin confirmación);
  - `/portero-stats` (estadísticas desde el registro `.claude/portero/log.jsonl`, que no se sube al repositorio).
- **Configuración:** `.claude/portero/config.json`. ⚠️ Los precios de la sección `precios_usd_por_millon` son una copia del 03-11 que no verifiqué. Solo sirven para estimar el ahorro relativo.
- **Uso real hasta hoy:**
  - una sola ejecución registrada, la de **Química**: 31 subtareas en 4 olas (1 con Haiku, 14 con Sonnet, 15 con Opus y 1 hecha por el propio Portero);
  - unos 5,3 millones de tokens;
  - **ahorro estimado del 22 %** frente a hacerlo todo con Opus (unos 26,7 USD contra 34,2);
  - ninguna escalada.
- Matemática adaptativa y Física se pidieron con `/portero`, pero **no lo usaron**: el PR #1 todavía no estaba fusionado.
- 🔎 **Valoración:** el ahorro es modesto porque el contenido de calidad exigió Opus. Lo que más frenó la entrega de Química no fue el costo, sino los **límites de uso**: se pausó unas 6 veces entre el 01 y el 03-12, una de ellas por el límite semanal.

### 11.3 Cómo pedir trabajo (patrón que funcionó)

1. Escribir una **especificación detallada** como las de Física, Matemática y Química: objetivo y alcance, fuente oficial, formato del examen, temario con lo que está "fuera de alcance", diagnóstico, curso, pruebas y criterios.
2. Si el texto es largo, **subirlo como archivo**. El pedido de Química llegó cortado la primera vez.
3. Pedir la entrega como PR más un `CAMBIOS.md` que diga qué se probó y cómo.

---

## 12. Historia completa, día por día

Las horas son de Ecuador (UTC−5).

### Antes del código

- **25-11-2026:** Stefano escribe la **Especificación maestra v2.0** (`Pre Proyecto_Promt Inicial_Fase 0.1.txt`, 71 KB, 32 secciones y 3 anexos). La versión anterior estaba centrada solo en la USFQ. La v2.0 añade la EPN, el calendario inteligente, la ruta de Computer Science, el tutor IA y los datos de diagnóstico de la "Fase 0".

### Día 1 · Viernes 27-11

| Hora | Qué pasó |
|---|---|
| 12:57 | Stefano abre el proyecto: USFQ y EPN; le cuestan Matemática, Física y Química; computadora de bajos recursos; lo más barato posible. |
| 12:59 | Claude lee la especificación, verifica los exámenes y propone la decisión de arquitectura. **Stefano elige "app local sin internet".** |
| 13:10 | **Rumbo 0.1** (`rumbo.zip`, 41 KB): 22 temas de Mat, Fís y Quí del temario EPN, 143 ejercicios, Hoy, diagnóstico por materia, mini simulacros, simulacro EPN con temporizador, registro de errores, repasos a 1, 3, 7, 14 y 30 días, y dominio 0–5. |
| 13:19 | Stefano pregunta de dónde salen los ejercicios. Respuesta honesta: escritos por Claude según el temario; probablemente más fáciles que el examen real. |
| 13:25 | Stefano dice que quiere **aprender CS construyendo Rumbo**. Se acuerda "tú programas, yo soy tu mentor". |
| 13:27–14:00 | Crea la cuenta de GitHub y el repositorio `Rumbo` (que hace público para no pagar Pro), publica con GitHub Pages y escribe su README con "Sobre mí" y el Día 1 del diario. |
| 14:00–14:17 | Commits "Portada Día 1" y "Update Day 1" del README. |
| 14:10 | Claude busca guías oficiales: la guía PAA de la USFQ, la guía EPN 2026 (solo trae temario) y la guía EPN 2025-B (con preguntas de ejemplo). |
| 14:17 | **Actualización 1:** 98 preguntas nuevas (de 143 a 241), 66 EPN "nivel examen", la materia **PAA Matemático** (5 temas) y un simulacro PAA de 25 preguntas en 30 min. |
| 19:05–19:17 | Stefano sube los archivos. Se detecta que el repositorio no tiene carpetas `js/` y `css/` y se corrige `index.html`. Commits "Primera versión de Rumbo corregida". |
| 19:30–19:46 | Conversación sobre el alcance. Hay unas 22 horas de contenido, y lo ideal serían **3 a 4 meses** (150–240 horas). Se acuerda **agregarlo poco a poco**, con **ejercicios generados** que cambian los datos y ejercicios "tipo frecuente" en examen, también con datos que cambian. Sin copiar enunciados oficiales, por derechos de autor y porque el repositorio es público. |
| 19:51 | **Entrega 1 · Verbal, Lenguaje y lógica:** la materia **Verbal y Lenguaje** (49 preguntas, 3 lecturas originales); en PAA, razonamiento lógico-matemático y problemas clásicos (edades, gallinas y conejos, caños) con datos que cambian; el simulacro EPN con 4 áreas sobre 1000; un **simulacro PAA verbal**; total, 302 preguntas. |
| 20:05–20:08 | Se suben `data-len.js` y su línea en `index.html`. |

### Día 2 · Sábado 28-11

| Hora | Qué pasó |
|---|---|
| 16:58 | Stefano instala las **skills de Emil Kowalski** (20 skills de animación y UI). Pide también **Impeccable**, que no se pudo instalar porque su sitio está bloqueado, así que se usó su código desde GitHub. |
| 17:16 | **Diseño 1:** íconos SVG, tarjetas, "Cómo vas" con barras, ✓ y ✗ además del color, menú del celular, tablas que se deslizan, tema "según el sistema", mejor contraste y botones que se encogen al presionarlos. Auditoría: accesibilidad de 2 a 3, tema de 2 a 4, celular de 2 a 4. |
| 17:25–17:32 | Stefano propone que **el curso se adapte al nivel** según el diagnóstico. Claude propone un diagnóstico adaptativo, temas de base y ruta rápida, y Stefano lo aprueba. |
| 17:48 | **Entrega 2 · Matemática a fondo:** diagnóstico de 2 preguntas por tema (media, y luego difícil o fácil), botón "No lo sé", temas de base B1 y B2, ruta rápida, 3 temas nuevos (congruencia y semejanza, identidades con leyes de senos y cosenos, funciones) y Matemática de 99 a 184 preguntas (50 generadas). |
| 17:55 | Stefano propone **bloquear las materias hasta hacer su diagnóstico**, "como un nivel de videojuego". |
| 18:06 | **Bloqueo** entregado. |
| 18:13 | Pregunta por el celular: es la misma URL. Progreso separado; se puede agregar a la pantalla de inicio. |
| 18:24 | Instala la skill **design-taste-frontend**. Claude explica que está pensada para páginas de empresa, y Stefano elige usar solo lo útil. |
| 18:29 | **Revisión de diseño:** "Saltar al contenido", 5 tamaños de esquinas y una sola escala de espacios. |
| 18:37 | Stefano pide quitar "Preuniversitario USFQ + EPN" y una **bienvenida interactiva animada**. |
| 18:48 | **Bienvenida** entregada: 3 pasos, animaciones y el lema "Tu preparación para la universidad". |
| 18:50–18:53 | Stefano edita `index.html` (título y lema): commit "Update title and logo description". |
| 19:02 | Pide **animaciones suaves** en la interfaz. |
| 19:07 | **Animaciones** entregadas (sección 8.4), con un GIF de muestra. |
| 19:55 | Instala **ui-ux-pro-max**. |
| 19:58 | **Revisión UI/UX:** botones táctiles de 44 px y foco no tapado por las barras fijas. |
| 20:00 | Pide **mejores colores** con esa skill. |
| 20:09 | 3 paletas comparadas. **Stefano elige "Azul enfoque"**: 1272 textos con contraste correcto. |
| 17:19–20:12 | En paralelo, Stefano sube a mano estas entregas en el repositorio (Diseño, Entrega 2, bloqueo, revisión, bienvenida, animaciones, UI/UX y colores). |

### Día 4 · Lunes 30-11

| Hora | Qué pasó |
|---|---|
| 11:44 | "Retomar la clase": Claude revisa la web y ve que falta el `data-mat.js` de la Entrega 2. |
| 11:50 | Stefano sube `data-mat.js`. |
| 12:02–12:04 | Stefano pide instalar **El Portero** en Rumbo. Claude abre el **PR #1**. |
| 12:23–12:42 | `/portero` **Matemática completa** (aún sin Portero activo): 24 temas en 4 etapas, diagnóstico por etapas inspirado en ACCUPLACER, ALEKS y Khan, **"Tu ruta"**, **prueba para saltar un tema** (8 ejercicios; se aprueba con 7 de 8 y al menos 2 difíciles), fracciones y raíces "como en la pizarra", y Matemática de 184 a 290 preguntas (108 generadas). |
| 12:59 | Stefano reporta un error: el aviso "diagnóstico a medias" salía con solo abrir la página. |
| 13:01 | Corregido en toda la web. "Continuar" pasa a ser un botón con flecha. |
| 12:51–13:04 | Commits de Matemática completa y de la corrección en el repositorio. |
| 13:24 | Stefano envía la **especificación de Física** (`/portero MATERIA DE FÍSICA`), con mismo nivel que Matemática, guía EPN 2026-B, Hewitt y Serway, sin calculadora ni derivadas, y tiempos de 90 y 120 min. |
| 15:00 | **Física EPN completa** entregada (sección 7.2), con KaTeX, figuras y el motor `fis-curso.js`. |
| 15:04 | Commit de Física (con `index.html` nuevo y KaTeX). |
| 15:10 | Stefano envía la **especificación de Matemática adaptativa** (EPN + PAA, etiquetas [EPN], [PAA] y [AMBOS], objetivo elegible). |
| 16:05–20:57 | Pausa por el límite de uso. |
| 20:57 | **Matemática adaptativa** entregada: 46 subtemas y 299 plantillas. Se extrae el motor común a **`curso.js`**, compartido con Física. `data-paa.js` deja de usarse. 41 096 ejercicios verificados. En la revisión se corrige un choque que rompía las figuras del plano inclinado de Física. |
| 21:01–21:04 | Commit de la Matemática adaptativa. Stefano borra del repositorio 4 capturas `.png` que se habían subido. |

### Día 5 · Martes 01-12

| Hora | Qué pasó |
|---|---|
| 11:19 | `/portero` no funcionaba porque el PR #1 no estaba fusionado. |
| 11:20 | Stefano: "fusiónalo". **PR #1 fusionado**: El Portero activo. |
| 11:31 | Stefano pide aprender a usar el Portero. |
| 11:52 | Se **conecta el repositorio al proyecto** y se agrega la instrucción permanente de usar `/portero` en tareas grandes. |
| 11:53 | Stefano envía la **especificación de Química** (`/portero MATERIA DE QUÍMICA`, unos 30 KB). |
| 16:12 | El Portero presenta un plan de **27 subtareas en 4 olas** con 14 en Opus, y pide confirmación. **Stefano aprueba "Ejecutar el plan".** |
| 16:14 → 03-12 | Ola 1: catálogo (47 elementos, 234 compuestos, 52 moléculas, 67 reacciones), motor, diagnóstico y mhchem. Ola 2: nomenclatura (610 nombres validados), estructura, figuras y editores. Ola 3: contenido de los 20 subtemas, curso y tarjetas. Ola 4: conexión con la app, pruebas y revisión. Hubo unas 6 pausas por límite de uso, incluida una del límite semanal el 02-12. |

### Día 6 · Miércoles 02-12

- Química avanza con pausas por límite de uso, incluido el límite semanal. A las 02:15 informa que el catálogo, el motor, la nomenclatura, la estructura electrónica, el diagnóstico y las figuras de partículas ya están en la rama.

### Día 7 · Jueves 03-12

| Hora | Qué pasó |
|---|---|
| 09:15 | La revisión final con Opus encuentra **3 errores de química** (una clave invertida en enlaces, una razón falsa sobre ángulos y compuestos iónicos llamados "molécula"), 6 importantes y 11 menores. Todos se corrigen. |
| 09:32 | **PR #2 "Química adaptativa para la EPN"** abierto: 48 archivos, +23 445 líneas, 9 commits. También se entrega `rumbo-quimica.zip` para subir a mano. |
| 09:49 | `/portero stats`: 1 ejecución, 31 subtareas y 22 % de ahorro. |
| 13:38 | Stefano **sube a mano** los 29 archivos de Química a `main` (commit `efa0215`). El PR #2 queda abierto, con solo `pruebas/` como diferencia. |

### Día 8 · Viernes 04-12

- 12:33: Stefano pide este documento maestro.

### Contenido de Rumbo a lo largo del tiempo

| Versión | Fecha | Preguntas o plantillas |
|---|---|---|
| 0.1 | 27-11 | 143 preguntas fijas (22 temas) |
| Actualización 1 | 27-11 | 241 |
| Entrega 1 | 27-11 | 302 (12 generadas) |
| Entrega 2 | 28-11 | 387 (62 generadas) |
| Matemática completa | 30-11 | Matemática: 290 (108 generadas) |
| Física | 30-11 | Física: 155 plantillas (más de 43 000 versiones) |
| Matemática adaptativa | 01-12 | Matemática: 299 plantillas |
| Química | 03-12 | Química: 354 plantillas y 1136 tarjetas |
| **Hoy** | 04-12 | **808 plantillas generadas más 49 preguntas fijas** ✅ |

---

## 13. Estado actual: hecho, a medias y sin empezar

### 13.1 Hecho y funcionando ✅

- App local y web publicada, bienvenida, navegación, Hoy, bloqueo por diagnóstico, tema claro, oscuro y automático, celular y accesibilidad básica.
- **Matemática, Física y Química** con el motor adaptativo completo (diagnóstico con certeza, ruta, 8 pasos, exoneración, repasos, ejercicios que cambian, soluciones tipo pizarra, figuras y fórmulas).
- Simulacros EPN (completo y por materia), PAA matemático (con cuadrícula), PAA verbal y mini simulacros.
- Registro de errores, repasos, progreso, universidades, ajustes y copias de seguridad.
- Tarjetas de memoria de Química.
- El Portero instalado y usado una vez.
- 187 pruebas automáticas de Química que pasan (en el PR #2).

### 13.2 A medias 🟡

- **Verbal y Lenguaje:** existe, pero con 49 preguntas fijas y el motor viejo. Le faltan la Redacción de la PAA y los ejercicios generados.
- **PR #2:** abierto. Su contenido ya está en `main`, menos `pruebas/`.
- **Datos de química:** sin cotejar con el libro.
- **Plan de aprendizaje de Stefano** ("tú programas, yo mentor"): se completaron los pasos 1 a 3 (GitHub, Pages y README) y el título del paso 4. Desde el 28-11 casi todo el código lo escribe Claude, y el diario del README sigue en el **Día 1**. 🔎
- **Pantalla "Universidades":** con datos, pero sin checklist de postulación ni fechas.

### 13.3 Sin empezar ❌ (de la especificación v2.0)

- Calendario inteligente con tiempos asociados (gimnasio 13:00–15:00, paseo de la mascota 17:00–18:00, reuniones 20:00–22:00 de lunes a jueves) y el planificador automático.
- Ruta Computer Science: C++, Python, algoritmos, Rumbo RPG (V0 a V7) y portafolio.
- Tutor IA socrático.
- Centro de becas (asistencia financiera USFQ y Ada Lovelace como antecedente).
- Reportes semanales y mensuales.
- Sincronización entre dispositivos y cuentas.
- Interfaz de administración del currículo.

### 13.4 Métricas actuales ✅

| | Matemática | Física | Química | Verbal y Lenguaje |
|---|---|---|---|---|
| Subtemas | 46 | 24 | 20 (+10 apagados) | 6 |
| Plantillas o preguntas | 299 (+393 variantes de simulacro) | 155 | 354 | 49 fijas |
| Diagnóstico | adaptativo, hasta 35 preguntas y 75 min | adaptativo, unos 60 min | adaptativo A–D, hasta 54 ítems y 60 min | 2 preguntas por tema |
| Exoneración y test para saltar | sí | sí | sí | prueba de 8 ejercicios (motor viejo) |
| Simulacro propio | EPN y PAA | EPN | EPN | PAA verbal y sección EPN |

---

## 14. Problemas conocidos e inconsistencias

### 14.1 ⚠️ Los tiempos del simulacro EPN no coinciden con los documentos oficiales

Esto es lo más importante que encontré.

| Fuente | Matemática | Física, Química y Lenguaje |
|---|---|---|
| **Lineamientos EPN 2026-B** (oficial, consultado hoy) ✅ | 30 preguntas, **90 min** | 20 preguntas, **40 min** (60 con el adicional del 50 %) |
| **Guía de estudio EPN 2026** (oficial, consultada hoy) ✅ | "hasta 60 min" | "hasta 60 min" |
| Especificación v2.0 de Stefano | 90 min | 40 min |
| Especificaciones de Física y Química de Stefano (30-11 y 01-12) | 90 min | **120 min** ("hasta 120") |
| **Rumbo hoy** | 90 min | **120 min** |

- Ningún documento oficial dice 120 minutos. Rumbo da **el triple de tiempo** que los lineamientos en Física, Química y Lenguaje.
- 🔎 Probablemente el 120 salió de una mala lectura de "240 minutos en total". Con ese margen se entrena sin presión de tiempo, y los simulacros sobreestiman el rendimiento real.
- **Arreglo:** poner 40 minutos en `temario-fis.js`, `temario-qui.js` y `DEFAULT_EPN` de `app.js`, más una migración de `S.settings.epn`. Mientras tanto se puede cambiar en Ajustes.
- La diferencia entre los 90 min de Matemática y los "hasta 60" de la guía no se puede resolver solo con documentos. Conviene confirmarla con la EPN.

### 14.2 ⚠️ El PR #2 sigue abierto

Su contenido ya se subió a mano a `main`. GitHub dice que se puede fusionar sin conflictos, y al fusionarlo solo se agregaría `pruebas/`. Si se cierra sin fusionar, las pruebas se pierden de `main`.

### 14.3 ⚠️ Cifras que no cuadran entre documentos

- **Química:** el PR y el mensaje final hablan de "unas 400 plantillas" y "187 pruebas". `CAMBIOS.md` dice "354 plantillas" y "172 pruebas". **Lo real hoy: 354 plantillas y 187 pruebas** ✅. 🔎 Las 172 eran de antes de la revisión final.
- **Matemática:** `CAMBIOS.md` dice "299 plantillas". La app cuenta 692 entradas, porque incluye 393 variantes ocultas de simulacro. Las dos cifras son correctas, miden cosas distintas.

### 14.4 Limpieza del repositorio

- `data-paa.js` ya no se carga. `app.js` todavía tiene un texto de respaldo que menciona "js/data-paa.js".
- `CAMBIOS.md` se reemplaza en cada entrega y solo guarda las dos últimas. La historia anterior vive solo en la carpeta del proyecto en Claude.
- No hay `CLAUDE.md`: cada sesión nueva de Claude tiene que redescubrir cómo está armado el proyecto.
- La mayoría de los commits se llaman "Add files via upload" y no dicen qué cambió.
- Algunos comentarios del código mencionan `qui-mol.css`, que ya no existe (se unió a `qui.css`). Es inofensivo.

### 14.5 Riesgos de contenido

- Los datos de química se escribieron de memoria (sección 7.3).
- Las preguntas conceptuales de Física tienen menos versiones. Practicando mucho un mismo subtema, hasta un tercio se repite (f11, f22). 📄
- Lenguaje: 49 preguntas, así que la memorización es inevitable con el uso.
- Ninguna pregunta se comparó con un examen real de la EPN de 2026. La guía 2026 no trae ejemplos y se usaron los de 2025-B. 🔎 El nivel real del examen sigue siendo la mayor incertidumbre pedagógica.

### 14.6 Riesgos técnicos

- El progreso vive solo en `localStorage`: se puede perder y no se sincroniza.
- Se cargan 3,9 MB al abrir. No se midió el rendimiento en la PC real de Stefano.
- No hay prueba con lector de pantalla real.
- Las pruebas de Matemática y Física no están en el repositorio.

### 14.7 Riesgo de objetivo (el más importante a largo plazo) 🔎

- Uno de los tres objetivos era **aprender CS construyendo Rumbo**. Hoy casi todo el código (unas 30 000 líneas) lo escribió Claude, y el diario de aprendizaje se detuvo en el Día 1.
- Para un portafolio de beca, un evaluador va a preguntar qué parte hizo Stefano. Conviene documentarlo con honestidad: Stefano dirige el producto, escribe las especificaciones, revisa y publica. Y conviene retomar tareas de código propias.

---

## 15. Próximos pasos recomendados

En orden de impacto contra esfuerzo:

1. **Corregir los tiempos EPN a 40 min** en Física, Química y Lenguaje, con migración (14.1). *Esfuerzo bajo, impacto alto.* Es buena primera tarea de código para Stefano: tres números en tres archivos.
2. **Fusionar el PR #2** para que las pruebas queden en `main`. *Esfuerzo nulo.*
3. **Agregar un `CLAUDE.md`** con la arquitectura, el orden de carga, las convenciones y cómo probar (se puede sacar de las secciones 9 y 10). Ahorra contexto en cada sesión. *Bajo.*
4. **Lenguaje adaptativo:** pasarlo al motor `curso.js` como las otras materias. Lecturas nuevas, preguntas generadas donde se pueda (concordancia, puntuación, conectores) y Redacción indirecta de la PAA. Es lo que más falta para el examen. *Alto, usar `/portero`.*
5. **Cotejar los datos de química** con Chang: masas, electronegatividades, radios y puntos de ebullición. Se puede hacer a mano con el libro. *Medio.*
6. **Retomar el plan de aprendizaje:** una tarea de código pequeña por semana hecha por Stefano y el diario del README al día. Sirve para el objetivo de CS y para el portafolio. *Bajo y continuo.*
7. **Guardar el progreso mejor:** un recordatorio en Hoy para descargar la copia cada 7 días y quitar los intentos viejos para no acercarse al límite de `localStorage`. *Bajo.*
8. **Calendario y planificador** (el diferenciador de la especificación). Se puede hacer en versión local sin servidor. *Alto.*
9. **Ruta Computer Science** (C++ y Python con trazado de código, Rumbo RPG). 🔎 Mejor después del examen o en paralelo con poca carga, como dice la propia especificación: la admisión tiene prioridad. *Alto.*

Lo que **no** recomiendo ahora: migrar a Next.js o a un servidor. No aporta a aprobar el examen, cuesta dinero o tiempo y complica la PC. Tendría sentido solo para el tutor IA o para tener varios usuarios.

---

## 16. Glosario

| Término | Significado en Rumbo |
|---|---|
| **Plantilla** | Función que genera un ejercicio nuevo cada vez a partir de una semilla. |
| **Semilla** | Número que fija los datos al azar. Con la misma semilla sale el mismo ejercicio. |
| **Distractor** | Opción incorrecta que sale de un error típico (`mis`). |
| **CRI** | Índice de certeza: combina si acertaste con qué tan seguro estabas. |
| **Concepción errónea** | Idea equivocada dada con seguridad. Va primero en el plan. |
| **Conocimiento frágil** | Acierto con poca seguridad: va a práctica guiada. |
| **Exoneración / test para saltar** | Aprobar un subtema o unidad sin estudiarlo: 85 % y ningún error seguro. |
| **Ganancia normalizada g** | (después − antes) / (100 − antes). Mide cuánto mejoraste de lo que te faltaba. |
| **Nivel 0 / Nivel 2** | Bases previas al temario / integración tipo examen. |
| **Etiqueta EPN / PAA / AMBOS** | A qué examen sirve cada subtema de Matemática. |
| **Johnstone (3 niveles)** | Macroscópico (lo que se ve), submicroscópico (partículas) y simbólico (fórmulas). |
| **RPECV** | Teoría de repulsión de pares de electrones de valencia (geometría molecular). |
| **mhchem** | Extensión de KaTeX para escribir fórmulas químicas. |
| **El Portero** | Skill que reparte el trabajo entre Haiku, Sonnet y Opus según la dificultad. |
| **Entrega** | Paquete `.zip` con los archivos cambiados y un `CAMBIOS.md`. |

---

## 17. Fuentes de este documento

- **Repositorio:** `main` en `efa0215` (03-12-2026 13:38) y la rama del PR #2 (`claude/project-thread-vbdfke`, `65ccad7`). Leí el código, el historial de 29 commits y los PR #1 y #2.
- **Pruebas ejecutadas hoy:**
  - la app en Chromium (bienvenida más 13 rutas, 0 errores de consola);
  - el conteo de materias, subtemas y plantillas desde `window.RUMBO_SUBJECTS` y los temarios;
  - `qui-pruebas.js --semillas 200` (187 ok) y `qui-t-regresion.js` (6 de 6).
- **Carpeta del proyecto:** la especificación v2.0 y los `CAMBIOS.md` de `rumbo`, `rumbo-actualizacion-1`, `rumbo-entrega-1`, `rumbo-entrega-2`, `rumbo-diseno-1`, `rumbo-revision-diseno`, `rumbo-bloqueo`, `rumbo-bienvenida`, `rumbo-animaciones`, `rumbo-revision-uiux`, `rumbo-colores`, `rumbo-matematica-completa`, `rumbo-fisica`, `rumbo-matematica-adaptativa` y `rumbo-quimica`.
- **Conversaciones del proyecto** en Claude: el chat principal y los 5 hilos anteriores.
- **Fuentes oficiales consultadas hoy:**
  - [Guía de estudio EPN 2026](https://www.epn.edu.ec/wp-content/uploads/2026/05/guia_estudio_2026.pdf);
  - [Lineamientos de admisión EPN 2026-B](https://fis.epn.edu.ec/wp-content/uploads/2026/11/3.-Lineamientos-para-la-admision-a-las-carreras-de-Tercer-Nivel.pdf).
- **No pude verificar:** que la web publicada en GitHub Pages esté al día, porque la red de este entorno no la alcanza. Tampoco los datos de la USFQ, que no volví a consultar y siguen siendo los del 27-11-2026.
