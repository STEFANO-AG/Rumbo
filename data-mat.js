// Banco de Matemática. Formato de pregunta:
// [dificultad 1-3, enunciado, [correcta, distractor1, distractor2, distractor3], solución, pista]
// La opción correcta se escribe primero; la app baraja las opciones al mostrarlas.
window.RUMBO_SUBJECTS = window.RUMBO_SUBJECTS || [];
window.RUMBO_SUBJECTS.push({
  id: 'mat', name: 'Matemática', short: 'MAT', color: 'mat', weight: 0.4,
  tags: ['EPN', 'USFQ'],
  desc: 'Habilitante en la EPN (vale 40%) y base de la Aptitud Matemática de la PAA en la USFQ.',
  topics: [
    {
      id: 'm1', title: 'Números reales y operaciones', tags: ['EPN', 'USFQ'], prereq: [], minutes: 40,
      objetivo: ['Operar enteros y fracciones respetando signos y jerarquía', 'Calcular valor absoluto', 'Convertir decimales a fracciones'],
      teoria: `<p><b>Jerarquía de operaciones:</b> primero paréntesis, luego potencias y raíces, después multiplicación y división (de izquierda a derecha) y al final suma y resta.</p>
<p><b>Ley de signos:</b> (+)(+) = +, (−)(−) = +, (+)(−) = −. En sumas, signos iguales se suman y signos distintos se restan y se conserva el signo del mayor.</p>
<p><b>Fracciones:</b> para sumar, iguala denominadores: a/b + c/d = (ad + bc)/bd. Para dividir, multiplica por el inverso: (a/b) ÷ (c/d) = (a/b)·(d/c).</p>
<p><b>Valor absoluto:</b> |x| es la distancia de x al cero, nunca es negativa: |−5| = 5.</p>`,
      ejemplo: `<p>Calcular 10 − 3·(4 − 6)²</p><ol><li>Paréntesis: 4 − 6 = −2</li><li>Potencia: (−2)² = 4</li><li>Multiplicación: 3·4 = 12</li><li>Resta: 10 − 12 = <b>−2</b></li></ol>`,
      errores: ['Sumar antes de multiplicar.', 'Escribir (−2)² = −4. El cuadrado de un negativo es positivo.', 'Sumar numeradores y denominadores: 1/2 + 1/3 ≠ 2/5.'],
      preguntas: [
        [1, 'Calcula: −3 + 5·(−2)', ['−13', '−4', '4', '13'], '5·(−2) = −10, luego −3 − 10 = −13.', 'Primero la multiplicación.'],
        [1, 'Calcula: 2/3 + 1/4', ['11/12', '3/7', '3/12', '2/12'], 'Denominador común 12: 8/12 + 3/12 = 11/12.', 'Busca el mínimo común múltiplo de 3 y 4.'],
        [2, 'Calcula: (3/4) ÷ (9/8)', ['2/3', '27/32', '3/2', '1/3'], '(3/4)·(8/9) = 24/36 = 2/3.', 'Dividir es multiplicar por el inverso.'],
        [2, 'Calcula: 12 − 2·(3 − 5)² ÷ 4', ['10', '25', '8', '1'], '(3−5)² = 4; 2·4 = 8; 8 ÷ 4 = 2; 12 − 2 = 10.', 'Paréntesis, potencia, luego multiplicación y división de izquierda a derecha.'],
        [1, 'Calcula: |−7| − |3 − 10|', ['0', '14', '−14', '10'], '|−7| = 7 y |3−10| = |−7| = 7. 7 − 7 = 0.', 'Resuelve lo de adentro de cada valor absoluto primero.'],
        [2, 'Expresa 0,25 + 1/5 como fracción', ['9/20', '2/9', '1/9', '3/10'], '0,25 = 1/4. 1/4 + 1/5 = 5/20 + 4/20 = 9/20.', 'Convierte 0,25 a fracción.'],
        [3, 'Calcula: [−2 − (−5)]·(−1/3) + 4', ['3', '5', '−3', '11/3'], '−2 + 5 = 3; 3·(−1/3) = −1; −1 + 4 = 3.', 'Restar un negativo es sumar.']
      ]
    },
    {
      id: 'm2', title: 'Potencias, raíces y notación científica', tags: ['EPN', 'USFQ'], prereq: ['m1'], minutes: 45,
      objetivo: ['Aplicar las leyes de exponentes', 'Interpretar exponentes negativos y fraccionarios', 'Simplificar radicales'],
      teoria: `<p><b>Leyes de exponentes:</b></p><ul>
<li>a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup></li><li>a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup></li>
<li>(a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup></li><li>a<sup>0</sup> = 1 (a ≠ 0)</li>
<li>a<sup>−n</sup> = 1/a<sup>n</sup></li><li>a<sup>m/n</sup> = (ⁿ√a)<sup>m</sup></li></ul>
<p><b>Radicales:</b> √(a·b) = √a·√b. Para simplificar, busca factores que sean cuadrados perfectos: √50 = √(25·2) = 5√2.</p>
<p><b>Notación científica:</b> a × 10<sup>n</sup> con 1 ≤ a &lt; 10. Al multiplicar, se multiplican las mantisas y se suman los exponentes.</p>`,
      ejemplo: `<p>Simplificar (x<sup>2</sup>)<sup>3</sup>·x<sup>−4</sup></p><ol><li>(x<sup>2</sup>)<sup>3</sup> = x<sup>6</sup></li><li>x<sup>6</sup>·x<sup>−4</sup> = x<sup>6−4</sup> = <b>x<sup>2</sup></b></li></ol>`,
      errores: ['Multiplicar exponentes cuando las bases se multiplican (2³·2⁴ no es 2¹²).', 'Pensar que un exponente negativo hace el número negativo.', 'Escribir √(a + b) = √a + √b.'],
      preguntas: [
        [1, 'Simplifica: 2³ · 2⁴', ['2⁷', '2¹²', '4⁷', '4¹²'], 'Misma base: se suman exponentes, 3 + 4 = 7.', 'Producto de potencias de igual base.'],
        [1, 'Simplifica: (x³)² / x⁴', ['x²', 'x', 'x⁵', 'x¹⁰'], '(x³)² = x⁶; x⁶ / x⁴ = x².', 'Potencia de potencia: multiplica exponentes.'],
        [1, '¿Cuánto vale 5⁻²?', ['1/25', '−25', '−10', '1/10'], '5⁻² = 1/5² = 1/25.', 'Exponente negativo significa inverso.'],
        [2, 'Simplifica: √50', ['5√2', '25√2', '2√5', '10√5'], '50 = 25·2, √25 = 5, así que √50 = 5√2.', 'Busca un cuadrado perfecto que divida a 50.'],
        [2, '¿Cuánto vale 8^(2/3)?', ['4', '16/3', '12', '2'], '∛8 = 2 y 2² = 4.', 'Primero la raíz cúbica, luego el cuadrado.'],
        [2, 'Calcula: (3 × 10⁴)·(2 × 10⁻⁶)', ['6 × 10⁻²', '6 × 10⁻²⁴', '5 × 10⁻²', '6 × 10²'], '3·2 = 6 y 10⁴·10⁻⁶ = 10⁻².', 'Multiplica mantisas y suma exponentes.'],
        [3, 'Simplifica: (2a²b)³ / (4a⁴b²)', ['2a²b', '2a⁶b³', 'a²b/2', '8a²b'], '(2a²b)³ = 8a⁶b³. Dividido entre 4a⁴b²: 2a²b.', 'Eleva cada factor al cubo, incluido el 2.']
      ]
    },
    {
      id: 'm3', title: 'Expresiones algebraicas y factorización', tags: ['EPN', 'USFQ'], prereq: ['m1', 'm2'], minutes: 50,
      objetivo: ['Reducir términos semejantes', 'Usar productos notables', 'Factorizar diferencias de cuadrados y trinomios'],
      teoria: `<p><b>Productos notables:</b></p><ul>
<li>(a + b)² = a² + 2ab + b²</li><li>(a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b²</li></ul>
<p><b>Factorizar</b> es el proceso inverso: escribir una expresión como producto.</p><ul>
<li>Factor común: 6x² + 9x = 3x(2x + 3)</li><li>Diferencia de cuadrados: x² − 9 = (x − 3)(x + 3)</li>
<li>Trinomio x² + bx + c: busca dos números que multiplicados den c y sumados den b.</li></ul>`,
      ejemplo: `<p>Factorizar x² − 5x + 6</p><ol><li>Buscamos dos números con producto 6 y suma −5.</li><li>Son −2 y −3.</li><li>Resultado: <b>(x − 2)(x − 3)</b>. Comprobación: x² − 3x − 2x + 6 ✓</li></ol>`,
      errores: ['Escribir (x + 3)² = x² + 9 (falta el término 2·3·x).', 'Olvidar distribuir el signo menos: −2(x − 4) = −2x + 8.', 'Simplificar términos que se suman: (x + 2)/2 no es x.'],
      preguntas: [
        [1, 'Desarrolla: (x + 3)²', ['x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² + 6x + 6'], '(x+3)² = x² + 2·3·x + 9.', 'Cuadrado de un binomio: a² + 2ab + b².'],
        [1, 'Factoriza: x² − 9', ['(x − 3)(x + 3)', '(x − 3)²', '(x + 9)(x − 1)', 'x(x − 9)'], 'Diferencia de cuadrados: x² − 3².', '9 es 3².'],
        [2, 'Factoriza: x² − 5x + 6', ['(x − 2)(x − 3)', '(x + 2)(x + 3)', '(x − 1)(x − 6)', '(x + 1)(x − 6)'], '−2 · −3 = 6 y −2 + −3 = −5.', 'Dos números: producto 6, suma −5.'],
        [2, 'Reduce: 3(2x − 1) − 2(x − 4)', ['4x + 5', '4x − 11', '4x − 5', '8x + 5'], '6x − 3 − 2x + 8 = 4x + 5.', 'Cuidado: −2 por −4 da +8.'],
        [1, 'Desarrolla: (2a − b)(2a + b)', ['4a² − b²', '4a² + b²', '2a² − b²', '4a² − 4ab + b²'], 'Suma por diferencia: (2a)² − b².', 'Producto notable (a+b)(a−b).'],
        [2, 'Simplifica (x ≠ 2): (x² − 4)/(x − 2)', ['x + 2', 'x − 2', 'x', '2'], 'x² − 4 = (x − 2)(x + 2); se cancela (x − 2).', 'Factoriza el numerador.'],
        [3, 'Factoriza completamente: 2x³ − 18x', ['2x(x − 3)(x + 3)', '2x(x² − 9)', '2(x³ − 9x)', 'x(2x − 9)(x + 2)'], 'Factor común 2x: 2x(x² − 9) = 2x(x − 3)(x + 3).', 'Saca factor común y revisa si queda una diferencia de cuadrados.']
      ]
    },
    {
      id: 'm4', title: 'Ecuaciones lineales y sistemas', tags: ['EPN', 'USFQ'], prereq: ['m3'], minutes: 50,
      objetivo: ['Resolver ecuaciones de primer grado', 'Resolver sistemas 2×2', 'Plantear ecuaciones desde un problema'],
      teoria: `<p>Una <b>ecuación lineal</b> se resuelve aislando la variable: lo que suma pasa restando, lo que multiplica pasa dividiendo (haciendo lo mismo en ambos lados).</p>
<p><b>Sistemas 2×2:</b></p><ul><li><b>Sustitución:</b> despeja una variable y reemplázala en la otra ecuación.</li>
<li><b>Reducción:</b> suma o resta las ecuaciones para eliminar una variable.</li></ul>
<p>Siempre <b>comprueba</b> sustituyendo la solución en las ecuaciones originales.</p>`,
      ejemplo: `<p>Resolver x + y = 10 y x − y = 4</p><ol><li>Sumando: 2x = 14, x = 7</li><li>Reemplazando: 7 + y = 10, y = 3</li><li>Comprobación: 7 − 3 = 4 ✓. Solución <b>(7, 3)</b></li></ol>`,
      errores: ['Cambiar de lado un término sin cambiarle el signo.', 'Con fracciones, no multiplicar todos los términos por el denominador común.', 'No comprobar la solución.'],
      preguntas: [
        [1, 'Resuelve: 3x − 7 = 11', ['x = 6', 'x = 4/3', 'x = 18', 'x = 3'], '3x = 18, x = 6.', 'Suma 7 a ambos lados.'],
        [2, 'Resuelve: 2(x + 1) = 5x − 7', ['x = 3', 'x = −3', 'x = 5/3', 'x = 9/7'], '2x + 2 = 5x − 7 → 9 = 3x → x = 3.', 'Distribuye primero.'],
        [2, 'Resuelve: x/3 + x/2 = 10', ['x = 12', 'x = 2', 'x = 60', 'x = 6'], 'Multiplica por 6: 2x + 3x = 60, x = 12.', 'Multiplica toda la ecuación por 6.'],
        [1, 'Resuelve el sistema: x + y = 10; x − y = 4', ['(7, 3)', '(3, 7)', '(6, 4)', '(5, 5)'], 'Sumando: 2x = 14.', 'Suma las dos ecuaciones.'],
        [2, 'Resuelve el sistema: 2x + 3y = 12; x − y = 1', ['(3, 2)', '(2, 3)', '(4, 3)', '(0, 4)'], 'x = 1 + y; 2 + 2y + 3y = 12 → y = 2, x = 3.', 'Despeja x de la segunda.'],
        [1, 'Un número más su doble es 36. ¿Cuál es el número?', ['12', '18', '9', '24'], 'n + 2n = 36 → 3n = 36 → n = 12.', 'Plantea n + 2n.'],
        [3, 'En un corral hay gallinas y conejos: 20 cabezas y 56 patas. ¿Cuántos conejos hay?', ['8', '12', '10', '6'], 'g + c = 20 y 2g + 4c = 56. Restando 2 veces la primera: 2c = 16, c = 8.', 'Una ecuación para cabezas y otra para patas.']
      ]
    },
    {
      id: 'm5', title: 'Ecuaciones de segundo grado', tags: ['EPN', 'USFQ'], prereq: ['m3', 'm4'], minutes: 50,
      objetivo: ['Resolver cuadráticas por factorización y fórmula general', 'Usar el discriminante', 'Relacionar raíces y coeficientes'],
      teoria: `<p>Forma general: ax² + bx + c = 0, con a ≠ 0.</p>
<p><b>Fórmula general:</b> x = (−b ± √(b² − 4ac)) / 2a</p>
<p><b>Discriminante</b> Δ = b² − 4ac: si Δ &gt; 0 hay dos soluciones reales distintas; si Δ = 0, una solución doble; si Δ &lt; 0, no hay soluciones reales.</p>
<p><b>Suma y producto de raíces:</b> x₁ + x₂ = −b/a y x₁·x₂ = c/a.</p>`,
      ejemplo: `<p>Resolver x² + 2x − 15 = 0</p><ol><li>Factorizar: números con producto −15 y suma 2: 5 y −3.</li><li>(x + 5)(x − 3) = 0</li><li>Soluciones: <b>x = −5 o x = 3</b></li></ol>`,
      errores: ['Al resolver x² = 49, olvidar la raíz negativa.', 'Dividir entre x (se pierde la solución x = 0).', 'Equivocarse con el signo de −b en la fórmula.'],
      preguntas: [
        [1, 'Resuelve: x² − 5x + 6 = 0', ['x = 2 o x = 3', 'x = −2 o x = −3', 'x = 1 o x = 6', 'x = −1 o x = 6'], '(x − 2)(x − 3) = 0.', 'Factoriza el trinomio.'],
        [1, 'Resuelve: x² = 49', ['x = 7 o x = −7', 'x = 7', 'x = 24,5', 'x = −7'], 'Hay dos números cuyo cuadrado es 49.', 'No olvides la raíz negativa.'],
        [2, 'Resuelve: 2x² − 8x = 0', ['x = 0 o x = 4', 'x = 4', 'x = 0 o x = −4', 'x = 2 o x = −2'], '2x(x − 4) = 0.', 'Saca factor común, no dividas entre x.'],
        [2, 'Resuelve: x² + 2x − 15 = 0', ['x = −5 o x = 3', 'x = 5 o x = −3', 'x = −5 o x = −3', 'x = 15 o x = −1'], '(x + 5)(x − 3) = 0.', 'Producto −15, suma 2.'],
        [2, '¿Cuántas soluciones reales tiene x² + 4x + 5 = 0?', ['Ninguna', 'Dos distintas', 'Una doble', 'Infinitas'], 'Δ = 16 − 20 = −4 < 0.', 'Calcula el discriminante.'],
        [3, '¿Cuánto vale la suma de las raíces de 2x² − 6x + 1 = 0?', ['3', '−3', '1/2', '6'], 'x₁ + x₂ = −b/a = 6/2 = 3.', 'Usa −b/a.'],
        [3, 'El área de un rectángulo es 24 m² y su largo mide 2 m más que su ancho. ¿Cuánto mide el ancho?', ['4 m', '6 m', '3 m', '2 m'], 'x(x + 2) = 24 → x² + 2x − 24 = 0 → (x + 6)(x − 4) = 0. El ancho es 4 m (la medida negativa no sirve).', 'Plantea ancho·(ancho + 2) = 24.']
      ]
    },
    {
      id: 'm6', title: 'Inecuaciones y valor absoluto', tags: ['EPN'], prereq: ['m4', 'm5'], minutes: 45,
      objetivo: ['Resolver inecuaciones lineales', 'Resolver ecuaciones e inecuaciones con valor absoluto', 'Expresar soluciones como intervalos'],
      teoria: `<p>Las inecuaciones se resuelven como ecuaciones, con una regla extra: <b>al multiplicar o dividir por un número negativo, el sentido de la desigualdad se invierte</b>.</p>
<p><b>Valor absoluto</b> (con k &gt; 0):</p><ul><li>|x| = k ⇔ x = k o x = −k</li><li>|x| &lt; k ⇔ −k &lt; x &lt; k</li><li>|x| &gt; k ⇔ x &lt; −k o x &gt; k</li></ul>
<p><b>Cuadráticas:</b> encuentra las raíces y analiza el signo en cada intervalo.</p>`,
      ejemplo: `<p>Resolver |2x + 1| ≥ 3</p><ol><li>2x + 1 ≥ 3 → x ≥ 1</li><li>2x + 1 ≤ −3 → x ≤ −2</li><li>Solución: <b>x ≤ −2 o x ≥ 1</b></li></ol>`,
      errores: ['No invertir la desigualdad al dividir entre un negativo.', 'Resolver |x − 2| = 5 con una sola solución.', 'Confundir "y" con "o" en las soluciones de valor absoluto.'],
      preguntas: [
        [1, 'Resuelve: 2x − 3 > 5', ['x > 4', 'x > 1', 'x < 4', 'x > 8'], '2x > 8 → x > 4.', 'Suma 3 y divide entre 2.'],
        [2, 'Resuelve: −3x ≤ 12', ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'], 'Al dividir entre −3 se invierte: x ≥ −4.', 'Dividir entre negativo invierte el signo.'],
        [1, 'Resuelve: |x − 2| = 5', ['x = 7 o x = −3', 'x = 7', 'x = 3 o x = −7', 'x = −3'], 'x − 2 = 5 o x − 2 = −5.', 'Hay dos casos.'],
        [2, 'Resuelve: |x| < 3', ['−3 < x < 3', 'x < 3', 'x < −3 o x > 3', 'x > −3'], 'La distancia al cero es menor que 3.', 'Piensa en distancia al cero.'],
        [3, 'Resuelve: |2x + 1| ≥ 3', ['x ≤ −2 o x ≥ 1', '−2 ≤ x ≤ 1', 'x ≥ 1', 'x ≤ −1 o x ≥ 2'], '2x + 1 ≥ 3 o 2x + 1 ≤ −3.', 'Mayor que: dos regiones separadas.'],
        [3, 'Resuelve: x² − 4 < 0', ['−2 < x < 2', 'x < 2', 'x < −2 o x > 2', 'x < 4'], 'Raíces ±2; la parábola es negativa entre ellas.', 'Encuentra las raíces y prueba un punto en cada intervalo.']
      ]
    },
    {
      id: 'm7', title: 'Geometría plana', tags: ['EPN', 'USFQ'], prereq: ['m1'], minutes: 55,
      objetivo: ['Usar relaciones entre ángulos y paralelas', 'Aplicar Pitágoras y semejanza', 'Calcular áreas y perímetros'],
      teoria: `<ul><li>Ángulos <b>complementarios</b> suman 90°; <b>suplementarios</b> suman 180°.</li>
<li>La suma de ángulos interiores de un triángulo es 180°.</li>
<li>Paralelas cortadas por una transversal: alternos internos y correspondientes son iguales; conjugados (del mismo lado) suman 180°.</li>
<li><b>Pitágoras:</b> en un triángulo rectángulo, c² = a² + b².</li>
<li><b>Semejanza:</b> triángulos semejantes tienen lados proporcionales.</li>
<li>Áreas: rectángulo b·h, triángulo b·h/2, círculo πr²; perímetro de la circunferencia 2πr.</li></ul>`,
      ejemplo: `<p>Un triángulo tiene catetos 6 y 8. Hipotenusa: c² = 36 + 64 = 100, <b>c = 10</b>. Área = 6·8/2 = <b>24</b>.</p>`,
      errores: ['Confundir complementarios con suplementarios.', 'Usar el diámetro en vez del radio en πr².', 'Emparejar lados que no se corresponden en triángulos semejantes.'],
      preguntas: [
        [1, '¿Cuál es el suplemento de un ángulo de 65°?', ['115°', '25°', '295°', '35°'], '180° − 65° = 115°.', 'Suplementarios suman 180°.'],
        [1, 'Dos ángulos de un triángulo miden 50° y 60°. ¿Cuánto mide el tercero?', ['70°', '80°', '90°', '250°'], '180 − 110 = 70.', 'Los ángulos suman 180°.'],
        [1, 'Los catetos de un triángulo rectángulo miden 6 y 8. ¿Cuánto mide la hipotenusa?', ['10', '14', '48', '7'], '√(36 + 64) = 10.', 'Pitágoras.'],
        [2, 'Dos triángulos son semejantes. Un lado de 4 cm corresponde a uno de 10 cm. ¿Qué lado corresponde a uno de 6 cm?', ['15 cm', '12 cm', '24 cm', '2,4 cm'], 'Razón 10/4 = 2,5; 6·2,5 = 15.', 'Encuentra la razón de semejanza.'],
        [1, '¿Cuál es el área de un círculo de radio 3?', ['9π', '6π', '3π', '36π'], 'πr² = 9π.', 'Área = πr².'],
        [2, 'Dos paralelas son cortadas por una transversal. Un ángulo conjugado interno mide 72°. ¿Cuánto mide el otro?', ['108°', '72°', '18°', '288°'], 'Los conjugados internos suman 180°.', 'Están del mismo lado de la transversal.'],
        [3, 'Un cuadrado tiene diagonal 6√2 cm. ¿Cuál es su área?', ['36 cm²', '72 cm²', '18 cm²', '12√2 cm²'], 'd = l√2 → l = 6; área = 36.', 'La diagonal de un cuadrado es lado·√2.']
      ]
    },
    {
      id: 'm8', title: 'Trigonometría', tags: ['EPN', 'USFQ'], prereq: ['m7', 'm2'], minutes: 60,
      objetivo: ['Usar seno, coseno y tangente en triángulos rectángulos', 'Aplicar identidades básicas', 'Usar las leyes de senos y cosenos'],
      teoria: `<p>En un triángulo rectángulo: <b>sen θ = opuesto/hipotenusa</b>, <b>cos θ = adyacente/hipotenusa</b>, <b>tan θ = opuesto/adyacente</b>.</p>
<p>Valores clave: sen 30° = 1/2, cos 60° = 1/2, sen 45° = cos 45° = √2/2, tan 45° = 1, sen 60° = cos 30° = √3/2.</p>
<p><b>Identidad fundamental:</b> sen²θ + cos²θ = 1. Además tan θ = sen θ / cos θ.</p>
<p><b>Radianes:</b> 180° = π rad.</p>
<p><b>Ley de senos:</b> a/sen A = b/sen B = c/sen C. <b>Ley de cosenos:</b> c² = a² + b² − 2ab·cos C.</p>`,
      ejemplo: `<p>Triángulo con a = 3, b = 5 y C = 60°. Hallar c.</p><ol><li>c² = 9 + 25 − 2·3·5·cos 60°</li><li>c² = 34 − 30·(1/2) = 19</li><li><b>c = √19</b></li></ol>`,
      errores: ['Confundir el cateto opuesto con el adyacente.', 'Usar la calculadora en radianes cuando el ángulo está en grados.', 'Usar Pitágoras en triángulos que no son rectángulos.'],
      preguntas: [
        [1, 'En un triángulo rectángulo, el cateto opuesto a θ mide 3 y la hipotenusa 5. ¿Cuánto vale sen θ?', ['3/5', '4/5', '3/4', '5/3'], 'sen = opuesto/hipotenusa.', 'SOH: seno = opuesto / hipotenusa.'],
        [1, '¿Cuánto vale cos 60°?', ['1/2', '√3/2', '√2/2', '1'], 'Valor notable.', 'Piensa en el triángulo equilátero partido a la mitad.'],
        [2, 'Si sen θ = 0,6 y θ está en el primer cuadrante, ¿cuánto vale cos θ?', ['0,8', '0,4', '0,36', '0,64'], 'cos²θ = 1 − 0,36 = 0,64 → cos θ = 0,8.', 'Usa sen² + cos² = 1.'],
        [1, '¿Cuánto vale tan 45°?', ['1', '√2/2', '0', '√3'], 'sen 45° = cos 45°.', 'tan = sen / cos.'],
        [2, 'Expresa 150° en radianes', ['5π/6', '3π/4', '5π/3', '2π/3'], '150·π/180 = 5π/6.', 'Multiplica por π/180.'],
        [3, 'En un triángulo, a = 8, A = 30° y B = 90°. ¿Cuánto mide b?', ['16', '4', '8√3', '4√3'], 'b = a·sen B/sen A = 8·1/(1/2) = 16.', 'Ley de senos.'],
        [3, 'En un triángulo, a = 3, b = 5 y C = 60°. ¿Cuánto mide c?', ['√19', '√34', '7', '4'], 'c² = 9 + 25 − 15 = 19.', 'Ley de cosenos.']
      ]
    },
    {
      id: 'm9', title: 'Rectas y circunferencias', tags: ['EPN'], prereq: ['m4', 'm7'], minutes: 55,
      objetivo: ['Calcular pendiente, distancia y punto medio', 'Escribir la ecuación de una recta', 'Identificar centro y radio de una circunferencia'],
      teoria: `<ul><li>Pendiente: m = (y₂ − y₁)/(x₂ − x₁)</li><li>Distancia: d = √((x₂ − x₁)² + (y₂ − y₁)²)</li>
<li>Punto medio: ((x₁ + x₂)/2, (y₁ + y₂)/2)</li><li>Recta punto-pendiente: y − y₁ = m(x − x₁)</li>
<li>Paralelas: misma pendiente. Perpendiculares: m₁·m₂ = −1.</li>
<li>Circunferencia: (x − h)² + (y − k)² = r², centro (h, k) y radio r. Si viene desarrollada, completa cuadrados.</li></ul>`,
      ejemplo: `<p>x² + y² − 4x + 6y − 3 = 0</p><ol><li>(x² − 4x + 4) + (y² + 6y + 9) = 3 + 4 + 9</li><li>(x − 2)² + (y + 3)² = 16</li><li>Centro <b>(2, −3)</b>, radio <b>4</b></li></ol>`,
      errores: ['Invertir la fórmula de pendiente (Δx/Δy).', 'Leer el centro con el signo equivocado: (x + 3) indica h = −3.', 'Olvidar sumar en ambos lados al completar cuadrados.'],
      preguntas: [
        [1, '¿Cuál es la pendiente de la recta que pasa por (1, 2) y (3, 8)?', ['3', '1/3', '6', '2'], '(8 − 2)/(3 − 1) = 3.', 'Δy / Δx.'],
        [1, '¿Cuál es la distancia entre (0, 0) y (3, 4)?', ['5', '7', '25', '1'], '√(9 + 16) = 5.', 'Pitágoras en el plano.'],
        [1, '¿Cuál es el punto medio entre (2, −4) y (6, 2)?', ['(4, −1)', '(8, −2)', '(2, 3)', '(4, −3)'], '((2+6)/2, (−4+2)/2).', 'Promedia coordenadas.'],
        [2, 'Ecuación de la recta con pendiente 2 que pasa por (1, 3):', ['y = 2x + 1', 'y = 2x + 3', 'y = 2x − 1', 'y = x + 2'], 'y − 3 = 2(x − 1) → y = 2x + 1.', 'Punto-pendiente.'],
        [2, '¿Qué pendiente tiene una recta perpendicular a y = −3x + 5?', ['1/3', '−3', '3', '−1/3'], 'm₁·m₂ = −1 → m₂ = 1/3.', 'Inverso y con signo contrario.'],
        [3, '¿Cuál es el centro y el radio de x² + y² − 4x + 6y − 3 = 0?', ['Centro (2, −3), r = 4', 'Centro (−2, 3), r = 4', 'Centro (2, −3), r = 16', 'Centro (4, −6), r = 3'], 'Completando cuadrados: (x − 2)² + (y + 3)² = 16.', 'Completa cuadrados en x y en y.']
      ]
    },
    {
      id: 'm10', title: 'Razones, proporciones y porcentajes', tags: ['USFQ', 'EPN'], prereq: ['m1'], minutes: 40,
      objetivo: ['Resolver reglas de tres directas e inversas', 'Calcular aumentos y descuentos', 'Interpretar escalas'],
      teoria: `<ul><li>x% de N = x·N/100.</li><li>Aumento del p%: multiplica por (1 + p/100). Descuento del p%: multiplica por (1 − p/100).</li>
<li>Porcentajes sucesivos se <b>multiplican</b>, no se suman.</li>
<li><b>Proporción directa:</b> si una magnitud crece, la otra crece igual (a/b = c/d).</li>
<li><b>Proporción inversa:</b> si una crece, la otra disminuye (a·b = c·d).</li>
<li>Repartir en razón a:b: divide el total en a + b partes iguales.</li></ul>`,
      ejemplo: `<p>Un precio sube 10% y luego baja 10%. Precio final = P·1,1·0,9 = 0,99P, o sea <b>baja 1%</b>, no queda igual.</p>`,
      errores: ['Sumar porcentajes sucesivos.', 'Usar regla de tres directa en una relación inversa (más obreros, menos días).', 'Olvidar convertir unidades en escalas.'],
      preguntas: [
        [1, '¿Cuánto es el 20% de 150?', ['30', '20', '7,5', '300'], '0,2·150 = 30.', 'Multiplica por 0,2.'],
        [1, 'Un artículo cuesta $80 y tiene 25% de descuento. ¿Cuál es el precio final?', ['$60', '$55', '$20', '$75'], '80·0,75 = 60.', 'Pagas el 75%.'],
        [2, 'Un precio sube 10% y luego baja 10%. Respecto al original:', ['Baja 1%', 'Queda igual', 'Sube 1%', 'Baja 10%'], '1,1·0,9 = 0,99.', 'Multiplica los factores.'],
        [2, '3 obreros hacen una obra en 12 días. ¿Cuántos días tardan 6 obreros al mismo ritmo?', ['6', '24', '9', '4'], 'Proporción inversa: 3·12 = 6·d → d = 6.', 'Más obreros, menos días.'],
        [1, 'Se reparten 40 caramelos en razón 2:3. ¿Cuántos recibe la parte mayor?', ['24', '16', '20', '30'], '40/5 = 8 por parte; 3·8 = 24.', 'Hay 5 partes en total.'],
        [2, 'En un mapa a escala 1:50 000, dos puntos están a 4 cm. ¿Qué distancia real hay?', ['2 km', '20 km', '200 m', '0,2 km'], '4·50 000 = 200 000 cm = 2 km.', '1 km = 100 000 cm.'],
        [3, 'Después de un aumento del 20%, un producto cuesta $36. ¿Cuánto costaba antes?', ['$30', '$28,80', '$43,20', '$32'], 'P·1,2 = 36 → P = 30.', 'No restes el 20% de 36.']
      ]
    }
  ]
});

// ---------------------------------------------------------------------------
// NIVEL EXAMEN (agregado el 27-11-2026)
// Preguntas de varios pasos, escritas siguiendo el temario oficial EPN 2026 y el
// estilo de las preguntas de ejemplo de la guía oficial EPN 2025-B (operadores
// definidos, problemas verbales, identidades algebraicas). No son preguntas copiadas
// de un examen real. El sexto elemento indica la referencia de estilo.
// ---------------------------------------------------------------------------
(function () {
  const EPN = { src: 'Estilo guía oficial EPN' };
  const add = {
    m1: [
      [3, 'Calcula: (2/3 − 5/6)·(−12) + (−3)²·(−4)', ['−34', '38', '−38', '34'], '(2/3 − 5/6) = −1/6; (−1/6)(−12) = 2. (−3)² = 9; 9·(−4) = −36. 2 − 36 = −34.', 'Resuelve cada término por separado y súmalos al final.', EPN],
      [3, 'Se define a ⊕ b = (a − 2b)/(a + b). Calcula 4 ⊕ 1.', ['2/5', '3/5', '6/5', '2/3'], '(4 − 2·1)/(4 + 1) = 2/5.', 'Reemplaza a = 4 y b = 1 en la definición.', EPN],
      [3, 'De un tanque se usan 2/7 de su capacidad y quedan 150 litros. ¿Cuál es la capacidad del tanque?', ['210 L', '525 L', '60 L', '175 L'], 'Queda 5/7 de la capacidad: (5/7)·C = 150 → C = 210 L.', '¿Qué fracción del tanque queda?', EPN]
    ],
    m2: [
      [3, 'Simplifica: (8^(1/3) · 4^(3/2)) / 2⁻²', ['2⁶', '2⁴', '2³', '2⁻²'], '8^(1/3) = 2; 4^(3/2) = 8 = 2³. 2·2³ = 2⁴. Dividir entre 2⁻² suma 2: 2⁶.', 'Escribe todo como potencia de 2.', EPN],
      [3, 'Si 9^x = 27, ¿cuánto vale x?', ['3/2', '3', '2/3', '1/3'], '9^x = 3^(2x) y 27 = 3³. 2x = 3 → x = 3/2.', 'Escribe 9 y 27 como potencias de 3.', EPN],
      [2, 'Simplifica: √12 + √27 − √48', ['√3', '3√3', '0', '5√3'], '2√3 + 3√3 − 4√3 = √3.', 'Simplifica cada raíz sacando un cuadrado perfecto.', EPN]
    ],
    m3: [
      [3, 'Si a² + b² = 34 y ab = 15, ¿cuánto vale (a − b)²?', ['4', '64', '19', '49'], '(a − b)² = a² + b² − 2ab = 34 − 30 = 4.', 'Desarrolla (a − b)² y reemplaza lo que conoces.', EPN],
      [3, 'Factoriza: 6x² − x − 2', ['(2x + 1)(3x − 2)', '(2x − 1)(3x + 2)', '(6x + 1)(x − 2)', '(3x + 1)(2x − 2)'], '(2x + 1)(3x − 2) = 6x² − 4x + 3x − 2 = 6x² − x − 2.', 'Comprueba multiplicando cada opción.', EPN],
      [3, 'Simplifica (x ≠ ±3): [(x² − 9)/(x² + 6x + 9)] · [(x + 3)/(x − 3)]', ['1', '(x − 3)/(x + 3)', 'x + 3', '−1'], '(x − 3)(x + 3)/(x + 3)² · (x + 3)/(x − 3) = 1.', 'Factoriza numerador y denominador.', EPN]
    ],
    m4: [
      [2, 'El doble de la suma de un número y su sucesor es 22. ¿Cuál es el número?', ['5', '10', '11', '4'], '2(n + n + 1) = 22 → 2n + 1 = 11 → n = 5.', 'El sucesor de n es n + 1.', EPN],
      [3, 'Un padre tiene el triple de la edad de su hijo. Dentro de 10 años tendrá el doble. ¿Cuántos años tiene el hijo?', ['10', '20', '5', '30'], '3h + 10 = 2(h + 10) → h = 10.', 'Plantea las edades dentro de 10 años.', EPN],
      [3, 'Resuelve el sistema: x/2 + y/3 = 4; x − y = 3', ['(6, 3)', '(3, 6)', '(5, 2)', '(4, 1)'], 'Multiplica la primera por 6: 3x + 2y = 24. Con x = y + 3: 5y + 9 = 24 → y = 3, x = 6.', 'Quita los denominadores primero.', EPN]
    ],
    m5: [
      [3, '¿Para qué valor positivo de k la ecuación x² + kx + 9 = 0 tiene una solución doble?', ['6', '3', '9', '36'], 'Solución doble: Δ = k² − 36 = 0 → k = 6.', 'Solución doble significa discriminante cero.', EPN],
      [3, 'Resuelve: (x − 1)(x + 2) = 4', ['x = −3 o x = 2', 'x = 1 o x = −2', 'x = 3 o x = −2', 'x = 5 o x = 2'], 'x² + x − 2 = 4 → x² + x − 6 = 0 → (x + 3)(x − 2) = 0.', 'No iguales cada factor a 4: primero pasa todo a un lado.', EPN],
      [3, 'Una raíz de x² − 7x + c = 0 es 2. ¿Cuál es la otra raíz?', ['5', '10', '−5', '9'], 'La suma de raíces es 7, así que la otra es 5 (y c = 10).', 'Usa la suma de raíces −b/a.', EPN]
    ],
    m6: [
      [3, 'Resuelve: (x − 3)/(x + 1) ≤ 0', ['−1 < x ≤ 3', '−1 ≤ x ≤ 3', 'x ≤ −1 o x ≥ 3', 'x ≤ 3'], 'El cociente es negativo o cero entre −1 y 3. x = −1 se excluye (denominador cero) y x = 3 se incluye.', 'Analiza el signo de numerador y denominador.', EPN],
      [2, '¿Cuántos números enteros cumplen |x − 4| ≤ 2?', ['5', '4', '3', '6'], '2 ≤ x ≤ 6: son 2, 3, 4, 5 y 6.', 'Escribe el intervalo y cuenta.', EPN],
      [3, 'Resuelve: |3 − 2x| < 5', ['−1 < x < 4', 'x < −1 o x > 4', '−4 < x < 1', '−1 < x < 1'], '−5 < 3 − 2x < 5 → −8 < −2x < 2 → −1 < x < 4 (al dividir entre −2 se invierte).', 'Cuidado al dividir entre un número negativo.', EPN]
    ],
    m7: [
      [2, 'En un triángulo ABC, el ángulo exterior en C mide 130° y A = 50°. ¿Cuánto mide B?', ['80°', '50°', '130°', '100°'], 'Un ángulo exterior es igual a la suma de los dos interiores no adyacentes: 130 = 50 + B.', 'Ángulo exterior = suma de los interiores no adyacentes.', EPN],
      [2, 'Un poste de 6 m da una sombra de 4 m. A la misma hora, un edificio da una sombra de 18 m. ¿Cuánto mide el edificio?', ['27 m', '12 m', '24 m', '16 m'], 'Triángulos semejantes: 6/4 = h/18 → h = 27 m.', 'Los rayos del sol forman triángulos semejantes.', EPN],
      [2, '¿Cuánto suman los ángulos interiores de un hexágono?', ['720°', '540°', '1080°', '360°'], '(n − 2)·180 = 4·180 = 720°.', 'Fórmula (n − 2)·180°.', EPN],
      [3, 'Un triángulo isósceles tiene lados iguales de 10 cm y base de 12 cm. ¿Cuál es su área?', ['48 cm²', '60 cm²', '96 cm²', '120 cm²'], 'La altura divide la base en 6 y 6: h = √(100 − 36) = 8. Área = 12·8/2 = 48.', 'Traza la altura sobre la base y usa Pitágoras.', EPN]
    ],
    m8: [
      [2, 'Simplifica: (1 − cos²θ)/sen θ', ['sen θ', 'cos θ', 'tan θ', '1'], '1 − cos²θ = sen²θ; sen²θ/sen θ = sen θ.', 'Usa sen² + cos² = 1.', EPN],
      [3, 'Desde un punto a 20 m de la base de un árbol, el ángulo de elevación a la copa es 60°. ¿Cuánto mide el árbol?', ['20√3 m', '20√3/3 m', '10 m', '40 m'], 'tan 60° = h/20 → h = 20√3 ≈ 34,6 m.', 'Usa tangente: opuesto/adyacente.', EPN],
      [3, 'Si tan θ = 3/4 y θ es agudo, ¿cuánto vale sen θ + cos θ?', ['7/5', '1', '7/4', '5/7'], 'Triángulo 3-4-5: sen = 3/5 y cos = 4/5. Suma 7/5.', 'Dibuja un triángulo con catetos 3 y 4.', EPN]
    ],
    m9: [
      [3, 'Ecuación de la recta que pasa por (2, −1) y es perpendicular a 2x − y + 3 = 0:', ['x + 2y = 0', '2x − y − 5 = 0', 'x − 2y − 4 = 0', 'x + 2y − 4 = 0'], 'La recta dada tiene m = 2; la perpendicular, m = −1/2. y + 1 = −½(x − 2) → x + 2y = 0.', 'Primero encuentra la pendiente de la recta dada.', EPN],
      [3, 'Ecuación de la circunferencia con centro (−1, 2) que pasa por (2, 6):', ['(x + 1)² + (y − 2)² = 25', '(x − 1)² + (y + 2)² = 25', '(x + 1)² + (y − 2)² = 5', '(x + 1)² + (y − 2)² = 49'], 'r = √(3² + 4²) = 5, así que r² = 25.', 'El radio es la distancia del centro al punto.', EPN],
      [3, '¿Cuál es la distancia del punto (3, 4) a la recta 3x + 4y − 5 = 0?', ['4', '5', '20', '2'], 'd = |3·3 + 4·4 − 5| / √(9 + 16) = 20/5 = 4.', 'd = |Ax₀ + By₀ + C| / √(A² + B²).', EPN]
    ],
    m10: [
      [1, 'De 80 focos, 12 salieron defectuosos. ¿Qué porcentaje funciona bien?', ['85%', '15%', '88%', '68%'], 'Funcionan 68 de 80: 68/80 = 0,85.', 'Primero cuenta los que funcionan.', EPN],
      [2, 'Un vendedor gana 8% de comisión. ¿Cuánto debe vender para ganar $120?', ['$1500', '$960', '$1200', '$9,60'], '0,08·V = 120 → V = 1500.', 'Plantea 8% de V = 120.', EPN],
      [3, 'Si 5 máquinas producen 300 piezas en 4 horas, ¿cuántas piezas producen 3 máquinas en 6 horas?', ['270', '180', '450', '300'], 'Cada máquina hace 300/(5·4) = 15 piezas por hora. 3·6·15 = 270.', 'Calcula cuántas piezas hace una máquina en una hora.', EPN]
    ]
  };
  const s = window.RUMBO_SUBJECTS.find(x => x.id === 'mat');
  Object.keys(add).forEach(id => s.topics.find(t => t.id === id).preguntas.push(...add[id]));
})();

// ---------------------------------------------------------------------------
// ENTREGA 2 · Matemática a fondo (28-11-2026)
// - Temas de base (base: true): nivelación para quien el diagnóstico ubica más abajo.
//   No cuentan para el nivel de la materia ni salen en los simulacros.
// - Temas nuevos del temario oficial EPN 2026-B (congruencia y semejanza; identidades
//   y resolución de triángulos) y de la PAA de la USFQ (funciones).
// - Ejercicios con datos que cambian en todos los temas. Las preguntas nuevas se
//   agregan al FINAL de cada tema para no cambiar el número de las que ya existían
//   (tu progreso guardado usa esos números).
// - "bases" indica qué tema de base conviene repasar antes de cada tema.
// ---------------------------------------------------------------------------
(function () {
  const NEW = 'Creado para Rumbo', CLA = 'Tipo frecuente en exámenes de ingreso', OFI = 'Tipo frecuente · guía oficial EPN 2025-B';
  // ----- Ayudas para escribir números como en un cuaderno -----
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const z = x => (x < 0 ? '−' + (-x) : String(x));                 // −5 con signo menos de verdad
  const p = x => (x < 0 ? '(' + z(x) + ')' : z(x));                // (−5) entre paréntesis si es negativo
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? z(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');   // exponente: x⁵
  const sg = x => (x < 0 ? '−' : '+');
  // Polinomio desde [[coeficiente, parte literal], ...]: omite ceros y escribe 1x como x.
  const poly = terms => {
    let out = '';
    terms.forEach(([c, v]) => {
      if (!c) return;
      const a = Math.abs(c), body = v ? (a === 1 ? v : a + v) : String(a);
      out += out ? ' ' + sg(c) + ' ' + body : (c < 0 ? '−' : '') + body;
    });
    return out || '0';
  };
  const nz = (R, a, b) => { let v = 0; while (!v) v = R.int(a, b); return v; };   // entero distinto de cero
  const rad = n => { let o = 1, i = n; for (let k = 2; k * k <= i; k++) while (i % (k * k) === 0) { i /= k * k; o *= k; } return i === 1 ? String(o) : (o === 1 ? '' : o) + '√' + i; };
  const dec = (R, x) => (Number.isInteger(x) ? z(x) : R.num(x, 1));
  const sol2 = (u, v) => { const [m, n] = [u, v].sort((a, b) => a - b); return `x = ${z(m)} o x = ${z(n)}`; };

  const s = window.RUMBO_SUBJECTS.find(x => x.id === 'mat');
  const T = id => s.topics.find(t => t.id === id);

  // ===================== Temas de base =====================
  const mb1 = {
    id: 'mb1', base: true, title: 'Bases: enteros, fracciones y orden de operaciones', tags: ['EPN', 'USFQ'], prereq: [], minutes: 35,
    objetivo: ['Sumar, restar y multiplicar con signos sin equivocarte', 'Simplificar, sumar y multiplicar fracciones', 'Resolver operaciones combinadas en el orden correcto'],
    teoria: `<p>Este tema repasa lo de colegio que más se usa en el examen. Si lo dominas, todo lo demás se vuelve más fácil.</p>
<ul><li><b>Sumar con signos:</b> piensa en la recta numérica. Signos iguales: se suman y se conserva el signo (−3 − 4 = −7). Signos distintos: se restan y queda el signo del mayor (−8 + 3 = −5).</li>
<li><b>Restar es sumar el opuesto:</b> 5 − (−2) = 5 + 2 = 7.</li>
<li><b>Multiplicar y dividir:</b> cuenta los factores negativos. Si son pares, el resultado es positivo; si son impares, negativo.</li>
<li><b>Simplificar una fracción:</b> divide arriba y abajo entre el mismo número: 18/24 = 3/4 (entre 6).</li>
<li><b>Sumar fracciones:</b> primero igualas denominadores: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Nunca sumes los denominadores.</li>
<li><b>Fracción de una cantidad:</b> 3/4 de 60 = (60 ÷ 4)·3 = 45.</li>
<li><b>Orden de las operaciones:</b> 1) paréntesis, 2) potencias y raíces, 3) multiplicaciones y divisiones de izquierda a derecha, 4) sumas y restas.</li></ul>`,
    ejemplo: `<p>Calcula 7 − 2·(1 − 4)²</p><ol><li>Paréntesis: 1 − 4 = −3</li><li>Potencia: (−3)² = 9</li><li>Multiplicación: 2·9 = 18</li><li>Resta: 7 − 18 = <b>−11</b></li></ol>`,
    errores: ['Escribir −3² = 9: sin paréntesis, el menos no se eleva (−3² = −9).', 'Sumar fracciones sumando numeradores y denominadores.', 'Resolver de izquierda a derecha sin respetar la jerarquía.'],
    preguntas: [
      [1, 'Calcula: −8 + 3', ['−5', '5', '−11', '11'], 'Signos distintos: se restan (8 − 3 = 5) y queda el signo del mayor: −5.', 'Piensa en la recta numérica: estás en −8 y avanzas 3.'],
      [1, 'Calcula: (−4)·(−6)', ['24', '−24', '−10', '10'], 'Menos por menos da más: 4·6 = 24.', 'Ley de signos: (−)(−) = +.'],
      [1, 'Simplifica la fracción 18/24', ['3/4', '2/3', '4/3', '9/16'], 'El máximo común divisor de 18 y 24 es 6: 18 ÷ 6 = 3 y 24 ÷ 6 = 4.', 'Divide arriba y abajo entre el mismo número.'],
      [2, 'Calcula: 1/2 + 1/3', ['5/6', '2/5', '1/5', '2/6'], 'Denominador común 6: 3/6 + 2/6 = 5/6.', 'Iguala los denominadores antes de sumar.'],
      [2, 'Calcula: 5 − 3·2²', ['−7', '8', '−31', '1'], 'Primero la potencia: 2² = 4. Luego 3·4 = 12. Al final 5 − 12 = −7.', 'Potencias, después multiplicaciones y al final restas.'],
      [2, '¿Cuánto es 3/4 de 60?', ['45', '80', '15', '20'], '60 ÷ 4 = 15; 15·3 = 45.', 'Divide entre el denominador y multiplica por el numerador.'],
      { d: 1, src: NEW, tipo: 'Restar enteros', gen: R => {
        const a = nz(R, -20, 20), b = nz(R, -20, 20);
        return [`Calcula: ${z(a)} − ${p(b)}`, [a - b, a + b, b - a, -a - b].map(z),
          `Restar ${p(b)} es sumar su opuesto: ${z(a)} + ${p(-b)} = ${z(a - b)}.`, 'Restar un número es sumar su opuesto.'];
      } },
      { d: 1, src: NEW, tipo: 'Multiplicar con signos', gen: R => {
        const a = nz(R, -9, 9), b = nz(R, -9, 9), c = nz(R, -5, 5), pr = a * b * c, neg = [a, b, c].filter(x => x < 0).length;
        return [`Calcula: ${p(a)}·${p(b)}·${p(c)}`, [pr, -pr, a * b + c, a + b * c].map(z),
          `${p(a)}·${p(b)} = ${z(a * b)} y ${p(a * b)}·${p(c)} = ${z(pr)}. Hay ${neg} factor${neg === 1 ? '' : 'es'} negativo${neg === 1 ? '' : 's'}: ${neg % 2 ? 'cantidad impar, resultado negativo' : 'cantidad par, resultado positivo'}.`, 'Cuenta los signos negativos: si son pares, el resultado es positivo.'];
      } },
      { d: 2, src: CLA, tipo: 'Suma y resta de fracciones', gen: R => {
        const a = R.int(1, 7), b = R.int(2, 9), c = R.int(1, 7), d = R.int(2, 9), minus = R.int(0, 1) === 1;
        if (b === d || gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;
        const k = minus ? -1 : 1, num = a * d + k * c * b;
        return [`Calcula: ${a}/${b} ${minus ? '−' : '+'} ${c}/${d}`, [fr(num, b * d), fr(a + k * c, b + d), fr(a + k * c, b * d), fr(a * d - k * c * b, b * d)],
          `Denominador común ${b * d}: ${a * d}/${b * d} ${minus ? '−' : '+'} ${c * b}/${b * d} = ${z(num)}/${b * d}` + (fr(num, b * d) === z(num) + '/' + b * d ? '.' : ` = ${fr(num, b * d)}.`), 'No sumes los denominadores: primero iguálalos.'];
      } },
      { d: 2, src: CLA, tipo: 'Fracción de una cantidad', gen: R => {
        const b = R.int(3, 9), a = R.int(2, b - 1), k = R.int(3, 15), N = b * k;
        if (gcd(a, b) !== 1) return null;
        return [`¿Cuánto es ${a}/${b} de ${N}?`, [a * k, k, N - a * k, N * a].map(String),
          `${N} ÷ ${b} = ${k}; ${k}·${a} = ${a * k}.`, 'Divide entre el denominador y multiplica por el numerador.'];
      } },
      { d: 2, src: CLA, tipo: 'Orden de las operaciones', gen: R => {
        const a = R.int(-9, 12), b = R.int(2, 6), c = R.int(-5, 9), d = R.int(-5, 9);
        if (c === d) return null;
        const ans = a - b * (c - d);
        return [`Calcula: ${z(a)} − ${b}·(${z(c)} − ${p(d)})`, [ans, (a - b) * (c - d), a - b * c - d, a + b * (c - d)].map(z),
          `Primero el paréntesis: ${z(c)} − ${p(d)} = ${z(c - d)}. Luego la multiplicación: ${b}·${p(c - d)} = ${z(b * (c - d))}. Al final: ${z(a)} − ${p(b * (c - d))} = ${z(ans)}.`, 'Paréntesis, después multiplicación y al final la resta.'];
      } }
    ]
  };
  const mb2 = {
    id: 'mb2', base: true, title: 'Bases: lenguaje algebraico y despejes', tags: ['EPN', 'USFQ'], prereq: ['mb1'], minutes: 35,
    objetivo: ['Traducir frases a expresiones con x', 'Reducir términos semejantes y evaluar expresiones', 'Despejar la incógnita en ecuaciones de uno y dos pasos'],
    teoria: `<p>El álgebra es aritmética con letras. Una letra (x) guarda un número que todavía no conoces.</p>
<ul><li><b>Traducir:</b> "el doble de x" es 2x; "x aumentado en 5" es x + 5; "la mitad de x" es x/2; "el cuadrado de x" es x².</li>
<li><b>Términos semejantes</b> tienen la misma letra con el mismo exponente: 3x y −x se juntan (2x), pero 3x y 3x² no.</li>
<li><b>Evaluar:</b> reemplaza la letra por el número <b>entre paréntesis</b>. Si x = −2, x² = (−2)² = 4.</li>
<li><b>Despejar</b> es como una balanza: lo que haces a un lado lo haces al otro. Lo que suma pasa restando, lo que multiplica pasa dividiendo.</li></ul>`,
    ejemplo: `<p>Resuelve 4x + 9 = 1</p><ol><li>Resta 9 a los dos lados: 4x = 1 − 9 = −8</li><li>Divide entre 4: x = −8/4</li><li>x = <b>−2</b></li><li>Comprueba: 4·(−2) + 9 = 1 ✓</li></ol>`,
    errores: ['Juntar términos que no son semejantes (3x + 2 = 5x).', 'Reemplazar x = −2 sin paréntesis y obtener −2² = −4.', 'Pasar un número que multiplica "restando" en vez de dividiendo.'],
    preguntas: [
      [1, 'Si x es un número, "5 más que el doble de x" se escribe:', ['2x + 5', '2(x + 5)', 'x² + 5', '5x + 2'], '"El doble de x" es 2x y "5 más" suma 5: 2x + 5.', 'Traduce por partes: primero "el doble de x".'],
      [1, 'Reduce: 3x + 5 − x + 2', ['2x + 7', '4x + 7', '2x + 3', '9x'], '3x − x = 2x y 5 + 2 = 7.', 'Junta las x por un lado y los números por otro.'],
      [1, 'Si x = −2, ¿cuánto vale x² + 3x?', ['−2', '10', '2', '−10'], '(−2)² + 3·(−2) = 4 − 6 = −2.', 'Reemplaza x por (−2), con paréntesis.'],
      [2, 'Resuelve: 3x − 7 = 11', ['x = 6', 'x = 4/3', 'x = 18', 'x = −6'], '3x = 11 + 7 = 18, así que x = 18/3 = 6.', 'Primero pasa el 7; después divide entre 3.'],
      [2, 'Despeja h en la fórmula A = b·h/2', ['h = 2A/b', 'h = A/(2b)', 'h = 2b/A', 'h = A·b/2'], 'Multiplica por 2: 2A = b·h. Divide entre b: h = 2A/b.', 'Quita primero la división entre 2.'],
      [2, 'La mitad de un número, menos 3, es igual a 7. ¿Cuál es el número?', ['20', '17', '8', '14'], 'x/2 − 3 = 7 → x/2 = 10 → x = 20.', 'Escribe la ecuación: x/2 − 3 = 7.'],
      { d: 1, src: NEW, tipo: 'Reducir términos semejantes', gen: R => {
        const a = R.int(2, 9), b = nz(R, -9, 9), c = R.int(1, 9), d = nz(R, -9, 9);
        if (a === c) return null;
        const ex = `${a}x ${sg(b)} ${Math.abs(b)} − ${c === 1 ? '' : c}x ${sg(d)} ${Math.abs(d)}`;
        return [`Reduce: ${ex}`, [poly([[a - c, 'x'], [b + d, '']]), poly([[a + c, 'x'], [b + d, '']]), poly([[a - c, 'x'], [b - d, '']]), poly([[a - c + b + d, 'x']])],
          `Las x: ${a}x − ${c === 1 ? '' : c}x = ${poly([[a - c, 'x']])}. Los números: ${z(b)} ${sg(d)} ${Math.abs(d)} = ${z(b + d)}.`, 'Solo se juntan términos con la misma letra.'];
      } },
      { d: 1, src: NEW, tipo: 'Evaluar una expresión', gen: R => {
        const v = R.int(-5, -1), a = R.int(1, 3), b = nz(R, -6, 6), ans = a * v * v + b * v;
        return [`Si x = ${z(v)}, ¿cuánto vale ${poly([[a, 'x²'], [b, 'x']])}?`, [ans, -a * v * v + b * v, a * v * v - b * v, 2 * a * v + b * v].map(z),
          `Con paréntesis: ${a === 1 ? '' : a + '·'}${p(v)}² ${sg(b)} ${Math.abs(b)}·${p(v)} = ${z(a * v * v)} ${sg(b * v)} ${Math.abs(b * v)} = ${z(ans)}.`, 'Pon el número negativo entre paréntesis antes de elevarlo al cuadrado.'];
      } },
      { d: 2, src: CLA, tipo: 'Ecuación de dos pasos', gen: R => {
        const x0 = nz(R, -9, 9), a = R.int(2, 9), b = nz(R, -20, 20), c = a * x0 + b;
        return [`Resuelve: ${poly([[a, 'x'], [b, '']])} = ${z(c)}`, ['x = ' + z(x0), 'x = ' + fr(c + b, a), 'x = ' + z(c - b), 'x = ' + z(-x0)],
          `${a}x = ${z(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${z(c - b)}, así que x = ${z(c - b)}/${a} = ${z(x0)}.`, 'Primero pasa el número que suma o resta; después divide.'];
      } },
      { d: 2, src: CLA, tipo: 'Traducir y resolver', gen: R => {
        const x0 = R.int(2, 20), k = R.int(1, 15), m = 3 * x0 - k;
        if (m <= 0) return null;
        return [`Si al triple de un número le restas ${k}, obtienes ${m}. ¿Cuál es el número?`, [x0, fr(m - k, 3), m + k, 3 * (m + k)].map(String),
          `3x − ${k} = ${m} → 3x = ${m + k} → x = ${x0}.`, 'Escribe la ecuación: 3x − ' + k + ' = ' + m + '.'];
      } }
    ]
  };

  // ===================== Temas nuevos del temario =====================
  const m11 = {
    id: 'm11', title: 'Congruencia y semejanza de triángulos', tags: ['EPN', 'USFQ'], prereq: ['m7'], minutes: 50,
    objetivo: ['Reconocer los criterios de congruencia LLL, LAL y ALA', 'Usar la semejanza para encontrar lados desconocidos', 'Aplicar el teorema de Tales y la razón entre áreas'],
    teoria: `<p><b>Congruentes</b> = misma forma y mismo tamaño. Basta comprobar uno de estos criterios:</p>
<ul><li><b>LLL:</b> los tres lados iguales.</li><li><b>LAL:</b> dos lados y el ángulo <i>comprendido</i> entre ellos.</li><li><b>ALA:</b> dos ángulos y el lado comprendido.</li></ul>
<p>Ojo: tres ángulos iguales (AAA) <b>no</b> asegura congruencia, solo semejanza. Y dos lados con un ángulo que no está entre ellos (LLA) tampoco sirve.</p>
<p><b>Semejantes</b> = misma forma, distinto tamaño. Los ángulos son iguales y los lados son proporcionales. Basta que tengan dos ángulos iguales (criterio AA).</p>
<ul><li>Si la razón de semejanza es k, los <b>perímetros</b> están en razón k y las <b>áreas</b> en razón k².</li>
<li><b>Teorema de Tales:</b> una paralela a un lado de un triángulo corta los otros dos en partes proporcionales.</li>
<li>En un triángulo rectángulo, la altura sobre la hipotenusa cumple h² = m·n (m y n son los dos pedazos de la hipotenusa).</li></ul>`,
    ejemplo: `<p>En el triángulo ABC, DE es paralela a BC (D en AB, E en AC). AD = 3, DB = 6 y AE = 4. ¿Cuánto mide EC?</p><ol><li>Por Tales: AD/DB = AE/EC</li><li>3/6 = 4/EC</li><li>EC = 4·6/3 = <b>8</b></li></ol>`,
    errores: ['Creer que tres ángulos iguales hacen a dos triángulos congruentes (solo son semejantes).', 'Usar la razón k para las áreas: las áreas cambian con k².', 'Emparejar lados que no se corresponden: el lado opuesto al ángulo igual es el que corresponde.'],
    preguntas: [
      [1, 'Si △ABC ≅ △DEF (A corresponde a D, B a E y C a F) y AB = 7 cm, ¿qué lado de △DEF mide 7 cm?', ['DE', 'EF', 'DF', 'Ninguno'], 'AB corresponde a DE porque A ↔ D y B ↔ E.', 'Fíjate en el orden de las letras.'],
      [1, 'Dos triángulos tienen sus tres ángulos iguales. Se puede asegurar que son:', ['Semejantes', 'Congruentes', 'Iguales en área', 'Rectángulos'], 'Ángulos iguales garantizan la misma forma (semejanza), no el mismo tamaño.', 'Piensa en una foto y su ampliación.'],
      [2, '¿Cuál de estas condiciones NO garantiza que dos triángulos sean congruentes?', ['Tres ángulos iguales', 'Tres lados iguales', 'Dos lados y el ángulo comprendido iguales', 'Dos ángulos y el lado comprendido iguales'], 'LLL, LAL y ALA son criterios de congruencia. AAA solo da semejanza.', 'Un triángulo grande y uno pequeño pueden tener los mismos ángulos.'],
      [2, 'En el triángulo ABC, DE es paralela a BC, con D en AB y E en AC. Si AD = 4, DB = 6 y AE = 6, ¿cuánto mide EC?', ['9', '4', '10', '8'], 'Por Tales: 4/6 = 6/EC, así que EC = 36/4 = 9.', 'AD/DB = AE/EC.'],
      [2, 'Dos triángulos semejantes tienen razón de semejanza 3. Si el área del menor es 5 cm², ¿cuál es el área del mayor?', ['45 cm²', '15 cm²', '8 cm²', '25 cm²'], 'Las áreas están en razón k² = 9: 5·9 = 45 cm².', 'El área crece con el cuadrado de la razón.'],
      [3, 'En un triángulo rectángulo, la altura sobre la hipotenusa la divide en segmentos de 4 y 9. ¿Cuánto mide esa altura?', ['6', '6,5', '13', '36'], 'h² = 4·9 = 36, así que h = 6.', 'h² = m·n.'],
      [3, 'Los lados de un triángulo miden 6, 8 y 10. Un triángulo semejante tiene perímetro 36. ¿Cuánto mide su lado mayor?', ['15', '12', '18', '10'], 'El perímetro original es 24; la razón es 36/24 = 1,5. Lado mayor: 10·1,5 = 15.', 'Compara los perímetros para hallar la razón.'],
      { d: 2, src: CLA, tipo: 'Sombras y semejanza', gen: R => {
        const b = R.int(2, 6), k = R.int(2, 9), a = R.int(2, 8), c = b * k;
        return [`Un poste de ${a} m da una sombra de ${b} m. A la misma hora, un edificio da una sombra de ${c} m. ¿Cuánto mide el edificio?`, [a * k, a + c - b, dec(R, c * b / a), a * k + b].map(x => x + ' m'),
          `Los triángulos de luz y sombra son semejantes: altura/sombra es igual en los dos. ${a}/${b} = h/${c} → h = ${a}·${c}/${b} = ${a * k} m.`, 'Altura del poste / su sombra = altura del edificio / su sombra.'];
      } },
      { d: 2, src: CLA, tipo: 'Teorema de Tales', gen: R => {
        const a = R.int(2, 6), m = R.int(2, 5), b = R.int(2, 9), c = a * m;
        if (a === b) return null;
        return [`En el triángulo ABC, DE es paralela a BC (D en AB, E en AC). Si AD = ${a}, DB = ${b} y AE = ${c}, ¿cuánto mide EC?`, [b * m, c + b - a, dec(R, c * a / b), b + c].map(String),
          `Por Tales: ${a}/${b} = ${c}/EC, así que EC = ${b}·${c}/${a} = ${b * m}.`, 'AD/DB = AE/EC.'];
      } },
      { d: 3, src: NEW, tipo: 'Razón entre áreas', gen: R => {
        const k = R.int(2, 5), A = R.int(2, 12);
        return [`Dos triángulos semejantes tienen lados en razón 1 : ${k}. Si el área del menor es ${A} cm², ¿cuál es el área del mayor?`, [k * k * A, k * A, A + k * k, k * A + k].map(x => x + ' cm²'),
          `Las áreas están en razón ${k}² = ${k * k}: ${A}·${k * k} = ${k * k * A} cm².`, 'Si los lados se multiplican por k, el área se multiplica por k².'];
      } }
    ]
  };
  const m12 = {
    id: 'm12', title: 'Identidades trigonométricas y resolución de triángulos', tags: ['EPN', 'USFQ'], prereq: ['m8'], minutes: 55,
    objetivo: ['Simplificar expresiones con las identidades fundamentales', 'Reconocer si una igualdad es una identidad', 'Resolver triángulos con las leyes de senos y cosenos'],
    teoria: `<p><b>Identidades fundamentales</b> (valen para cualquier ángulo):</p>
<ul><li>Pitagóricas: sen²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = csc²θ.</li>
<li>Recíprocas: csc θ = 1/sen θ; sec θ = 1/cos θ; cot θ = 1/tan θ.</li>
<li>Cociente: tan θ = sen θ / cos θ; cot θ = cos θ / sen θ.</li></ul>
<p><b>Estrategia para simplificar:</b> pasa todo a seno y coseno, junta fracciones y busca sen²θ + cos²θ.</p>
<p><b>Resolver triángulos que no son rectángulos:</b></p>
<ul><li><b>Ley de senos</b> (cuando conoces un lado y su ángulo opuesto): a/sen A = b/sen B = c/sen C.</li>
<li><b>Ley de cosenos</b> (dos lados y el ángulo entre ellos, o los tres lados): c² = a² + b² − 2ab·cos C. Si C es obtuso, cos C es negativo y c sale más grande.</li></ul>
<p>Valores útiles: cos 60° = 1/2, cos 120° = −1/2, sen 30° = sen 150° = 1/2, sen 45° = √2/2, sen 60° = √3/2.</p>`,
    ejemplo: `<p>Simplifica (sec θ − cos θ)/sen θ</p><ol><li>sec θ − cos θ = 1/cos θ − cos θ = (1 − cos²θ)/cos θ</li><li>1 − cos²θ = sen²θ, así que queda sen²θ/cos θ</li><li>Dividido entre sen θ: sen θ/cos θ = <b>tan θ</b></li></ol>`,
    errores: ['Escribir sen θ + cos θ = 1: la identidad es con los cuadrados.', 'Usar la ley de senos sin conocer un par lado–ángulo opuesto.', 'Olvidar que cos 120° es negativo en la ley de cosenos.'],
    preguntas: [
      [1, '¿A qué es igual 1 + tan²θ?', ['sec²θ', 'csc²θ', 'cos²θ', '1'], 'Divide sen²θ + cos²θ = 1 entre cos²θ: tan²θ + 1 = sec²θ.', 'Parte de sen²θ + cos²θ = 1.'],
      [1, 'Si sen θ = 1/3, ¿cuánto vale csc θ?', ['3', '1/3', '−3', '2/3'], 'csc θ = 1/sen θ = 1/(1/3) = 3.', 'La cosecante es la recíproca del seno.'],
      [2, 'Simplifica: sen θ · cot θ', ['cos θ', 'tan θ', '1', 'sen²θ'], 'sen θ · (cos θ/sen θ) = cos θ.', 'Escribe cot θ como cos θ/sen θ.'],
      [2, 'Simplifica: (1 + tan²θ)·cos²θ', ['1', 'sen²θ', 'sec²θ', 'tan²θ'], '1 + tan²θ = sec²θ = 1/cos²θ; por cos²θ da 1.', 'Usa 1 + tan²θ = sec²θ.'],
      [2, '¿Cuál de estas igualdades es una identidad?', ['sen²θ = 1 − cos²θ', 'sen θ + cos θ = 1', 'tan θ = cos θ / sen θ', 'sec θ = 1/sen θ'], 'Sale de sen²θ + cos²θ = 1. Las otras fallan, por ejemplo, con θ = 45°.', 'Prueba con un ángulo conocido.'],
      [2, 'Simplifica: (sec θ − cos θ)/sen θ', ['tan θ', 'cot θ', 'sen θ', '1'], '(1/cos θ − cos θ) = sen²θ/cos θ; entre sen θ queda sen θ/cos θ = tan θ.', 'Pasa todo a seno y coseno.'],
      [3, 'En un triángulo, A = 45°, B = 60° y a = 10. ¿Cuánto mide b?', ['5√6', '10√6', '5√2', '10√3/3'], 'b = a·sen B/sen A = 10·(√3/2)/(√2/2) = 10√3/√2 = 5√6.', 'Ley de senos: a/sen A = b/sen B.'],
      [3, 'Los lados de un triángulo miden 7, 8 y 13. ¿Cuánto mide el ángulo opuesto al lado 13?', ['120°', '60°', '90°', '150°'], 'cos C = (49 + 64 − 169)/(2·7·8) = −56/112 = −1/2, así que C = 120°.', 'Despeja cos C de la ley de cosenos.'],
      { d: 2, src: CLA, tipo: 'Ley de cosenos', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), C = R.pick([60, 120]);
        if (a === b) return null;
        const c2 = C === 60 ? a * a + b * b - a * b : a * a + b * b + a * b, o2 = C === 60 ? a * a + b * b + a * b : a * a + b * b - a * b;
        return [`En un triángulo, a = ${a}, b = ${b} y el ángulo entre ellos es C = ${C}°. ¿Cuánto mide c?`, [rad(c2), rad(o2), rad(a * a + b * b), String(Math.abs(a - b))],
          `c² = ${a}² + ${b}² − 2·${a}·${b}·cos ${C}° = ${a * a + b * b} ${C === 60 ? '−' : '+'} ${a * b} = ${c2}. Entonces c = ${rad(c2)}.`, `cos ${C}° = ${C === 60 ? '1/2' : '−1/2'}.`];
      } },
      { d: 2, src: NEW, tipo: 'Razones recíprocas', gen: R => {
        const [o, a, h] = R.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [20, 21, 29]]);
        const val = { 'cos θ': fr(a, h), 'tan θ': fr(o, a), 'sec θ': fr(h, a), 'csc θ': fr(h, o), 'cot θ': fr(a, o) };
        const ask = R.pick(Object.keys(val)), drop = R.int(0, 3);
        const others = Object.keys(val).filter(k => k !== ask).map(k => val[k]).filter((_, i) => i !== drop);
        return [`Si θ es agudo y sen θ = ${o}/${h}, ¿cuánto vale ${ask}?`, [val[ask], ...others],
          `El otro cateto mide √(${h}² − ${o}²) = ${a}. Entonces ${ask} = ${val[ask]}.`, `Dibuja el triángulo: opuesto ${o}, hipotenusa ${h}. Halla el cateto que falta con Pitágoras.`];
      } },
      { d: 3, src: CLA, tipo: 'Ley de senos', gen: R => {
        const k = R.int(2, 12), B = R.pick([45, 60, 90, 120, 135]);
        const r = { 45: `${k}√2`, 135: `${k}√2`, 60: `${k}√3`, 120: `${k}√3`, 90: String(2 * k) }, sb = { 45: '√2/2', 135: '√2/2', 60: '√3/2', 120: '√3/2', 90: '1' };
        const opts = [r[B], ...[`${k}√2`, `${k}√3`, String(2 * k), `${k}/2`].filter(x => x !== r[B])];
        return [`En un triángulo, A = 30°, B = ${B}° y el lado a (opuesto a A) mide ${k}. ¿Cuánto mide el lado b?`, opts,
          `b = a·sen B/sen A = ${k}·(${sb[B]})/(1/2) = ${r[B]}.`, 'Ley de senos: a/sen A = b/sen B, con sen 30° = 1/2.'];
      } }
    ]
  };
  const m13 = {
    id: 'm13', title: 'Funciones: evaluación, dominio y gráficas', tags: ['USFQ'], prereq: ['m4', 'm5'], minutes: 50,
    objetivo: ['Evaluar funciones y composiciones', 'Encontrar el dominio de funciones con fracciones y raíces', 'Leer pendiente, vértice y desplazamientos en una gráfica'],
    teoria: `<p>Una <b>función</b> es una regla que a cada x le asigna un solo valor f(x). Aparece en la Aptitud Matemática de la PAA ("Álgebra y funciones").</p>
<ul><li><b>Evaluar:</b> f(3) se obtiene reemplazando x por 3 (con paréntesis si es negativo).</li>
<li><b>Composición:</b> f(g(x)) se resuelve de adentro hacia afuera: primero g, después f. En general f(g(x)) ≠ g(f(x)).</li>
<li><b>Dominio:</b> los x que se pueden usar. Un denominador no puede ser 0; lo de adentro de una raíz cuadrada no puede ser negativo.</li>
<li><b>Función lineal</b> f(x) = mx + b: m es la pendiente (cuánto sube por cada paso a la derecha) y b el corte con el eje y.</li>
<li><b>Función cuadrática</b> y = ax² + bx + c: es una parábola; abre hacia arriba si a > 0. Su vértice está en x = −b/(2a).</li>
<li><b>Desplazamientos:</b> y = (x − h)² + k es y = x² movida h a la derecha y k hacia arriba.</li></ul>`,
    ejemplo: `<p>¿Cuál es el dominio de f(x) = √(x − 1)/(x − 4)?</p><ol><li>Raíz: x − 1 ≥ 0, o sea x ≥ 1</li><li>Denominador: x − 4 ≠ 0, o sea x ≠ 4</li><li>Dominio: <b>x ≥ 1 y x ≠ 4</b></li></ol>`,
    errores: ['Calcular g(f(x)) cuando piden f(g(x)).', 'Olvidar que el denominador no puede ser cero.', 'Creer que (x − 2)² mueve la gráfica a la izquierda: la mueve a la derecha.'],
    preguntas: [
      [1, 'Si f(x) = 2x − 3, ¿cuánto vale f(4)?', ['5', '11', '8', '−5'], 'f(4) = 2·4 − 3 = 5.', 'Reemplaza x por 4.'],
      [1, '¿Cuál es la pendiente de la recta f(x) = −3x + 7?', ['−3', '7', '3', '−7'], 'En f(x) = mx + b, la pendiente es m = −3.', 'Es el número que multiplica a x.'],
      [2, '¿Cuál es el dominio de f(x) = 1/(x − 2)?', ['Todos los reales excepto 2', 'Todos los reales', 'x > 2', 'Todos los reales excepto −2'], 'El denominador no puede ser 0: x − 2 ≠ 0, x ≠ 2.', '¿Qué valor de x hace cero el denominador?'],
      [2, '¿Cuál es el dominio de f(x) = √(x + 3)?', ['x ≥ −3', 'x > −3', 'x ≥ 3', 'Todos los reales'], 'x + 3 ≥ 0, así que x ≥ −3 (con x = −3 la raíz vale 0, que sí se puede).', 'Lo de adentro de la raíz no puede ser negativo.'],
      [2, 'Si f(x) = x² y g(x) = x + 1, ¿cuánto vale f(g(2))?', ['9', '5', '4', '3'], 'g(2) = 3 y f(3) = 9.', 'Primero g(2); después f de ese resultado.'],
      [2, 'La gráfica de y = (x − 2)² + 1 se obtiene moviendo la de y = x²:', ['2 a la derecha y 1 hacia arriba', '2 a la izquierda y 1 hacia arriba', '2 a la derecha y 1 hacia abajo', '1 a la derecha y 2 hacia arriba'], 'El vértice pasa de (0, 0) a (2, 1).', 'El vértice de y = (x − h)² + k es (h, k).'],
      [3, '¿Cuál es el vértice de la parábola y = x² − 6x + 5?', ['(3, −4)', '(−3, 32)', '(3, 4)', '(6, 5)'], 'x = −(−6)/(2·1) = 3; y = 9 − 18 + 5 = −4.', 'x del vértice = −b/(2a).'],
      [3, 'Una función lineal cumple f(1) = 5 y f(3) = 11. ¿Cuál es f(x)?', ['f(x) = 3x + 2', 'f(x) = 2x + 3', 'f(x) = 3x + 5', 'f(x) = 6x − 1'], 'm = (11 − 5)/(3 − 1) = 3; b = 5 − 3·1 = 2.', 'Primero la pendiente; después despeja b.'],
      { d: 1, src: NEW, tipo: 'Evaluar una función', gen: R => {
        const a = R.int(1, 3), b = nz(R, -6, 6), c = R.int(-9, 9), v = R.int(-4, -1), ans = a * v * v + b * v + c;
        return [`Si f(x) = ${poly([[a, 'x²'], [b, 'x'], [c, '']])}, ¿cuánto vale f(${z(v)})?`, [ans, -a * v * v + b * v + c, a * v * v - b * v + c, 2 * a * v + b * v + c].map(z),
          `f(${z(v)}) = ${a === 1 ? '' : a + '·'}${p(v)}² ${sg(b)} ${Math.abs(b)}·${p(v)}${c ? ' ' + sg(c) + ' ' + Math.abs(c) : ''} = ${z(ans)}.`, 'Reemplaza x por el número entre paréntesis.'];
      } },
      { d: 2, src: CLA, tipo: 'Composición de funciones', gen: R => {
        const a = nz(R, -4, 5), b = R.int(-6, 6), c = R.int(-5, 5), k = R.int(-3, 4), fg = R.int(0, 1) === 1;
        const f = x => a * x + b, g = x => x * x + c;
        const ans = fg ? f(g(k)) : g(f(k)), other = fg ? g(f(k)) : f(g(k));
        return [`Si f(x) = ${poly([[a, 'x'], [b, '']])} y g(x) = ${poly([[1, 'x²'], [c, '']])}, ¿cuánto vale ${fg ? 'f(g(' + z(k) + '))' : 'g(f(' + z(k) + '))'}?`, [ans, other, f(k) * g(k), f(k) + g(k)].map(z),
          fg ? `Primero g(${z(k)}) = ${z(g(k))}; luego f(${z(g(k))}) = ${z(ans)}.` : `Primero f(${z(k)}) = ${z(f(k))}; luego g(${z(f(k))}) = ${z(ans)}.`, 'Se evalúa de adentro hacia afuera.'];
      } },
      { d: 2, src: CLA, tipo: 'Función lineal por dos puntos', gen: R => {
        const m = nz(R, -5, 5), b = R.int(-9, 9), x1 = R.int(-3, 2), x2 = x1 + R.int(1, 3);
        if (m === b) return null;
        const f = x => m * x + b, eq = (mm, bb) => 'f(x) = ' + poly([[mm, 'x'], [bb, '']]);
        return [`Una función lineal cumple f(${z(x1)}) = ${z(f(x1))} y f(${z(x2)}) = ${z(f(x2))}. ¿Cuál es f(x)?`, [eq(m, b), eq(b, m), eq(m, f(x1)), eq(-m, b)],
          `Pendiente: (${z(f(x2))} − ${p(f(x1))})/(${z(x2)} − ${p(x1)}) = ${z(m)}. Luego b = ${z(f(x1))} − ${p(m)}·${p(x1)} = ${z(b)}.`, 'm = cambio en f dividido para el cambio en x; después despeja b.'];
      } },
      { d: 3, src: CLA, tipo: 'Vértice de una parábola', gen: R => {
        const h = nz(R, -6, 6), k = nz(R, -9, 9), pt = (x, y) => `(${z(x)}, ${z(y)})`;
        return [`¿Cuál es el vértice de la parábola y = ${poly([[1, 'x²'], [-2 * h, 'x'], [h * h + k, '']])}?`, [pt(h, k), pt(-h, 3 * h * h + k), pt(h, -k), pt(-2 * h, h * h + k)],
          `x = −b/(2a) = ${z(2 * h)}/2 = ${z(h)}. y = ${p(h)}² ${sg(-2 * h)} ${Math.abs(2 * h)}·${p(h)}${h * h + k ? ' ' + sg(h * h + k) + ' ' + Math.abs(h * h + k) : ''} = ${z(k)}.`, 'Primero x = −b/(2a); después reemplaza para hallar y.'];
      } }
    ]
  };

  // ===================== Ejercicios con datos que cambian en los temas existentes =====================
  const add = {
    m1: [
      { d: 1, src: NEW, tipo: 'Valor absoluto', gen: R => {
        const a = nz(R, -15, 15), b = R.int(-9, 9), c = R.int(-9, 9), ans = Math.abs(a) - Math.abs(b - c);
        return [`Calcula: |${z(a)}| − |${z(b)} − ${p(c)}|`, [ans, a - (b - c), Math.abs(a) + Math.abs(b - c), Math.abs(a) - Math.abs(b + c)].map(z),
          `|${z(a)}| = ${Math.abs(a)} y |${z(b)} − ${p(c)}| = |${z(b - c)}| = ${Math.abs(b - c)}. Entonces ${Math.abs(a)} − ${Math.abs(b - c)} = ${z(ans)}.`, 'Resuelve primero lo de adentro de cada valor absoluto; el resultado de |…| nunca es negativo.'];
      } },
      { d: 2, src: CLA, tipo: 'División de fracciones', gen: R => {
        const a = R.int(1, 9), b = R.int(2, 9), c = R.int(1, 9), d = R.int(2, 9);
        if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null;
        return [`Calcula: (${a}/${b}) ÷ (${c}/${d})`, [fr(a * d, b * c), fr(a * c, b * d), fr(b * c, a * d), fr(a + c, b + d)],
          `Dividir es multiplicar por el inverso: (${a}/${b})·(${d}/${c}) = ${a * d}/${b * c}` + (fr(a * d, b * c) === a * d + '/' + b * c ? '.' : ` = ${fr(a * d, b * c)}.`), 'Invierte la segunda fracción y multiplica.'];
      } },
      { d: 3, src: OFI, tipo: 'Operación definida con fracciones', gen: R => {
        const k = R.int(2, 4), x = R.int(1, 9), y = R.int(1, 9);
        if (x === y) return null;
        const f = (a, b) => fr(a + k * b, a - b);
        return [`Se define a ⊗ b = (a + ${k}b)/(a − b). Calcula ${x} ⊗ ${y}.`, [f(x, y), f(y, x), fr(x + k * y, x + y), fr(k * x + y, x - y)],
          `(${x} + ${k}·${y})/(${x} − ${y}) = ${x + k * y}/${p(x - y)}` + (f(x, y) === (x + k * y) + '/' + (x - y) ? '.' : ` = ${f(x, y)}.`), `Reemplaza a = ${x} y b = ${y}, en ese orden.`];
      } }
    ],
    m2: [
      { d: 1, src: NEW, tipo: 'Potencias con signo', gen: R => {
        const a = R.int(2, 5), n = R.int(2, 4), sinPar = R.int(0, 1) === 1, v = Math.pow(a, n);
        const ans = sinPar ? -v : (n % 2 ? -v : v);
        return [`Calcula: ${sinPar ? '−' + a + sup(n) : '(−' + a + ')' + sup(n)}`, [ans, -ans, a * n, -a * n].map(z),
          sinPar ? `Sin paréntesis el exponente afecta solo al ${a}: −(${a}${sup(n)}) = ${z(-v)}.` : `(−${a}) se multiplica ${n} veces; exponente ${n % 2 ? 'impar: resultado negativo' : 'par: resultado positivo'}. Resultado: ${z(ans)}.`,
          sinPar ? 'Sin paréntesis, el signo menos no se eleva.' : 'Con paréntesis, el signo también se eleva.'];
      } },
      { d: 2, src: CLA, tipo: 'Leyes de los exponentes', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), c = R.int(1, 9), e = a + b - c;
        if (e < 1) return null;
        const xe = n => (n === 1 ? 'x' : 'x' + sup(n));
        return [`Simplifica: (x${sup(a)} · x${sup(b)}) / x${sup(c)}`, [xe(e), xe(a * b - c), xe(a + b + c), xe(a * b + c)],
          `Al multiplicar se suman los exponentes: x${sup(a + b)}. Al dividir se restan: ${xe(e)}.`, 'Igual base: multiplicar suma exponentes, dividir los resta.'];
      } },
      { d: 2, src: CLA, tipo: 'Simplificar raíces', gen: R => {
        const k = R.int(2, 7), m = R.pick([2, 3, 5, 6, 7]);
        return [`Simplifica: √${k * k * m}`, [`${k}√${m}`, `${m}√${k}`, `${k * k}√${m}`, `${k}√${k * m}`],
          `${k * k * m} = ${k * k}·${m} y √${k * k} = ${k}. Entonces √${k * k * m} = ${k}√${m}.`, 'Busca el cuadrado perfecto más grande que divide al número.'];
      } },
      { d: 2, src: CLA, tipo: 'Notación científica', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 9), m = nz(R, -6, 8), n = nz(R, -6, 8), prod = a * b;
        const big = prod >= 10, mant = big ? prod / 10 : prod, ex = m + n + (big ? 1 : 0);
        const sci = (v, e) => R.num(v, Number.isInteger(v) ? 0 : 1) + ' × 10' + sup(e);
        return [`Calcula y escribe en notación científica: (${a} × 10${sup(m)}) · (${b} × 10${sup(n)})`, [sci(mant, ex), sci(mant, ex - (big ? 2 : 1)), sci(mant, ex + 1), sci(mant, m * n)],
          `${a}·${b} = ${prod} y 10${sup(m)}·10${sup(n)} = 10${sup(m + n)}.` + (big ? ` Como ${prod} es mayor que 10, se escribe ${R.num(mant, 1)} × 10${sup(ex)}.` : ` Resultado: ${prod} × 10${sup(ex)}.`), 'Multiplica los números y suma los exponentes; el número de adelante debe quedar entre 1 y 10.'];
      } }
    ],
    m3: [
      { d: 1, src: CLA, tipo: 'Diferencia de cuadrados', gen: R => {
        const k = R.int(2, 12), a = R.pick([1, 1, 4, 9]), t = a === 1 ? 'x' : Math.sqrt(a) + 'x';
        return [`Factoriza: ${a === 1 ? '' : a}x² − ${k * k}`, [`(${t} + ${k})(${t} − ${k})`, `(${t} − ${k})²`, `(${t} + ${k})²`, `(${t} − ${k * k})(${t} + 1)`],
          `Es una diferencia de cuadrados: (${t})² − ${k}² = (${t} + ${k})(${t} − ${k}).`, 'a² − b² = (a + b)(a − b).'];
      } },
      { d: 2, src: CLA, tipo: 'Factorizar un trinomio', gen: R => {
        const u = nz(R, -9, 9), v = nz(R, -9, 9);
        if (u === v || u === -v) return null;
        const f = (a, b) => `(${poly([[1, 'x'], [a, '']])})(${poly([[1, 'x'], [b, '']])})`;
        return [`Factoriza: ${poly([[1, 'x²'], [u + v, 'x'], [u * v, '']])}`, [f(u, v), f(-u, -v), f(u, -v), f(-u, v)],
          `Busca dos números que multiplicados den ${z(u * v)} y sumados den ${z(u + v)}: ${z(u)} y ${z(v)}.`, 'Producto = término sin x; suma = número que acompaña a x.'];
      } },
      { d: 3, src: OFI, tipo: 'Identidades notables', gen: R => {
        const a = R.int(1, 9), b = R.int(1, 9), s2 = a + b, pr = a * b;
        if (R.int(0, 1)) return [`Si a + b = ${s2} y a·b = ${pr}, ¿cuánto vale a² + b²?`, [s2 * s2 - 2 * pr, s2 * s2 + 2 * pr, s2 * s2 - pr, s2 * s2].map(z),
          `(a + b)² = a² + 2ab + b², así que a² + b² = ${s2}² − 2·${pr} = ${s2 * s2} − ${2 * pr} = ${s2 * s2 - 2 * pr}.`, 'Eleva al cuadrado a + b y despeja a² + b².'];
        return [`Si a + b = ${s2} y a·b = ${pr}, ¿cuánto vale (a − b)²?`, [s2 * s2 - 4 * pr, s2 * s2 - 2 * pr, s2 * s2 + 4 * pr, s2 * s2].map(z),
          `(a − b)² = (a + b)² − 4ab = ${s2 * s2} − ${4 * pr} = ${z(s2 * s2 - 4 * pr)}.`, '(a − b)² = a² − 2ab + b² = (a + b)² − 4ab.'];
      } }
    ],
    m4: [
      { d: 2, src: CLA, tipo: 'Ecuación con paréntesis', gen: R => {
        const x0 = nz(R, -8, 8), a = R.int(2, 6), b = nz(R, -6, 6), c = R.int(1, 5);
        if (a === c) return null;
        const d = a * (x0 - b) - c * x0;
        return [`Resuelve: ${a}(${poly([[1, 'x'], [-b, '']])}) = ${poly([[c, 'x'], [d, '']])}`, ['x = ' + z(x0), 'x = ' + fr(d + b, a - c), 'x = ' + fr(d - a * b, a + c), 'x = ' + z(-x0)],
          `${a}x ${sg(-a * b)} ${Math.abs(a * b)} = ${poly([[c, 'x'], [d, '']])} → ${poly([[a - c, 'x']])} = ${z(d + a * b)} → x = ${z(x0)}.`, 'Aplica la propiedad distributiva; deja las x a un lado y los números al otro.'];
      } },
      { d: 2, src: CLA, tipo: 'Sistema de dos ecuaciones', gen: R => {
        const x0 = nz(R, -6, 6), y0 = nz(R, -6, 6), a1 = R.int(1, 4), b1 = nz(R, -4, 4), a2 = R.int(1, 4), b2 = nz(R, -4, 4);
        if (a1 * b2 - a2 * b1 === 0 || x0 === y0 || x0 === -y0) return null;
        const e1 = a1 * x0 + b1 * y0, e2 = a2 * x0 + b2 * y0, pt = (u, v) => `x = ${z(u)}, y = ${z(v)}`;
        return [`Resuelve el sistema:  ${poly([[a1, 'x'], [b1, 'y']])} = ${z(e1)}  ;  ${poly([[a2, 'x'], [b2, 'y']])} = ${z(e2)}`, [pt(x0, y0), pt(y0, x0), pt(x0, -y0), pt(-x0, y0)],
          `Por sustitución o reducción sale x = ${z(x0)}, y = ${z(y0)}. Comprueba en la primera: ${a1 === 1 ? '' : a1 + '·'}${p(x0)} ${sg(b1)} ${Math.abs(b1) === 1 ? '' : Math.abs(b1) + '·'}${p(y0)} = ${z(e1)}.`, 'Multiplica una ecuación para que, al sumarlas, se elimine una incógnita.'];
      } },
      { d: 3, src: OFI, tipo: 'Problema con dos incógnitas', gen: R => {
        const A = R.int(4, 9), N = R.int(2, A - 1), ad = R.int(5, 40), ni = R.int(5, 40), tot = ad + ni, M = A * ad + N * ni;
        if (ad === ni) return null;
        return [`A una función de teatro entraron ${tot} personas. La entrada de adulto cuesta $${A} y la de niño $${N}. Se recaudaron $${M}. ¿Cuántos adultos entraron?`, [ad, ni, Math.floor(M / A), Math.round(tot / 2)].map(String),
          `Si todos fueran niños se recaudaría ${N}·${tot} = $${N * tot}. Faltan $${M - N * tot}, y cada adulto paga $${A - N} más: ${M - N * tot}/${A - N} = ${ad} adultos.`, 'Plantea: a + n = ' + tot + ' y ' + A + 'a + ' + N + 'n = ' + M + '.'];
      } }
    ],
    m5: [
      { d: 2, src: CLA, tipo: 'Resolver por factorización', gen: R => {
        const r1 = nz(R, -9, 9), r2 = nz(R, -9, 9);
        if (r1 === r2 || r1 === -r2) return null;
        return [`Resuelve: ${poly([[1, 'x²'], [-(r1 + r2), 'x'], [r1 * r2, '']])} = 0`, [sol2(r1, r2), sol2(-r1, -r2), sol2(r1, -r2), sol2(-r1, r2)],
          `Se factoriza como (${poly([[1, 'x'], [-r1, '']])})(${poly([[1, 'x'], [-r2, '']])}) = 0, así que x = ${z(r1)} o x = ${z(r2)}.`, 'Busca dos números que multiplicados den el término sin x y sumados den el opuesto del número que acompaña a x.'];
      } },
      { d: 2, src: NEW, tipo: 'Discriminante', gen: R => {
        const kind = R.int(0, 2), b = 2 * nz(R, -6, 6);
        const c = kind === 0 ? b * b / 4 - R.int(1, 9) : kind === 1 ? b * b / 4 : b * b / 4 + R.int(1, 9), D = b * b - 4 * c;
        const opts = ['Dos soluciones reales distintas', 'Una sola solución real (doble)', 'Ninguna solución real', 'Infinitas soluciones'];
        return [`¿Cuántas soluciones reales tiene ${poly([[1, 'x²'], [b, 'x'], [c, '']])} = 0?`, [opts[kind], ...opts.filter((_, i) => i !== kind)],
          `Discriminante: b² − 4ac = ${b * b} − 4·${p(c)} = ${z(D)}. ` + (D > 0 ? 'Es positivo: dos soluciones.' : D === 0 ? 'Es cero: una solución doble.' : 'Es negativo: no hay soluciones reales.'), 'Calcula b² − 4ac y mira su signo.'];
      } },
      { d: 3, src: CLA, tipo: 'Suma y producto de raíces', gen: R => {
        const a = R.int(2, 6), b = nz(R, -12, 12), c = nz(R, -12, 12);
        if (b * b - 4 * a * c < 0) return null;
        const eq = poly([[a, 'x²'], [b, 'x'], [c, '']]) + ' = 0';
        if (R.int(0, 1)) return [`Sin resolver la ecuación ${eq}, ¿cuánto suman sus dos soluciones?`, [fr(-b, a), fr(b, a), fr(c, a), fr(-c, a)], `La suma de las soluciones es −b/a = ${fr(-b, a)}.`, 'Suma = −b/a; producto = c/a.'];
        return [`Sin resolver la ecuación ${eq}, ¿cuánto vale el producto de sus dos soluciones?`, [fr(c, a), fr(-c, a), fr(-b, a), fr(b, a)], `El producto de las soluciones es c/a = ${fr(c, a)}.`, 'Suma = −b/a; producto = c/a.'];
      } }
    ],
    m6: [
      { d: 2, src: CLA, tipo: 'Inecuación lineal', gen: R => {
        const a = nz(R, -6, 6), b = R.int(-10, 10), c = R.int(-10, 10), rel = R.pick(['<', '>', '≤', '≥']);
        if (c === b || Math.abs(a) === 1) return null;
        const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, v = fr(c - b, a), mv = fr(b - c, a), r = a < 0 ? flip[rel] : rel;
        return [`Resuelve: ${poly([[a, 'x'], [b, '']])} ${rel} ${z(c)}`, [`x ${r} ${v}`, `x ${flip[r]} ${v}`, `x ${r} ${mv}`, `x ${flip[r]} ${mv}`],
          `${z(a)}x ${rel} ${z(c - b)} → x ${r} ${v}` + (a < 0 ? ' (al dividir entre un número negativo, la desigualdad cambia de sentido).' : '.'), 'Si divides entre un número negativo, la desigualdad se invierte.'];
      } },
      { d: 2, src: CLA, tipo: 'Ecuación con valor absoluto', gen: R => {
        const a = nz(R, -8, 8), b = R.int(1, 9);
        return [`Resuelve: |${poly([[1, 'x'], [-a, '']])}| = ${b}`, [sol2(a - b, a + b), `Solo x = ${z(a + b)}`, sol2(-a - b, -a + b), 'No tiene solución'],
          `${poly([[1, 'x'], [-a, '']])} = ${b} o ${poly([[1, 'x'], [-a, '']])} = −${b}. Entonces x = ${z(a + b)} o x = ${z(a - b)}.`, '|u| = b (con b positivo) tiene dos casos: u = b o u = −b.'];
      } },
      { d: 3, src: CLA, tipo: 'Inecuación con valor absoluto', gen: R => {
        const a = nz(R, -8, 8), b = R.int(1, 9), lt = R.int(0, 1) === 1;
        const inside = `${z(a - b)} < x < ${z(a + b)}`, outside = `x < ${z(a - b)} o x > ${z(a + b)}`, wIn = `${z(-a - b)} < x < ${z(-a + b)}`, wOut = `x < ${z(-a - b)} o x > ${z(-a + b)}`;
        return [`Resuelve: |${poly([[1, 'x'], [-a, '']])}| ${lt ? '<' : '>'} ${b}`, lt ? [inside, outside, wIn, wOut] : [outside, inside, wOut, wIn],
          lt ? `|u| < ${b} significa −${b} < u < ${b}: −${b} < ${poly([[1, 'x'], [-a, '']])} < ${b}, o sea ${inside}.` : `|u| > ${b} significa u < −${b} o u > ${b}: ${outside}.`, '"Menor que" queda entre dos valores; "mayor que" queda afuera.'];
      } }
    ],
    m7: [
      { d: 1, src: CLA, tipo: 'Teorema de Pitágoras', gen: R => {
        const [u, v, w] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15]]), k = R.int(1, 3), a = u * k, b = v * k, c = w * k;
        if (R.int(0, 1)) return [`Los catetos de un triángulo rectángulo miden ${a} y ${b}. ¿Cuánto mide la hipotenusa?`, [c, a + b, c + k, b + k].map(String), `c² = ${a}² + ${b}² = ${a * a + b * b}, así que c = ${c}.`, 'Hipotenusa² = cateto² + cateto².'];
        return [`La hipotenusa de un triángulo rectángulo mide ${c} y un cateto ${a}. ¿Cuánto mide el otro cateto?`, [String(b), String(c - a), '√' + (c * c + a * a), String(b + k)], `b² = ${c}² − ${a}² = ${c * c - a * a}, así que b = ${b}.`, 'Para un cateto, resta: cateto² = hipotenusa² − cateto².'];
      } },
      { d: 2, src: CLA, tipo: 'Ángulos entre paralelas', gen: R => {
        const al = R.pick([35, 40, 50, 55, 65, 70, 75, 80, 100, 105, 110, 115, 125, 130, 140]);
        const [name, eq] = R.pick([['alterno interno', true], ['correspondiente', true], ['opuesto por el vértice', true], ['conjugado interno (del mismo lado, entre las paralelas)', false]]), ans = eq ? al : 180 - al;
        return [`Dos rectas paralelas son cortadas por una transversal. Un ángulo mide ${al}°. ¿Cuánto mide su ángulo ${name}?`, [ans, 180 - ans, Math.abs(90 - al), ans + 10].map(x => x + '°'),
          eq ? `Los ángulos ${name.split(' (')[0]}s son iguales: ${al}°.` : `Los conjugados internos suman 180°: 180° − ${al}° = ${180 - al}°.`, 'Iguales: alternos, correspondientes y opuestos por el vértice. Suman 180°: conjugados.'];
      } },
      { d: 3, src: NEW, tipo: 'Área de figura compuesta', gen: R => {
        const b = R.pick([4, 8, 12]), h = R.int(3, 10), A = b * h, k = b * b / 8, f = (x, y) => `${x} + ${y}π m²`;
        return [`Una ventana tiene forma de rectángulo de ${b} m de base y ${h} m de alto, con un semicírculo encima cuyo diámetro es la base. ¿Cuál es su área?`, [f(A, k), f(A, 2 * k), f(A, 4 * k), f(2 * (b + h), b / 2)],
          `Rectángulo: ${b}·${h} = ${A}. Semicírculo de radio ${b / 2}: π·${b / 2}²/2 = ${k}π. Total: ${A} + ${k}π m².`, 'El radio es la mitad de la base; medio círculo es la mitad de πr².'];
      } }
    ],
    m8: [
      { d: 1, src: CLA, tipo: 'Razones trigonométricas', gen: R => {
        const [o, a, h] = R.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]]), ask = R.pick(['sen', 'cos', 'tan']);
        const val = { sen: fr(o, h), cos: fr(a, h), tan: fr(o, a) }, all = [fr(o, h), fr(a, h), fr(o, a), fr(a, o)];
        const def = { sen: 'opuesto/hipotenusa', cos: 'adyacente/hipotenusa', tan: 'opuesto/adyacente' };
        return [`En un triángulo rectángulo, el cateto opuesto al ángulo θ mide ${o}, el adyacente ${a} y la hipotenusa ${h}. ¿Cuánto vale ${ask} θ?`, [val[ask], ...all.filter(x => x !== val[ask])],
          `${ask} θ = ${def[ask]} = ${val[ask]}.`, 'sen = opuesto/hipotenusa; cos = adyacente/hipotenusa; tan = opuesto/adyacente.'];
      } },
      { d: 2, src: CLA, tipo: 'Grados a radianes', gen: R => {
        const g = R.pick([15, 20, 30, 36, 40, 45, 60, 72, 75, 90, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]);
        const pf = (n, d) => { const q = gcd(n, d); n /= q; d /= q; return (n === 1 ? '' : n) + 'π' + (d === 1 ? '' : '/' + d); };
        return [`Expresa ${g}° en radianes.`, [pf(g, 180), pf(g, 360), pf(g, 90), pf(180, g)], `Multiplica por π/180: ${g}·π/180 = ${pf(g, 180)}.`, '180° = π radianes.'];
      } },
      { d: 3, src: CLA, tipo: 'Ángulo de elevación', gen: R => {
        const d = R.int(2, 30), ang = R.pick([30, 45, 60]);
        const t30 = d % 3 === 0 ? (d / 3 === 1 ? '' : d / 3) + '√3' : d + '√3/3';
        const h = { 30: t30 + ' m', 45: d + ' m', 60: d + '√3 m' };
        return [`Desde un punto a ${d} m de la base de una torre, el ángulo de elevación hacia la punta es ${ang}°. ¿Cuál es la altura de la torre?`, [h[ang], ...[30, 45, 60].filter(x => x !== ang).map(x => h[x]), 2 * d + ' m'],
          `tan ${ang}° = altura/${d}, así que altura = ${d}·tan ${ang}° = ${h[ang]}.`, 'La altura y la distancia son los catetos: usa la tangente.'];
      } }
    ],
    m9: [
      { d: 1, src: CLA, tipo: 'Distancia entre dos puntos', gen: R => {
        const [u, v] = R.pick([[3, 4], [6, 8], [5, 12], [8, 15], [9, 12], [7, 24]]), x1 = R.int(-6, 6), y1 = R.int(-6, 6), dx = u * R.sign(), dy = v * R.sign(), dd = Math.sqrt(u * u + v * v);
        return [`¿Cuál es la distancia entre los puntos (${z(x1)}, ${z(y1)}) y (${z(x1 + dx)}, ${z(y1 + dy)})?`, [dd, u + v, v - u, dd * dd].map(String),
          `d = √(${u}² + ${v}²) = √${u * u + v * v} = ${dd}.`, 'd = √((x₂ − x₁)² + (y₂ − y₁)²).'];
      } },
      { d: 2, src: CLA, tipo: 'Ecuación de la recta', gen: R => {
        const m = nz(R, -4, 4), x1 = R.int(-4, 4), y1 = R.int(-6, 6), x2 = x1 + R.int(1, 3), y2 = y1 + m * (x2 - x1), b = y1 - m * x1;
        if (b === 0) return null;
        const eq = (mm, bb) => 'y = ' + poly([[mm, 'x'], [bb, '']]);
        return [`¿Cuál es la ecuación de la recta que pasa por (${z(x1)}, ${z(y1)}) y (${z(x2)}, ${z(y2)})?`, [eq(m, b), eq(-m, y1 + m * x1), eq(m, -b), eq(m, y1)],
          `Pendiente: (${z(y2)} − ${p(y1)})/(${z(x2)} − ${p(x1)}) = ${z(m)}. Con y − ${p(y1)} = ${z(m)}(x − ${p(x1)}) queda ${eq(m, b)}.`, 'Primero la pendiente; luego usa la forma punto-pendiente.'];
      } },
      { d: 3, src: CLA, tipo: 'Centro y radio de una circunferencia', gen: R => {
        const h = R.int(-6, 6), k = R.int(-6, 6), r = R.int(2, 7);
        if (!h || !k) return null;
        const c = h * h + k * k - r * r, f = (a, b, rr) => `Centro (${z(a)}, ${z(b)}) y radio ${rr}`;
        return [`¿Cuál es el centro y el radio de ${poly([[1, 'x²'], [1, 'y²'], [-2 * h, 'x'], [-2 * k, 'y'], [c, '']])} = 0?`, [f(h, k, r), f(-h, -k, r), f(h, k, r * r), f(2 * h, 2 * k, r)],
          `Completando cuadrados: (${poly([[1, 'x'], [-h, '']])})² + (${poly([[1, 'y'], [-k, '']])})² = ${r * r}. Centro (${z(h)}, ${z(k)}) y radio √${r * r} = ${r}.`, 'Completa el cuadrado en x y en y; el centro lleva los signos contrarios a los del paréntesis.'];
      } }
    ],
    m10: [
      { d: 2, src: CLA, tipo: 'Repartir en una razón', gen: R => {
        const a = R.int(1, 7), b = R.int(2, 9), k = R.int(3, 25);
        if (a === b || gcd(a, b) !== 1) return null;
        const tot = (a + b) * k, big = Math.max(a, b) * k, small = Math.min(a, b) * k;
        return [`Se reparten $${tot} entre dos hermanos en la razón ${a}:${b}. ¿Cuánto recibe el que recibe más?`, [big, small, Math.round(tot / 2), big + k].map(x => '$' + x),
          `Hay ${a} + ${b} = ${a + b} partes iguales de $${tot}/${a + b} = $${k}. El que recibe más se lleva ${Math.max(a, b)} partes: $${big}.`, 'Suma las partes de la razón y divide el total.'];
      } },
      { d: 2, src: CLA, tipo: 'Aumento y descuento sucesivos', gen: R => {
        const P = R.int(4, 40) * 10, up = R.pick([10, 20, 25, 30, 40, 50]), down = R.pick([10, 20, 25, 30, 40, 50]);
        const fin = P * (100 + up) * (100 - down) / 10000, m = x => '$' + R.num(x, 2);
        return [`Un producto cuesta $${P}. Primero sube ${up}% y luego baja ${down}%. ¿Cuál es el precio final?`, [m(fin), m(P * (100 + up - down) / 100), m(P), m(P * (100 + up) / 100 - down)],
          `${P}·${R.num(1 + up / 100, 2)} = ${R.num(P * (100 + up) / 100, 2)}; luego ·${R.num(1 - down / 100, 2)} = ${R.num(fin, 2)}.`, 'El segundo porcentaje se aplica sobre el precio ya cambiado.'];
      } },
      { d: 3, src: OFI, tipo: 'Proporcionalidad inversa', gen: R => {
        const w1 = R.int(3, 12), d1 = R.int(4, 30), work = w1 * d1;
        const cands = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15].filter(w => w !== w1 && work % w === 0);
        if (!cands.length) return null;
        const w2 = R.pick(cands);
        const d2 = work / w2;
        return [`${w1} obreros terminan una obra en ${d1} días. Trabajando al mismo ritmo, ¿en cuántos días la terminan ${w2} obreros?`, [z(d2), dec(R, w2 * d1 / w1), z(d1), z(d1 * w2)].map(x => x + ' días'),
          `A más obreros, menos días (proporción inversa): ${w1}·${d1} = ${w2}·d → d = ${work}/${w2} = ${d2} días.`, 'Multiplica obreros por días: ese producto se mantiene.'];
      } }
    ]
  };
  Object.keys(add).forEach(id => T(id).preguntas.push(...add[id]));

  // Qué tema de base conviene repasar si el diagnóstico te ubica abajo en cada tema.
  const bases = { m1: ['mb1'], m2: ['mb1'], m3: ['mb1', 'mb2'], m4: ['mb2'], m5: ['mb2'], m6: ['mb2'], m7: ['mb1'], m8: ['mb2'], m9: ['mb2'], m10: ['mb1'], m11: ['mb2'], m12: ['mb2'], m13: ['mb2'] };
  // Orden del temario: los temas nuevos van después de los que necesitan.
  const at = id => s.topics.findIndex(t => t.id === id);
  s.topics.unshift(mb1, mb2);
  s.topics.splice(at('m5') + 1, 0, m13);
  s.topics.splice(at('m7') + 1, 0, m11);
  s.topics.splice(at('m8') + 1, 0, m12);
  s.topics.forEach(t => { if (bases[t.id]) t.bases = bases[t.id]; });
})();
