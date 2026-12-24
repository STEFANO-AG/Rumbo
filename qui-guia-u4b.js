/* Rumbo · Química, Unidad 4, segunda parte (qu43–qu44): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u4b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'leer-ecuacion': {
        t: 'Cómo se lee una ecuación química', tema: 'qu43', exam: 'EPN',
        que: 'Es la receta de una reacción: qué entra, qué sale y en qué cantidades.',
        cuando: 'Siempre, antes de calcular nada.',
        como: ['A la izquierda, los reactivos. A la derecha, los productos.', 'El número grande dice cuántas moléculas, o moles, participan.', 'El número pequeño es parte de la sustancia. No se toca.', 'La letra entre paréntesis dice el estado.'],
        tabla: { cab: ['Símbolo', 'Significa'], filas: [['(s)', 'sólido'], ['(l)', 'líquido'], ['(g)', 'gas'], ['(ac)', 'disuelto en agua'], ['→', 'se transforma en'], ['Δ sobre la flecha', 'se calienta'], ['↑', 'sale un gas'], ['↓', 'cae un sólido']] },
        porque: 'Los átomos no aparecen ni desaparecen: solo cambian de compañeros.',
        ejemplo: T`$\ce{2H2(g) + O2(g) -> 2H2O(l)}$: dos moléculas de hidrógeno y una de oxígeno dan dos de agua.`,
        error: 'Leer (l) como «disuelto». Disuelto es (ac). Un líquido puro es (l).',
        rel: ['balanceo-tanteo', 'tipos-de-reaccion', 'leer-formula-quimica', 'relacion-molar']
      },
      'balanceo-tanteo': {
        t: 'Balancear por tanteo', tema: 'qu43', exam: 'EPN',
        que: 'Es poner números delante de las fórmulas hasta igualar los átomos de los dos lados.',
        cuando: 'La ecuación no está balanceada. Es siempre el primer paso.',
        como: ['Empieza por los metales y los no metales.', 'Sigue con el H y deja el O para el final.', 'Deja para el último lo que esté solo, como O₂.', 'Si queda una fracción, multiplica todo. Al final, cuenta de nuevo.'],
        porque: T`Un elemento solo, como $\ce{O2}$, se ajusta sin desordenar a los demás.`,
        ejemplo: T`$\ce{C3H8 + O2 -> CO2 + H2O}$. C: $3$. H: $4$. O: $6 + 4 = 10$, son $5\,\ce{O2}$. Queda $1, 5, 3, 4$.`,
        error: T`Cambiar un subíndice. $\ce{H2O2}$ no es «agua balanceada»: es agua oxigenada.`,
        truco: 'Si el O sale impar, duplica todos los demás y vuelve a contar.',
        rel: ['leer-ecuacion', 'balanceo-algebraico', 'balanceo-redox', 'conservacion-masa']
      },
      'balanceo-algebraico': {
        t: 'Balancear con letras', tema: 'qu43', exam: 'EPN',
        que: 'Se pone una letra a cada sustancia y se escribe una ecuación por elemento.',
        cuando: 'El tanteo no avanza, o la pregunta pide el sistema.',
        como: ['Escribe a, b, c, d delante de cada fórmula.', 'Por cada elemento: subíndice por letra, igual en los dos lados.', 'Haz que una letra valga 1 y halla las demás.', 'Si queda una fracción, multiplica todo.'],
        porque: 'Cada ecuación dice que ese elemento se conserva.',
        ejemplo: T`$a\,\ce{CH4} + b\,\ce{O2} \to c\,\ce{CO2} + d\,\ce{H2O}$. C: $a = c$. H: $4a = 2d$. O: $2b = 2c + d$.`,
        error: 'Olvidar un compuesto que también tiene el elemento. El O suele estar en dos productos.',
        truco: 'Dale el valor 1 a la letra que aparece en más ecuaciones.',
        rel: ['balanceo-tanteo', 'sistemas-2x2']
      },
      'tipos-de-reaccion': {
        t: 'Tipos de reacción', tema: 'qu43', exam: 'EPN',
        que: 'Es la clasificación según lo que se junta, se parte o se cambia.',
        cuando: 'Dan una ecuación o un dibujo y piden el tipo.',
        como: ['¿Hay un solo producto? Síntesis. ¿Un solo reactivo? Descomposición.', '¿Algo se quema con O₂ y da CO₂ y agua? Combustión.', '¿Un elemento solo saca a otro? Desplazamiento simple.', '¿Dos compuestos cambian de pareja? Doble desplazamiento. Si son ácido y base, neutralización.'],
        tabla: { cab: ['Tipo', 'Forma', 'Ejemplo'], filas: [['Síntesis', 'A + B → AB', T`$\ce{2Mg + O2 -> 2MgO}$`], ['Descomposición', 'AB → A + B', T`$\ce{CaCO3 -> CaO + CO2}$`], ['Desplazamiento simple', 'A + BC → AC + B', T`$\ce{Zn + 2HCl -> ZnCl2 + H2}$`], ['Doble desplazamiento', 'AB + CD → AD + CB', T`$\ce{AgNO3 + NaCl -> AgCl + NaNO3}$`], ['Neutralización', 'ácido + base → sal + agua', T`$\ce{HCl + NaOH -> NaCl + H2O}$`], ['Combustión', T`combustible + $\ce{O2}$ → $\ce{CO2}$ + $\ce{H2O}$`, T`$\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$`]] },
        porque: 'Contar cuántas sustancias hay a cada lado ya descarta la mitad de las opciones.',
        ejemplo: T`$\ce{2KClO3 -> 2KCl + 3O2}$: un solo reactivo. Es descomposición.`,
        error: 'Llamar combustión a toda reacción con oxígeno. Si hay un solo producto, por el número de sustancias es síntesis.',
        truco: 'Es un baile. Simple: alguien solo le quita la pareja a otro. Doble: dos parejas se cruzan.',
        rel: ['leer-ecuacion', 'oxidante-reductor', 'conservacion-masa']
      },
      'oxidante-reductor': {
        t: '¿Quién se oxida y quién se reduce?', tema: 'qu43', exam: 'EPN',
        que: 'Es seguir a los electrones: uno los pierde y otro los gana.',
        cuando: 'Piden el agente oxidante, el reductor, o quién gana electrones.',
        como: ['Escribe el número de oxidación de cada elemento en los dos lados.', '¿Sube? Pierde electrones: se oxida.', '¿Baja? Gana electrones: se reduce.', 'El agente es el reactivo completo, y su nombre va cruzado.'],
        tabla: { cab: ['El número', 'Electrones', 'Se', 'Es el agente'], filas: [['sube', 'pierde', 'oxida', 'reductor'], ['baja', 'gana', 'reduce', 'oxidante']] },
        porque: 'El electrón es negativo. Perderlo sube el número; ganarlo lo baja.',
        ejemplo: T`$\ce{Zn + 2HCl -> ZnCl2 + H2}$. Zn: $0 \to +2$, se oxida y es el reductor. H: $+1 \to 0$, se reduce.`,
        error: 'Decir «el oxidante se oxida». El oxidante oxida al otro. Él se reduce.',
        truco: 'Reducir es reducir el número. Con esa frase deduces todo lo demás.',
        rel: ['reglas-numero-oxidacion', 'balanceo-redox', 'tipos-de-reaccion']
      },
      'balanceo-redox': {
        t: 'Balancear contando electrones', tema: 'qu43', exam: 'EPN',
        formula: T`e^-_{\text{perdidos}} = e^-_{\text{ganados}}`,
        que: 'Se usan los electrones para hallar los primeros coeficientes.',
        cuando: 'Hay cambio de número de oxidación y el tanteo se enreda, o piden electrones transferidos.',
        como: ['Halla cuántos electrones cambia cada átomo.', 'Multiplica por los átomos que cambian en la fórmula.', 'Iguala perdidos y ganados con el mínimo común múltiplo.', 'Termina por tanteo.'],
        porque: 'Un electrón que alguien pierde, otro lo gana. No quedan sueltos.',
        ejemplo: T`$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. Cada Fe gana $3$: $2 \cdot 3 = 6$. Cada C pierde $2$: $3 \cdot 2 = 6$.`,
        error: 'Contar los electrones de un solo átomo cuando cambian varios.',
        truco: T`En $\ce{Cl2}$ u $\ce{O2}$ hay dos átomos. Multiplica por $2$ antes de igualar.`,
        rel: ['oxidante-reductor', 'balanceo-tanteo', 'reglas-numero-oxidacion']
      },
      'relacion-molar': {
        t: 'Relación molar: el puente entre dos sustancias', tema: 'qu44', exam: 'EPN',
        formula: T`n_B = n_A \cdot \dfrac{\text{coeficiente de } B}{\text{coeficiente de } A}`,
        letras: [[T`$n_A$`, 'moles de la sustancia que tienes'], [T`$n_B$`, 'moles de la sustancia que buscas']],
        que: 'Pasa de los moles de una sustancia a los de otra en la misma reacción.',
        cuando: 'La pregunta habla de dos sustancias distintas.',
        como: ['Balancea la ecuación.', 'Pasa a moles lo que tienes.', 'Multiplica por el coeficiente de lo que buscas y divide para el de lo que tienes.', 'Pasa a lo que pidan: gramos, moléculas o litros.'],
        porque: 'La ecuación es una receta. Si duplicas un ingrediente, se duplica todo.',
        ejemplo: T`$\ce{N2 + 3H2 -> 2NH3}$ con $6$ mol de $\ce{H2}$: $6 \cdot \dfrac{2}{3} = 4$ mol de $\ce{NH3}$.`,
        error: 'Usar los coeficientes con gramos. Son moles, nunca gramos.',
        truco: 'Busco arriba, tengo abajo.',
        rel: ['moles-gramos', 'balanceo-tanteo', 'reactivo-limitante', 'regla-de-tres']
      },
      'tabla-icf': {
        t: 'Tabla de inicio, cambio y final', tema: 'qu44', exam: 'EPN',
        que: 'Es una tabla en moles que muestra qué se gasta, qué se forma y qué sobra.',
        cuando: 'Hay dos reactivos y piden el sobrante o todo lo que queda.',
        como: ['Escribe los moles del inicio.', 'Halla el limitante. Su final es cero.', 'El cambio de los demás va según los coeficientes.', 'Final = inicio más cambio.'],
        tabla: { cab: ['Moles', T`$\ce{N2}$`, T`$\ce{3H2}$`, T`$\ce{2NH3}$`], filas: [['Inicio', '1', '1,5', '0'], ['Cambio', '−0,5', '−1,5', '+1'], ['Final', '0,5', '0', '1']] },
        porque: 'Separa lo que había de lo que reaccionó. Esa confusión cuesta muchos puntos.',
        ejemplo: T`En la tabla, el $\ce{H2}$ se acaba y sobran $0{,}5$ mol de $\ce{N2}$: $14$ g.`,
        error: 'Llenarla con gramos. Solo sirve en moles.',
        truco: 'Los moles no se conservan: aquí 2,5 pasan a 1,5. La masa sí: 31 g antes y 31 g después.',
        rel: ['reactivo-limitante', 'relacion-molar', 'conservacion-masa']
      },
      'reactivo-limitante': {
        t: 'Reactivo limitante', tema: 'qu44', exam: 'EPN',
        que: 'Es el reactivo que se acaba primero. Decide cuánto producto sale.',
        cuando: 'Dan cantidades de dos reactivos. Esa es la señal.',
        como: ['Pasa los dos a moles.', 'Divide cada uno para su coeficiente.', 'El menor resultado es el limitante.', 'Calcula el producto solo con el limitante.'],
        porque: 'Dividir para el coeficiente dice cuántas veces alcanza para hacer la receta.',
        ejemplo: T`$\ce{N2 + 3H2 -> 2NH3}$ con $1$ mol de $\ce{N2}$ y $1{,}5$ de $\ce{H2}$: $1$ contra $\dfrac{1{,}5}{3} = 0{,}5$. Limita el $\ce{H2}$.`,
        error: 'Elegir el de menos gramos o el de menos moles. Hay que dividir para el coeficiente.',
        truco: 'Sánduche de 2 panes y 1 queso. Con 6 panes y 4 quesos salen 3: limita el pan, aunque hay más.',
        rel: ['tabla-icf', 'relacion-molar', 'rendimiento-porcentual']
      },
      'rendimiento-porcentual': {
        t: 'Rendimiento de una reacción', tema: 'qu44', exam: 'EPN',
        formula: T`\%\,\text{rendimiento} = \dfrac{\text{masa real}}{\text{masa teórica}} \cdot 100`,
        letras: [['Masa real', 'lo que se pesó en el laboratorio'], ['Masa teórica', 'lo máximo que permite el cálculo']],
        que: 'Compara lo que obtuviste con lo máximo posible.',
        cuando: 'Lees «se obtuvieron», «se recogen» o «con un rendimiento del…».',
        como: ['Calcula la masa teórica del producto.', 'Divide la real para la teórica y multiplica por 100.', 'Si te dan el rendimiento, multiplica la teórica por esa fracción.'],
        porque: 'En la práctica siempre se pierde algo: queda en el vaso o no reacciona.',
        ejemplo: T`La teoría dice $17$ g de $\ce{NH3}$ y salen $13{,}6$: $\dfrac{13{,}6}{17} \cdot 100 = 80\,\%$.`,
        error: 'Dividir al revés, o comparar con los gramos del reactivo.',
        truco: '¿Pasa de 100? O la invertiste o el producto está sucio o mojado.',
        rel: ['pureza', 'reactivo-limitante', 'porcentaje']
      },
      'pureza': {
        t: 'Pureza de una muestra', tema: 'qu44', exam: 'EPN',
        formula: T`m_{\text{pura}} = m_{\text{muestra}} \cdot \dfrac{\text{pureza}}{100}`,
        letras: [[T`$m_{\text{pura}}$`, 'los gramos que de verdad reaccionan'], [T`$m_{\text{muestra}}$`, 'los gramos que marca la balanza']],
        que: 'Dice qué parte de la muestra es la sustancia útil. El resto no reacciona.',
        cuando: 'Lees «al 80 %», «mineral con», «impuro» o «caliza».',
        como: ['Quita primero lo que no sirve.', 'Con la masa pura, sigue el camino de siempre.', '¿Piden la pureza? Pura entre muestra, por 100.'],
        porque: 'La arena que trae el mineral pesa en la balanza, pero no participa.',
        ejemplo: T`$125$ g de caliza al $80\,\%$: $125 \cdot 0{,}80 = 100$ g de $\ce{CaCO3}$. Es $1$ mol.`,
        error: 'Confundirla con el rendimiento. La pureza va al reactivo; el rendimiento, al producto.',
        truco: 'Pureza a la entrada, rendimiento a la salida.',
        rel: ['rendimiento-porcentual', 'moles-gramos', 'porcentaje']
      },
      'gas-en-reaccion': {
        t: 'Litros de gas en una reacción', tema: 'qu44', exam: 'EPN',
        que: 'Es el mismo camino de siempre. Solo cambia el último tramo: moles a litros.',
        cuando: 'Piden el volumen de un gas a 0 °C y 1 atm.',
        como: ['Pasa los gramos a moles.', 'Usa la relación molar.', 'Multiplica los moles del gas por 22,4.'],
        porque: 'En esas condiciones, un mol de cualquier gas ocupa 22,4 litros.',
        ejemplo: T`$50$ g de $\ce{CaCO3}$ son $0{,}5$ mol. Dan $0{,}5$ mol de $\ce{CO2}$: $11{,}2$ L.`,
        error: 'Multiplicar gramos por 22,4.',
        rel: ['volumen-molar', 'relacion-molar']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu43: [
        {
          t: 'Leer una ecuación y contar átomos',
          para: 'Una ecuación es una receta. Si la lees bien, sabes qué entra, qué sale y cuánto.',
          palabras: [['Reactivo', 'lo que entra. Va a la izquierda.'], ['Producto', 'lo que sale. Va a la derecha.'], ['Coeficiente', 'el número grande de adelante.']],
          concreto: {
            t: '3 cajas con 2 zapatos cada una. ¿Cuántos zapatos hay?',
            pasos: [
              p(T`$3 \cdot 2 = 6$ zapatos.`, '¿Qué número es la caja y cuál el contenido?', 'El 3 cuenta cajas. El 2 dice qué trae cada caja.'),
              p(T`$3\,\ce{H2}$ es igual: tres parejas de H.`, '¿Son seis H sueltos?', 'Son seis átomos, pero van de dos en dos.')
            ],
            cierre: 'Coeficiente: cuántas cajas. Subíndice: qué trae cada una.'
          },
          metodo: {
            t: 'Átomos = coeficiente por subíndice. En los dos lados tiene que dar igual.',
            pasos: [
              p('Multiplica el coeficiente por el subíndice.', '¿Y si hay un paréntesis?', T`El número de afuera también multiplica. En $\ce{2Ca(OH)2}$ hay $2 \cdot 2 = 4$ O.`),
              p('Suma si el elemento está en dos sustancias.', '¿Dónde pasa más?', 'Con el oxígeno. Suele estar en casi todas.'),
              p('Compara izquierda y derecha.', '¿Por qué deben ser iguales?', 'En una reacción los átomos se reacomodan. No se crean ni se destruyen.')
            ],
            conecta: 'Es lo mismo que contar ruedas de bicicletas, en dos patios.'
          },
          ejemplo2: {
            cambia: 'ahora hay que comprobar una ecuación entera',
            t: T`¿Está balanceada $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$?`,
            pasos: [
              p(T`C: $3$ y $3$. H: $8$ y $4 \cdot 2 = 8$.`, T`¿De dónde sale $4 \cdot 2$?`, 'De cuatro moléculas de agua, con dos H cada una.'),
              p(T`O: $5 \cdot 2 = 10$ y $3 \cdot 2 + 4 = 10$.`, '¿Por qué sumo en la derecha?', T`Hay oxígeno en el $\ce{CO2}$ y también en el agua.`)
            ],
            cierre: 'Sí. Es lo que pasa cuando enciendes la cocina de gas.'
          },
          error: 'Creer que se pierde masa cuando algo se quema. El gas que escapa también pesa.',
          fichas: ['leer-ecuacion', 'conservacion-masa', 'leer-formula-quimica'],
          truco: '¿Recipiente cerrado? La balanza no cambia. ¿Abierto y sale gas? Baja lo que pesa el gas.',
          ahora: { q: T`¿Cuántos átomos de O hay en $3\,\ce{Al2(SO4)3}$?`, sol: [T`En una fórmula: $3 \cdot 4 = 12$.`, T`En tres: $3 \cdot 12 = 36$.`] }
        },
        {
          t: 'Balancear por tanteo',
          para: 'Si la ecuación está mal balanceada, todo lo que calcules después sale mal.',
          palabras: [['Balancear', 'igualar los átomos de los dos lados.'], ['Tanteo', 'probar con orden.']],
          concreto: {
            t: T`Forma agua con parejas de H y parejas de O. Cada agua usa $2$ H y $1$ O.`,
            pasos: [
              p('Una pareja de O alcanza para dos aguas.', '¿Por qué no uso medio?', T`El oxígeno del aire viene en parejas: $\ce{O2}$.`),
              p('Dos aguas necesitan dos parejas de H.', '¿Cuántos H son?', T`$2 \cdot 2 = 4$ a la izquierda. A la derecha, también $4$.`)
            ],
            cierre: T`Queda $\ce{2H2 + O2 -> 2H2O}$.`
          },
          metodo: {
            t: 'Metales, no metales, H y al final O. Solo números grandes.',
            pasos: [
              p('Ajusta primero lo que aparece una vez en cada lado.', '¿Por qué no el O?', 'Está en muchas sustancias. Cada cambio lo desordena.'),
              p(T`Deja lo que está solo, como $\ce{O2}$, para el final.`, '¿Qué ventaja tiene?', 'Su número solo mueve ese elemento.'),
              p('¿Sale una fracción o un impar? Multiplica todo por 2.', '¿Puedo dejar fracciones?', 'En el examen se piden los enteros más pequeños.'),
              p('Cuenta todo otra vez.', '¿Vale la pena?', 'Sí. Son diez segundos y evita el error más común.')
            ],
            conecta: 'Es igualar una balanza agregando cajas enteras.'
          },
          ejemplo2: {
            cambia: 'el oxígeno sale impar',
            t: T`Balancea $\ce{C2H6 + O2 -> CO2 + H2O}$.`,
            pasos: [
              p(T`C: $2\,\ce{CO2}$. H: $3\,\ce{H2O}$.`, '¿Por qué 3 de agua?', T`Hay $6$ H y cada agua lleva $2$.`),
              p(T`O a la derecha: $4 + 3 = 7$. Es impar.`, '¿Cuál es el problema?', T`El $\ce{O2}$ solo entra de dos en dos.`),
              p(T`Duplica todo: $2$, $4$ y $6$. Ahora hay $14$ O: son $7\,\ce{O2}$.`, '¿Por qué duplico y no sumo?', 'Duplicar conserva lo que ya estaba igualado.')
            ],
            cierre: T`$\ce{2C2H6 + 7O2 -> 4CO2 + 6H2O}$.`
          },
          error: T`Cambiar $\ce{H2O}$ por $\ce{H2O2}$ para que cuadre. Eso es otra sustancia: agua oxigenada.`,
          fichas: ['balanceo-tanteo', 'leer-ecuacion', 'balanceo-algebraico'],
          truco: 'Si te dan opciones, no balancees: comprueba. Cuenta primero el elemento más raro de cada opción.',
          ahora: { q: T`Balancea $\ce{Al + O2 -> Al2O3}$.`, sol: [T`Los O van de $2$ y de $3$: el común es $6$. Son $3\,\ce{O2}$ y $2\,\ce{Al2O3}$.`, T`Al: $4$. Queda $\ce{4Al + 3O2 -> 2Al2O3}$.`] }
        },
        {
          t: 'Tipos de reacción',
          para: 'Reconocer el tipo es un punto rápido. Se hace contando sustancias.',
          palabras: [['Síntesis', 'varias se juntan en una.'], ['Descomposición', 'una se parte en varias.'], ['Desplazamiento', 'alguien ocupa el lugar de otro.']],
          concreto: {
            t: 'Una fiesta con parejas de baile.',
            pasos: [
              p('Dos solos se juntan: síntesis. Una pareja se separa: descomposición.', '¿En qué me fijo?', 'En cuántos grupos hay antes y después.'),
              p('Un solo le quita la pareja a otro: desplazamiento simple.', '¿Y si dos parejas se cruzan?', 'Es doble desplazamiento.')
            ],
            cierre: 'Cuenta grupos antes de leer fórmulas.'
          },
          metodo: {
            t: 'Tres preguntas, en orden.',
            pasos: [
              p('¿Hay un solo producto, o un solo reactivo?', '¿Qué decide eso?', 'Uno solo a la derecha es síntesis. Uno solo a la izquierda, descomposición.'),
              p(T`¿Entra $\ce{O2}$ y salen $\ce{CO2}$ y $\ce{H2O}$?`, '¿Qué es?', 'Una combustión. El calor y la luz son otra pista.'),
              p('¿Hay un elemento solo en cada lado?', '¿Y si no lo hay?', 'Con uno solo es desplazamiento simple. Sin ninguno, y con dos compuestos, es doble.')
            ],
            conecta: 'Ácido más base es un doble desplazamiento con nombre propio: neutralización.'
          },
          ejemplo2: {
            cambia: 'ahora son dos compuestos',
            t: T`Clasifica $\ce{HCl + NaOH -> NaCl + H2O}$.`,
            pasos: [
              p('Hay dos reactivos y dos productos. No hay elementos solos.', '¿Qué descarto?', 'Síntesis, descomposición y desplazamiento simple.'),
              p('Un ácido con una base da sal y agua.', '¿Cómo reconozco al ácido?', T`Empieza con H, como $\ce{HCl}$. La base termina en OH.`)
            ],
            cierre: 'Es una neutralización, un caso de doble desplazamiento.'
          },
          error: 'Decidir por el nombre de las sustancias. Mira la forma de la ecuación.',
          fichas: ['tipos-de-reaccion', 'leer-ecuacion'],
          truco: T`¿Hay un elemento solo, como Zn o $\ce{H2}$, en los dos lados? Desplazamiento simple, siempre.`,
          ahora: { q: T`Clasifica $\ce{Fe + CuSO4 -> FeSO4 + Cu}$.`, sol: ['Hay un elemento solo en cada lado: Fe y Cu.', 'El Fe saca al Cu: desplazamiento simple.'] }
        },
        {
          t: '¿Quién se oxida y quién se reduce?',
          para: 'Pilas, oxidación del hierro y respiración son lo mismo: electrones que pasan de uno a otro.',
          palabras: [['Oxidarse', 'perder electrones. El número sube.'], ['Reducirse', 'ganar electrones. El número baja.'], ['Agente', 'el reactivo que provoca el cambio en el otro.']],
          concreto: {
            t: 'Ana le da 2 dólares a Beto. ¿Cómo queda cada uno?',
            pasos: [
              p('Ana pierde 2 y Beto gana 2.', '¿Puede Ana dar sin que nadie reciba?', 'No. Siempre van juntos, y por la misma cantidad.'),
              p('Ahora cambia dólares por electrones, que son negativos.', '¿Qué pasa con el número?', 'Quien pierde algo negativo sube. Quien lo gana baja.')
            ],
            cierre: 'El que pierde se oxida. El que gana se reduce.'
          },
          metodo: {
            t: 'Escribe los números, mira quién sube y cruza los nombres.',
            pasos: [
              p('Pon el número de oxidación de cada elemento.', '¿Y un elemento solo?', T`Vale $0$. Es el mejor punto de partida.`),
              p('El que sube se oxida; el que baja se reduce.', '¿Cómo lo recuerdo?', 'Reducir es bajar el número.'),
              p('El agente va cruzado: el que se oxida es el reductor.', '¿Por qué al revés?', 'El reductor reduce al otro, entregándole electrones.')
            ],
            conecta: 'El agente de viajes no viaja: hace viajar al otro.'
          },
          ejemplo2: {
            cambia: 'los elementos están dentro de compuestos',
            t: T`$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. ¿Cuál es el agente reductor?`,
            pasos: [
              p(T`Fe pasa de $+3$ a $0$. Baja: se reduce.`, T`¿De dónde sale $+3$?`, T`Los tres O suman $-6$. Los dos Fe reparten $+6$.`),
              p(T`C pasa de $+2$ a $+4$. Sube: se oxida.`, '¿Y el oxígeno?', T`Sigue en $-2$. No cambia.`),
              p(T`El reductor es el que se oxida.`, '¿Respondo C o CO?', T`El agente es la sustancia entera: $\ce{CO}$.`)
            ],
            cierre: T`El agente reductor es $\ce{CO}$. Así se saca el hierro en un alto horno.`
          },
          error: 'Decir que el agente oxidante se oxida. Es justo lo contrario.',
          fichas: ['oxidante-reductor', 'reglas-numero-oxidacion'],
          truco: 'Un metal solo entre los reactivos casi siempre es el agente reductor: entrega electrones.',
          ahora: { q: T`$\ce{Cl2 + 2KBr -> 2KCl + Br2}$. ¿Cuál es el agente oxidante?`, sol: [T`Cl pasa de $0$ a $-1$: baja, se reduce.`, T`El que se reduce es el oxidante: $\ce{Cl2}$.`] }
        },
        {
          t: 'Contar electrones para balancear',
          para: 'Cuando el tanteo se enreda, los electrones dan los primeros números.',
          palabras: [['Electrones transferidos', 'los que pasan de una sustancia a la otra.'], ['Mínimo común múltiplo', 'el número más pequeño que está en las dos tablas.']],
          concreto: {
            t: 'Unos dan de 3 en 3 monedas y otros reciben de 2 en 2. ¿Cuántos de cada uno hacen falta?',
            pasos: [
              p(T`Dos que dan $3$ y tres que reciben $2$: $2 \cdot 3 = 3 \cdot 2 = 6$.`, '¿Por qué 6?', 'Es el primer número que está en la tabla del 3 y en la del 2.')
            ],
            cierre: 'No sobra ni falta una moneda. Con electrones, igual.'
          },
          metodo: {
            t: 'Electrones por átomo, por átomos que cambian, e igualar.',
            pasos: [
              p('Calcula cuánto cambia el número de cada elemento.', '¿Con signo?', 'No. Cuenta los electrones: la distancia entre los dos números.'),
              p('Multiplica por los átomos que cambian en la fórmula.', '¿Por qué se olvida este paso?', T`Porque se mira un átomo solo. $\ce{Cl2}$ tiene dos.`),
              p('Iguala con el mínimo común múltiplo.', '¿Qué obtengo?', 'Los coeficientes de las sustancias que cambian.'),
              p('Completa lo demás por tanteo.', '¿Qué ajusto al final?', 'El H y el O, como siempre.')
            ],
            conecta: 'Es el mismo tanteo, con los primeros números ya resueltos.'
          },
          ejemplo2: {
            cambia: 'ahora es una reacción real',
            t: T`Balancea $\ce{Al + HCl -> AlCl3 + H2}$.`,
            pasos: [
              p(T`Al: $0 \to +3$, pierde $3$. H: $+1 \to 0$, gana $1$.`, '¿Y el cloro?', T`Sigue en $-1$. No participa del cambio.`),
              p(T`Cada $\ce{H2}$ necesita $2$ electrones. El común de $3$ y $2$ es $6$.`, '¿Por qué 2 y no 1?', T`Porque $\ce{H2}$ tiene dos átomos.`),
              p(T`$2$ Al y $3\,\ce{H2}$. Entonces $6\,\ce{HCl}$ y $2\,\ce{AlCl3}$.`, '¿Cómo lo compruebo?', T`Cl: $6$ a la izquierda y $2 \cdot 3 = 6$ a la derecha.`)
            ],
            cierre: T`$\ce{2Al + 6HCl -> 2AlCl3 + 3H2}$. Pasan $6$ electrones.`
          },
          error: 'Dar los electrones de un átomo cuando piden los de toda la ecuación.',
          fichas: ['balanceo-redox', 'oxidante-reductor', 'balanceo-tanteo'],
          truco: 'Comprueba por los dos lados: los perdidos y los ganados tienen que dar el mismo número.',
          ahora: { q: T`En $\ce{4Fe + 3O2 -> 2Fe2O3}$, ¿cuántos electrones se transfieren?`, sol: [T`Cada Fe pierde $3$ y son $4$: $4 \cdot 3 = 12$.`, T`Control con O: $6$ átomos por $2$, también $12$.`] }
        }
      ],
      qu44: [
        {
          t: 'La ecuación es una receta en moles',
          para: 'Este puente resuelve todos los problemas de la unidad. No hay otro truco escondido.',
          palabras: [['Relación molar', 'cuántos moles de una sustancia van con los de otra.'], ['Estequiometría', 'calcular cantidades con una ecuación.']],
          concreto: {
            t: 'Un sánduche lleva 2 panes y 1 queso. Tienes 10 panes. ¿Cuántos quesos usas?',
            pasos: [
              p(T`$10 \cdot \dfrac{1}{2} = 5$ quesos.`, '¿Por qué un medio?', 'Es un queso por cada dos panes.')
            ],
            cierre: 'La receta da la proporción. Tú pones la cantidad.'
          },
          metodo: {
            t: 'Lo que busco arriba, lo que tengo abajo.',
            pasos: [
              p('Comprueba que la ecuación esté balanceada.', '¿Qué pasa si no lo está?', 'La receta es falsa y todo sale mal.'),
              p('Lee los coeficientes de las dos sustancias.', '¿Y si no hay número?', 'Vale 1.'),
              p('Multiplica tus moles por la fracción.', '¿Cómo sé si va al derecho?', 'Los moles de lo que tienes se cancelan. Queda lo que buscas.')
            ],
            conecta: 'Es una regla de tres con los coeficientes.'
          },
          ejemplo2: {
            cambia: 'ahora es una reacción',
            t: T`$\ce{N2 + 3H2 -> 2NH3}$. ¿Cuántos moles de $\ce{NH3}$ dan $6$ mol de $\ce{H2}$?`,
            pasos: [
              p(T`$6 \cdot \dfrac{2}{3} = 4$ mol.`, '¿Por qué 2 arriba?', T`Es el coeficiente del $\ce{NH3}$, lo que busco.`),
              p('Tiene sentido: sale menos de lo que entra.', '¿Se perdieron moles?', 'Los moles no se conservan. Se conservan los átomos y la masa.')
            ],
            cierre: 'Salen 4 moles.'
          },
          error: T`Leer los coeficientes en gramos. No son «3 g de $\ce{H2}$»: son $3$ moles.`,
          fichas: ['relacion-molar', 'leer-ecuacion', 'regla-de-tres'],
          truco: 'Antes de calcular, pregúntate si debe salir más o menos. Si no coincide, la fracción va al revés.',
          ahora: { q: T`$\ce{2H2 + O2 -> 2H2O}$. ¿Cuántos moles de $\ce{O2}$ hacen falta para $5$ mol de agua?`, sol: [T`$5 \cdot \dfrac{1}{2} = 2{,}5$ mol de $\ce{O2}$.`] }
        },
        {
          t: 'De gramos a gramos',
          para: 'Es la pregunta clásica. Tiene tres tramos y siempre son los mismos.',
          palabras: [['Cadena', 'conversiones escritas una detrás de otra.']],
          concreto: {
            t: 'Quieres ir de un barrio a otro. No hay bus directo: todos pasan por la estación central.',
            pasos: [
              p('Subes, cambias de línea y bajas.', '¿Quién es la estación?', 'El mol. Los gramos llegan ahí y de ahí salen.')
            ],
            cierre: 'Gramos → moles → moles → gramos. Tres tramos.'
          },
          metodo: {
            t: 'Divide, cambia de sustancia, multiplica.',
            pasos: [
              p('Gramos de lo que tienes, para su masa molar.', '¿Uso el coeficiente en la masa molar?', 'No. La masa molar es de una sola fórmula. El coeficiente entra en el tramo del medio.'),
              p('Multiplica por la relación molar.', '¿Es aquí donde cambio de sustancia?', 'Sí. Es el único tramo donde se puede.'),
              p('Multiplica por la masa molar de lo que buscas.', '¿Y si piden litros o moléculas?', T`Cambia solo el final: por $22{,}4$ o por $6{,}02 \times 10^{23}$.`)
            ],
            conecta: 'Los dos extremos ya los sabes de la lección del mol.'
          },
          ejemplo2: {
            cambia: 'ahora con números',
            t: T`$\ce{2Mg + O2 -> 2MgO}$. ¿Cuánto $\ce{MgO}$ sale de $12$ g de Mg?`,
            pasos: [
              p(T`Moles de Mg: $\dfrac{12}{24} = 0{,}5$.`, '¿Uso 48, por el 2 de adelante?', T`No. El Mg pesa $24$ g/mol siempre.`),
              p(T`Moles de $\ce{MgO}$: $0{,}5 \cdot \dfrac{2}{2} = 0{,}5$.`, '¿Puedo saltarme este paso si da igual?', 'Escríbelo siempre. El día que no dé igual, lo agradecerás.'),
              p(T`Masa: $0{,}5 \cdot 40 = 20$ g.`, '¿Por qué pesa más que el Mg?', T`Se le sumaron $8$ g de oxígeno del aire.`)
            ],
            cierre: 'Salen 20 g de óxido de magnesio.'
          },
          error: 'Usar los coeficientes con los gramos, saltándose la estación central.',
          fichas: ['relacion-molar', 'moles-gramos', 'masa-molar', 'gas-en-reaccion'],
          truco: 'Calcula primero los moles del dato. Casi siempre es un número redondo y lo demás sale mentalmente.',
          ahora: { q: T`$\ce{CaCO3 -> CaO + CO2}$. ¿Cuánto $\ce{CO2}$ sale de $50$ g de $\ce{CaCO3}$?`, sol: [T`$\dfrac{50}{100} = 0{,}5$ mol. Relación $1$ a $1$: $0{,}5$ mol de $\ce{CO2}$.`, T`$0{,}5 \cdot 44 = 22$ g.`] }
        },
        {
          t: 'Reactivo limitante y sobrante',
          para: 'Si te dan dos cantidades, una sobra. Casi todos eligen la equivocada.',
          palabras: [['Limitante', 'el que se acaba primero.'], ['En exceso', 'el que sobra.']],
          concreto: {
            t: 'Sánduche: 2 panes, 3 tomates y 1 queso. Hay 10 panes, 12 tomates y 5 quesos.',
            pasos: [
              p(T`¿Para cuántos alcanza cada uno? $\dfrac{10}{2} = 5$, $\dfrac{12}{3} = 4$, $\dfrac{5}{1} = 5$.`, '¿Por qué se divide?', 'Para saber cuántos sánduches permite cada ingrediente.'),
              p('Limita el tomate: solo salen 4.', '¿No había más tomates que nada?', 'Sí. Y aun así es el primero en acabarse, porque se gastan de tres en tres.')
            ],
            cierre: 'No limita el que hay menos. Limita el que alcanza para menos.'
          },
          metodo: {
            t: 'A moles, entre su coeficiente, el menor limita.',
            pasos: [
              p('Pasa los dos reactivos a moles.', '¿No se puede con gramos?', 'No. Cada sustancia pesa distinto.'),
              p('Divide cada uno para su coeficiente.', '¿Qué significa el resultado?', 'Cuántas veces alcanza para hacer la reacción.'),
              p('El menor es el limitante. Calcula todo con él.', '¿Y el otro?', 'Solo sirve para saber cuánto sobra: lo que había menos lo que se gastó.')
            ],
            conecta: 'Son los sánduches, con moles en lugar de panes.'
          },
          ejemplo2: {
            cambia: 'ahora se parte de gramos',
            t: T`$\ce{N2 + 3H2 -> 2NH3}$ con $28$ g de $\ce{N2}$ y $3$ g de $\ce{H2}$.`,
            pasos: [
              p(T`Moles: $\dfrac{28}{28} = 1$ y $\dfrac{3}{2} = 1{,}5$.`, '¿Limita el de menos moles?', 'Todavía no se sabe. Falta el coeficiente.'),
              p(T`Entre el coeficiente: $\dfrac{1}{1} = 1$ y $\dfrac{1{,}5}{3} = 0{,}5$. Limita el $\ce{H2}$.`, '¿Aunque tenga más moles?', 'Sí. Se gasta de tres en tres.'),
              p(T`$\ce{NH3}$: $1{,}5 \cdot \dfrac{2}{3} = 1$ mol, $17$ g.`, T`¿Uso el $\ce{N2}$ para algo?`, T`Para el sobrante. Se gastan $0{,}5$ mol y quedan $0{,}5$: $14$ g.`)
            ],
            cierre: T`Control: $28 + 3 = 31$ y $17 + 14 = 31$. La masa cuadra.`
          },
          error: 'Elegir el de menos gramos o el de menos moles, sin dividir para el coeficiente.',
          fichas: ['reactivo-limitante', 'tabla-icf', 'relacion-molar'],
          truco: '¿Aparecen dos cantidades de reactivos en el enunciado? Es limitante, aunque no usen la palabra.',
          ahora: { q: T`$\ce{2H2 + O2 -> 2H2O}$ con $4$ mol de $\ce{H2}$ y $3$ mol de $\ce{O2}$. ¿Qué limita y qué sobra?`, sol: [T`$\dfrac{4}{2} = 2$ y $\dfrac{3}{1} = 3$. Limita el $\ce{H2}$.`, T`Se gastan $2$ mol de $\ce{O2}$. Sobra $1$.`] }
        },
        {
          t: 'Pureza y rendimiento',
          para: 'En la vida real los materiales vienen sucios y algo se pierde. Son dos porcentajes, en dos lugares.',
          palabras: [['Pureza', 'qué parte del reactivo sirve.'], ['Rendimiento teórico', 'lo máximo que puede salir.'], ['Rendimiento real', 'lo que salió.']],
          concreto: {
            t: 'Compras 10 libras de papas. 2 están dañadas. Con el resto deberían salir 40 fundas, y salen 30.',
            pasos: [
              p(T`Sirven $8$ de $10$: el $80\,\%$.`, '¿Cuándo descarto las dañadas?', 'Al principio, antes de cocinar. Eso es la pureza.'),
              p(T`$\dfrac{30}{40} = 0{,}75$: el $75\,\%$.`, '¿Por qué no salieron 40?', 'Algo se quemó o se quedó en la olla. Eso es el rendimiento.')
            ],
            cierre: 'Pureza a la entrada. Rendimiento a la salida.'
          },
          metodo: {
            t: '¿El porcentaje habla del reactivo o del producto?',
            pasos: [
              p('Del reactivo: multiplícalo al principio.', '¿Qué palabras lo avisan?', '«Impuro», «mineral con» o «al 80 %».'),
              p('Haz el camino de gramos a gramos.', '¿Con qué masa?', 'Con la masa pura. Lo demás no reacciona.'),
              p('Del producto: úsalo al final.', '¿Qué palabras lo avisan?', '«Se obtuvieron», «se recogen» o «rendimiento».')
            ],
            conecta: 'El centro no cambia. Solo se agrega un paso antes o uno después.'
          },
          ejemplo2: {
            cambia: 'están los dos porcentajes',
            t: T`$125$ g de caliza con $80\,\%$ de $\ce{CaCO3}$. Rendimiento, $90\,\%$. ¿Cuánto $\ce{CaO}$ sale?`,
            pasos: [
              p(T`Masa pura: $125 \cdot 0{,}80 = 100$ g. Es $1$ mol.`, '¿Qué pasa con los otros 25 g?', 'Son piedra que no reacciona.'),
              p(T`$\ce{CaCO3 -> CaO + CO2}$: $1$ mol de $\ce{CaO}$, $56$ g.`, '¿Es lo que obtengo?', 'Es lo máximo posible. Falta el rendimiento.'),
              p(T`Real: $56 \cdot 0{,}90 = 50{,}4$ g.`, '¿Puede salir más de 56?', 'No. Si la balanza marca más, el producto está mojado o sucio.')
            ],
            cierre: 'Salen 50,4 g.'
          },
          error: 'Dividir al revés, o comparar el producto con los gramos del reactivo.',
          fichas: ['pureza', 'rendimiento-porcentual', 'porcentaje'],
          truco: 'Los dos porcentajes achican el resultado. Si tu respuesta creció, dividiste donde había que multiplicar.',
          ahora: { q: 'El cálculo dice 40 g de producto y se pesan 34 g. ¿Cuál es el rendimiento?', sol: [T`$\dfrac{34}{40} \cdot 100 = 85\,\%$.`] }
        }
      ]
    },

    // ---------- Explicaciones paso a paso ----------
    expl: {
      'qu43-1': { piden: 'El tipo de reacción.', f: 'tipos-de-reaccion', metodo: 'Cuenta sustancias a cada lado. Después busca un elemento solo.',
        pasos: [p('Cuenta cuántas sustancias hay antes y después.', '¿Qué me dice ese número?', 'Un solo producto: síntesis. Un solo reactivo: descomposición. Dos y dos: algo cambió de pareja.')],
        truco: T`Mira primero si salen $\ce{CO2}$ y $\ce{H2O}$ con $\ce{O2}$ entre los reactivos: combustión.` },
      'qu43-2': { piden: 'El número delante de esa sustancia.', f: 'balanceo-tanteo', metodo: 'Balancea toda la ecuación. Después lee el número.',
        pasos: [p('Iguala los átomos cambiando solo los números grandes.', '¿Por qué no cambio los pequeños?', 'El subíndice es parte de la sustancia. Si lo cambias, es otra.')],
        truco: 'Al final, revisa si todos los coeficientes se dejan dividir por un mismo número.' },
      'qu43-3': { piden: 'La ecuación que corresponde al dibujo.', f: 'leer-ecuacion', metodo: 'Cuenta moléculas de cada clase y simplifica.',
        pasos: [p('Escribe la ecuación con sus coeficientes mínimos.', '¿Por qué no uso los números del dibujo?', 'El dibujo muestra la reacción varias veces. La receta se escribe una sola vez.'), p('Pasa el dibujo a números y divide.', '¿Cuento átomos o moléculas?', 'Moléculas: grupos de esferas unidas.')],
        truco: 'Fíjate en los elementos en pareja. Una opción con O suelto no sirve.' },
      'qu43-4': { piden: 'Lo que marca la balanza al final.', f: 'conservacion-masa', metodo: '¿Cerrado o abierto? Ahí está la pregunta.',
        pasos: [p('Mira si se forma un gas.', '¿Por qué importa el gas?', 'Es lo único que puede salir del recipiente.'), p('Calcula cuánto pesa ese gas.', '¿Un gas pesa?', 'Sí. Está hecho de átomos, como todo.'), p('Cerrado: no cambia. Abierto: resta el gas.', '¿Se destruyó materia?', 'No. El gas está fuera de la balanza.')],
        truco: 'Recipiente cerrado: no calcules nada. La respuesta es la masa inicial.' },
      'qu43-5': { piden: 'Qué significa el símbolo.', f: 'leer-ecuacion', metodo: 'Es la inicial del estado, en español.',
        pasos: [p('Une la letra con su palabra.', '¿En qué se diferencian (l) y (ac)?', '(l) es un líquido puro. (ac) es algo disuelto en agua.')],
        truco: 'La sal derretida es (l). La sal en la sopa es (ac).' },
      'qu43-6': { piden: 'Cuántos átomos de ese elemento hay.', f: 'leer-formula-quimica', metodo: 'Coeficiente por subíndice. Si hay paréntesis, también por ese número.',
        pasos: [p('Multiplica todos los números que afectan al elemento.', '¿Y si no tiene número?', 'Vale 1.')],
        truco: 'Se multiplica, nunca se suma. Tres cajas de dos zapatos son seis.' },
      'qu43-7': { piden: 'La suma de todos los números de adelante.', f: 'balanceo-tanteo', metodo: 'Balancea primero y suma después.',
        pasos: [p('Balancea la ecuación.', '¿Por dónde empiezo?', 'Por el elemento que está en una sola sustancia de cada lado.'), p('Suma los coeficientes.', '¿Cuento los que no se ven?', 'Sí. Si no hay número, vale 1.')],
        truco: 'El fallo más común es olvidar los unos invisibles.' },
      'qu43-8': { piden: 'La ecuación bien balanceada.', f: 'balanceo-tanteo', metodo: 'No balancees: comprueba cada opción.',
        pasos: [p('Cuenta átomo por átomo en los dos lados.', '¿Y si dos opciones cumplen?', 'Gana la de números más pequeños.')],
        truco: 'Cuenta el oxígeno de cada opción. Es el que más falla y descarta rápido.' },
      'qu43-9': { piden: 'La ecuación de letras de ese elemento.', f: 'balanceo-algebraico', metodo: 'Subíndice por letra, igual en los dos lados.',
        pasos: [p('Escribe la ecuación balanceada para comprobar.', '¿La necesito para responder?', 'No, pero sirve de control: al reemplazar las letras, la igualdad se cumple.'), p('Busca el elemento en cada sustancia.', '¿Qué hago si está en dos productos?', 'Suma los dos términos en ese lado.')],
        truco: 'Tapa las sustancias que no tienen ese elemento. Lo que queda es la ecuación.' },
      'qu43-10': { piden: 'Si la ecuación del estudiante está bien.', f: 'balanceo-tanteo', metodo: 'Tres revisiones: fórmulas, átomos y números mínimos.',
        pasos: [p('Compara la ecuación del estudiante con la correcta.', '¿Qué reviso primero?', 'Las fórmulas. Si cambió un subíndice, ya no importa si los átomos cuadran.')],
        truco: 'Hazlo en ese orden. El primer fallo que encuentres es la respuesta.' },
      'qu43-11': { piden: 'El número de oxidación de un elemento.', f: 'reglas-numero-oxidacion', metodo: 'Escribe los que sabes, llama x al otro y suma.',
        pasos: [p('Plantea la suma y despeja.', '¿A qué se iguala?', 'A cero si es un compuesto. A la carga si es un ion.')],
        truco: T`Cuidado con el H junto a un metal, como en $\ce{CaH2}$: ahí vale $-1$.` },
      'qu43-12': { piden: 'El reactivo que cumple ese papel.', f: 'oxidante-reductor', metodo: 'Sube: se oxida y es reductor. Baja: se reduce y es oxidante.',
        pasos: [p('Revisa la ecuación.', '¿Busco en los productos?', 'No. El agente siempre es un reactivo.'), p('Mira qué números suben y cuáles bajan.', '¿Por dónde empiezo?', T`Por los elementos solos: valen $0$ y siempre cambian.`)],
        truco: 'Lee la pregunta dos veces: «se oxida» y «agente oxidante» son contrarios.' },
      'qu43-13': { piden: 'El tipo de reacción del dibujo.', f: 'tipos-de-reaccion', metodo: 'Cuenta clases de moléculas antes y después.',
        pasos: [p('Pasa el dibujo a una ecuación.', '¿Cuento todas las moléculas?', 'Para el tipo basta contar cuántas clases distintas hay.')],
        truco: 'Una sola clase después: síntesis. Una sola clase antes: descomposición.' },
      'qu43-14': { piden: 'Los electrones que pasan en toda la ecuación.', f: 'balanceo-redox', metodo: 'Electrones por átomo, por cuántos átomos cambian.',
        pasos: [p('Comprueba que la ecuación esté balanceada.', '¿Para qué, si ya la dan así?', 'De los coeficientes sale cuántos átomos cambian.'), p('Halla el cambio de cada elemento.', '¿Qué hago con los que no cambian?', 'Ignóralos.'), p('Multiplica por los átomos que cambian.', T`¿En $\ce{MnO2 + 4HCl}$ cambian los cuatro Cl?`, T`No. Solo los dos que acaban en $\ce{Cl2}$. Los otros siguen en $-1$.`)],
        truco: 'Haz la cuenta con la especie más simple y comprueba con la otra.' },
      'qu43-15': { piden: 'El coeficiente de una sustancia.', f: 'balanceo-redox', metodo: 'Iguala electrones y termina por tanteo.',
        pasos: [p('Esta es la ecuación final, ya balanceada.', '¿Por qué aparece primero?', 'Para que compares cada paso con ella.'), p('Halla cuántos electrones cambia cada átomo.', '¿Cuáles cambian?', 'Los que tienen distinto número en cada lado.'), p('Iguala los electrones.', '¿Con qué número?', 'Con el más pequeño que está en las dos tablas.')],
        truco: 'Si tienes opciones, prueba la tuya contando H y O. Descarta en segundos.' },
      'qu43-16': { piden: 'El agente de una reacción más larga.', f: 'oxidante-reductor', metodo: 'Busca qué cambia y en qué reactivo estaba.',
        pasos: [p('Revisa la ecuación.', '¿Puede haber un solo reactivo?', 'Sí. Entonces esa sustancia hace los dos papeles.'), p('Mira qué sube y qué baja.', '¿Respondo con el elemento?', 'No. El agente es la sustancia completa que lo contiene.')],
        truco: 'En una descomposición con cambio de números, el único reactivo es oxidante y reductor.' },
      'qu43-17': { piden: 'La ecuación, sin contar lo que sobró.', f: 'leer-ecuacion', metodo: 'Quita el sobrante y simplifica.',
        pasos: [p('Escribe la receta con números mínimos.', '¿El sobrante va en la ecuación?', 'No. Lo que no reaccionó no es parte de la receta.'), p('Resta: lo que había menos lo que sobró.', '¿Cómo reconozco lo que sobró?', 'Tiene un círculo punteado y es igual antes y después.')],
        truco: 'Si un reactivo aparece también al final, réstalo.' },
      'qu44-1': { piden: 'Los moles de otra sustancia de la reacción.', f: 'relacion-molar', metodo: 'Busco arriba, tengo abajo.',
        pasos: [p('Lee los coeficientes de las dos sustancias.', '¿Hay que balancear?', 'Ya está balanceada. Compruébalo de un vistazo.'), p('Multiplica por la fracción de coeficientes.', '¿Hace falta la masa molar?', 'No. Tienes moles y piden moles.')],
        truco: 'Mira si el coeficiente de lo que buscas es mayor o menor. Así sabes si la respuesta crece.' },
      'qu44-2': { piden: 'Qué cuenta el número grande.', f: 'leer-ecuacion', metodo: 'Cuenta moléculas o moles. Nunca gramos.',
        pasos: [p('Ubica el número en la ecuación.', '¿Y si estuviera abajo?', 'Sería un subíndice: átomos dentro de una molécula.')],
        truco: 'Si una opción dice «gramos», descártala.' },
      'qu44-3': { piden: 'Cuántas partículas de producto salen.', f: 'relacion-molar', metodo: 'Cuenta un reactivo y usa los coeficientes.',
        pasos: [p('Cuenta y multiplica por la relación.', '¿Qué reactivo cuento?', 'Cualquiera. El dibujo trae la proporción exacta y los dos dan lo mismo.')],
        truco: 'Cuenta el que tenga menos partículas. Te equivocas menos.' },
      'qu44-4': { piden: 'La fracción correcta entre dos sustancias.', f: 'relacion-molar', metodo: 'Arriba lo que buscas, abajo lo que tienes. En moles.',
        pasos: [p('Toma los coeficientes de las dos sustancias.', '¿Cuál va arriba?', 'La que viene después de «en moles de»: es a donde quieres llegar.')],
        truco: 'Tacha las opciones en gramos. Después mira cuál está abajo.' },
      'qu44-5': { piden: 'La masa de otra sustancia.', f: 'relacion-molar', metodo: 'Gramos → moles → moles → gramos.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Puedo usarla con los gramos?', 'No. Solo vale en moles.'), p('Calcula las dos masas molares.', '¿Las multiplico por el coeficiente?', 'No. El coeficiente entra en la relación molar.'), p('Encadena los tres tramos.', '¿Cómo sé si está bien?', 'Se cancela todo y quedan los gramos de lo que piden.')],
        truco: 'Haz primero los moles del dato. Suele salir un número fácil.' },
      'qu44-6': { piden: 'Cuántas moléculas de producto salen.', f: 'relacion-molar', metodo: 'El mismo camino, con Avogadro al final.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Qué números uso?', 'Los coeficientes de la que tienes y de la que buscas.'), p('Calcula la masa molar del dato.', '¿Y la del producto?', 'No hace falta. No piden gramos de producto.'), p('Encadena los tres tramos.', '¿Por qué ahora se multiplica por Avogadro?', 'Pasas de paquetes a piezas.')],
        truco: T`$0{,}5$ mol son $3{,}01 \times 10^{23}$. Memorízalo: aparece mucho.` },
      'qu44-7': { piden: 'Cuál se acaba primero.', f: 'reactivo-limitante', metodo: 'Moles entre coeficiente. El menor limita.',
        pasos: [p('Lee los coeficientes de los reactivos.', '¿Para qué sirven aquí?', 'Dicen cuánto se gasta de cada uno en cada vuelta.'), p('Calcula las masas molares.', '¿No alcanza con mirar los gramos?', 'No. El de menos gramos puede ser el que sobra.'), p('Arma la tabla en moles.', '¿Qué fila me da el limitante?', 'La final: el que llega a cero.'), p('Compara los dos cocientes.', '¿Qué significa el menor?', 'Que ese reactivo alcanza para menos vueltas.')],
        truco: 'Los productos no pueden ser el limitante. Descártalos.' },
      'qu44-8': { piden: 'Quién se acaba y cuánto sobra.', f: 'reactivo-limitante', metodo: 'Cuenta, divide para el coeficiente y resta.',
        pasos: [p('Divide y calcula el sobrante.', '¿El sobrante es lo que reaccionó?', 'No. Es lo que había menos lo que reaccionó.')],
        truco: 'Tacha en el dibujo grupos completos de la receta. Lo que quede sin tachar es la respuesta.' },
      'qu44-9': { piden: 'El rendimiento en porcentaje.', f: 'rendimiento-porcentual', metodo: 'Calcula el máximo teórico. Después, real entre teórico.',
        pasos: [p('Lee la relación entre reactivo y producto.', '¿El dato del laboratorio se usa aquí?', 'Todavía no. Primero va lo teórico.'), p('Calcula las masas molares.', '¿De cuáles?', 'Del reactivo que se pesó y del producto.'), p('Halla la masa teórica.', '¿Qué es esa masa?', 'Lo máximo que puede salir si nada se pierde.'), p('Divide la real para la teórica.', '¿Y si sale más de 100?', 'La invertiste. Lo real va arriba.')],
        truco: 'Lo teórico siempre va abajo, porque es el total.' },
      'qu44-10': { piden: 'El producto de una muestra impura.', f: 'pureza', metodo: 'Quita lo que no sirve. Después, gramos a gramos.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Las impurezas entran en la ecuación?', 'No. No reaccionan.'), p('Calcula las masas molares.', '¿Hay una para la mezcla?', 'No. Solo la sustancia pura tiene masa molar.'), p('Convierte la masa pura en producto.', '¿Por qué no uso toda la muestra?', 'Contarías gramos que no reaccionan.'), p('La masa pura sale de multiplicar por la pureza.', '¿Multiplico o divido?', 'Multiplica: la parte útil es menor que la muestra.')],
        truco: 'Si usas la masa completa, te sale una opción que está ahí. Es la trampa.' },
      'qu44-11': { piden: 'Cuánto reactivo hace falta.', f: 'relacion-molar', metodo: 'Empieza en el producto y camina hacia el reactivo.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Puedo ir de derecha a izquierda?', 'Sí. La proporción vale en los dos sentidos.'), p('Calcula las dos masas molares.', '¿Cuál va primero?', 'La de lo que tienes como dato: el producto.'), p('Encadena los tres tramos.', '¿Qué va arriba en el del medio?', 'El coeficiente del reactivo, porque es lo que buscas.')],
        truco: 'Escribe «tengo» y «busco» sobre las fórmulas antes de empezar.' },
      'qu44-12': { piden: 'El máximo de producto, con dos reactivos.', f: 'reactivo-limitante', metodo: 'Halla el limitante. Calcula el producto solo con él.',
        pasos: [p('Lee los coeficientes.', '¿Cuáles uso?', 'Los de los dos reactivos y el del producto que piden.'), p('Calcula las masas molares.', '¿Por qué tres?', 'Dos para pasar a moles y una para volver a gramos.'), p('Pasa el primer reactivo a moles.', '¿Todavía no sé cuál limita?', 'No. Hacen falta los dos.'), p('Pasa el segundo reactivo a moles.', '¿Y ahora?', 'Divide cada uno para su coeficiente. El menor limita.'), p('Mira en la tabla cuál llega a cero.', '¿Qué dice esa tabla?', 'Lo que había, lo que se gastó y lo que queda, en moles.'), p('Convierte el limitante en producto.', '¿Y si uso el otro?', 'Supones un reactivo que no tienes. Te sale demasiado.')],
        truco: 'Calcula el producto con cada reactivo. El menor resultado es la respuesta.' },
      'qu44-13': { piden: 'Los gramos que sobran.', f: 'tabla-icf', metodo: 'Halla el limitante, mira cuánto gastó del otro y resta.',
        pasos: [p('Lee los coeficientes.', '¿Para qué?', 'Para saber cuánto se gasta de cada reactivo.'), p('Calcula las masas molares.', '¿También la del producto?', 'No. La pregunta es solo de reactivos.'), p('Calcula cuánto del otro reactivo se gasta.', '¿Esa es la respuesta?', 'No. Es lo que reaccionó. Falta restar.'), p('Ubica el sobrante en la fila final.', '¿Qué reactivo mira la pregunta?', 'El que no llega a cero.'), p('Pasa los moles que sobran a gramos.', '¿Cómo compruebo?', 'Suma todo lo del final. Da la misma masa que al inicio.')],
        truco: 'Lee la última palabra: «reacciona» y «sobra» son opciones distintas.' },
      'qu44-14': { piden: 'El rendimiento, con dos reactivos.', f: 'rendimiento-porcentual', metodo: 'Limitante, masa teórica y real entre teórica.',
        pasos: [p('Lee los coeficientes.', '¿Por qué hay limitante aquí?', 'Porque dan las cantidades de dos reactivos.'), p('Calcula las masas molares.', '¿Cuáles necesito?', 'Las de los dos reactivos y la del producto.'), p('Halla la masa teórica con el limitante.', '¿Por qué no con el otro?', 'El que sobra no decide cuánto sale.'), p('Comprueba el limitante en la tabla.', '¿Cómo lo reconozco?', 'Su final es cero.'), p('Divide la real para la teórica.', '¿Dónde entra el dato del laboratorio?', 'Solo aquí, arriba.')],
        truco: 'Son dos problemas conocidos, uno detrás del otro. Resuélvelos por separado.' },
      'qu44-15': { piden: 'La masa que sale de verdad.', f: 'pureza', metodo: 'Pureza al inicio y rendimiento al final.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Los porcentajes cambian la ecuación?', 'No. Uno va antes y el otro después.'), p('Calcula las masas molares.', '¿De qué sustancias?', 'Del reactivo puro y del producto.'), p('Convierte la masa pura en masa teórica.', '¿Ya es la respuesta?', 'No. Falta aplicar el rendimiento.'), p('La masa pura sale de la muestra por la pureza.', '¿Y el rendimiento?', 'Multiplica al final la masa teórica por su fracción.')],
        truco: T`Los dos porcentajes se multiplican. $40\,\%$ y $80\,\%$ juntos son $0{,}40 \cdot 0{,}80 = 0{,}32$.` },
      'qu44-16': { piden: 'Por qué la balanza marca de más.', f: 'rendimiento-porcentual', metodo: 'El teórico es el tope. Si lo pasas, no todo es producto.',
        pasos: [p('Calcula las masas molares.', '¿Para qué, si es una pregunta de concepto?', 'Para confirmar el máximo que da el enunciado.'), p('Comprueba el máximo teórico.', '¿Se puede superar?', 'No. No hay átomos para más producto.')],
        truco: 'Más del 100 % significa agua, impurezas o un error al pesar. Nunca «mejor reacción».' },
      'qu44-17': { piden: 'La pureza, con dos lecturas de balanza.', f: 'pureza', metodo: 'La diferencia es el gas. Con él se halla lo puro.',
        pasos: [p('Mira qué gases se forman.', '¿Por qué los gases?', 'Son lo que se va de la balanza.'), p('Calcula las masas molares.', '¿También la del gas?', 'Sí. Sirve para pasar la diferencia a moles.'), p('Resta, pasa a moles y vuelve al reactivo.', '¿Por qué lo que queda no sirve?', 'Mezcla el producto sólido con las impurezas.')],
        truco: 'Al final divide lo puro para la muestra inicial, no para lo que quedó.' },
      'qu44-18': { piden: 'Los litros de gas que se forman.', f: 'gas-en-reaccion', metodo: 'El camino de siempre. Al final, por 22,4.',
        pasos: [p('Lee la relación entre el reactivo y el gas.', '¿El 22,4 depende del gas?', 'No. Vale para cualquiera a 0 °C y 1 atm.'), p('Calcula la masa molar del reactivo.', '¿Y la del gas?', 'No hace falta. No piden gramos.'), p('Encadena los tres tramos.', '¿Qué cambia respecto a gramos a gramos?', 'Solo el último número.')],
        truco: 'Halla los moles de gas y compara: medio mol son 11,2 L; dos moles, 44,8 L.' }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
