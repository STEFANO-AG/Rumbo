# Todas las materias como Matemática y una guía clara de qué hacer (24-12-2026)

## Física, Química y Lenguaje
- **Lecciones desde cero en los 69 subtemas** (24 de Física, 20 de Química y 25 de Lenguaje): un caso concreto, el método, otro ejemplo, el error típico, un truco para recordarlo y un ejercicio para ti.
- **Explicación paso a paso en cada ejercicio**, con una pregunta que puedes abrir en cada paso.
- **Fichas en el Formulario** para las cuatro materias, enlazadas desde las lecciones y las explicaciones con el mismo estilo de enlace de toda la web. Lenguaje incluye las 21 falacias, cada una con la pregunta que la delata y con cuál se confunde.
- **La escalera de refuerzo ahora funciona en Química y Lenguaje.** Estaba escrita, pero un error en el orden de carga la dejaba apagada.

## Qué hacer ahora
- **Hoy muestra una sola cosa.** Lo demás queda plegado en «Después, si te queda tiempo». El orden: repaso que vence, refuerzo, siguiente tema de tu ruta.
- **Un tema que nunca estudiaste ya no aparece como repaso.** Lo que fallaste en el diagnóstico espera a que abras su clase.
- **Cada subtema empieza con «Ahora te toca»** y un botón. La lista de pasos y la prueba para saltarlo siguen ahí, sin estorbar.
- **Al terminar un test** se ve primero si aprobaste y el botón a lo siguiente. La revisión va debajo.
- **El avance cuenta subtemas listos** y sube cada vez que apruebas uno. Antes contaba solo los de nivel 4 y no incluía las bases.
- **Primera vez:** un solo botón, «Empezar con Matemática», y la bienvenida pregunta la fecha de tu examen (se puede saltar).
- **Palabras de colegio:** «idea equivocada» en vez de «concepción errónea», «saltar la unidad» en vez de «exonerar» y «recuperaste el 40 % de lo que te faltaba» en vez de «ganancia normalizada».
- El diagnóstico de Matemática no cambia.

# Correcciones de contenido en Física, Química y Lenguaje (24-12-2026)

Se revisó cada plantilla contra fuentes (OpenStax, DPD y Ortografía de la RAE, DLE, OPS y datos CIAAW/NIST). Cambia el texto o los números de los ejercicios que tenían un error.

- **Física:** fuera las situaciones imposibles (trineo que se despega, «lanzar hacia abajo con 0 m/s», tren en una curva de 2 m, auto a 144 km/h «razonable»). La comparación de pendientes ya no se acierta mirando la altura. Satélites, choques y cifras significativas con el texto correcto. 12 ideas erróneas nuevas y 3 microlecciones que faltaban (vectores, masa y peso, momento).
- **Química:** un elemento ya no «se descompone», los ángulos que se comparan difieren al menos 5°, regla completa del hidrógeno (−1 también con Si y B), O₂ es la sustancia simple del oxígeno, el orden de las fuerzas intermoleculares vale con masas parecidas, y los óxidos anfóteros no se preguntan como «óxido básico».
- **Lenguaje:** excepciones de la coma entre sujeto y verbo, dos puntos antes de una cita, gerundio según el DPD, «afirmación de hecho» en lugar de «hecho falso», inferencia como «la opción mejor apoyada», explicación propia en cada caso de inferencia y textos con datos al día (sarampión, tren, intereses en el Ecuador).

# Formato oficial vigente: EPN 2027-A y PAA (24-12-2026)

Los simulacros usan el formato que publican hoy la EPN y el College Board. Lo que no aparece en un documento oficial se dice como tal en la app (página Universidades, «Cómo es el examen»).

