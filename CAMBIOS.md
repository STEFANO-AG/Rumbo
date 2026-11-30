# Matemática completa: diagnóstico por etapas, tu ruta y pruebas para saltar temas (30-11-2026)

## Qué subir a tu repositorio
Súbelos en la página principal con Add file > Upload files (reemplazan a los actuales):

- `app.js` (reemplaza): diagnóstico por etapas, tu ruta, pruebas para saltar temas y fórmulas como en la pizarra.
- `data-mat.js` (reemplaza): 9 temas nuevos y más ejercicios que cambian.
- `style.css` (reemplaza): estilos de fracciones, raíces, tu ruta y la prueba.

**No tienes que tocar `index.html`.** Ya incluye todo lo anterior (bloqueo, diseño, bienvenida, animaciones y colores).
Tu progreso no se pierde. Te conviene **repetir el diagnóstico de Matemática** para que arme tu ruta nueva.

## 1. Curso de Matemática en 4 etapas (de 15 a 24 temas)
| Etapa | Temas |
|---|---|
| 1 · Aritmética (nivelación) | **Nuevos:** naturales, múltiplos y divisores (MCD y MCM) · decimales, porcentajes y regla de tres · perímetros, áreas y unidades. Ya estaban: enteros y fracciones · lenguaje algebraico |
| 2 · Números y álgebra básica | Reales · potencias y raíces · razones y porcentajes · factorización · ecuaciones lineales |
| 3 · Ecuaciones, polinomios y geometría | Cuadráticas · **Polinomios, Ruffini y fracciones algebraicas** · inecuaciones · geometría plana · semejanza · **Áreas y volúmenes** · **Estadística** |
| 4 · Funciones, trigonometría y más | Funciones · **Exponenciales y logaritmos** · rectas y circunferencias · trigonometría · identidades · **Sucesiones** · **Conteo y probabilidad** |

Los temas siguen los bloques A–L del plan del proyecto y el temario EPN 2026-B. Los temas que la EPN no
pide (logaritmos, sucesiones, probabilidad, estadística, volúmenes) dicen solo USFQ y **no** entran en el simulacro EPN.

Matemática pasó de 184 a **290 preguntas, y 108 cambian sus números** cada vez (antes 50). Ahora cada tema tiene
ejercicios que cambian en los 3 niveles de dificultad, así que el diagnóstico, la práctica y las pruebas traen
ejercicios nuevos: el tema es el mismo, el ejercicio no. La práctica además deja para el final los que ya acertaste.

## 2. Diagnóstico por etapas (basado en exámenes de ubicación reales)
| De dónde viene | Qué tomé |
|---|---|
| ACCUPLACER (College Board) | Empieza en dificultad media; sube si aciertas, baja si fallas; según cómo te va, pasa al nivel siguiente o se queda en aritmética |
| ALEKS PPL (McGraw Hill) | Botón "No lo sé"; ejercicios que cambian sus números; si fallas un tema, baja a revisar lo que ese tema necesita |
| Khan Academy | 2 preguntas por tema para ubicarlo |

Cómo funciona: empieza en la etapa 2. Si un tema sale mal, revisa sus bases (y las bases de esas bases, hasta lo
más básico). Si la etapa sale bien (50% o más), sube a la siguiente. Si sale muy baja, revisa todas las bases.
Son de 10 a 48 preguntas según tu nivel. Probado: con todo mal son 20 preguntas y tu ruta empieza en la base 1;
con todo bien son 38 y llega a la etapa 4.

## 3. Tu ruta (el curso se adapta solo)
En Materias > Matemática verás "Tu ruta": las bases que te faltan van justo antes del tema que las usa, después los
temas en orden, y los de ruta rápida al final. Lo aprobado sale de la ruta. Hoy te recomienda el siguiente paso.

## 4. Prueba para saltar un tema
En cada tema: "Hacer la prueba para saltarlo". 8 ejercicios (2 fáciles, 3 medios, 3 difíciles), sin pistas.
Apruebas con **7 de 8 y al menos 2 difíciles**. Si apruebas, el tema queda dominado (nivel 4 o 5) y lo saltas.
Si no, ves qué fallaste, los errores van a tu registro y no te sube el nivel. Se puede repetir, con ejercicios distintos.
Funciona en todos los temas, incluidas las bases.

## 5. Ejercicios como en la pizarra
En Matemática y PAA: 3/4 se ve como fracción (número arriba, raya, número abajo), √50 con la raya encima,
y 8^(2/3) con el exponente arriba. También en las lecciones, la corrección y la revisión de exámenes.

## Para que lo entiendas en el código
- `data-mat.js`, al final (ENTREGA 3): temas nuevos, `add` con ejercicios nuevos y `s.etapas`.
- `app.js`: "Matemática escrita como en la pizarra" (`mx`), "Tu ruta" (`courseRoute`), "Diagnóstico que se adapta"
  (`diagExpand` decide si bajar a las bases o subir de etapa) y "Prueba para saltar un tema" (`routes.prueba`).

## Corrección (30-11-2026): el aviso "a medias" solo sale si de verdad empezaste
- Abrir la página de un diagnóstico para ver cómo funciona **ya no lo empieza**. El aviso "Tienes el diagnóstico
  de … a medias" aparece solo después de tocar **Empezar**. Lo mismo con los simulacros: cuentan como
  "sin terminar" solo después de tocar **Empezar sección**.
- Si abriste un diagnóstico sin empezarlo y luego abres otro, ya no sale la pregunta de "¿Descartarlo?".
- El enlace "Continuar" del aviso ahora es un botón pequeño y redondeado con una flecha, sin subrayado
  (ver `vista-aviso-continuar.png`). En el código: `diagGoing`, `examGoing` y `resumeNotice` en `app.js`,
  y `.notice.resume` / `.resume-btn` al final de `style.css`.
