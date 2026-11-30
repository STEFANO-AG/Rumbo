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

// ---------------------------------------------------------------------------
// ENTREGA 3 · Curso de Matemática completo y por etapas (30-11-2026)
// - 3 temas de base nuevos (nivel muy básico): naturales y divisibilidad; decimales,
//   porcentajes y regla de tres; perímetros, áreas y unidades.
// - 6 temas nuevos del temario preuniversitario: polinomios y fracciones algebraicas;
//   exponenciales y logaritmos; sucesiones; conteo y probabilidad; estadística;
//   áreas y volúmenes.
// - Más ejercicios con datos que cambian, para que cada tema tenga de los tres niveles
//   de dificultad: así cada diagnóstico, práctica o prueba trae ejercicios nuevos.
// - "etapas": el orden del curso y del diagnóstico por etapas (ver app.js).
// Las preguntas nuevas se agregan al FINAL de cada tema para no mover las que ya existían.
// ---------------------------------------------------------------------------
(function () {
  const NEW = 'Creado para Rumbo', CLA = 'Tipo frecuente en exámenes de ingreso', PAA = 'Tipo frecuente · PAA y exámenes de ubicación';
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const z = x => (x < 0 ? '−' + (-x) : String(x));
  const p = x => (x < 0 ? '(' + z(x) + ')' : z(x));
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; return d === 1 ? z(n) : (n < 0 ? '−' : '') + Math.abs(n) + '/' + d; };
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const sub = n => String(n).split('').map(c => SUB[c]).join('');
  const sg = x => (x < 0 ? '−' : '+');
  const poly = terms => {
    let out = '';
    terms.forEach(([c, v]) => {
      if (!c) return;
      const a = Math.abs(c), body = v ? (a === 1 ? v : a + v) : String(a);
      out += out ? ' ' + sg(c) + ' ' + body : (c < 0 ? '−' : '') + body;
    });
    return out || '0';
  };
  const xm = r => (r < 0 ? 'x + ' + (-r) : 'x − ' + r);           // (x − r) bien escrito
  const nz = (R, a, b) => { let v = 0; while (!v) v = R.int(a, b); return v; };
  const rad = n => { let o = 1, i = n; for (let k = 2; k * k <= i; k++) while (i % (k * k) === 0) { i /= k * k; o *= k; } return i === 1 ? String(o) : (o === 1 ? '' : o) + '√' + i; };
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const C = (n, r) => fact(n) / (fact(r) * fact(n - r));
  const num = (x, d) => { const s = (Math.round(x * 100) / 100).toFixed(d == null ? 2 : d).replace('.', ','); return d == null ? s.replace(/,?0+$/, '') : s; };
  const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  const s = window.RUMBO_SUBJECTS.find(x => x.id === 'mat');
  const T = id => s.topics.find(t => t.id === id);

  // ===================== Bases nuevas (nivel muy básico) =====================
  const mb0 = {
    id: 'mb0', base: true, title: 'Bases: números naturales, múltiplos y divisores', tags: ['EPN', 'USFQ'], prereq: [], minutes: 30,
    objetivo: ['Operar con números naturales respetando el orden de las operaciones', 'Reconocer números primos y usar los criterios de divisibilidad', 'Calcular el MCD y el MCM y saber cuándo usar cada uno'],
    teoria: `<p>Este es el punto de partida de toda la matemática del examen. Si aquí todo está claro, lo demás se construye encima.</p>
<ul><li><b>Múltiplos de un número:</b> lo que obtienes al multiplicarlo por 1, 2, 3… Los múltiplos de 6 son 6, 12, 18, 24…</li>
<li><b>Divisores:</b> los números que lo dividen exactamente (residuo 0). Los divisores de 12 son 1, 2, 3, 4, 6 y 12.</li>
<li><b>Número primo:</b> solo tiene dos divisores, el 1 y él mismo: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29…</li>
<li><b>Criterios de divisibilidad:</b> entre 2 si termina en cifra par; entre 3 si la suma de sus cifras es múltiplo de 3; entre 5 si termina en 0 o 5; entre 9 si la suma de sus cifras es múltiplo de 9; entre 10 si termina en 0.</li>
<li><b>Descomponer en factores primos:</b> divide entre el primo más pequeño posible hasta llegar a 1. 60 = 2·2·3·5 = 2²·3·5.</li>
<li><b>MCD (máximo común divisor):</b> el mayor número que divide a todos. Se usa para <i>repartir o cortar en partes iguales lo más grandes posible</i>.</li>
<li><b>MCM (mínimo común múltiplo):</b> el menor número que es múltiplo de todos. Se usa cuando algo <i>vuelve a coincidir</i> (buses, alarmas, luces).</li></ul>
<p>Truco: con los factores primos, el MCD usa los factores comunes con su menor exponente y el MCM usa todos los factores con su mayor exponente.</p>`,
    ejemplo: `<p>Calcula el MCD y el MCM de 24 y 36.</p><ol><li>24 = 2³·3 y 36 = 2²·3²</li><li>MCD: comunes con el menor exponente: 2²·3 = <b>12</b></li><li>MCM: todos con el mayor exponente: 2³·3² = <b>72</b></li><li>Comprobación: 12·72 = 864 = 24·36 ✓</li></ol>`,
    errores: ['Confundir MCD con MCM: si la pregunta habla de "volver a coincidir", es MCM.', 'Creer que 1 es primo (no lo es: tiene un solo divisor).', 'Olvidar el orden de las operaciones: 5 + 3·2 es 11, no 16.'],
    preguntas: [
      [1, '¿Cuál de estos números es primo?', ['29', '27', '33', '39'], '29 solo se divide entre 1 y 29. En cambio 27 = 3·9, 33 = 3·11 y 39 = 3·13.', 'Prueba dividir entre 2, 3, 5 y 7.'],
      [1, '¿Cuál de estos números es divisible entre 3?', ['471', '472', '473', '475'], '4 + 7 + 1 = 12, que es múltiplo de 3. En los demás, la suma de cifras es 13, 14 y 16.', 'Suma las cifras de cada número.'],
      [2, 'Descompón 360 en factores primos', ['2³·3²·5', '2²·3²·5', '2³·3·5', '2⁴·3²'], '360 = 2·180 = 2·2·90 = 2·2·2·45 = 2³·3²·5.', 'Divide entre 2 mientras se pueda, luego entre 3, luego entre 5.'],
      [2, 'Tres buses salen juntos de la terminal. Uno sale cada 12 minutos, otro cada 18 y otro cada 30. ¿Dentro de cuántos minutos vuelven a salir juntos?', ['180', '60', '90', '360'], '12 = 2²·3, 18 = 2·3², 30 = 2·3·5. MCM = 2²·3²·5 = 180.', '"Volver a coincidir" se resuelve con el MCM.'],
      [3, 'Se quieren cortar dos varillas de 84 cm y 120 cm en pedazos iguales, lo más largos posible y sin que sobre nada. ¿Cuántos pedazos salen en total?', ['17', '12', '24', '7'], 'MCD(84, 120) = 12 cm. 84 ÷ 12 = 7 y 120 ÷ 12 = 10: en total 17 pedazos.', 'Pedazos iguales lo más grandes posible: MCD. Pero la pregunta pide cuántos pedazos.'],
      { d: 1, src: NEW, tipo: 'Orden de las operaciones con naturales', gen: R => {
        const a = R.int(2, 20), b = R.int(2, 9), c = R.int(2, 9), d = R.int(1, 9);
        return [`Calcula: ${a} + ${b}·${c} − ${d}`, [a + b * c - d, (a + b) * c - d, a + b * (c - d), a + b + c - d].map(z),
          `Primero la multiplicación: ${b}·${c} = ${b * c}. Luego de izquierda a derecha: ${a} + ${b * c} − ${d} = ${a + b * c - d}.`, 'Multiplicaciones antes que sumas y restas.'];
      } },
      { d: 1, src: NEW, tipo: 'Máximo común divisor', gen: R => {
        const g = R.int(2, 12), m = R.int(2, 9), n = R.int(2, 9);
        if (m === n || gcd(m, n) !== 1) return null;
        return [`¿Cuál es el máximo común divisor (MCD) de ${g * m} y ${g * n}?`, [g, g * m * n, g * Math.min(m, n), 1].map(String),
          `${g * m} = ${g}·${m} y ${g * n} = ${g}·${n}. Como ${m} y ${n} no tienen divisores comunes, el MCD es ${g}.`, 'Busca el número más grande que divide exactamente a los dos.'];
      } },
      { d: 2, src: CLA, tipo: 'MCM en un problema', gen: R => {
        const a = R.pick([4, 6, 8, 9, 10, 12, 15, 16, 18, 20]), b = R.pick([6, 8, 9, 10, 12, 14, 15, 20, 24, 25]);
        if (a >= b || gcd(a, b) === 1) return null;
        const m = lcm(a, b);
        return [`Una luz se enciende cada ${a} segundos y otra cada ${b} segundos. Si ahora se encienden juntas, ¿dentro de cuántos segundos vuelven a encenderse juntas?`, [m, a * b, gcd(a, b), a + b].map(String),
          `Hay que buscar el MCM de ${a} y ${b}: ${m} segundos.`, '"Volver a coincidir" es MCM, no MCD.'];
      } },
      { d: 2, src: NEW, tipo: 'Criterios de divisibilidad', gen: R => {
        const c = 9 * R.int(12, 111);
        return [`¿Cuál de estos números es divisible entre 9?`, [c, c + 3, c + 6, c - 1].map(String),
          `La suma de las cifras de ${c} es múltiplo de 9. Los demás no cumplen.`, 'Un número es divisible entre 9 si la suma de sus cifras es múltiplo de 9.'];
      } },
      { d: 3, src: CLA, tipo: 'MCD en un reparto', gen: R => {
        const g = R.int(4, 15), m = R.int(2, 9), n = R.int(2, 9);
        if (m === n || gcd(m, n) !== 1) return null;
        return [`Hay ${g * m} manzanas y ${g * n} naranjas. Se ponen en cajas, todas con la misma cantidad de frutas, sin mezclar y sin que sobre nada, usando la menor cantidad de cajas posible. ¿Cuántas cajas se necesitan?`, [m + n, g, m * n, g * m * n].map(String),
          `Cada caja lleva MCD(${g * m}, ${g * n}) = ${g} frutas. Manzanas: ${g * m} ÷ ${g} = ${m} cajas; naranjas: ${g * n} ÷ ${g} = ${n} cajas. Total ${m + n}.`, 'Menos cajas = cajas lo más llenas posible: MCD.'];
      } }
    ]
  };

  const mb3 = {
    id: 'mb3', base: true, title: 'Bases: decimales, porcentajes y regla de tres', tags: ['EPN', 'USFQ'], prereq: ['mb1'], minutes: 35,
    objetivo: ['Sumar, restar, multiplicar y dividir decimales', 'Pasar entre fracción, decimal y porcentaje', 'Resolver problemas con regla de tres directa e inversa'],
    teoria: `<ul><li><b>Sumar y restar decimales:</b> alinea las comas. 2,5 + 0,75 = 2,50 + 0,75 = 3,25.</li>
<li><b>Multiplicar decimales:</b> multiplica sin comas y al final pon tantas cifras decimales como sumen los factores: 0,3·0,2 → 3·2 = 6 → dos decimales → 0,06.</li>
<li><b>Fracción → decimal:</b> divide el numerador entre el denominador: 3/4 = 0,75.</li>
<li><b>Decimal → porcentaje:</b> multiplica por 100: 0,75 = 75%. Porcentaje → decimal: divide entre 100: 8% = 0,08.</li>
<li><b>Porcentaje de una cantidad:</b> 15% de 80 = 0,15·80 = 12.</li>
<li><b>Regla de tres directa:</b> si una cantidad sube, la otra sube en la misma proporción (más kilos, más dinero). Se multiplica en cruz.</li>
<li><b>Regla de tres inversa:</b> si una sube, la otra baja (más obreros, menos días). El producto se mantiene: 6 obreros · 10 días = 4 obreros · d días.</li></ul>`,
    ejemplo: `<p>Si 3 kg de arroz cuestan $4,50, ¿cuánto cuestan 7 kg?</p><ol><li>Es directa: más kilos, más dinero.</li><li>Precio de 1 kg: 4,50 ÷ 3 = $1,50</li><li>7 kg: 7·1,50 = <b>$10,50</b></li></ol>`,
    errores: ['Multiplicar decimales y poner mal la coma: 0,3·0,2 no es 0,6.', 'Usar regla de tres directa cuando es inversa (obreros y días, velocidad y tiempo).', 'Pensar que 8% es 0,8 (es 0,08).'],
    preguntas: [
      [1, 'Calcula: 2,5 + 0,75', ['3,25', '2,80', '3,75', '0,325'], 'Alineando comas: 2,50 + 0,75 = 3,25.', 'Completa con ceros para tener las mismas cifras decimales.'],
      [1, 'Expresa 3/4 como porcentaje', ['75%', '34%', '0,75%', '43%'], '3 ÷ 4 = 0,75 y 0,75·100 = 75%.', 'Divide 3 entre 4 y multiplica por 100.'],
      [2, 'Calcula: 0,3 × 0,2', ['0,06', '0,6', '6', '0,5'], '3·2 = 6 y hay dos cifras decimales en total: 0,06.', 'Cuenta las cifras decimales de los dos factores.'],
      [2, 'Si 4 cuadernos cuestan $6, ¿cuánto cuestan 10 cuadernos?', ['$15', '$24', '$12', '$60'], 'Cada cuaderno cuesta 6 ÷ 4 = $1,50. 10·1,50 = $15.', 'Regla de tres directa: más cuadernos, más dinero.'],
      [2, '6 obreros hacen una obra en 10 días. ¿En cuántos días la harían 4 obreros trabajando al mismo ritmo?', ['15', '6,7', '8', '20'], 'Es inversa: menos obreros, más días. 6·10 = 4·d, así que d = 15.', '¿Con menos obreros se tarda más o menos?'],
      { d: 1, src: NEW, tipo: 'Porcentaje de una cantidad', gen: R => {
        const pc = R.pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), N = R.int(2, 30) * 20, ans = pc * N / 100;
        return [`¿Cuánto es el ${pc}% de ${N}?`, [ans, N - ans, ans * 10, ans + pc].map(x => num(x)),
          `${pc}% = ${num(pc / 100)}. ${num(pc / 100)}·${N} = ${num(ans)}.`, 'Pasa el porcentaje a decimal dividiendo entre 100.'];
      } },
      { d: 1, src: NEW, tipo: 'Decimal a fracción', gen: R => {
        const L = [['0,5', '1/2'], ['0,25', '1/4'], ['0,75', '3/4'], ['0,2', '1/5'], ['0,4', '2/5'], ['0,6', '3/5'], ['0,8', '4/5'], ['0,125', '1/8'], ['0,05', '1/20']];
        const i = R.int(0, L.length - 1), others = L.filter((_, k) => k !== i).map(x => x[1]);
        const o = [L[i][1]]; while (o.length < 4) { const c = R.pick(others); if (!o.includes(c)) o.push(c); }
        return [`¿Qué fracción es igual a ${L[i][0]}?`, o, `${L[i][0]} = ${L[i][1]}. Compruébalo dividiendo: ${L[i][1].replace('/', ' ÷ ')} = ${L[i][0]}.`, 'Divide el numerador entre el denominador de cada opción.'];
      } },
      { d: 2, src: CLA, tipo: 'Regla de tres directa', gen: R => {
        const a = R.int(2, 6), u = R.int(2, 15), n = R.int(7, 15), b = a * u;
        if (n === a) return null;
        return [`Si ${a} kg de queso cuestan $${b}, ¿cuánto cuestan ${n} kg?`, [n * u, b + n, n * b, n * u + u].map(x => '$' + x),
          `1 kg cuesta ${b} ÷ ${a} = $${u}. ${n} kg cuestan ${n}·${u} = $${n * u}.`, 'Calcula primero cuánto cuesta 1 kg.'];
      } },
      { d: 2, src: CLA, tipo: 'Regla de tres inversa', gen: R => {
        const w = R.int(2, 9), w2 = R.int(2, 12), d0 = (w2 / gcd(w, w2)) * R.int(1, 4), tot = w * d0;
        if (w2 === w || d0 < 3) return null;
        return [`${w} pintores pintan una casa en ${d0} días. ¿En cuántos días la pintarían ${w2} pintores trabajando al mismo ritmo?`, [tot / w2, num(d0 * w2 / w, 1), d0 + w - w2, d0].map(x => String(x)),
          `Es inversa: el trabajo total es ${w}·${d0} = ${tot} "días-pintor". Con ${w2} pintores: ${tot} ÷ ${w2} = ${tot / w2} días.`, 'Más pintores, menos días: multiplica, no hagas regla de tres directa.'];
      } },
      { d: 3, src: CLA, tipo: 'Precio con IVA y descuento', gen: R => {
        const P = R.int(2, 40) * 10, dsc = R.pick([10, 20, 25, 30, 50]), fin = P * (100 - dsc) / 100 * 1.15;
        return [`Un producto cuesta $${P} sin IVA. Tiene ${dsc}% de descuento y luego se cobra 15% de IVA sobre el precio con descuento. ¿Cuánto se paga?`, [fin, P * (100 - dsc + 15) / 100, P * (100 - dsc) / 100, P * 1.15].map(x => '$' + num(x, 2)),
          `Con descuento: ${P}·${num(1 - dsc / 100)} = ${num(P * (100 - dsc) / 100, 2)}. Con IVA: ${num(P * (100 - dsc) / 100, 2)}·1,15 = ${num(fin, 2)}.`, 'Los porcentajes se aplican uno después del otro, no se suman.'];
      } }
    ]
  };

  const mb4 = {
    id: 'mb4', base: true, title: 'Bases: perímetros, áreas y unidades de medida', tags: ['EPN', 'USFQ'], prereq: ['mb0'], minutes: 35,
    objetivo: ['Distinguir perímetro de área', 'Calcular perímetros y áreas de figuras básicas', 'Convertir unidades de longitud, área y volumen'],
    teoria: `<ul><li><b>Perímetro:</b> la medida del borde (se suma). Se mide en cm, m…</li>
<li><b>Área:</b> lo que ocupa la superficie. Se mide en cm², m²…</li>
<li><b>Rectángulo:</b> P = 2·(largo + ancho), A = largo·ancho. <b>Cuadrado:</b> P = 4·lado, A = lado².</li>
<li><b>Triángulo:</b> A = base·altura/2 (la altura es perpendicular a la base).</li>
<li><b>Círculo:</b> longitud de la circunferencia = 2πr, área = πr². π ≈ 3,14.</li>
<li><b>Longitud:</b> 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.</li>
<li><b>Área:</b> 1 m² = 100·100 = 10 000 cm² (la conversión también va al cuadrado).</li>
<li><b>Volumen de una caja:</b> V = largo·ancho·alto. 1 m³ = 1000 litros y 1 litro = 1000 cm³.</li></ul>`,
    ejemplo: `<p>Un terreno rectangular mide 20 m por 15 m. ¿Cuánto cuesta cercarlo si el metro de cerca cuesta $8?</p><ol><li>Cercar es el borde: perímetro.</li><li>P = 2·(20 + 15) = 70 m</li><li>Costo: 70·8 = <b>$560</b></li></ol>`,
    errores: ['Confundir perímetro (borde) con área (superficie).', 'Convertir 1 m² como si fuera 100 cm² (son 10 000).', 'En el triángulo, olvidar dividir entre 2.'],
    preguntas: [
      [1, 'Un rectángulo mide 8 cm de largo y 5 cm de ancho. ¿Cuál es su perímetro?', ['26 cm', '40 cm', '13 cm', '40 cm²'], 'P = 2·(8 + 5) = 26 cm.', 'El perímetro suma los cuatro lados.'],
      [1, '¿Cuántos centímetros hay en 3,5 m?', ['350 cm', '35 cm', '3500 cm', '0,35 cm'], '1 m = 100 cm, así que 3,5·100 = 350 cm.', 'Para pasar de m a cm multiplicas por 100.'],
      [2, 'Un triángulo tiene base 10 cm y altura 6 cm. ¿Cuál es su área?', ['30 cm²', '60 cm²', '16 cm²', '32 cm²'], 'A = 10·6/2 = 30 cm².', 'Base por altura, dividido entre 2.'],
      [2, '¿Cuántos cm² hay en 1 m²?', ['10 000', '100', '1000', '10'], '1 m = 100 cm, así que 1 m² = 100 cm · 100 cm = 10 000 cm².', 'El área usa la unidad al cuadrado.'],
      [3, 'Una piscina mide 10 m de largo, 5 m de ancho y 2 m de profundidad. ¿Cuántos litros caben?', ['100 000 L', '100 L', '10 000 L', '1 000 000 L'], 'V = 10·5·2 = 100 m³. Como 1 m³ = 1000 L, caben 100 000 L.', '1 m³ = 1000 litros.'],
      { d: 1, src: NEW, tipo: 'Perímetro y área de un rectángulo', gen: R => {
        const l = R.int(4, 20), w = R.int(2, 12), area = R.int(0, 1) === 1;
        if (l === w) return null;
        const A = l * w, P = 2 * (l + w);
        return [`Un rectángulo mide ${l} m de largo y ${w} m de ancho. ¿Cuál es su ${area ? 'área' : 'perímetro'}?`,
          (area ? [A + ' m²', P + ' m²', (l + w) + ' m²', 2 * A + ' m²'] : [P + ' m', A + ' m', (l + w) + ' m', 4 * l + ' m']),
          area ? `Área = largo·ancho = ${l}·${w} = ${A} m².` : `Perímetro = 2·(${l} + ${w}) = ${P} m.`, area ? 'El área es largo por ancho.' : 'El perímetro suma los cuatro lados.'];
      } },
      { d: 1, src: NEW, tipo: 'Conversión de unidades', gen: R => {
        const v = R.int(12, 95) / 10;
        return [`¿Cuántos centímetros son ${num(v)} m?`, [v * 100, v * 10, v * 1000, v / 10].map(x => num(x, x < 1 ? 2 : null) + ' cm'),
          `1 m = 100 cm: ${num(v)}·100 = ${num(v * 100)} cm.`, 'De metros a centímetros se multiplica por 100.'];
      } },
      { d: 2, src: CLA, tipo: 'Área de un triángulo', gen: R => {
        const b = R.int(2, 12) * 2, h = R.int(3, 15);
        return [`Un triángulo tiene base ${b} cm y altura ${h} cm. ¿Cuál es su área?`, [b * h / 2, b * h, b + h, 2 * (b + h)].map(x => x + ' cm²'),
          `A = ${b}·${h}/2 = ${b * h / 2} cm².`, 'Base por altura, entre 2.'];
      } },
      { d: 2, src: CLA, tipo: 'Círculo', gen: R => {
        const r = R.int(2, 10), area = R.int(0, 1) === 1;
        const pi = k => (k === 1 ? 'π' : k + 'π');
        return [`Un círculo tiene radio ${r} cm. ¿Cuál es ${area ? 'su área' : 'la longitud de su circunferencia'}?`,
          area ? [pi(r * r) + ' cm²', pi(2 * r) + ' cm²', pi(2 * r * r) + ' cm²', pi(r) + ' cm²'] : [pi(2 * r) + ' cm', pi(r * r) + ' cm', pi(r) + ' cm', pi(4 * r) + ' cm'],
          area ? `A = πr² = π·${r}² = ${pi(r * r)} cm².` : `L = 2πr = 2·π·${r} = ${pi(2 * r)} cm.`, area ? 'Área del círculo: πr².' : 'Longitud de la circunferencia: 2πr.'];
      } },
      { d: 3, src: CLA, tipo: 'Volumen en litros', gen: R => {
        const l = R.int(2, 8) * 10, a = R.int(2, 6) * 10, h = R.int(2, 6) * 10, V = l * a * h, L = V / 1000;
        return [`Una pecera mide ${l} cm de largo, ${a} cm de ancho y ${h} cm de alto. ¿Cuántos litros de agua caben?`, [L, L * 10, L / 10, L * 1000].map(x => num(x) + ' L'),
          `V = ${l}·${a}·${h} = ${miles(V)} cm³. Como 1 L = 1000 cm³, caben ${miles(V)} ÷ 1000 = ${num(L)} L.`, '1 litro = 1000 cm³.'];
      } }
    ]
  };

  // ===================== Temas nuevos del curso =====================
  const m14 = {
    id: 'm14', title: 'Polinomios: división, Ruffini y fracciones algebraicas', tags: ['EPN', 'USFQ'], prereq: ['m3'], minutes: 55,
    objetivo: ['Evaluar polinomios y usar el teorema del resto', 'Dividir entre (x − a) con la regla de Ruffini', 'Simplificar, sumar y racionalizar fracciones algebraicas'],
    teoria: `<p><b>Valor numérico:</b> P(a) es lo que vale el polinomio cuando x = a.</p>
<p><b>Regla de Ruffini</b> (para dividir entre x − a): escribe los coeficientes en orden (pon 0 si falta una potencia), baja el primero, multiplícalo por a, súmalo al siguiente y repite. El último número es el residuo.</p>
<p><b>Teorema del resto:</b> el residuo de dividir P(x) entre (x − a) es P(a). <b>Teorema del factor:</b> si P(a) = 0, entonces (x − a) es un factor de P(x).</p>
<p><b>Fracciones algebraicas:</b> se simplifican factorizando y cancelando <i>factores</i> (nunca términos que se suman). Para sumarlas se busca el denominador común, igual que con números: 1/(x − 1) + 1/(x + 1) = (x + 1 + x − 1)/(x² − 1) = 2x/(x² − 1).</p>
<p><b>Racionalizar</b> es quitar la raíz del denominador: 6/√3 = 6√3/3 = 2√3. Con una resta de raíces se multiplica por el conjugado: 1/(√5 − √3) = (√5 + √3)/2.</p>`,
    ejemplo: `<p>Divide x³ − 2x² − 5x + 6 entre x − 3 con Ruffini.</p><ol><li>Coeficientes: 1, −2, −5, 6. El número de afuera es 3.</li><li>Baja el 1. 1·3 = 3; −2 + 3 = 1.</li><li>1·3 = 3; −5 + 3 = −2.</li><li>−2·3 = −6; 6 − 6 = 0 (residuo).</li><li>Cociente: <b>x² + x − 2</b>, residuo 0. Entonces x³ − 2x² − 5x + 6 = (x − 3)(x² + x − 2).</li></ol>`,
    errores: ['Olvidar poner 0 cuando falta una potencia de x en Ruffini.', 'Usar a = −3 cuando el divisor es x − 3 (es a = 3).', 'Cancelar términos que se suman: (x + 3)/3 no es x.'],
    preguntas: [
      [1, 'Si P(x) = 2x² − 3x + 1, ¿cuánto vale P(2)?', ['3', '1', '7', '−1'], 'P(2) = 2·4 − 3·2 + 1 = 8 − 6 + 1 = 3.', 'Reemplaza x por 2.'],
      [2, '¿Cuál es el residuo de dividir x³ − 4x + 5 entre x − 2?', ['5', '−5', '13', '0'], 'Teorema del resto: P(2) = 8 − 8 + 5 = 5.', 'No hace falta dividir: evalúa P(2).'],
      [2, 'Simplifica: (x² − 5x + 6)/(x² − 9)', ['(x − 2)/(x + 3)', '(x − 2)/(x − 3)', '(x + 2)/(x + 3)', '(−5x + 6)/(−9)'], 'x² − 5x + 6 = (x − 2)(x − 3) y x² − 9 = (x − 3)(x + 3). Se cancela (x − 3).', 'Factoriza arriba y abajo.'],
      [2, 'Racionaliza: 6/√3', ['2√3', '6√3', '√3/3', '3√2'], '6/√3 · √3/√3 = 6√3/3 = 2√3.', 'Multiplica arriba y abajo por √3.'],
      [3, '¿Para qué valor de k el polinomio x³ + kx² − x − 2 es divisible entre x − 1?', ['2', '−2', '0', '1'], 'Divisible significa residuo 0: P(1) = 1 + k − 1 − 2 = 0, así que k = 2.', 'Teorema del factor: P(1) debe ser 0.'],
      [3, 'Calcula y simplifica: 1/(x − 1) − 1/(x + 1)', ['2/(x² − 1)', '0', '2x/(x² − 1)', '−2/(x² − 1)'], 'Denominador común (x − 1)(x + 1) = x² − 1. Numerador: (x + 1) − (x − 1) = 2.', 'Iguala denominadores y cuida el signo menos.'],
      { d: 1, src: NEW, tipo: 'Valor numérico de un polinomio', gen: R => {
        const a = nz(R, -3, 3), b = nz(R, -6, 6), c = R.int(-9, 9), x = nz(R, -3, 3), P = v => a * v * v + b * v + c;
        return [`Si P(x) = ${poly([[a, 'x²'], [b, 'x'], [c, '']])}, ¿cuánto vale P(${z(x)})?`, [P(x), P(-x), a * x * 2 + b * x + c, -a * x * x + b * x + c].map(z),
          `P(${z(x)}) = ${a === 1 ? '' : a === -1 ? '−' : z(a) + '·'}${p(x)}² ${sg(b)} ${Math.abs(b)}·${p(x)} ${sg(c)} ${Math.abs(c)} = ${z(a * x * x)} ${sg(b * x)} ${Math.abs(b * x)} ${sg(c)} ${Math.abs(c)} = ${z(P(x))}.`, 'Reemplaza x con paréntesis y respeta el orden de las operaciones.'];
      } },
      { d: 2, src: CLA, tipo: 'Teorema del resto', gen: R => {
        const b = R.int(-5, 5), c = R.int(-8, 8), d = R.int(-9, 9), r = nz(R, -3, 3), P = v => v * v * v + b * v * v + c * v + d;
        return [`¿Cuál es el residuo de dividir ${poly([[1, 'x³'], [b, 'x²'], [c, 'x'], [d, '']])} entre ${xm(r)}?`, [P(r), P(-r), d, P(r) + r].map(z),
          `Por el teorema del resto, el residuo es P(${z(r)}) = ${p(r)}³ ${sg(b)} ${Math.abs(b) === 1 ? '' : Math.abs(b) + '·'}${p(r)}² ${sg(c)} ${Math.abs(c) === 1 ? '' : Math.abs(c) + '·'}${p(r)} ${sg(d)} ${Math.abs(d)} = ${z(P(r))}.`, `Evalúa el polinomio en x = ${z(r)} (ojo con el signo).`];
      } },
      { d: 2, src: CLA, tipo: 'Cociente con Ruffini', gen: R => {
        const r = nz(R, -4, 4), pp = nz(R, -5, 5), q = nz(R, -6, 6);
        // (x − r)(x² + px + q) = x³ + (p − r)x² + (q − pr)x − qr
        const N = poly([[1, 'x³'], [pp - r, 'x²'], [q - pp * r, 'x'], [-q * r, '']]);
        return [`Divide ${N} entre ${xm(r)}. ¿Cuál es el cociente?`, [poly([[1, 'x²'], [pp, 'x'], [q, '']]), poly([[1, 'x²'], [-pp, 'x'], [q, '']]), poly([[1, 'x²'], [pp, 'x'], [-q, '']]), poly([[1, 'x²'], [pp - r, 'x'], [q - pp * r, '']])],
          `Con Ruffini usando ${z(r)}: coeficientes 1, ${z(pp - r)}, ${z(q - pp * r)}, ${z(-q * r)}. Bajas 1; 1·${p(r)} + ${p(pp - r)} = ${z(pp)}; ${p(pp)}·${p(r)} + ${p(q - pp * r)} = ${z(q)}; ${p(q)}·${p(r)} + ${p(-q * r)} = 0. Cociente ${poly([[1, 'x²'], [pp, 'x'], [q, '']])}, residuo 0.`, `En Ruffini se usa el número que hace cero al divisor: x = ${z(r)}.`];
      } },
      { d: 3, src: CLA, tipo: 'Simplificar fracción algebraica', gen: R => {
        const a = R.int(1, 7), b = nz(R, -7, 7);
        if (b === a || b === -a) return null;
        const N = poly([[1, 'x²'], [-(a + b), 'x'], [a * b, '']]), D = poly([[1, 'x²'], [-a * a, '']]);
        return [`Simplifica: (${N})/(${D})`, [`(${xm(b)})/(x + ${a})`, `(${xm(-b)})/(x + ${a})`, `(${xm(b)})/(x − ${a})`, `(x − ${a})/(${xm(b)})`],
          `Numerador: (x − ${a})(${xm(b)}). Denominador: (x − ${a})(x + ${a}). Se cancela el factor (x − ${a}).`, 'Factoriza el trinomio de arriba y la diferencia de cuadrados de abajo.'];
      } },
      { d: 3, src: CLA, tipo: 'Racionalizar', gen: R => {
        const n = R.pick([2, 3, 5, 6, 7, 10]), m = R.int(2, 6), k = n * m;
        return [`Racionaliza: ${k}/√${n}`, [`${m}√${n}`, `${k}√${n}`, `√${n}/${m}`, `${k * n}√${n}`],
          `${k}/√${n} · √${n}/√${n} = ${k}√${n}/${n} = ${m}√${n}.`, `Multiplica arriba y abajo por √${n}.`];
      } }
    ]
  };

  const LOG = b => (b === 10 ? 'log ' : 'log' + sub(b) + ' ');
  const m15 = {
    id: 'm15', title: 'Funciones exponenciales y logaritmos', tags: ['USFQ'], prereq: ['m2', 'm13'], minutes: 55,
    objetivo: ['Calcular logaritmos sencillos a partir de su definición', 'Usar las propiedades de los logaritmos', 'Resolver ecuaciones exponenciales y problemas de crecimiento'],
    teoria: `<p><b>Función exponencial:</b> f(x) = a<sup>x</sup> con a &gt; 0. Si a &gt; 1 crece; si 0 &lt; a &lt; 1 decrece. Sirve para modelar poblaciones, intereses y contagios.</p>
<p><b>Logaritmo:</b> log<sub>b</sub> a = c significa b<sup>c</sup> = a. "¿A qué potencia elevo b para obtener a?" Por ejemplo log₂ 8 = 3 porque 2³ = 8. Si no se escribe la base, es 10: log 100 = 2.</p>
<p><b>Propiedades:</b></p><ul><li>log<sub>b</sub>(x·y) = log<sub>b</sub> x + log<sub>b</sub> y</li><li>log<sub>b</sub>(x/y) = log<sub>b</sub> x − log<sub>b</sub> y</li><li>log<sub>b</sub>(x<sup>n</sup>) = n·log<sub>b</sub> x</li><li>log<sub>b</sub> b = 1 y log<sub>b</sub> 1 = 0</li></ul>
<p><b>Ecuaciones exponenciales:</b> escribe los dos lados con la misma base e iguala los exponentes: 2<sup>x + 1</sup> = 16 = 2<sup>4</sup> → x + 1 = 4.</p>
<p><b>Ecuaciones logarítmicas:</b> al final comprueba que lo que está dentro del logaritmo sea positivo; si no, esa solución se descarta.</p>`,
    ejemplo: `<p>Resuelve 3<sup>2x − 1</sup> = 27.</p><ol><li>27 = 3³, así que 3<sup>2x − 1</sup> = 3³.</li><li>Igualas exponentes: 2x − 1 = 3.</li><li>2x = 4 → <b>x = 2</b>.</li><li>Comprueba: 3<sup>3</sup> = 27 ✓</li></ol>`,
    errores: ['Escribir log(x + y) = log x + log y (la propiedad es para el producto, no para la suma).', 'Olvidar comprobar que el argumento del logaritmo sea positivo.', 'Confundir log₂ 8 = 3 con 8/2 = 4.'],
    preguntas: [
      [1, 'Calcula: log₂ 32', ['5', '16', '6', '64'], '2⁵ = 32, así que log₂ 32 = 5.', '¿A qué potencia hay que elevar 2 para obtener 32?'],
      [1, 'Calcula: log 1000', ['3', '100', '10', '30'], 'Sin base escrita, es base 10: 10³ = 1000.', 'log sin base significa base 10.'],
      [2, 'Resuelve: 2^(x + 1) = 16', ['x = 3', 'x = 4', 'x = 7', 'x = 8'], '16 = 2⁴, así que x + 1 = 4 y x = 3.', 'Escribe 16 como potencia de 2.'],
      [2, 'Simplifica: log₃ 18 − log₃ 2', ['2', 'log₃ 16', '9', '3'], 'log₃ 18 − log₃ 2 = log₃(18 ÷ 2) = log₃ 9 = 2.', 'Una resta de logaritmos es el logaritmo de un cociente.'],
      [3, 'Resuelve: log₂ x + log₂(x − 2) = 3', ['x = 4', 'x = −2 o x = 4', 'x = −2', 'x = 5'], 'log₂[x(x − 2)] = 3 → x² − 2x = 8 → (x − 4)(x + 2) = 0. x = −2 no sirve porque log₂(−2) no existe. Solo x = 4.', 'Al final comprueba que lo de adentro de cada logaritmo sea positivo.'],
      [3, 'Una población de bacterias se duplica cada 3 horas. Si al inicio hay 500, ¿cuántas habrá a las 12 horas?', ['8000', '4000', '2000', '6000'], 'En 12 horas hay 12 ÷ 3 = 4 duplicaciones: 500·2⁴ = 8000.', 'Cuenta cuántas veces se duplica.'],
      { d: 1, src: NEW, tipo: 'Logaritmo exacto', gen: R => {
        const b = R.pick([2, 3, 5, 10]), n = R.int(2, b === 2 ? 6 : b === 3 ? 4 : 3), v = Math.pow(b, n);
        return [`Calcula: ${LOG(b)}${miles(v)}`, [n, n + 1, b * n, v / b].map(String),
          `${b}${sup(n)} = ${miles(v)}, así que ${LOG(b)}${miles(v)} = ${n}.`, `¿A qué potencia hay que elevar ${b} para obtener ${miles(v)}?`];
      } },
      { d: 2, src: CLA, tipo: 'Ecuación exponencial', gen: R => {
        const b = R.pick([2, 3, 5]), n = R.int(2, b === 2 ? 5 : 3), c = nz(R, -3, 3), k = R.int(1, 2);
        // b^(kx + c) = b^n  →  x = (n − c)/k
        const ex = `${k === 1 ? '' : k}x ${sg(c)} ${Math.abs(c)}`;
        return [`Resuelve: ${b}^(${ex}) = ${Math.pow(b, n)}`, [fr(n - c, k), fr(n + c, k), fr(Math.pow(b, n) - c, k), fr(n, k)].map(v => 'x = ' + v),
          `${Math.pow(b, n)} = ${b}${sup(n)}. Igualas exponentes: ${ex} = ${n}, así que ${k === 1 ? 'x' : k + 'x'} = ${z(n - c)}${k === 1 ? '' : ' y x = ' + fr(n - c, k)}.`, `Escribe ${Math.pow(b, n)} como potencia de ${b}.`];
      } },
      { d: 2, src: CLA, tipo: 'Propiedades de los logaritmos', gen: R => {
        const b = R.pick([2, 3]), N = R.int(2, 7), k = R.int(1, b === 2 ? 4 : 3), M = N * Math.pow(b, k);
        return [`Calcula: ${LOG(b)}${M} − ${LOG(b)}${N}`, [k, k + 1, M / N, M - N].map(String),
          `${LOG(b)}${M} − ${LOG(b)}${N} = ${LOG(b)}(${M} ÷ ${N}) = ${LOG(b)}${M / N} = ${k}.`, 'Resta de logaritmos de igual base = logaritmo del cociente.'];
      } },
      { d: 2, src: NEW, tipo: 'Ecuación logarítmica', gen: R => {
        const b = R.pick([2, 3, 10]), n = R.int(1, b === 10 ? 2 : 4), a = nz(R, -9, 9), x = Math.pow(b, n) - a;
        return [`Resuelve: ${LOG(b)}(${poly([[1, 'x'], [a, '']])}) = ${n}`, [x, b * n - a, Math.pow(b, n) + a, n - a].map(v => 'x = ' + z(v)),
          `Por definición: ${poly([[1, 'x'], [a, '']])} = ${b}${sup(n)} = ${Math.pow(b, n)}, así que x = ${z(x)}. Comprobación: ${z(x)} ${sg(a)} ${Math.abs(a)} = ${Math.pow(b, n)} es positivo ✓.`, 'Si el logaritmo en base b de algo es n, entonces ese algo es b elevado a la n.'];
      } },
      { d: 3, src: PAA, tipo: 'Crecimiento exponencial', gen: R => {
        const P0 = R.pick([100, 200, 250, 300, 500]), h = R.pick([2, 3, 4, 5]), n = R.int(2, 5), t = h * n;
        return [`Un cultivo tiene ${P0} bacterias y se duplica cada ${h} horas. ¿Cuántas bacterias habrá después de ${t} horas?`, [P0 * Math.pow(2, n), P0 * 2 * n, P0 * n, P0 * Math.pow(2, n + 1)].map(miles),
          `En ${t} horas se duplica ${t} ÷ ${h} = ${n} veces: ${P0}·2${sup(n)} = ${miles(P0 * Math.pow(2, n))}.`, 'Duplicar n veces es multiplicar por 2 elevado a la n, no por 2n.'];
      } }
    ]
  };

  const m16 = {
    id: 'm16', title: 'Sucesiones y progresiones', tags: ['USFQ'], prereq: ['m4'], minutes: 45,
    objetivo: ['Reconocer progresiones aritméticas y geométricas', 'Calcular el término n-ésimo', 'Sumar los primeros n términos de una progresión'],
    teoria: `<p><b>Progresión aritmética:</b> cada término se obtiene sumando la misma diferencia d. 3, 7, 11, 15… tiene d = 4.</p>
<ul><li>Término n-ésimo: aₙ = a₁ + (n − 1)·d</li><li>Suma de los primeros n términos: Sₙ = n·(a₁ + aₙ)/2</li></ul>
<p><b>Progresión geométrica:</b> cada término se obtiene multiplicando por la misma razón r. 2, 6, 18, 54… tiene r = 3.</p>
<ul><li>Término n-ésimo: aₙ = a₁·r<sup>n − 1</sup></li><li>Suma: Sₙ = a₁·(r<sup>n</sup> − 1)/(r − 1)</li></ul>
<p>Para reconocerla: si las <b>restas</b> entre términos seguidos son iguales, es aritmética; si los <b>cocientes</b> son iguales, es geométrica.</p>`,
    ejemplo: `<p>Calcula la suma de los 20 primeros números impares: 1 + 3 + 5 + …</p><ol><li>Es aritmética con a₁ = 1 y d = 2.</li><li>a₂₀ = 1 + 19·2 = 39</li><li>S₂₀ = 20·(1 + 39)/2 = <b>400</b></li></ol>`,
    errores: ['Usar n·d en vez de (n − 1)·d en el término n-ésimo.', 'En la geométrica, elevar a la n en lugar de a la n − 1.', 'Sumar términos uno por uno cuando hay fórmula: es lento y propenso a errores.'],
    preguntas: [
      [1, '¿Cuál es el siguiente término? 3, 7, 11, 15, …', ['19', '18', '20', '21'], 'Cada término suma 4: 15 + 4 = 19.', 'Mira cuánto aumenta de uno a otro.'],
      [1, '¿Cuál es el siguiente término? 2, 6, 18, 54, …', ['162', '108', '72', '58'], 'Cada término se multiplica por 3: 54·3 = 162.', 'Divide cada término entre el anterior.'],
      [2, 'En una progresión aritmética, a₁ = 5 y d = 4. ¿Cuánto vale a₂₀?', ['81', '85', '80', '100'], 'a₂₀ = 5 + 19·4 = 81.', 'aₙ = a₁ + (n − 1)·d.'],
      [2, 'Calcula la suma 1 + 2 + 3 + … + 100', ['5050', '5000', '10 100', '4950'], 'S = 100·(1 + 100)/2 = 5050.', 'Suma de una progresión aritmética: n·(a₁ + aₙ)/2.'],
      [3, 'En una progresión geométrica, a₂ = 6 y a₅ = 162. ¿Cuál es la razón?', ['3', '27', '2', '9'], 'Entre a₂ y a₅ hay 3 saltos: a₅ = a₂·r³ → r³ = 27 → r = 3.', 'Cuenta cuántas veces se multiplica por r entre a₂ y a₅.'],
      { d: 1, src: NEW, tipo: 'Siguiente término de una progresión', gen: R => {
        const a = R.int(-10, 20), d = nz(R, -9, 9);
        return [`¿Cuál es el siguiente término? ${[0, 1, 2, 3].map(k => z(a + k * d)).join(', ')}, …`, [a + 4 * d, a + 4 * d + 1, a + 5 * d, a + 4 * d - 1].map(z),
          `La diferencia es ${z(d)}: ${z(a + 3 * d)} ${sg(d)} ${Math.abs(d)} = ${z(a + 4 * d)}.`, 'Resta dos términos seguidos para hallar la diferencia.'];
      } },
      { d: 2, src: CLA, tipo: 'Término n-ésimo (aritmética)', gen: R => {
        const a1 = R.int(-10, 15), d = nz(R, -6, 8), n = R.int(10, 40);
        return [`En una progresión aritmética, a₁ = ${z(a1)} y la diferencia es ${z(d)}. ¿Cuánto vale a${sub(n)}?`, [a1 + (n - 1) * d, a1 + n * d, n * d, a1 + (n - 2) * d].map(z),
          `a${sub(n)} = ${z(a1)} + (${n} − 1)·${p(d)} = ${z(a1)} ${sg(d)} ${Math.abs((n - 1) * d)} = ${z(a1 + (n - 1) * d)}.`, 'aₙ = a₁ + (n − 1)·d.'];
      } },
      { d: 2, src: CLA, tipo: 'Término n-ésimo (geométrica)', gen: R => {
        const a1 = R.int(1, 5), r = R.int(2, 3), n = R.int(4, 6), v = a1 * Math.pow(r, n - 1);
        return [`En una progresión geométrica, a₁ = ${a1} y la razón es ${r}. ¿Cuánto vale a${sub(n)}?`, [v, a1 * Math.pow(r, n), a1 * r * (n - 1), a1 + r * (n - 1)].map(String),
          `a${sub(n)} = ${a1}·${r}${sup(n - 1)} = ${a1}·${Math.pow(r, n - 1)} = ${v}.`, 'aₙ = a₁·r elevado a (n − 1).'];
      } },
      { d: 3, src: CLA, tipo: 'Suma de una progresión aritmética', gen: R => {
        const a1 = R.int(1, 12), d = R.int(2, 6), n = R.int(10, 30), an = a1 + (n - 1) * d, S = n * (a1 + an) / 2;
        if (!Number.isInteger(S)) return null;
        return [`Calcula la suma de los ${n} primeros términos de ${a1}, ${a1 + d}, ${a1 + 2 * d}, …`, [S, n * (a1 + an), S - an, n * an].map(miles),
          `a${sub(n)} = ${a1} + ${n - 1}·${d} = ${an}. S${sub(n)} = ${n}·(${a1} + ${an})/2 = ${miles(S)}.`, 'Primero halla el último término y luego usa n·(a₁ + aₙ)/2.'];
      } },
      { d: 3, src: PAA, tipo: 'Ahorro que crece cada mes', gen: R => {
        const a = R.int(2, 10) * 5, d = R.int(1, 4) * 5, n = R.int(6, 12), an = a + (n - 1) * d, S = n * (a + an) / 2;
        if (!Number.isInteger(S)) return null;
        return [`Ana ahorra $${a} el primer mes y cada mes ahorra $${d} más que el mes anterior. ¿Cuánto habrá ahorrado en total al terminar el mes ${n}?`, [S, a * n, an, S + an].map(x => '$' + miles(x)),
          `Es una progresión aritmética: el mes ${n} ahorra ${a} + ${n - 1}·${d} = $${an}. Total: ${n}·(${a} + ${an})/2 = $${miles(S)}.`, 'Lo que ahorra cada mes forma una progresión aritmética.'];
      } }
    ]
  };

  const m17 = {
    id: 'm17', title: 'Conteo y probabilidad', tags: ['USFQ'], prereq: ['m10'], minutes: 55,
    objetivo: ['Contar con el principio multiplicativo', 'Distinguir permutaciones (importa el orden) de combinaciones (no importa)', 'Calcular probabilidades simples, del complemento y de eventos seguidos'],
    teoria: `<p><b>Principio multiplicativo:</b> si una decisión tiene m opciones y otra n, juntas tienen m·n.</p>
<p><b>Factorial:</b> n! = n·(n − 1)·…·1. Por ejemplo 5! = 120. Es la cantidad de formas de ordenar n objetos.</p>
<ul><li><b>Permutaciones</b> (importa el orden: cargos, podios, claves): P(n, r) = n!/(n − r)!</li>
<li><b>Combinaciones</b> (no importa el orden: comisiones, grupos): C(n, r) = n!/[r!·(n − r)!]</li></ul>
<p><b>Probabilidad</b> (casos igual de probables): P = casos favorables/casos posibles, siempre entre 0 y 1.</p>
<ul><li><b>Complemento:</b> P(no A) = 1 − P(A). Útil con "al menos uno".</li>
<li><b>Eventos seguidos o independientes:</b> P(A y B) = P(A)·P(B). Si es sin devolver, la segunda probabilidad cambia.</li>
<li><b>Eventos que no pueden pasar juntos:</b> P(A o B) = P(A) + P(B).</li></ul>`,
    ejemplo: `<p>Se lanzan 3 monedas. ¿Cuál es la probabilidad de obtener al menos una cara?</p><ol><li>Casos posibles: 2·2·2 = 8.</li><li>Lo contrario de "al menos una cara" es "ninguna cara" (sello, sello, sello): 1 caso.</li><li>P = 1 − 1/8 = <b>7/8</b></li></ol>`,
    errores: ['Usar permutaciones cuando el orden no importa (y obtener el doble o más).', 'Olvidar que sin devolución cambian los casos posibles.', 'Sumar probabilidades de eventos que deben pasar juntos (se multiplican).'],
    preguntas: [
      [1, 'Se lanza un dado. ¿Cuál es la probabilidad de obtener un número mayor que 4?', ['1/3', '1/2', '2/3', '1/6'], 'Favorables: 5 y 6, son 2 de 6 casos. 2/6 = 1/3.', 'Cuenta los casos favorables.'],
      [1, 'Tienes 3 camisas y 4 pantalones. ¿Cuántas combinaciones de ropa distintas puedes formar?', ['12', '7', '24', '34'], 'Principio multiplicativo: 3·4 = 12.', 'Por cada camisa hay 4 pantalones posibles.'],
      [2, '¿De cuántas formas pueden sentarse 5 personas en una fila de 5 sillas?', ['120', '25', '60', '5'], '5! = 5·4·3·2·1 = 120.', 'La primera silla tiene 5 opciones, la segunda 4…'],
      [2, 'De un grupo de 6 estudiantes se elige una comisión de 2. ¿Cuántas comisiones distintas hay?', ['15', '30', '12', '36'], 'No importa el orden: C(6, 2) = 6·5/2 = 15.', 'Si el orden no importa, divide entre 2!.'],
      [3, 'Se lanzan dos monedas. ¿Cuál es la probabilidad de obtener al menos una cara?', ['3/4', '1/2', '1/4', '2/3'], 'Casos: CC, CS, SC, SS. Solo SS no tiene cara: 1 − 1/4 = 3/4.', 'Usa el complemento: lo contrario de "al menos una".'],
      [3, 'Una urna tiene 3 bolas rojas y 2 azules. Se sacan 2 sin devolverlas. ¿Cuál es la probabilidad de que ambas sean rojas?', ['3/10', '9/25', '3/5', '1/2'], '(3/5)·(2/4) = 6/20 = 3/10.', 'Después de sacar una roja quedan 2 rojas de 4 bolas.'],
      { d: 1, src: NEW, tipo: 'Probabilidad simple', gen: R => {
        const r = R.int(2, 9), a = R.int(2, 9), v = R.int(2, 9), t = r + a + v;
        return [`En una bolsa hay ${r} bolas rojas, ${a} azules y ${v} verdes. Si se saca una al azar, ¿cuál es la probabilidad de que sea roja?`, [fr(r, t), fr(r, a + v), fr(a, t), fr(1, t)],
          `Favorables: ${r}. Posibles: ${r} + ${a} + ${v} = ${t}. P = ${r}/${t}${fr(r, t) !== r + '/' + t ? ' = ' + fr(r, t) : ''}.`, 'Casos favorables entre el total de bolas.'];
      } },
      { d: 1, src: NEW, tipo: 'Principio multiplicativo', gen: R => {
        const e = R.int(2, 5), pl = R.int(2, 6), b = R.int(2, 4);
        return [`Un menú tiene ${e} entradas, ${pl} platos fuertes y ${b} postres. ¿Cuántos almuerzos distintos (entrada, plato y postre) se pueden armar?`, [e * pl * b, e + pl + b, e * pl + b, e * pl * b * 2].map(String),
          `Principio multiplicativo: ${e}·${pl}·${b} = ${e * pl * b}.`, 'Multiplica las opciones de cada parte.'];
      } },
      { d: 2, src: CLA, tipo: 'Combinaciones', gen: R => {
        const n = R.int(5, 10), r = R.int(2, 3), c = C(n, r), pr = fact(n) / fact(n - r);
        return [`De ${n} estudiantes se elige un equipo de ${r} para un concurso (todos con el mismo papel). ¿Cuántos equipos distintos se pueden formar?`, [c, pr, n * r, c + n].map(String),
          `No importa el orden: C(${n}, ${r}) = ${[...Array(r)].map((_, i) => n - i).join('·')}/${r}! = ${pr}/${fact(r)} = ${c}.`, 'Si todos tienen el mismo papel, el orden no importa: combinaciones.'];
      } },
      { d: 2, src: CLA, tipo: 'Permutaciones', gen: R => {
        const n = R.int(5, 12), pr = n * (n - 1) * (n - 2);
        return [`En un club de ${n} personas se elige presidente, secretario y tesorero. ¿De cuántas formas se puede hacer?`, [pr, C(n, 3), n * n * n, 3 * n].map(String),
          `El orden importa (cada cargo es distinto): ${n}·${n - 1}·${n - 2} = ${pr}.`, 'Para presidente hay n opciones, para secretario n − 1…'];
      } },
      { d: 3, src: CLA, tipo: 'Probabilidad sin devolución', gen: R => {
        const r = R.int(2, 6), a = R.int(2, 6), t = r + a;
        return [`Una caja tiene ${r} fichas rojas y ${a} azules. Se sacan 2 fichas sin devolverlas. ¿Cuál es la probabilidad de que las dos sean rojas?`, [fr(r * (r - 1), t * (t - 1)), fr(r * r, t * t), fr(r, t), fr(r - 1, t - 1)],
          `(${r}/${t})·(${r - 1}/${t - 1}) = ${r * (r - 1)}/${t * (t - 1)} = ${fr(r * (r - 1), t * (t - 1))}.`, 'La segunda vez hay una roja menos y una ficha menos en total.'];
      } },
      { d: 3, src: PAA, tipo: 'Suma de dos dados', gen: R => {
        const sm = R.int(3, 11), w = 6 - Math.abs(sm - 7);
        return [`Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea ${sm}?`, [fr(w, 36), fr(1, 11), fr(w, 12), fr(w + 1, 36)],
          `Hay 6·6 = 36 resultados. Suman ${sm}: ${w} de ellos. P = ${w}/36${fr(w, 36) !== w + '/36' ? ' = ' + fr(w, 36) : ''}.`, 'Cuenta los pares (dado 1, dado 2) que dan esa suma.'];
      } }
    ]
  };

  const m18 = {
    id: 'm18', title: 'Estadística y lectura de datos', tags: ['USFQ'], prereq: ['m10'], minutes: 40,
    objetivo: ['Calcular media, mediana, moda y rango', 'Calcular promedios ponderados', 'Interpretar tablas de datos sin sacar conclusiones falsas'],
    teoria: `<ul><li><b>Media (promedio):</b> suma de los datos/cantidad de datos.</li>
<li><b>Mediana:</b> el dato del centro <i>después de ordenar</i>. Si hay una cantidad par de datos, es el promedio de los dos centrales.</li>
<li><b>Moda:</b> el dato que más se repite (puede haber más de una o ninguna).</li>
<li><b>Rango:</b> dato mayor − dato menor. Mide qué tan dispersos están.</li>
<li><b>Promedio ponderado:</b> cada dato pesa distinto: Σ(dato·peso)/Σ pesos. Así se calcula una nota final con porcentajes.</li></ul>
<p>Un dato muy extremo mueve mucho la media pero casi nada la mediana. Y que dos cosas aumenten juntas no prueba que una cause la otra.</p>`,
    ejemplo: `<p>Tus notas son 6, 8 y 7. ¿Cuánto necesitas en la cuarta para tener promedio 7,5?</p><ol><li>Para promedio 7,5 en 4 notas, la suma debe ser 4·7,5 = 30.</li><li>Ya tienes 6 + 8 + 7 = 21.</li><li>Necesitas 30 − 21 = <b>9</b>.</li></ol>`,
    errores: ['Calcular la mediana sin ordenar los datos.', 'Promediar porcentajes o promedios de grupos de distinto tamaño como si pesaran igual.', 'Confundir moda (el más repetido) con mediana (el del centro).'],
    preguntas: [
      [1, 'Calcula la media de: 4, 8, 6, 10, 7', ['7', '6', '8', '35'], '(4 + 8 + 6 + 10 + 7)/5 = 35/5 = 7.', 'Suma todo y divide entre la cantidad de datos.'],
      [1, '¿Cuál es la moda de: 3, 5, 5, 2, 7, 5, 3?', ['5', '3', '4', '7'], 'El 5 aparece tres veces, más que cualquier otro.', 'Busca el que más se repite.'],
      [2, 'Halla la mediana de: 9, 2, 7, 4, 12, 6', ['6,5', '7', '5,5', '6,7'], 'Ordenados: 2, 4, 6, 7, 9, 12. Los centrales son 6 y 7: (6 + 7)/2 = 6,5.', 'Primero ordena los datos.'],
      [2, 'En un curso, 5 estudiantes sacaron 8, 3 sacaron 6 y 2 sacaron 10. ¿Cuál es el promedio del curso?', ['7,8', '8', '24', '7,5'], '(5·8 + 3·6 + 2·10)/10 = 78/10 = 7,8.', 'Multiplica cada nota por cuántos la sacaron.'],
      [3, 'El promedio de 4 exámenes es 7. ¿Cuánto hay que sacar en el quinto para que el promedio suba a 7,5?', ['9,5', '8', '7,5', '10'], 'La suma debe ser 5·7,5 = 37,5. Ya hay 4·7 = 28. Falta 37,5 − 28 = 9,5.', 'Trabaja con las sumas, no con los promedios.'],
      { d: 1, src: NEW, tipo: 'Media', gen: R => {
        const m = R.int(4, 15), xs = [0, 1, 2, 3].map(() => R.int(1, 20)), e = 5 * m - xs.reduce((a, b) => a + b, 0);
        if (e < 1 || e > 25) return null;
        const all = xs.concat(e);
        return [`Calcula la media de: ${all.join(', ')}`, [m, m + 1, 5 * m, m - 1].map(String),
          `Suma: ${5 * m}. Hay 5 datos: ${5 * m}/5 = ${m}.`, 'Suma todo y divide entre 5.'];
      } },
      { d: 1, src: NEW, tipo: 'Rango', gen: R => {
        const xs = [0, 1, 2, 3, 4, 5].map(() => R.int(2, 40)), mx = Math.max(...xs), mn = Math.min(...xs);
        return [`Halla el rango de: ${xs.join(', ')}`, [mx - mn, mx, mx + mn, xs.length].map(String),
          `Mayor ${mx}, menor ${mn}: ${mx} − ${mn} = ${mx - mn}.`, 'Rango = mayor − menor.'];
      } },
      { d: 2, src: CLA, tipo: 'Mediana con cantidad par de datos', gen: R => {
        const xs = [0, 1, 2, 3, 4, 5].map(() => R.int(1, 30)), o = xs.slice().sort((a, b) => a - b), med = (o[2] + o[3]) / 2;
        if (new Set(xs).size < 6) return null;
        return [`Halla la mediana de: ${xs.join(', ')}`, [med, xs[2], (xs[2] + xs[3]) / 2, o[3]].map(x => num(x)),
          `Ordenados: ${o.join(', ')}. Los centrales son ${o[2]} y ${o[3]}: (${o[2]} + ${o[3]})/2 = ${num(med)}.`, 'Ordena primero. Con 6 datos, promedia el 3.º y el 4.º.'];
      } },
      { d: 2, src: CLA, tipo: 'Promedio ponderado', gen: R => {
        const a = R.int(5, 10), b = R.int(4, 10), c = R.int(5, 10), f = (a * 30 + b * 50 + c * 20) / 100;
        return [`La nota final se calcula así: tareas 30%, examen 50% y proyecto 20%. Si sacaste ${a} en tareas, ${b} en el examen y ${c} en el proyecto, ¿cuál es tu nota final?`, [f, (a + b + c) / 3, (a * 30 + b * 20 + c * 50) / 100, (a + b + c) / 3 + 0.5].map(x => num(x, 1)),
          `0,3·${a} + 0,5·${b} + 0,2·${c} = ${num(a * 0.3, 1)} + ${num(b * 0.5, 1)} + ${num(c * 0.2, 1)} = ${num(f, 1)}.`, 'Multiplica cada nota por su porcentaje y suma.'];
      } },
      { d: 3, src: PAA, tipo: 'Nota que falta para un promedio', gen: R => {
        const n = R.int(3, 5), m = R.int(5, 8), t = m + R.pick([0.5, 1]), need = t * (n + 1) - n * m;
        if (need > 10 || need <= 0) return null;
        return [`Tu promedio en ${n} pruebas es ${m}. ¿Cuánto necesitas en la siguiente para que tu promedio suba a ${num(t)}?`, [need, t, 2 * t - m, need - 1].map(x => num(x)),
          `Con ${n + 1} pruebas la suma debe ser ${n + 1}·${num(t)} = ${num(t * (n + 1))}. Ya tienes ${n}·${m} = ${n * m}. Necesitas ${num(t * (n + 1))} − ${n * m} = ${num(need)}.`, 'Trabaja con las sumas de notas, no con los promedios.'];
      } }
    ]
  };

  const pi = k => (k === 1 ? 'π' : miles(k) + 'π');
  const m19 = {
    id: 'm19', title: 'Áreas y volúmenes de cuerpos geométricos', tags: ['USFQ'], prereq: ['m7'], minutes: 45,
    objetivo: ['Calcular volúmenes de prismas, cilindros, pirámides, conos y esferas', 'Calcular áreas de superficies', 'Entender cómo cambian áreas y volúmenes al cambiar la escala'],
    teoria: `<ul><li><b>Prisma y cilindro:</b> V = área de la base·altura. Cilindro: V = πr²h; área lateral 2πrh.</li>
<li><b>Pirámide y cono:</b> V = (1/3)·área de la base·altura. Cono: V = (1/3)πr²h.</li>
<li><b>Esfera:</b> V = (4/3)πr³ y área = 4πr².</li>
<li><b>Cubo de arista a:</b> V = a³ y área total = 6a².</li>
<li><b>Escala:</b> si todas las longitudes se multiplican por k, las áreas se multiplican por k² y los volúmenes por k³.</li></ul>
<p>Unidades: el volumen va en cm³ o m³. 1 litro = 1000 cm³ y 1 m³ = 1000 litros.</p>`,
    ejemplo: `<p>Un vaso cilíndrico tiene radio 4 cm y altura 10 cm. ¿Cuántos ml caben? (π ≈ 3,14)</p><ol><li>V = π·4²·10 = 160π cm³</li><li>160·3,14 = 502,4 cm³</li><li>1 cm³ = 1 ml, así que caben <b>502,4 ml</b>.</li></ol>`,
    errores: ['Olvidar el 1/3 en pirámides y conos.', 'Usar el diámetro en lugar del radio.', 'Pensar que si las medidas se duplican, el volumen también se duplica (se multiplica por 8).'],
    preguntas: [
      [1, '¿Cuál es el volumen de un cubo de arista 4 cm?', ['64 cm³', '16 cm³', '48 cm³', '12 cm³'], 'V = 4³ = 64 cm³.', 'V = arista al cubo.'],
      [2, 'Un cilindro tiene radio 3 cm y altura 10 cm. ¿Cuál es su volumen?', ['90π cm³', '30π cm³', '60π cm³', '900π cm³'], 'V = π·3²·10 = 90π cm³.', 'V = πr²h.'],
      [2, 'Un cono tiene radio 6 cm y altura 5 cm. ¿Cuál es su volumen?', ['60π cm³', '180π cm³', '30π cm³', '90π cm³'], 'V = (1/3)·π·6²·5 = (1/3)·180π = 60π cm³.', 'No olvides el 1/3.'],
      [3, 'Si se duplica el radio de una esfera, su volumen:', ['se multiplica por 8', 'se duplica', 'se multiplica por 4', 'se multiplica por 6'], 'El volumen depende de r³: 2³ = 8.', 'Los volúmenes cambian con el cubo de la escala.'],
      [3, 'Un tanque cilíndrico de radio 1 m y altura 2 m está lleno de agua. ¿Cuántos litros tiene, aproximadamente? (π ≈ 3,14)', ['6280 L', '628 L', '62 800 L', '2000 L'], 'V = π·1²·2 = 2π ≈ 6,28 m³ = 6280 L.', '1 m³ = 1000 litros.'],
      { d: 1, src: NEW, tipo: 'Volumen de una caja', gen: R => {
        const l = R.int(2, 12), a = R.int(2, 10), h = R.int(2, 9);
        return [`Una caja mide ${l} cm de largo, ${a} cm de ancho y ${h} cm de alto. ¿Cuál es su volumen?`, [l * a * h, 2 * (l * a + l * h + a * h), l + a + h, l * a].map(x => x + ' cm³'),
          `V = ${l}·${a}·${h} = ${l * a * h} cm³.`, 'Largo por ancho por alto.'];
      } },
      { d: 2, src: CLA, tipo: 'Volumen de un cilindro', gen: R => {
        const r = R.int(2, 8), h = R.int(3, 15);
        return [`Un cilindro tiene radio ${r} cm y altura ${h} cm. ¿Cuál es su volumen?`, [pi(r * r * h), pi(2 * r * h), pi(r * h), pi(4 * r * r * h)].map(x => x + ' cm³'),
          `V = πr²h = π·${r}²·${h} = ${pi(r * r * h)} cm³.`, 'V = πr²h. Usa el radio, no el diámetro.'];
      } },
      { d: 2, src: CLA, tipo: 'Volumen de una pirámide', gen: R => {
        const sd = R.int(2, 10), h = R.int(2, 12);
        if ((sd * sd * h) % 3) return null;
        return [`Una pirámide de base cuadrada tiene lado de la base ${sd} cm y altura ${h} cm. ¿Cuál es su volumen?`, [sd * sd * h / 3, sd * sd * h, sd * sd * h / 2, sd * h].map(x => x + ' cm³'),
          `V = (1/3)·${sd}²·${h} = ${sd * sd * h}/3 = ${sd * sd * h / 3} cm³.`, 'Pirámide: un tercio de base por altura.'];
      } },
      { d: 3, src: PAA, tipo: 'Escala y volumen', gen: R => {
        const V0 = R.int(2, 30) * 5, k = R.int(2, 4);
        return [`Una caja tiene un volumen de ${V0} cm³. Si su largo, su ancho y su alto se multiplican por ${k}, ¿cuál es el nuevo volumen?`, [V0 * k * k * k, V0 * k, V0 * k * k, V0 * 3 * k].map(x => miles(x) + ' cm³'),
          `Cada medida por ${k}: el volumen se multiplica por ${k}³ = ${k * k * k}. ${V0}·${k * k * k} = ${miles(V0 * k * k * k)} cm³.`, 'Las tres medidas cambian: el volumen cambia con el cubo.'];
      } },
      { d: 3, src: CLA, tipo: 'Volumen de una esfera', gen: R => {
        const r = R.int(1, 4) * 3;
        return [`¿Cuál es el volumen de una esfera de radio ${r} cm?`, [pi(4 * r * r * r / 3), pi(4 * r * r), pi(4 * r * r * r), pi(r * r * r)].map(x => x + ' cm³'),
          `V = (4/3)πr³ = (4/3)·π·${r * r * r} = ${pi(4 * r * r * r / 3)} cm³.`, 'V = (4/3)πr³.'];
      } }
    ]
  };

  // ===================== Más ejercicios con datos que cambian en los temas que ya existían =====================
  // Objetivo: que cada tema tenga ejercicios que cambian en los tres niveles de dificultad,
  // para que el diagnóstico, la práctica y las pruebas para saltar temas traigan ejercicios nuevos cada vez.
  const add = {
    m1: [
      { d: 2, src: NEW, tipo: 'Valor absoluto combinado', gen: R => {
        const a = R.int(-12, 12), b = R.int(-12, 12), c = R.int(-12, 12), d = R.int(-12, 12), ans = Math.abs(a - b) - Math.abs(c - d);
        return [`Calcula: |${z(a)} − ${p(b)}| − |${z(c)} − ${p(d)}|`, [ans, (a - b) - (c - d), Math.abs(a - b) + Math.abs(c - d), Math.abs(a + b) - Math.abs(c + d)].map(z),
          `|${z(a - b)}| = ${Math.abs(a - b)} y |${z(c - d)}| = ${Math.abs(c - d)}. ${Math.abs(a - b)} − ${Math.abs(c - d)} = ${z(ans)}.`, 'Resuelve lo de adentro de cada valor absoluto primero.'];
      } }
    ],
    m2: [
      { d: 3, src: CLA, tipo: 'Potencias de distinta base', gen: R => {
        const a = R.int(1, 6), b = R.int(1, 4), c = R.int(1, 4), e = a + 2 * b - 3 * c;
        return [`Simplifica y escribe como potencia de 2: (2${sup(a)}·4${sup(b)})/8${sup(c)}`, ['2' + sup(e), '2' + sup(a + b - c), '2' + sup(a + 2 * b + 3 * c), '2' + sup(e + 1)],
          `4${sup(b)} = (2²)${sup(b)} = 2${sup(2 * b)} y 8${sup(c)} = (2³)${sup(c)} = 2${sup(3 * c)}. Exponente: ${a} + ${2 * b} − ${3 * c} = ${z(e)}. Resultado 2${sup(e)}.`, 'Escribe 4 y 8 como potencias de 2 antes de operar.'];
      } }
    ],
    m3: [
      { d: 1, src: NEW, tipo: 'Cuadrado de un binomio', gen: R => {
        const a = nz(R, -9, 9);
        return [`Desarrolla: (${poly([[1, 'x'], [a, '']])})²`, [poly([[1, 'x²'], [2 * a, 'x'], [a * a, '']]), poly([[1, 'x²'], [a * a, '']]), poly([[1, 'x²'], [a, 'x'], [a * a, '']]), poly([[1, 'x²'], [2 * a, 'x'], [2 * a, '']])],
          `(a + b)² = a² + 2ab + b²: x² + 2·${p(a)}·x + ${p(a)}² = ${poly([[1, 'x²'], [2 * a, 'x'], [a * a, '']])}.`, 'No olvides el término del medio: 2ab.'];
      } },
      { d: 3, src: CLA, tipo: 'Factorizar ax² + bx + c', gen: R => {
        const P = R.int(2, 3), q = nz(R, -7, 7), sd = nz(R, -7, 7);
        if (gcd(P, q) !== 1 || q === sd) return null;
        const f = (A, B, C2) => `(${poly([[A, 'x'], [B, '']])})(${poly([[1, 'x'], [C2, '']])})`;
        return [`Factoriza: ${poly([[P, 'x²'], [P * sd + q, 'x'], [q * sd, '']])}`, [f(P, q, sd), f(P, sd, q), f(P, -q, -sd), f(P, q, -sd)],
          `Comprueba multiplicando: ${f(P, q, sd)} = ${P}x² + ${P}·${p(sd)}x + ${p(q)}x + ${p(q)}·${p(sd)} = ${poly([[P, 'x²'], [P * sd + q, 'x'], [q * sd, '']])}.`, 'Multiplica cada opción y compara con el trinomio.'];
      } }
    ],
    m4: [
      { d: 1, src: NEW, tipo: 'Ecuación de primer grado', gen: R => {
        const a = R.int(2, 9), x0 = nz(R, -9, 9), b = nz(R, -15, 15), c = a * x0 + b;
        return [`Resuelve: ${poly([[a, 'x'], [b, '']])} = ${z(c)}`, ['x = ' + z(x0), 'x = ' + fr(c + b, a), 'x = ' + z(c - b), 'x = ' + fr(a, c - b)],
          `${a}x = ${z(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${z(c - b)}, así que x = ${z(c - b)}/${a} = ${z(x0)}.`, 'Pasa el número que suma o resta y luego divide.'];
      } }
    ],
    m5: [
      { d: 1, src: NEW, tipo: 'Ecuación cuadrática incompleta', gen: R => {
        const k = R.int(2, 12), c = k * k, form = R.int(0, 1);
        if (form) return [`Resuelve: x² − ${c} = 0`, [`x = −${k} o x = ${k}`, `x = ${k}`, `x = −${c} o x = ${c}`, 'No tiene solución real'],
          `x² = ${c}, así que x = ±√${c} = ±${k}.`, 'Despeja x² y saca raíz: no olvides la solución negativa.'];
        return [`Resuelve: x² − ${k}x = 0`, [`x = 0 o x = ${k}`, `x = ${k}`, `x = −${k} o x = ${k}`, `x = 0 o x = −${k}`],
          `Factor común: x(x − ${k}) = 0, así que x = 0 o x = ${k}.`, 'Saca x como factor común. No dividas entre x: perderías la solución x = 0.'];
      } }
    ],
    m6: [
      { d: 1, src: NEW, tipo: 'Inecuación de primer grado', gen: R => {
        const a = R.int(2, 9), s0 = R.int(-8, 8), b = nz(R, -12, 12), c = a * s0 + b;
        return [`Resuelve: ${poly([[a, 'x'], [b, '']])} ≤ ${z(c)}`, [`x ≤ ${z(s0)}`, `x ≥ ${z(s0)}`, `x ≤ ${fr(c + b, a)}`, `x < ${z(s0)}`],
          `${a}x ≤ ${z(c - b)} → x ≤ ${z(s0)}. Como dividiste entre ${a} (positivo), el signo no cambia.`, 'Se despeja igual que una ecuación; el signo solo se invierte al multiplicar o dividir entre un negativo.'];
      } }
    ],
    m7: [
      { d: 2, src: CLA, tipo: 'Ángulo interior de un polígono regular', gen: R => {
        const n = R.pick([5, 6, 8, 9, 10, 12]), ang = 180 * (n - 2) / n;
        return [`¿Cuánto mide cada ángulo interior de un polígono regular de ${n} lados?`, [ang, 360 / n, 180 * (n - 2), 180 - 90 / n].map(x => num(x) + '°'),
          `Suma de ángulos interiores: (${n} − 2)·180° = ${180 * (n - 2)}°. Cada uno: ${180 * (n - 2)}° ÷ ${n} = ${num(ang)}°.`, 'Primero la suma total (n − 2)·180°, luego divide entre n.'];
      } }
    ],
    m11: [
      { d: 1, src: NEW, tipo: 'Lado de un triángulo semejante', gen: R => {
        const a = R.int(2, 9), b = R.int(2, 12), k = R.int(2, 4);
        if (a === b) return null;
        return [`Los triángulos ABC y DEF son semejantes (A↔D, B↔E, C↔F). Si AB = ${a}, BC = ${b} y DE = ${k * a}, ¿cuánto mide EF?`, [k * b, b + (k - 1) * a, k * a * b, b].map(String),
          `La razón de semejanza es ${k * a}/${a} = ${k}. EF = ${k}·${b} = ${k * b}.`, 'Halla cuántas veces más grande es DEF que ABC.'];
      } }
    ],
    m12: [
      { d: 1, src: NEW, tipo: 'Seno y coseno con una terna pitagórica', gen: R => {
        const [a, b, c] = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
        return [`Si θ es agudo y sen θ = ${a}/${c}, ¿cuánto vale cos θ?`, [fr(b, c), fr(a, b), fr(c, b), fr(b, a)],
          `sen²θ + cos²θ = 1: cos²θ = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}, así que cos θ = ${b}/${c} (positivo porque θ es agudo).`, `Dibuja un triángulo con cateto opuesto ${a} e hipotenusa ${c}.`];
      } }
    ],
    m10: [
      { d: 1, src: NEW, tipo: 'Qué porcentaje es', gen: R => {
        const N = R.pick([20, 25, 50]), x = R.int(2, N - 1), pc = x * 100 / N;
        return [`En un curso de ${N} estudiantes, ${x} aprobaron. ¿Qué porcentaje aprobó?`, [pc, x, 100 - pc, pc / 10].map(v => num(v) + '%'),
          `${x}/${N} = ${num(x / N)} = ${num(pc)}%.`, 'Divide la parte entre el total y multiplica por 100.'];
      } }
    ],
    m9: [
      { d: 2, src: CLA, tipo: 'Punto medio', gen: R => {
        const x1 = R.int(-9, 9), y1 = R.int(-9, 9), x2 = x1 + 2 * nz(R, -5, 5), y2 = y1 + 2 * nz(R, -5, 5), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return [`¿Cuál es el punto medio del segmento que une (${z(x1)}, ${z(y1)}) y (${z(x2)}, ${z(y2)})?`, [`(${z(mx)}, ${z(my)})`, `(${z((x2 - x1) / 2)}, ${z((y2 - y1) / 2)})`, `(${z(x1 + x2)}, ${z(y1 + y2)})`, `(${z(my)}, ${z(mx)})`],
          `Promedias coordenadas: ((${z(x1)} + ${p(x2)})/2, (${z(y1)} + ${p(y2)})/2) = (${z(mx)}, ${z(my)}).`, 'El punto medio es el promedio de las x y el promedio de las y.'];
      } }
    ]
  };
  Object.keys(add).forEach(id => T(id).preguntas.push(...add[id]));

  // ===================== Armar el curso por etapas =====================
  const byId = {};
  [mb0, mb3, mb4, m14, m15, m16, m17, m18, m19].forEach(t => { byId[t.id] = t; });
  s.topics.forEach(t => { byId[t.id] = t; });
  // Prerrequisitos de las bases (de lo más básico a lo menos básico).
  byId.mb1.prereq = ['mb0']; byId.mb2.prereq = ['mb1'];
  // Qué base conviene repasar antes de cada tema.
  const bases = { m1: ['mb0', 'mb1'], m2: ['mb1'], m10: ['mb3'], m3: ['mb2'], m4: ['mb2'], m5: ['mb2'], m14: ['mb2'], m6: ['mb2'], m7: ['mb4'], m11: ['mb3'], m19: ['mb4'], m18: ['mb3'], m13: ['mb2'], m15: ['mb1'], m9: ['mb2'], m8: ['mb2'], m12: ['mb2'], m16: ['mb2'], m17: ['mb3'] };
  Object.keys(bases).forEach(id => { byId[id].bases = bases[id]; });
  // Etapas: el orden del curso y del diagnóstico. La etapa 1 es nivelación (temas de base).
  s.etapas = [
    { id: 'e1', base: true, name: 'Etapa 1 · Aritmética (nivelación)', desc: 'Lo de escuela y colegio que todo lo demás necesita. Solo te la asignamos si el diagnóstico muestra que te hace falta.', topics: ['mb0', 'mb1', 'mb3', 'mb4', 'mb2'] },
    { id: 'e2', name: 'Etapa 2 · Números y álgebra básica', desc: 'Números reales, potencias, porcentajes, factorización y ecuaciones lineales.', topics: ['m1', 'm2', 'm10', 'm3', 'm4'] },
    { id: 'e3', name: 'Etapa 3 · Ecuaciones, polinomios y geometría', desc: 'Cuadráticas, polinomios, inecuaciones, geometría plana y del espacio, y estadística.', topics: ['m5', 'm14', 'm6', 'm7', 'm11', 'm19', 'm18'] },
    { id: 'e4', name: 'Etapa 4 · Funciones, trigonometría y más', desc: 'Funciones, logaritmos, geometría analítica, trigonometría, sucesiones y probabilidad.', topics: ['m13', 'm15', 'm9', 'm8', 'm12', 'm16', 'm17'] }
  ];
  s.diagStart = 1; // el diagnóstico empieza en la etapa 2 (dificultad media), como los exámenes de ubicación
  s.topics = [].concat(...s.etapas.map(e => e.topics)).map(id => byId[id]);
  s.desc = 'Habilitante en la EPN (vale 40%) y base de la Aptitud Matemática de la PAA en la USFQ. Curso completo en 4 etapas, desde aritmética hasta logaritmos y probabilidad.';
})();