- **EPN 2027-A:** Matemática 30 preguntas en 90 min; Física, Química y Lenguaje 20 en 40 min cada una (los 120 min son de las tres juntas, no de cada una). 4 opciones, sin descuento. Pesos 400, 200, 200 y 200. Administración de Empresas rinde solo Matemática (600) y Lenguaje (400): se elige en Simulacros o en Ajustes. Si tenías guardado el formato de 120 min, se corrige solo y no pierdes nada.
- **PAA vigente:** Lectura 45 en 50 min, Redacción 25 en 30 min y Matemáticas 55 en 60 min (45 con 4 opciones y 10 en cuadrícula), sin descuento. Se puede hacer completa o por partes.
- **Lectura:** poemas, textos con gráficos, pares de textos y preguntas de evidencia («¿qué cita apoya mejor la respuesta anterior?»). **Redacción:** ocho borradores con oraciones numeradas para corregir. Temas nuevos de Lenguaje: 2.8, 2.9 y 3.7.
- **Matemática, lo que pide la guía de la PAA y faltaba:** 4.4 Función exponencial, razón de cambio y operaciones con funciones; 7.4 Dispersión, población y muestra; 7.5 Permutaciones y combinaciones; 7.6 Probabilidad condicional y eventos seguidos; área de superficie en 5.9. Son 26 plantillas, 10 lecciones y 12 fichas. Polinomios (2.2) y Rectas (6.5) ahora también entran en la PAA, salvo residuo, Ruffini y la distancia de un punto a una recta.
- **Matemática muestra 4 opciones** también en los temas que solo son de la PAA (antes 5). Enunciados, claves y preguntas del diagnóstico no cambian.
- **Base común** para que Física, Química y Lenguaje tengan lecciones, fichas y explicaciones como Matemática (`guia.js`, `expl-cursos.js`, `formulario.js`). El contenido llega en los próximos cambios.
- **Fuentes:** Guía de estudio 2027-A, Lineamientos de admisión (Resolución CD-043-2026) y Directrices del 2-12-2026 de la EPN; guía de estudio, prueba de práctica y manual del examinador de la PAA (College Board); página de admisiones de la USFQ.
- **Prueba nueva:** `node pruebas/formato-navegador.js`.

# Diseño: nada encimado, pegado ni cortado (24-12-2026)

Stefano mandó dos fotos con fracciones que se tocaban. Se revisaron 135 pantallas y 1773 preguntas en celular, tableta y computadora, midiendo la tinta de cada letra. No cambia ningún enunciado, opción ni clave.

- **Fracciones:** los renglones de un desarrollo, de una tabla o de una lista guardan siempre un espacio mínimo entre sí, según lo que mida cada uno. Los paréntesis que encierran una fracción crecen con ella.
- **Fórmulas dentro de un texto:** el punto o el paréntesis ya no se separa de su fórmula, una fórmula corta no se parte en dos renglones y una larga se parte después de «=» o de la flecha. Las ecuaciones químicas largas ya no se cortan en el celular.
- **Química:** las frases de las soluciones y de las pistas estaban escritas como fórmula, así que no pasaban de renglón; ahora son texto normal. La tabla de nombres de un solo compuesto va parada para que quepa.
- **Celular:** en la lista de pasos el botón va debajo del texto, la marca «Tu respuesta» va debajo de la opción, y una tabla que no cabe se desvanece en el borde para mostrar que se puede deslizar.
- **Figuras:** las etiquetas buscan un sitio libre (vértices, ejes, puntos, medidas, ángulos); los números de los ejes van encima de las curvas y, si no caben, se muestran de 2 en 2 o más.
- **Errores que se corrigieron de paso en Física:** el rayado del piso estaba dibujado hacia arriba, el subíndice de $r = R_T + h$ salía mal y las flechas de fuerza empezaban dentro del bloque.
- **Prueba nueva:** `node pruebas/diseno-choques.js --figuras` avisa si algo queda encimado, pegado, cortado o salido de su sitio. Reglas en `.claude/rules/diseno.md`.

# Matemática: explicaciones, escalera y repasos funcionan juntos (23-12-2026)

Se unieron tres trabajos hechos por separado: la página que sube sola (PR 12), las explicaciones, lecciones y escalera de refuerzo (PR 11) y los repasos espaciados (PR 10). No cambia ningún enunciado, opción ni clave. Para que no se pisen:

- **Una sola fecha de examen** (`S.profile.examDate`). Se ve y se cambia en Ajustes o en Repasos. Al guardarla se adelantan los repasos de los dos sistemas que caerían después.
- **Cada subtema está en un solo sistema a la vez.** Si está en la escalera de refuerzo, su repaso espaciado espera. Cuando queda dominado vuelve a los repasos espaciados, en el paso de 7 días como mínimo.
- **Los fallos dentro de un repaso espaciado o mezclado no abren la escalera:** ya tienen la idea clave, la segunda oportunidad y una fecha cercana. En la práctica, los tests y los simulacros sí la abren.
- **La idea clave** de los repasos sale de la pizarra corta (`idea` de cada subtema), porque la clase ahora son las lecciones de 8 partes.
- **Arreglo:** la explicación decía «Respuesta: A)» aunque en pantalla la correcta fuera otra letra, porque las opciones se barajan. Ahora usa la letra que se ve, y ninguna si las opciones no están a la vista.
- La tarjeta de la escalera se llama «Refuerzo de hoy», para no confundirla con «Repaso de Matemática».
- **Pruebas:** `node pruebas/mat-integracion-navegador.js` recorre la app real con un progreso guardado de la versión anterior.

# Fase 5: explicaciones por lotes

- **Lote 1 · 0.1 Naturales y división larga** (6 plantillas, 10-12-2026): multiplicación larga, cociente en casita (paso a paso, cifra por cifra, con el 0 del cociente), residuo, reparto, comprobar una división y cifras del cociente. Fichas nuevas: multiplicación larga y división larga.
- **Lote 2 · 0.2 Jerarquía de operaciones** (6 plantillas): suma con producto, resta de productos, $-a^2$, paréntesis dentro de corchete, de palabras a operaciones, «¿en qué paso está el error?» y llaves con multiplicación. Fichas nuevas: orden de las operaciones y signos de agrupación.
- **Lote 3 · 0.3 Fracciones y decimales** (6 plantillas): sumar y restar con denominador común, decimal a fracción, multiplicar y dividir, comparar (en cruz), fracción de un resto y fracción sombreada. Fichas nuevas: sumar y restar fracciones, multiplicar y dividir fracciones, de decimal a fracción y comparar fracciones. Los pasos pueden depender de una opción (`opcion`) y se omiten si esa opción no se muestra.
- **Lote 4 · 0.4 Prealgebra** (6 plantillas): valor numérico con negativos, ecuaciones de un paso, traducir al lenguaje algebraico, ecuaciones de dos pasos, planteamiento con perímetro y «¿qué propiedad se usó?». Fichas nuevas: valor numérico, despejar (la balanza), lenguaje algebraico y propiedades de las operaciones. La comprobación de una ecuación con `a = -1` ya no escribe «$-\cdot$».
- **Lote 5 · 1.1 Números enteros** (6 plantillas): operaciones con dobles signos, distancia en la recta, comparar y valor absoluto, cambios de temperatura, potencias y cocientes con signo y «¿en qué paso está el error?». Fichas nuevas: operaciones con enteros, valor absoluto y distancia, y comparar enteros.
- **Lote 6 · 1.2 Teoría de números** (6 plantillas): MCD, mcm, problemas de ¿MCD o mcm? (luces y cintas), números primos, descomposición en factores primos y residuos con mcm. Fichas nuevas: descomposición en factores primos, MCD y mcm, y números primos. En «¿cuál es primo?», cada opción incorrecta tiene su propio «Si elegiste…» con su descomposición.
- **Lote 7 · 1.3 Números racionales** (6 plantillas): números mixtos, fracción compuesta, decimal periódico a fracción, problema de gastos con fracciones, «¿en qué paso está el error?» y un número entre dos fracciones. Fichas nuevas: números mixtos, fracción compuesta y decimal periódico a fracción. Los números mixtos se verifican escritos como suma ($2 + \dfrac{7}{20}$), porque $2\tfrac{7}{20}$ se leería como multiplicación.
- **Lote 8 · 1.4 Números reales** (6 plantillas): leyes de los exponentes, suma de radicales, racionalizar (con raíz y con conjugado), notación científica, exponente cero y negativo, y exponentes fraccionarios. Fichas nuevas: leyes de los exponentes, simplificar y sumar radicales, racionalizar y notación científica.
- **Lote 9 · 1.5 Razones, proporciones y porcentajes** (5 plantillas; la de porcentajes sucesivos ya estaba): porcentaje de una cantidad, proporción directa (mapa y receta), variación inversa, precio original tras un descuento (por pedazos de porcentaje, de cabeza) y razón parte:total. Fichas nuevas: porcentaje de una cantidad, proporción directa, variación inversa y razones.
- **Lote 10 · 1.6 Conjuntos y diagramas de Venn** (5 plantillas): unión con el diagrama, encuesta con dos conjuntos, operaciones con conjuntos, encuesta con tres conjuntos y región sombreada. Ficha nueva: conjuntos y diagramas de Venn.
- **Formato de opciones** (pedido de Stefano): porcentajes y dinero se muestran como en el ejercicio (12,5 %, 36,40 USD), nunca como fracción (25/2, 182/5). Solo cambia cómo se ve; valores, claves y dificultad iguales. 15 plantillas (mt15-1, mt15-2, mt15-5, mt71-2, mt80-4 y sus variantes). Huella regenerada.
- **Lote 11 · 1.7 Conteo** (5 plantillas): menú (principio multiplicativo), diagrama de árbol, códigos con y sin repetición (método de las casillas), números con condiciones (pares de 3 cifras por casos, cifras distintas, apretones de manos) y «¿sumar o multiplicar?». Fichas nuevas: principio multiplicativo, principio aditivo y contar pares.
- **Lote 12 · 2.1 Lenguaje algebraico y operaciones definidas** (6 plantillas): operación definida (una y dos veces), traducir a una ecuación, valor numérico con dos variables, ecuación con operación definida y reducir términos semejantes. Fichas nuevas: operación definida y términos semejantes. Clave dudosa reportada: «el doble de la edad de Luis disminuida en m» (ver informe).
- **Lote 13 · 2.2 Polinomios** (6 plantillas): cuadrado de un binomio, producto de polinomios, teorema del residuo, cociente con Ruffini (con figura nueva: la tabla de Ruffini junto a los pasos), «¿en qué paso está el error?» y hallar $k$ para que sea divisible. Fichas nuevas: productos notables, teorema del residuo y división con Ruffini.
- **Lote 14 · 2.3 Factorización** (6 plantillas): factor común, diferencia de cuadrados, trinomio $x^2 + bx + c$, trinomio $ax^2 + bx + c$ (partir el término del medio y agrupar), factorización completa y cálculo rápido con diferencia de cuadrados. Todas comprueban reemplazando un número. Fichas nuevas: factor común, diferencia de cuadrados y factorizar un trinomio.
- **Lote 15 · 2.4 Fracciones algebraicas** (6 plantillas): simplificar, suma y resta, producto y cociente, fracción compuesta, valores no permitidos y «¿en qué paso está el error?». Todas comprueban reemplazando un número permitido. Fichas nuevas: simplificar fracciones algebraicas y operar fracciones algebraicas.
- **Lote 16 · 2.5 Patrones y sucesiones** (6 plantillas): término de una aritmética, término de una geométrica (la razón fraccionaria ahora va entre paréntesis al elevarla), figuras que crecen, ¿qué lugar ocupa?, identificar la regla y patrón que se repite (residuo 0 = último del ciclo). Fichas nuevas: sucesión aritmética, sucesión geométrica y patrón que se repite.
- **Lote 17 · 3.1 Ecuaciones de primer grado** (6 plantillas; la de planteamiento ya estaba de la Fase 2): ecuación lineal, con paréntesis, con fracciones, «¿qué propiedad se usó?», «¿en qué paso está el error?» y despejar una letra en seis fórmulas. Todas comprueban reemplazando en la ecuación de partida. Fichas nuevas: ecuaciones con fracciones y despejar una letra en una fórmula.
- **Lote 18 · 3.2 Sistemas de ecuaciones** (7 plantillas): sistema 2×2 por eliminación, valor de una expresión con la solución, tres problemas con dos incógnitas (autos y motos, monedas, suma y diferencia), cuántas soluciones tiene, sistema 3×3 (EPN), «¿en qué paso está el error?» y valor de $k$ sin solución. Los pasos de eliminación salen de una sola función, con casos para coeficientes iguales u opuestos. Los problemas con texto traen la estrategia de «supón que todos son motos / monedas de 10». Las opciones de pares y ternas ya pueden llevar su «Si elegiste…». Fichas nuevas: sistema 2×2, sistema 3×3 y cuántas soluciones tiene un sistema.
- **Lote 19 · 3.3 Ecuaciones de segundo grado** (7 plantillas): factorizar, incompletas ($ax^2 = bx$ y $ax^2 = c$), fórmula general, discriminante, suma y producto de las soluciones, problemas que llevan a una cuadrática (terreno, consecutivos, pelota) y «¿en qué paso está el error?». Cada solución de conjunto se comprueba reemplazando; la fórmula general se comprueba con la suma de las soluciones. Las respuestas en forma de conjunto ya pueden llevar su «Si elegiste…». Fichas nuevas: regla del producto cero, ecuaciones incompletas, fórmula general, discriminante, y suma y producto de las soluciones.
- **Lote 20 · 3.4 Ecuaciones racionales y con radicales** (6 plantillas): ecuación racional en cruz, raíces extrañas en racionales, ecuación con un radical, radical con raíz extraña, «¿qué valores sirven?» y trabajo conjunto. Toda explicación empieza anotando los valores prohibidos o termina comprobando en la ecuación de partida. Fichas nuevas: ecuaciones con la incógnita en el denominador, ecuaciones con raíz cuadrada y trabajo conjunto.
- **Lote 21 · 3.5 Inecuaciones** (7 plantillas): lineal, doble, cuadrática, racional, leer la recta numérica, «¿en qué paso está el error?» y cuántos enteros cumplen. Las lineales se comprueban probando un número de la solución en el enunciado; las cuadráticas y racionales muestran la tabla de signos con números de prueba y, como estrategia, la parábola. Las respuestas en forma de intervalo ya pueden llevar su «Si elegiste…». Fichas nuevas: intervalos y recta numérica, inecuación de primer grado y tabla de signos.
- **Lote 22 · 3.6 Valor absoluto** (7 plantillas): ecuación (con lado derecho positivo o negativo), inecuación «menor que», inecuación «mayor que», valor absoluto como distancia, valor absoluto igual a una expresión con $x$, «¿en qué paso está el error?» y «¿tiene solución?». Todo se explica como distancia al $0$; los casos con $x$ a la derecha comprueban que ese lado no quede negativo. Fichas nuevas: ecuaciones e inecuaciones con valor absoluto. Con este lote queda completa la unidad 3.
- **Lote 23 · 0.5 Plano cartesiano, ángulos, perímetro y área básicos** (6 plantillas): leer coordenadas, área o perímetro del rectángulo, área del triángulo, clasificar ángulos, área de una figura compuesta y distancia horizontal o vertical. Fichas nuevas: plano-cartesiano, area-perimetro, tipos-de-angulo y area-compuesta. Sin claves dudosas.
- **Lote 24 · 5.1 Punto, recta y distancia** (6 plantillas): distancia con coordenadas, coordenada del punto medio, adición de segmentos, postulados y definiciones (6 variantes), punto medio con expresiones y puntos a una distancia dada. Fichas nuevas: postulado-regla, punto-medio, adicion-segmentos y postulados-basicos. Arreglo: las fichas de los lotes 18 a 23 perdían la barra invertida de LaTeX (se veía «circ» en vez de °); ya se ven bien. Sin claves dudosas.
- **Lote 25 · 5.2 Ángulos** (6 plantillas): par lineal, opuestos por el vértice, complementos y suplementos (3 variantes), bisectriz, reconocer pares de ángulos y «¿en qué paso está el error?». Fichas nuevas: pares-de-angulos, complemento-suplemento y bisectriz. Clave dudosa: en «¿qué pareja forma un par lineal?» a veces hay dos opciones correctas (por ejemplo, ∠1 y ∠2, y también ∠2 y ∠3); no se tocó y esa opción no lleva «Si elegiste…».
- **Lote 26 · 5.3 Paralelismo y suma de ángulos del triángulo** (5 plantillas nuevas; el triángulo isósceles ya estaba en formato 2 desde la Fase 2): paralelas y transversal, suma de ángulos del triángulo, ángulo exterior, nombre de los pares de ángulos y «la figura no está a escala». Fichas nuevas: paralelas-transversal, suma-angulos-triangulo y angulo-exterior. Sin claves dudosas.
- **Lote 27 · 5.4 Congruencia y demostraciones en dos columnas** (6 plantillas): criterio de congruencia, razón en una demostración, partes correspondientes, correspondencia por el orden de las letras, afirmación que falta y perímetro del isósceles. Fichas nuevas: criterios-congruencia, partes-correspondientes y demostracion-dos-columnas. Sin claves dudosas. Aviso: en el celular la tabla de la demostración del enunciado se corta por la derecha (no se tocó: es el enunciado).
- **Lote 28 · 5.5 Semejanza, Tales y Pitágoras** (8 plantillas): hipotenusa, cateto, triángulos semejantes, Tales, áreas de figuras semejantes, alturas con sombras, «¿es rectángulo?» y Pitágoras en un problema. Las raíces se simplifican paso a paso. Fichas nuevas: pitagoras, semejanza, teorema-tales y area-semejantes. Sin claves dudosas.
- **Lote 29 · 5.6 Desigualdad triangular y triángulos especiales** (6 plantillas): valores del tercer lado, «¿se forma un triángulo?», 45°-45°-90°, 30°-60°-90°, equilátero (altura y área) y lado mayor frente a ángulo mayor. Fichas nuevas: desigualdad-triangular, triangulos-especiales y lado-mayor-angulo-mayor. Sin claves dudosas.
- **Lote 30 · 5.7 Polígonos y áreas sombreadas** (7 plantillas): suma de ángulos interiores, número de lados, área sombreada, trapecio y paralelogramo, escala y área, del perímetro al área y diagonales. Fichas nuevas: ángulos de un polígono, área del trapecio y del paralelogramo, diagonales de un polígono.
- **Lote 31 · 5.8 Círculo** (6 plantillas): circunferencia y área, longitud de arco, área de un sector, áreas sombreadas con círculos, ángulo inscrito y central, y de la circunferencia al área (ruedas). Fichas nuevas: circunferencia y área del círculo, arco y sector, ángulo inscrito. Pendiente estético: con radio 1, una opción de mt58-4 se muestra «1π − 4» en vez de «π − 4» (no se tocó: es texto de opción).
- **Lote 32 · 5.9 Sólidos: volumen** (6 plantillas): prisma, cilindro, cono y pirámide, esfera, escala y volumen, nivel del agua y cubitos en una caja. Fichas nuevas: volumen del prisma y del cilindro, del cono y de la pirámide, de la esfera, y escala y volumen.
- **Lote 33 · 5.10 Transformaciones y sentido espacial** (6 plantillas): reflexiones, rotaciones, dos transformaciones seguidas, ejes de simetría, cubo pintado, y caras, aristas y vértices. Fichas nuevas: reflexiones, rotaciones, traslaciones, ejes de simetría, cubo pintado y poliedros. En «ejes de simetría» no hay «Si elegiste…»: sus opciones incorrectas no salen de un error reconocible.
- **Lote 34 · 6.1 Grados, radianes y círculo unitario** (7 plantillas): grados y radianes, valores notables, referencia y signo, cuadrantes y coterminales, radianes y arco, «¿qué paso está mal?» y coterminal entre 0° y 360°. Fichas nuevas: grados y radianes, valores notables, círculo unitario, coterminales.
- **Lote 35 · 6.2 Razones trigonométricas en el triángulo rectángulo** (7 plantillas): razones a partir de los lados, dada una razón hallar otra, lado con ángulo notable, elevación y depresión, opuesto, adyacente y cofunciones, evaluar una expresión, y «¿qué paso está mal?». Fichas nuevas: razones trigonométricas, elevación y depresión.
- **Lote 36 · 6.3 Identidades trigonométricas** (9 plantillas, 2 de ellas inactivas: suma y ángulo doble, verificadas activándolas en una copia): simplificar, todas las razones desde una, ¿cuál es identidad?, ¿qué identidad se usó?, sen + cos = k, dada la tangente, «¿qué paso está mal?». Fichas nuevas: identidades fundamentales, suma y ángulo doble.
- **Lote 37 · 6.4 Ley de senos y cosenos** (8 plantillas): hallar lados y ángulos, caso ambiguo (cuántos triángulos y qué ángulos), ¿senos o cosenos?, área con dos lados y el ángulo, paso incorrecto. La comparación con la altura usa cuadrados para evitar raíces. Fichas nuevas: ley-senos, ley-cosenos, caso-ambiguo, area-dos-lados.
- **Lote 38 · 6.5 Rectas en el plano** (9 plantillas): pendiente, ecuación de la recta, paralela o perpendicular por un punto, posición relativa, distancia y punto medio, distancia de un punto a una recta, triángulo con los ejes, valor de k, paso incorrecto. La simplificación de raíces se muestra con el cuadrado perfecto. Fichas nuevas: pendiente, ecuacion-recta, paralelas-perpendiculares, distancia-puntos, punto-medio-plano, distancia-punto-recta.
- **Lote 39 · 6.6 Circunferencia** (7 plantillas): centro y radio, de la forma general a la ordinaria, ecuación de la circunferencia, circunferencia, punto o nada, posición de un punto, recta tangente, tangentes horizontales y verticales, paso incorrecto. Fichas nuevas: ecuacion-circunferencia, forma-general-circunferencia, tangente-circunferencia.
- **Lote 40 · 4.1 Concepto de función** (6 plantillas): evaluar, composición, dominio, ¿es función?, leer una gráfica, recorrido. Fichas nuevas: funcion, composicion-funciones, dominio-recorrido. Clave dudosa: en «¿para qué x se cumple f(x) = k?» la gráfica alcanza esa altura en otra x en la mitad de los casos.
- **Lote 41 · 4.2 Gráficas y transformaciones** (6 plantillas): vértice de una parábola, nueva ecuación tras trasladar, parábola de la figura, seguir un punto, reflexiones, recta de la figura. Fichas nuevas: transformaciones-funciones, forma-vertice.
- **Lote 42 · 4.3 Modelos lineal y cuadrático** (6 plantillas): cargo fijo, modelo desde una tabla, máximo de un modelo cuadrático, interpretar un modelo, modelo con dos datos, mínimo de una cuadrática. Fichas nuevas: modelo-lineal, maximo-minimo-cuadratica.
- **Lote 43 · 7.1 Tablas y gráficos** (7 plantillas): barras (diferencia, total, fracción), líneas (porcentaje de cambio y mayor aumento), circular (personas, ángulo, diferencia), tabla de doble entrada, afirmaciones, proyectar el mismo porcentaje y buscar el paso con error. Fichas: leer-graficos, grafico-circular, tabla-doble-entrada, porcentaje-cambio. Gráficos de barras y líneas: un valor que no cae en una línea ni a mitad de dos ahora lleva su número escrito encima (antes no se podía leer, p. ej. 88 en una escala de 20 en 20). Solo cambia cómo se muestra.
- **Lote 44 · 7.2 Media, mediana y moda** (8 plantillas): media de una lista, mediana con datos desordenados, moda y rango, dato que falta para un promedio, media de dos grupos, qué pasa con la media (4 variantes), tabla de frecuencias (media, moda, mediana) y buscar el paso con error. Fichas: media, mediana, moda-rango, media-ponderada. Las fracciones que no son exactas se simplifican en un paso aparte y se estiman en la comprobación.
- **Lote 45 · 7.3 Probabilidad** (8 plantillas): bolsa con colores, dados y ruletas, dos grupos con diagrama de Venn, cuántas agregar, qué es una probabilidad (3 variantes), áreas con dardos, frecuencia esperada y buscar el paso con error. Fichas: probabilidad, probabilidad-complemento, dos-dados, probabilidad-areas, frecuencia-esperada.
- **Lote 46 · 8.0 Problemas combinados** (9 plantillas): rectángulo por perímetro y área, triángulo con lados en x, altura con dos ángulos, precio con rebaja e IVA, edades y mezclas, recta y parábola, cuerda de una circunferencia, ingreso máximo y elegir el planteamiento. Ficha: problema-combinado. Raíces simplificadas paso a paso. El ejercicio del IVA se explica con la palabra IVA porque así lo dice el enunciado (el verificador avisa, no falla).
- **Lecciones · L1** (estructura + 1.5): cada subtema puede tener una o varias lecciones de 8 partes (`leccion` en data-mat.js); reemplazan la Clase de pizarra y la verificación revisa sus cuentas, enlaces y frases. 1.5 con 3 lecciones: regla de tres, porcentajes sucesivos (la muestra aprobada) y variación inversa.
- Lecciones v3, L2 (unidad 0): 13 lecciones de 8 partes en mt01–mt05 (multiplicación, división, jerarquía, fracciones, letras, ecuaciones, plano, ángulos, perímetro y área). Las lecciones aceptan figura.
- Lecciones v3, L3 (unidad 1): 16 lecciones en mt11–mt14, mt16 y mt17 (enteros, divisores y MCD/mcm, mixtos, fracciones compuestas, periódicos, exponentes, raíces, notación científica, conjuntos, conteo).
- Lecciones v3, L4 (unidad 2): 15 lecciones en mt21–mt25 (traducir, términos semejantes, operaciones definidas, productos, notables, Ruffini, factorización, fracciones algebraicas, sucesiones, patrones).
- Lecciones v3, L5 (unidad 3): 17 lecciones en mt31–mt36 (ecuaciones con fracciones, despejar fórmulas, plantear, sistemas 2×2 y 3×3, cuadráticas, racionales y radicales, trabajo conjunto, inecuaciones, intervalos, valor absoluto).
- Lecciones v3, L6 (unidad 4): 8 lecciones en mt41–mt43 (función y f(x), composición, dominio y recorrido, traslaciones con figura, reflejos, pendiente, modelos lineales, máximos y mínimos).
- Lecciones v3, L7 (unidad 5): 21 lecciones en mt51–mt510 (distancias y segmentos, pares de ángulos, bisectriz, paralelas, triángulos, congruencia y demostraciones, Pitágoras, semejanza, áreas semejantes, desigualdad triangular, especiales, polígonos, círculo, ángulo inscrito, volúmenes, transformaciones, cubos).
- Lecciones v3, L8 (unidad 6): 12 lecciones en mt61–mt66 (radianes, valores notables y círculo unitario, razones con figura, elevación, identidades, ley de senos y caso ambiguo, ley de cosenos y área, rectas, distancias, circunferencia).
- Lecciones v3, L9 (unidades 7 y 8): 7 lecciones en mt71–mt73 y mt80 (gráficos de barras y circulares con figura, media y mediana, media ponderada, probabilidad, dos dados, problemas combinados). Todos los subtemas tienen lección; la Clase de pizarra queda solo como respaldo.
- Explicaciones: botones «Ocultar explicación» y «Mostrar explicación». La app recuerda la última elección en ese dispositivo.

# Escalera de refuerzo de Matemática (Fase 4, 10-12-2026)

Construida según el diseño aprobado de la Fase 3. No cambia ejercicios (la huella sigue igual).

- **`mat-escalera.js`**: motor puro (`RESC.motor`, recibe la hora en cada llamada) y su interfaz. Caminos: 1 corrección → 2 lección completa (2 fallos en los últimos 4) → 3 tema base (0 o 1 de 3 tras la lección; chequeo de 3 preguntas de hasta 2 temas previos, el de menor dominio primero) → vuelta → 4 repaso días después (2 seguidos en 4 ejercicios) → dominado con 2 repasos en días distintos. Si la vuelta tampoco sale, pausa y nivel 1 al día siguiente. Corte tras 8 seguidos del mismo subtema sin cambiar de paso.
- **Valores** solo en `temario-mat.js` → `escalera` (incluye el mapa corregido: 3.6 usa 3.1 y 1.1; 1.5 suma 0.3; N2 sin nivel 3).
- **Pantalla** `#/escalera/<subtema>` con «Paso N de 4», el ejercicio fallado con su explicación, la lección completa en la misma pantalla, el chequeo, y los botones «Seguir con el paso recomendado» y «Prefiero intentar otro ejercicio ahora» (se cuenta en `saltos`).
- **Práctica normal**: tras un fallo aparece el paso; si sube de nivel, los dos botones. La microlección vieja ya no sale en Matemática.
- **Diagnóstico, simulacros, test del subtema, exoneración y examen de unidad**: sin escalera; cada error deja una «corrección pendiente».
- **Hoy y Repasos**: tarjeta «Repasos de hoy» y tabla con los próximos repasos. El contador del menú los suma.
- **Ajustes**: «Fecha de tu examen (opcional)». Con fecha, el repaso va al 15 % de los días que faltan (1 a 7) y nunca después del día anterior al examen; sin fecha, a los 2 días y luego 5 días después.
- **Pruebas** con reloj simulado: `node pruebas/mat-escalera-pruebas.js` (19, incluye 12.5 = 12,5 = 25/2). `--traza` imprime un recorrido.
- Ganchos pequeños en archivos compartidos: `app.js` avisa cada intento a `window.RUMBO_ON_RECORD`; `curso.js` expone `EXT.esc` (sesión, lección, elección) y acepta `fbExtra`; `record` recibe `sel` y `prueba`.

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
