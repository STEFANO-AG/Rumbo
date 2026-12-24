/* Rumbo · Química, Unidad 4, primera parte (qu41–qu42): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u4.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'masas-frecuentes': {
        t: 'Masas atómicas y molares más usadas', tema: 'qu41', exam: 'EPN',
        que: 'Son las masas redondeadas que aparecen en casi todos los ejercicios de estequiometría.',
        cuando: 'Calculas una masa molar y quieres ir rápido.',
        como: ['Busca cada elemento.', 'Multiplica por su subíndice y suma.', 'Si la pregunta da las masas, usa las de la pregunta.'],
        tabla: { cab: ['Elemento', 'g/mol', 'Elemento', 'g/mol', 'Compuesto', 'g/mol'], filas: [['H', '1', 'S', '32', T`$\ce{H2O}$`, '18'], ['C', '12', 'Cl', '35,5', T`$\ce{NH3}$`, '17'], ['N', '14', 'K', '39', T`$\ce{CO2}$`, '44'], ['O', '16', 'Ca', '40', T`$\ce{NaCl}$`, '58,5'], ['Na', '23', 'Fe', '56', T`$\ce{CaO}$`, '56'], ['Mg', '24', 'Cu', '63,5', T`$\ce{H2SO4}$`, '98'], ['Al', '27', 'Zn', '65', T`$\ce{CaCO3}$`, '100'], ['P', '31', 'Ag', '108', T`$\ce{C6H12O6}$`, '180']] },
        porque: 'Con masas redondeadas, las cuentas salen a mano. El error es menor que la distancia entre las opciones.',
        ejemplo: T`$\ce{CaCO3}$: $40 + 12 + 3 \cdot 16 = 100$.`,
        error: T`Confundir la masa con el número atómico. Para el carbono se usa $12$, no $6$.`,
        truco: 'Memoriza primero H, C, N y O. Con esos cuatro resuelves la mitad de los ejercicios.',
        rel: ['masa-molar', 'moles-gramos', 'simbolos-frecuentes']
      },
      'mol-avogadro': {
        t: 'El mol y el número de Avogadro', tema: 'qu41', exam: 'EPN',
        formula: T`N = n \cdot N_A`,
        letras: [[T`$N$`, 'número de partículas'], [T`$n$`, 'cantidad de moles'], [T`$N_A$`, T`número de Avogadro: $6{,}02 \times 10^{23}$ partículas en cada mol`]],
        que: 'El mol es un paquete para contar, como la docena. Un paquete trae 602 mil trillones de partículas.',
        cuando: 'Pasas de moles a moléculas o átomos, o al revés.',
        como: ['¿Tienes moles y piden partículas? Multiplica.', '¿Tienes partículas y piden moles? Divide.', '¿Piden átomos de un elemento? Multiplica también por su subíndice.'],
        porque: 'Las partículas son demasiado pequeñas para contarlas de una en una.',
        ejemplo: T`$2$ mol de agua: $2 \cdot 6{,}02 \times 10^{23} = 1{,}204 \times 10^{24}$ moléculas.`,
        error: T`Dar moléculas cuando piden átomos. En $1$ mol de $\ce{H2O}$ hay $2$ mol de átomos de H.`,
        truco: 'Muchas partículas, exponente positivo. Si te sale un exponente negativo, dividiste en vez de multiplicar.',
        rel: ['moles-gramos', 'notacion-cientifica', 'leer-formula-quimica']
      },
      'masa-molar': {
        t: 'Masa molar', tema: 'qu41', exam: 'EPN',
        formula: T`M = \text{suma de (subíndice} \cdot \text{masa atómica)}`,
        letras: [[T`$M$`, 'masa molar, en g/mol']],
        que: 'Es lo que pesa un mol de la sustancia, en gramos.',
        cuando: 'En todo cálculo que tenga gramos.',
        como: ['Anota cada elemento y cuántos átomos tiene.', 'El número de afuera de un paréntesis multiplica a todo lo de adentro.', 'Multiplica por la masa atómica y suma.', 'Si es un hidrato, suma también el agua.'],
        porque: 'Una molécula pesa lo que pesan sus átomos juntos. Un mol de moléculas, igual.',
        ejemplo: T`$\ce{Ca(OH)2}$: $40 + 2 \cdot 16 + 2 \cdot 1 = 74$ g/mol.`,
        error: T`Olvidar el paréntesis: $40 + 16 + 2 = 58$ está mal.`,
        truco: 'El punto de un hidrato se lee «más». No es una multiplicación.',
        rel: ['masas-frecuentes', 'moles-gramos', 'leer-formula-quimica']
      },
      'moles-gramos': {
        t: 'Pasar de gramos a moles y al revés', tema: 'qu41', exam: 'EPN',
        formula: T`n = \dfrac{m}{M} \qquad m = n \cdot M`,
        letras: [[T`$n$`, 'cantidad de moles'], [T`$m$`, 'masa, en gramos'], [T`$M$`, 'masa molar, en g/mol']],
        que: 'Une lo que marca la balanza con la cantidad de partículas.',
        cuando: 'Te dan gramos y necesitas moles, o al revés.',
        como: ['Calcula la masa molar.', '¿De gramos a moles? Divide para la masa molar.', '¿De moles a gramos? Multiplica por la masa molar.'],
        porque: 'La masa molar dice cuántos gramos trae cada mol. Dividir es preguntar cuántas veces cabe.',
        ejemplo: T`$36$ g de agua: $n = \dfrac{36}{18} = 2$ mol.`,
        error: T`Usar la masa de un átomo para un gas diatómico. El $\ce{O2}$ tiene $32$ g/mol, no $16$.`,
        truco: '¿Los gramos superan a la masa molar? Hay más de un mol. ¿No llegan? Hay menos de uno.',
        rel: ['masa-molar', 'mol-avogadro', 'elementos-diatomicos', 'despejar-formula']
      },
      'composicion-porcentual': {
        t: 'Porcentaje en masa de un elemento', tema: 'qu41', exam: 'EPN',
        formula: T`\%\,E = \dfrac{\text{subíndice} \cdot \text{masa atómica}}{M} \cdot 100`,
        letras: [[T`$\%\,E$`, 'porcentaje en masa del elemento'], [T`$M$`, 'masa molar del compuesto']],
        que: 'Dice cuántos gramos de un elemento hay en 100 g del compuesto.',
        cuando: 'Piden el porcentaje de un elemento, o cuántos gramos de él hay en una muestra.',
        como: ['Calcula la masa molar.', 'Calcula la masa que aporta el elemento, con su subíndice.', 'Divide la parte para el total y multiplica por 100.'],
        porque: 'Es una parte sobre el total, como cualquier porcentaje. El total es la masa molar.',
        ejemplo: T`Oxígeno en $\ce{CaCO3}$: $\dfrac{3 \cdot 16}{100} \cdot 100 = 48\,\%$.`,
        error: T`Contar átomos en vez de masas. En el agua, dos de cada tres átomos son H, pero el H pesa solo el $11\,\%$.`,
        truco: 'Los porcentajes de todos los elementos suman 100. Calcula el fácil y resta.',
        rel: ['masa-molar', 'porcentaje', 'formula-empirica']
      },
      'volumen-molar': {
        t: 'Volumen molar de un gas', tema: 'qu41', exam: 'EPN',
        formula: T`V = n \cdot 22{,}4`,
        letras: [[T`$V$`, 'volumen del gas, en litros'], [T`$n$`, 'cantidad de moles']],
        que: 'A 0 °C y 1 atm, un mol de cualquier gas ocupa 22,4 litros.',
        cuando: 'Dan o piden litros de un gas a 0 °C y 1 atm.',
        como: ['Comprueba que sea un gas y que sean esas condiciones.', 'Pasa los datos a moles.', 'Multiplica por 22,4.'],
        porque: 'En un gas casi todo es espacio vacío. El tamaño de cada molécula casi no cuenta.',
        ejemplo: T`$17$ g de $\ce{NH3}$ son $1$ mol: ocupan $22{,}4$ L.`,
        error: T`Usarlo con agua líquida. Un mol de agua líquida ocupa $18$ mL. Tampoco sirve a $25\,^{\circ}\mathrm{C}$.`,
        truco: 'El temario oficial de la EPN no nombra los gases. Es un dato corto que completa los cálculos con moles.',
        rel: ['moles-gramos', 'gas-en-reaccion']
      },
      'formula-empirica': {
        t: 'Fórmula empírica paso a paso', tema: 'qu42', exam: 'EPN',
        que: 'Es la fórmula con la proporción más simple de átomos.',
        cuando: 'Dan porcentajes o gramos de cada elemento.',
        como: ['Si dan porcentajes, supón 100 g: cada % es un gramo.', 'Pasa cada masa a moles. Divide para la masa atómica.', 'Divide todos para el menor.', '¿No salen enteros? Multiplica todos por 2, 3 o 4.'],
        tabla: { cab: ['El decimal termina en', 'Multiplica todo por'], filas: [[',5', '2'], [',33 o ,67', '3'], [',25 o ,75', '4']] },
        porque: 'El subíndice cuenta átomos. Para contar átomos hay que pasar los gramos a moles.',
        ejemplo: T`$70\,\%$ de Fe y $30\,\%$ de O: $1{,}25$ y $1{,}875$ mol. Entre el menor, $1$ y $1{,}5$. Por $2$: $\ce{Fe2O3}$.`,
        error: 'Redondear 1,5 a 2. Un 1,5 pide multiplicar por 2, no redondear.',
        truco: 'Repítelo en voz alta: «a gramos, a moles, entre el menor, hasta entero».',
        rel: ['formula-molecular', 'moles-gramos', 'composicion-porcentual', 'combustion-analisis']
      },
      'formula-molecular': {
        t: 'De la empírica a la molecular', tema: 'qu42', exam: 'EPN',
        formula: T`n = \dfrac{M}{M_{\text{emp}}}`,
        letras: [[T`$n$`, 'veces que la empírica cabe en la molécula'], [T`$M$`, 'masa molar real de la sustancia'], [T`$M_{\text{emp}}$`, 'masa molar de la fórmula empírica']],
        que: 'La fórmula molecular dice cuántos átomos hay de verdad en una molécula.',
        cuando: 'Además de la composición, dan la masa molar.',
        como: ['Halla la fórmula empírica.', 'Calcula su masa molar.', 'Divide la masa molar real para esa.', 'Multiplica todos los subíndices por el resultado.'],
        porque: 'La molécula está hecha de un número entero de unidades empíricas.',
        ejemplo: T`Empírica $\ce{CH2O}$, de $30$ g/mol, y $M = 180$: $n = \dfrac{180}{30} = 6$. Es $\ce{C6H12O6}$.`,
        error: 'Multiplicar solo el primer subíndice. Se multiplican todos.',
        truco: T`Si $n$ no sale entero, la empírica está mal. Es tu alarma.`,
        rel: ['formula-empirica', 'masa-molar']
      },
      'combustion-analisis': {
        t: 'Análisis por combustión', tema: 'qu42', exam: 'EPN',
        formula: T`n(\ce{C}) = \dfrac{m(\ce{CO2})}{44} \qquad n(\ce{H}) = 2 \cdot \dfrac{m(\ce{H2O})}{18}`,
        que: 'Se quema la muestra y se pesan el dióxido de carbono y el agua que salen.',
        cuando: T`Dan los gramos de $\ce{CO2}$ y de $\ce{H2O}$.`,
        como: [T`Los moles de C son los moles de $\ce{CO2}$.`, T`Los moles de H son el doble de los moles de $\ce{H2O}$.`, 'Si hay oxígeno, sal por diferencia: masa de la muestra menos masa de C y de H.', 'Sigue como en la fórmula empírica.'],
        porque: T`Todo el carbono de la muestra acaba en el $\ce{CO2}$. Todo el hidrógeno, en el agua.`,
        ejemplo: T`$44$ g de $\ce{CO2}$ y $36$ g de $\ce{H2O}$: $1$ mol de C y $4$ mol de H. Es $\ce{CH4}$.`,
        error: 'Olvidar el 2 del hidrógeno. Cada molécula de agua lleva dos.',
        truco: T`Regla rápida para gramos: C es $\dfrac{12}{44} = \dfrac{3}{11}$ del $\ce{CO2}$. H es $\dfrac{2}{18} = \dfrac{1}{9}$ del agua.`,
        rel: ['formula-empirica', 'formula-molecular', 'conservacion-masa']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu41: [
        {
          t: 'El mol: un paquete para contar',
          para: 'Es la palabra más usada de la química. Si la entiendes, toda la unidad se vuelve una regla de tres.',
          palabras: [['Mol', T`un paquete de $6{,}02 \times 10^{23}$ partículas.`], ['Número de Avogadro', 'cuántas partículas trae un mol.'], ['Masa molar', 'lo que pesa un mol, en gramos.']],
          concreto: {
            t: 'Una docena de limones y una docena de sandías. ¿Qué tienen igual y qué no?',
            pasos: [
              p('Las dos tienen 12 frutas.', '¿Importa el tamaño?', 'No. La docena cuenta, no pesa.'),
              p('La de sandías pesa mucho más.', '¿Por qué, si son 12 y 12?', 'Cada sandía pesa más que cada limón.')
            ],
            cierre: 'El mol funciona igual: mismo número de partículas, distinta masa.'
          },
          metodo: {
            t: '¿Hablan de cantidad o de masa? Son dos preguntas distintas.',
            pasos: [
              p('Si dan los mismos moles, hay las mismas partículas.', '¿Y la misma masa?', 'Solo si es la misma sustancia. Pesa más la de mayor masa molar.'),
              p('Si dan la misma masa, pasa a moles.', '¿Quién tiene más partículas?', 'La de menor masa molar: con partículas ligeras hacen falta más para llegar al mismo peso.')
            ],
            conecta: 'Mol y docena: solo cambia el número del paquete.'
          },
          ejemplo2: {
            cambia: 'ahora son sustancias de verdad',
            t: T`Compara $1$ mol de $\ce{H2}$ con $1$ mol de $\ce{CO2}$.`,
            pasos: [
              p(T`Las dos muestras tienen $6{,}02 \times 10^{23}$ moléculas.`, '¿Cómo lo sabes sin calcular?', 'Porque las dos son un mol.'),
              p(T`El $\ce{H2}$ pesa $2$ g y el $\ce{CO2}$, $44$ g.`, '¿De dónde salen esos números?', T`De sumar los átomos: $2 \cdot 1 = 2$ y $12 + 2 \cdot 16 = 44$.`)
            ],
            cierre: 'Igual cantidad de moléculas. Una muestra pesa 22 veces más.'
          },
          error: 'Creer que un mol de cualquier cosa pesa lo mismo. El mol cuenta, no pesa.',
          fichas: ['mol-avogadro', 'masas-frecuentes'],
          truco: 'Cada vez que leas «mol», cámbialo en tu mente por «docena». La frase suele aclararse sola.',
          ahora: { q: T`¿Qué tiene más moléculas: $10$ g de $\ce{H2}$ o $10$ g de $\ce{O2}$?`, sol: [T`$\ce{H2}$: $\dfrac{10}{2} = 5$ mol. $\ce{O2}$: $\dfrac{10}{32} \approx 0{,}31$ mol.`, T`El $\ce{H2}$, porque sus moléculas son más ligeras.`] }
        },
        {
          t: 'Masa molar, gramos y moles',
          para: 'La balanza mide gramos. Las reacciones van por moles. Este es el puente entre los dos.',
          palabras: [['Subíndice', 'el número pequeño: cuántos átomos hay de ese elemento.'], ['Hidrato', 'un sólido con agua dentro. Se escribe con un punto.']],
          concreto: {
            t: T`Un vaso tiene $180$ g de agua. ¿Cuántos moles son?`,
            pasos: [
              p(T`Un mol de agua pesa $2 \cdot 1 + 16 = 18$ g.`, '¿Por qué el 2?', 'La fórmula del agua tiene dos átomos de hidrógeno.'),
              p(T`Cuenta cuántos paquetes de $18$ g caben: $\dfrac{180}{18} = 10$.`, '¿Por qué se divide?', 'Es la misma idea que pasar 36 huevos a docenas: 36 para 12.')
            ],
            cierre: 'El vaso tiene 10 moles de agua.'
          },
          metodo: {
            t: 'Primero la masa molar. Después, ¿multiplicas o divides?',
            pasos: [
              p('Suma subíndice por masa atómica de cada elemento.', '¿Y si hay un paréntesis?', T`El número de afuera multiplica a todo lo de adentro. En $\ce{Ca(OH)2}$ hay $2$ O y $2$ H.`),
              p('De gramos a moles, divide. De moles a gramos, multiplica.', '¿Cómo lo recuerdo?', 'La unidad g/mol lo dice: gramos por cada mol.'),
              p('Revisa el tamaño del resultado.', '¿Qué debo mirar?', 'Si los gramos superan a la masa molar, tiene que haber más de un mol.')
            ],
            conecta: 'Masa molar es a mol como «peso por docena» es a docena.'
          },
          ejemplo2: {
            cambia: 'hay un paréntesis y vas de moles a gramos',
            t: T`¿Cuánto pesan $0{,}5$ mol de $\ce{Ca(OH)2}$?`,
            pasos: [
              p(T`Masa molar: $40 + 2 \cdot 16 + 2 \cdot 1 = 74$ g/mol.`, '¿El 2 multiplica al calcio?', 'No. El calcio está fuera del paréntesis.'),
              p(T`Masa: $0{,}5 \cdot 74 = 37$ g.`, '¿Tiene sentido?', 'Sí. Es medio mol, así que pesa la mitad de 74.')
            ],
            cierre: 'Son 37 g.'
          },
          error: T`Usar $16$ para el oxígeno del aire. Es $\ce{O2}$, dos átomos juntos: $32$ g/mol.`,
          fichas: ['masa-molar', 'moles-gramos', 'elementos-diatomicos'],
          truco: 'Escribe siempre las unidades. Si «g» no se cancela, usaste la operación al revés.',
          ahora: { q: T`¿Cuántos moles hay en $11$ g de $\ce{CO2}$?`, sol: [T`$M = 12 + 32 = 44$ g/mol.`, T`$\dfrac{11}{44} = 0{,}25$ mol.`] }
        },
        {
          t: 'Contar moléculas y átomos',
          para: 'La pregunta cambia una sola palabra, «moléculas» o «átomos», y cambia toda la respuesta.',
          palabras: [['Molécula', 'un grupo de átomos unidos que forma la sustancia.'], ['Partícula', 'lo que estés contando: moléculas, átomos o iones.']],
          concreto: {
            t: 'Tienes 3 bicicletas. ¿Cuántas ruedas son?',
            pasos: [
              p(T`Cada bicicleta tiene $2$ ruedas: $3 \cdot 2 = 6$.`, '¿Y cuántas bicicletas hay?', 'Siguen siendo 3. Son dos cuentas distintas.'),
              p('La molécula es la bicicleta. El átomo es la rueda.', '¿Quién me dice cuántas ruedas hay?', 'El subíndice de la fórmula.')
            ],
            cierre: 'Moléculas primero. Átomos después, con el subíndice.'
          },
          metodo: {
            t: 'Moles → moléculas → átomos. Para en la palabra que te pidan.',
            pasos: [
              p('Si te dan gramos, pasa a moles.', '¿No hay un camino directo?', 'No. Todo pasa por el mol, como una estación central.'),
              p(T`Multiplica por $6{,}02 \times 10^{23}$.`, '¿Cuándo se divide?', 'Cuando te dan partículas y piden moles, o la masa de una sola.'),
              p('Si piden átomos, multiplica por el subíndice.', '¿Y si piden todos los átomos?', 'Suma todos los subíndices de la fórmula.')
            ],
            conecta: 'Bicicletas, ruedas y radios: cada nivel es una multiplicación más.'
          },
          ejemplo2: {
            cambia: 'empiezas en gramos y piden átomos',
            t: T`¿Cuántos átomos de H hay en $9$ g de agua?`,
            pasos: [
              p(T`Moles de agua: $\dfrac{9}{18} = 0{,}5$ mol.`, '¿Por qué 18?', 'Es la masa molar del agua.'),
              p(T`Moles de átomos de H: $0{,}5 \cdot 2 = 1$ mol.`, '¿De dónde sale el 2?', T`Del subíndice en $\ce{H2O}$.`),
              p(T`Un mol son $6{,}02 \times 10^{23}$ átomos.`, '¿Cómo compruebo?', 'El exponente es positivo y enorme. Es lo que se espera al contar átomos.')
            ],
            cierre: T`Hay $6{,}02 \times 10^{23}$ átomos de H.`
          },
          error: 'Quedarse en las moléculas cuando la pregunta dice átomos.',
          fichas: ['mol-avogadro', 'leer-formula-quimica', 'notacion-cientifica'],
          truco: 'Antes de calcular, subraya la palabra que piden: moles, moléculas, átomos o gramos.',
          ahora: { q: T`¿Cuántos moles de átomos de O hay en $2$ mol de $\ce{H2SO4}$?`, sol: ['Cada unidad tiene 4 átomos de O.', T`$2 \cdot 4 = 8$ mol de átomos de O.`] }
        },
        {
          t: 'Porcentaje en masa de un elemento',
          para: 'Sirve para saber cuánto hierro sale de un mineral o cuánto calcio trae una pastilla.',
          palabras: [['Composición porcentual', 'qué parte de la masa pone cada elemento, sobre 100.']],
          concreto: {
            t: 'Una funda pesa 100 g: 40 g de maní y 60 g de pasas. ¿Qué porcentaje es maní?',
            pasos: [
              p(T`Parte entre total: $\dfrac{40}{100} = 0{,}40$.`, '¿Importa cuántos maníes hay?', 'No. Se compara masa con masa.'),
              p(T`Por $100$: es el $40\,\%$.`, '¿Y las pasas?', T`El resto: $60\,\%$.`)
            ],
            cierre: 'En un compuesto es igual. La funda es la masa molar.'
          },
          metodo: {
            t: 'Parte entre total. El total es la masa molar.',
            pasos: [
              p('Calcula la masa molar.', '¿Por qué ese es el total?', 'Es la masa de una fórmula completa, con todos sus elementos.'),
              p('Calcula lo que aporta el elemento, con su subíndice.', '¿Qué pasa si olvido el subíndice?', 'Cuentas un solo átomo y el porcentaje te sale más pequeño.'),
              p('Divide y multiplica por 100.', '¿Y si piden gramos en una muestra?', 'Multiplica la masa de la muestra por esa fracción.')
            ],
            conecta: 'Es el mismo porcentaje de Matemática: parte entre total, por 100.'
          },
          ejemplo2: {
            cambia: 'ahora piden gramos en una muestra',
            t: T`¿Cuánto calcio hay en $50$ g de $\ce{CaCO3}$?`,
            pasos: [
              p(T`Masa molar: $40 + 12 + 48 = 100$ g/mol.`, '¿De dónde sale 48?', T`De tres oxígenos: $3 \cdot 16$.`),
              p(T`Fracción de calcio: $\dfrac{40}{100} = 0{,}40$.`, '¿Cambia con el tamaño de la muestra?', 'No. Toda muestra pura de esa sustancia tiene la misma.'),
              p(T`En $50$ g: $50 \cdot 0{,}40 = 20$ g.`, '¿Puede salir más de 50?', 'No. La parte nunca pesa más que el total.')
            ],
            cierre: 'Hay 20 g de calcio.'
          },
          error: T`Contar átomos en vez de masas. En $\ce{CH4}$, uno de cada cinco átomos es C, pero el C pesa el $75\,\%$.`,
          fichas: ['composicion-porcentual', 'porcentaje', 'masa-molar'],
          truco: T`Con $\ce{CaCO3}$ no hay que calcular: su masa molar es $100$. Los gramos ya son los porcentajes: 40, 12 y 48.`,
          ahora: { q: T`¿Qué porcentaje de la masa del agua es oxígeno?`, sol: [T`$\dfrac{16}{18} \cdot 100 \approx 89\,\%$.`, T`El resto, cerca del $11\,\%$, es hidrógeno.`] }
        }
      ],
      qu42: [
        {
          t: 'De gramos a la fórmula empírica',
          para: 'Así se descubre la fórmula de una sustancia desconocida: se pesa cada elemento y se cuenta.',
          palabras: [['Fórmula empírica', 'la proporción más simple de átomos.'], ['Fórmula molecular', 'los átomos que hay de verdad en la molécula.'], ['Proporción', 'cuántos hay de uno por cada uno del otro.']],
          concreto: {
            t: 'Una caja trae 600 g de tornillos de 2 g y 900 g de tuercas de 3 g. ¿Cuántas tuercas hay por tornillo?',
            pasos: [
              p(T`Tornillos: $\dfrac{600}{2} = 300$. Tuercas: $\dfrac{900}{3} = 300$.`, '¿Por qué no comparo 600 con 900?', 'Son gramos. Cada pieza pesa distinto. Hay que contar piezas.'),
              p('Hay una tuerca por cada tornillo.', '¿Y si comparas los gramos?', 'Dirías 1 a 1,5, y sería falso.')
            ],
            cierre: 'Con átomos es igual: pasa los gramos a moles antes de comparar.'
          },
          metodo: {
            t: 'A gramos, a moles, entre el menor.',
            pasos: [
              p('Si dan porcentajes, supón 100 g.', '¿Se puede suponer la masa?', 'Sí. La proporción es la misma en una muestra grande o pequeña.'),
              p('Divide cada masa para su masa atómica.', T`¿Uso $32$ para el oxígeno?`, T`No. Aquí cuentas átomos dentro del compuesto. Se usa $16$.`),
              p('Divide todo para el número menor.', '¿Para qué?', 'Así el menor se vuelve 1 y los demás dicen cuántos hay por cada uno de él.')
            ],
            conecta: 'Es simplificar una razón, como en Matemática.'
          },
          ejemplo2: {
            cambia: 'ahora los datos son porcentajes',
            t: T`Un gas tiene $80\,\%$ de C y $20\,\%$ de H. ¿Cuál es su fórmula empírica?`,
            pasos: [
              p(T`En $100$ g hay $80$ g de C y $20$ g de H.`, '¿Por qué 100 g?', 'Porque así el porcentaje ya es el número de gramos.'),
              p(T`Moles: $\dfrac{80}{12} \approx 6{,}67$ y $\dfrac{20}{1} = 20$.`, '¿Hay más H, si pesa menos?', 'Sí. Cada H es doce veces más ligero que un C.'),
              p(T`Entre el menor: $1$ y $\dfrac{20}{6{,}67} \approx 3$.`, '¿Puedo tomar el 3 exacto?', 'Sí. La diferencia viene del redondeo.')
            ],
            cierre: T`La fórmula empírica es $\ce{CH3}$.`
          },
          error: T`Tomar los porcentajes como subíndices. El agua tiene $11\,\%$ de H y $89\,\%$ de O, y aun así tiene más átomos de H.`,
          fichas: ['formula-empirica', 'moles-gramos', 'composicion-porcentual'],
          truco: 'Haz siempre una tabla: elemento, gramos, moles, entre el menor. Una fila por elemento.',
          ahora: { q: T`Un compuesto tiene $24$ g de C y $8$ g de H. ¿Cuál es su fórmula empírica?`, sol: [T`Moles: $\dfrac{24}{12} = 2$ y $\dfrac{8}{1} = 8$.`, T`Entre $2$: $1$ y $4$. Es $\ce{CH4}$.`] }
        },
        {
          t: 'Cuando la proporción no sale entera',
          para: 'Es donde se pierde el punto. Un 1,5 no se redondea.',
          palabras: [['Factor', 'el número por el que multiplicas a todos.']],
          concreto: {
            t: 'Una receta usa 1 taza de arroz por 1,5 tazas de agua. Solo tienes tazas enteras.',
            pasos: [
              p('Con 2 de arroz van 3 de agua.', '¿Por qué no pongo 2 de agua con 1 de arroz?', 'Cambiaría la receta. Hay que duplicar las dos cantidades.')
            ],
            cierre: 'No hay medios átomos. Se multiplica todo hasta que salga entero.'
          },
          metodo: {
            t: 'Mira el decimal. ¿Está pegado a un entero o es una fracción conocida?',
            pasos: [
              p(T`¿Está a menos de $0{,}1$ de un entero? Redondea.`, '¿Por qué ahí sí?', 'Es el error normal de la balanza o del redondeo.'),
              p(T`¿Termina en ,5? Por $2$. ¿En ,33 o ,67? Por $3$. ¿En ,25 o ,75? Por $4$.`, '¿De dónde salen?', T`Son mitades, tercios y cuartos. $1{,}5$ es $\dfrac{3}{2}$, y $1{,}33$ es $\dfrac{4}{3}$.`),
              p('Multiplica todos los números, también el 1.', '¿Qué pasa si multiplico uno solo?', 'Se rompe la proporción.')
            ],
            conecta: 'Es buscar el denominador de la fracción escondida.'
          },
          ejemplo2: {
            cambia: 'ahora es una sustancia real',
            t: T`Un óxido tiene $70\,\%$ de Fe y $30\,\%$ de O.`,
            pasos: [
              p(T`Moles: $\dfrac{70}{56} = 1{,}25$ y $\dfrac{30}{16} = 1{,}875$.`, '¿Ya son los subíndices?', 'No. Falta dividir entre el menor.'),
              p(T`Entre $1{,}25$: $1$ y $1{,}5$.`, '¿Redondeo a 2?', 'No. El 1,5 es la mitad de camino: es una fracción.'),
              p(T`Por $2$: $2$ y $3$.`, '¿Cómo lo compruebo?', T`En $\ce{Fe2O3}$, el Fe pesa $112$ de $160$: es el $70\,\%$.`)
            ],
            cierre: T`Es $\ce{Fe2O3}$, el componente principal del óxido de hierro rojizo.`
          },
          error: T`Redondear $1{,}5$ a $2$ y escribir $\ce{FeO2}$. O redondear $1{,}33$ a $1$.`,
          fichas: ['formula-empirica', 'multiplicar-fracciones'],
          truco: 'Si trabajas con las opciones, calcula el porcentaje de la que te gusta. Tiene que dar el del enunciado.',
          ahora: { q: 'Al dividir entre el menor obtienes 1 de P y 2,5 de O. ¿Cuál es la fórmula empírica?', sol: [T`Termina en ,5: multiplica por $2$.`, T`Quedan $2$ y $5$: $\ce{P2O5}$.`] }
        },
        {
          t: 'De la empírica a la molecular',
          para: 'Dos sustancias muy distintas pueden tener la misma fórmula empírica. La masa molar las separa.',
          palabras: [['Unidad empírica', 'el bloque más simple de la proporción.']],
          concreto: {
            t: 'Un tren está hecho de vagones iguales de 30 toneladas. Pesa 180. ¿Cuántos vagones tiene?',
            pasos: [
              p(T`$\dfrac{180}{30} = 6$ vagones.`, '¿Puede salir 5,5?', 'No. No hay medios vagones. Si sale un decimal, hay un error.')
            ],
            cierre: 'El vagón es la fórmula empírica. El tren es la molécula.'
          },
          metodo: {
            t: 'Masa de la molécula entre masa de la empírica.',
            pasos: [
              p('Halla la fórmula empírica y su masa molar.', '¿Por qué hace falta su masa?', 'Es lo que pesa un vagón.'),
              p('Divide la masa molar real para esa.', '¿Quién da la masa molar real?', 'El enunciado. Con la composición sola no se puede saber.'),
              p('Multiplica todos los subíndices.', '¿También los que valen 1?', T`Sí. Con $n = 2$, $\ce{CH3}$ se vuelve $\ce{C2H6}$.`)
            ],
            conecta: T`Si $n = 1$, las dos fórmulas son iguales. Pasa con el agua.`
          },
          ejemplo2: {
            cambia: 'hay tres elementos',
            t: T`Empírica $\ce{CH2O}$ y masa molar $60$ g/mol.`,
            pasos: [
              p(T`Un bloque pesa $12 + 2 + 16 = 30$.`, '¿Y si peso solo el carbono?', 'Te faltaría el resto del bloque.'),
              p(T`$n = \dfrac{60}{30} = 2$.`, '¿Qué significa?', 'La molécula tiene dos bloques.')
            ],
            cierre: T`Es $\ce{C2H4O2}$, la fórmula del ácido acético del vinagre.`
          },
          error: T`Creer que la empírica ya es la molécula. $\ce{CH3}$ no existe suelto en un frasco: el gas es $\ce{C2H6}$.`,
          fichas: ['formula-molecular', 'formula-empirica', 'masa-molar'],
          truco: 'Atajo con opciones: descarta las que no tengan la masa molar del enunciado. A veces queda una sola.',
          ahora: { q: T`Empírica $\ce{NH2}$ y masa molar $32$ g/mol. ¿Fórmula molecular?`, sol: [T`Un bloque pesa $14 + 2 = 16$. $n = \dfrac{32}{16} = 2$.`, T`Es $\ce{N2H4}$.`] }
        },
        {
          t: 'Análisis por combustión',
          para: 'Es la versión difícil. Son los mismos pasos, con una entrada distinta.',
          palabras: [['Combustión completa', T`quemar con oxígeno de sobra. El C sale como $\ce{CO2}$ y el H como $\ce{H2O}$.`], ['Por diferencia', 'lo que falta para llegar al total.']],
          concreto: {
            t: 'Desarman bicicletas. Salen 2 cajas con un timbre y 2 cajas con dos ruedas. ¿Cuántas ruedas había?',
            pasos: [
              p(T`Son $2 \cdot 2 = 4$ ruedas y $2$ timbres.`, '¿Por qué no digo 2 ruedas?', 'Porque 2 son las cajas. Cada caja de ruedas trae dos.')
            ],
            cierre: T`El $\ce{CO2}$ es la caja de un C. El $\ce{H2O}$ es la caja de dos H.`
          },
          metodo: {
            t: 'Del producto al elemento. Lo que falte es oxígeno.',
            pasos: [
              p(T`Moles de C: gramos de $\ce{CO2}$ para $44$.`, '¿Por qué son iguales?', T`Cada $\ce{CO2}$ lleva un solo átomo de C.`),
              p(T`Moles de H: gramos de $\ce{H2O}$ para $18$, y por $2$.`, '¿Por qué por 2?', 'Cada molécula de agua lleva dos H.'),
              p('Si la muestra tiene oxígeno, réstalo por masa.', T`¿Por qué no lo saco del $\ce{CO2}$?`, 'Ese oxígeno viene en parte del aire. No sirve para saber cuánto había en la muestra.'),
              p('Sigue con la proporción más simple.', '¿Ya no cambia nada?', 'Nada. Desde aquí es el método de siempre.')
            ],
            conecta: 'Dos pasos nuevos al principio. El resto ya lo sabes.'
          },
          ejemplo2: {
            cambia: 'la muestra tiene oxígeno',
            t: T`Se queman $3$ g y salen $4{,}4$ g de $\ce{CO2}$ y $1{,}8$ g de $\ce{H2O}$.`,
            pasos: [
              p(T`C: $\dfrac{4{,}4}{44} = 0{,}1$ mol, que son $1{,}2$ g.`, '¿Para qué los gramos?', 'Para poder restar y hallar el oxígeno.'),
              p(T`H: $2 \cdot \dfrac{1{,}8}{18} = 0{,}2$ mol, que son $0{,}2$ g.`, '¿Por qué coinciden moles y gramos?', 'La masa atómica del H es 1.'),
              p(T`O: $3 - 1{,}2 - 0{,}2 = 1{,}6$ g, que son $0{,}1$ mol.`, '¿Cómo sé que hay O?', 'C y H no llegan a la masa de la muestra. Falta 1,6 g.')
            ],
            cierre: T`La proporción es $1 : 2 : 1$. La empírica es $\ce{CH2O}$.`
          },
          error: 'Olvidar el 2 del hidrógeno, o no revisar si falta masa.',
          fichas: ['combustion-analisis', 'formula-empirica', 'formula-molecular'],
          truco: 'Suma C y H. ¿Da la masa de la muestra? Es un hidrocarburo. ¿Falta? El resto es oxígeno.',
          ahora: { q: T`Se quema un hidrocarburo y salen $8{,}8$ g de $\ce{CO2}$ y $5{,}4$ g de $\ce{H2O}$. ¿Empírica?`, sol: [T`C: $\dfrac{8{,}8}{44} = 0{,}2$ mol. H: $2 \cdot \dfrac{5{,}4}{18} = 0{,}6$ mol.`, T`Proporción $1 : 3$. Es $\ce{CH3}$.`] }
        }
      ]
    },

    // ---------- Explicaciones paso a paso ----------
    expl: {
      'qu41-1': { piden: 'Lo que pesa un mol del compuesto.', f: 'masa-molar', metodo: 'Suma cada subíndice por su masa atómica.',
        pasos: [p('Suma la masa de todos los átomos de la fórmula.', '¿Qué hago con un paréntesis?', 'El número de afuera multiplica a cada subíndice de adentro.')],
        truco: 'Empieza por el átomo más pesado y descarta las opciones menores que él.' },
      'qu41-2': { piden: 'Cuántos moles hay en esa masa.', f: 'moles-gramos', metodo: 'Divide los gramos para la masa molar.',
        pasos: [p('Calcula la masa molar.', '¿Para qué la necesito?', 'Dice cuántos gramos trae cada mol.'), p('Convierte gramos en moles.', '¿Por qué los gramos de la fracción van abajo?', 'Para que se cancelen con los del dato y queden solo moles.')],
        truco: '¿La masa es menor que la masa molar? La respuesta es menor que 1.' },
      'qu41-3': { piden: 'La masa, en gramos, de esos moles.', f: 'moles-gramos', metodo: 'Multiplica los moles por la masa molar.',
        pasos: [p('Calcula la masa molar.', '¿Qué dice ese número?', 'Los gramos que pesa un solo mol.'), p('Convierte moles en gramos.', '¿Por qué ahora se multiplica?', 'Tienes varios paquetes y sabes lo que pesa cada uno.')],
        truco: 'Medio mol pesa la mitad; dos moles, el doble. Muchas veces sale mentalmente.' },
      'qu41-4': q => q.s.masasMolares
        ? { piden: 'Cuál de las dos muestras pesa más.', f: 'moles-gramos', metodo: 'Con los mismos moles, pesa más la sustancia de mayor masa molar.',
          pasos: [p('Calcula las dos masas molares.', '¿No pesan igual, si son los mismos moles?', 'No. El mol cuenta partículas, y cada sustancia tiene partículas de distinta masa.'), p('Multiplica por los moles y compara.', '¿Hace falta multiplicar?', 'Para comparar no: los moles son iguales. Sirve para comprobar.')],
          truco: 'Piensa en una docena de sandías y una de limones.' }
        : { piden: 'Qué tienen en común las dos muestras.', f: 'mol-avogadro', metodo: 'Mismos moles, mismo número de moléculas. No importa la sustancia.',
          pasos: [p('Cuenta las moléculas de cada muestra.', '¿Por qué dan igual, si pesan distinto?', 'El mol es un número fijo de partículas. La masa depende de cada partícula.')],
          truco: 'Piensa en una docena de sandías y una de limones: 12 y 12.' },
      'qu41-5': { piden: 'Cuántas partículas hay en el recuadro.', f: 'leer-formula-quimica', metodo: 'Cuenta moléculas en el dibujo. Si piden átomos, multiplica por el subíndice.',
        pasos: [p('Pasa el dibujo a una fórmula y calcula.', '¿Qué diferencia hay entre el número grande y el pequeño?', 'El grande cuenta moléculas. El pequeño cuenta átomos dentro de cada una.')],
        truco: 'Lee dos veces la pregunta: ¿moléculas, átomos de un elemento o todos los átomos?' },
      'qu41-6': { piden: 'Cuántas moléculas o átomos hay en esos moles.', f: 'mol-avogadro', metodo: T`Multiplica por $6{,}02 \times 10^{23}$. Si piden átomos, multiplica antes por el subíndice.`,
        pasos: [p('Convierte moles en partículas.', '¿Cuándo entra el subíndice?', 'Solo si piden átomos. Cada molécula aporta tantos como diga su subíndice.')],
        truco: 'Descarta de entrada los exponentes negativos: nadie cuenta partículas con ellos.' },
      'qu41-7': { piden: 'Cuántas moléculas o átomos hay en esos gramos.', f: 'mol-avogadro', metodo: 'Gramos a moles, y moles a partículas. No hay camino directo.',
        pasos: [p('Calcula la masa molar.', '¿Por qué empiezo por aquí?', 'Es la única llave que lleva de gramos a moles.'), p('Encadena las conversiones.', '¿Cómo sé si están bien puestas?', 'Cada unidad se cancela con la siguiente y solo queda la que piden.')],
        truco: T`Calcula los moles primero. Si salen $0{,}5$ o $1$, el resto es mental.` },
      'qu41-8': { piden: 'Qué parte de la masa pone ese elemento.', f: 'composicion-porcentual', metodo: 'Masa del elemento entre masa molar, por 100.',
        pasos: [p('Calcula la masa molar: es el total.', '¿Por qué la masa molar es el total?', 'Junta la masa de todos los átomos de la fórmula.'), p('Divide la parte para el total.', '¿Va el subíndice en la parte?', 'Sí. Cuentan todos los átomos de ese elemento.')],
        truco: 'Si hay dos elementos, calcula el más fácil y resta de 100.' },
      'qu41-9': { piden: 'Cuál muestra tiene más, con la misma masa.', f: 'moles-gramos', metodo: 'Misma masa: gana la de menor masa molar.',
        pasos: [p('Calcula las dos masas molares.', '¿Para qué, si pesan lo mismo?', 'Para saber cuántos paquetes caben en esa masa.'), p('Divide y compara.', '¿Por qué gana la más ligera?', 'Con partículas ligeras hacen falta más para llegar a la misma masa.')],
        truco: 'Un kilo de limones trae más frutas que un kilo de sandías.' },
      'qu41-10': { piden: 'La masa de la muestra dibujada.', f: 'moles-gramos', metodo: 'Moléculas del dibujo a moles, y moles a gramos.',
        pasos: [p('Calcula la masa molar de la sustancia.', '¿De dónde saco la fórmula?', 'La da el enunciado. La leyenda del dibujo la confirma.'), p('Pasa los moles a gramos.', '¿Por qué se multiplica?', 'Ya sabes cuántos moles hay y cuánto pesa cada uno.'), p('Los moles salen de contar moléculas y usar la escala.', '¿Cuento átomos?', 'No. La escala habla de moléculas dibujadas.')],
        truco: 'Encierra cada molécula con el dedo mientras cuentas.' },
      'qu41-11': { piden: 'Cuántos gramos de ese elemento hay en la muestra.', f: 'composicion-porcentual', metodo: 'Muestra a moles, moles del elemento con el subíndice, y a gramos.',
        pasos: [p('Calcula la masa molar del compuesto.', '¿Y la del elemento?', 'Es su masa atómica. La usas al final.'), p('Encadena las tres conversiones.', '¿Qué hace el factor del medio?', 'Cambia de compuesto a elemento. Su número es el subíndice.')],
        truco: 'Atajo: masa de la muestra por la fracción del elemento. La respuesta siempre es menor que la muestra.' },
      'qu41-12': { piden: 'Lo que pesa una sola partícula.', f: 'mol-avogadro', metodo: T`Divide la masa molar para $6{,}02 \times 10^{23}$.`,
        pasos: [p('Calcula la masa molar.', '¿Qué representa aquí?', T`Lo que pesan juntas $6{,}02 \times 10^{23}$ partículas.`), p('Reparte esa masa entre todas.', '¿Por qué ahora se divide?', 'Vas de un paquete entero a una sola pieza.')],
        truco: 'Aquí el exponente sí es negativo. Descarta todos los positivos.' },
      'qu41-13': { piden: 'Cuánto compuesto trae esos gramos del elemento.', f: 'composicion-porcentual', metodo: 'Es el camino al revés: del elemento al compuesto.',
        pasos: [p('Calcula la masa molar del compuesto.', '¿Cuándo se usa?', 'Al final, para volver a gramos.'), p('Del elemento a moles, al compuesto y a gramos.', '¿Por qué el subíndice va abajo?', 'Con varios átomos en cada fórmula hacen falta menos fórmulas.')],
        truco: 'El compuesto siempre pesa más que el elemento que contiene. Descarta lo menor.' },
      'qu41-14': q => (q.s.pasos || []).length
        ? { piden: 'La masa de esos moles.', f: 'masa-molar', metodo: 'Primero la masa molar, con paréntesis y agua. Después, por los moles.',
          pasos: [p('Calcula la masa molar.', '¿Qué hago con el punto y el agua?', 'Suma el agua entera. El número de adelante dice cuántas moléculas son.'), p('Multiplica por los moles.', '¿Cómo compruebo?', 'Medio mol tiene que pesar la mitad de la masa molar.')],
          truco: 'Las trampas son dos: olvidar el paréntesis y olvidar el agua. Revisa ambas.' }
        : { piden: 'Lo que pesa un mol del compuesto.', f: 'masa-molar', metodo: 'El número de afuera multiplica a todo el paréntesis. El agua del hidrato se suma.',
          pasos: [p('Cuenta los átomos y suma sus masas.', T`¿Cuántos O hay en $\ce{(SO4)3}$?`, T`$3 \cdot 4 = 12$. El tres multiplica también al azufre.`)],
          truco: 'Las trampas son dos: olvidar el paréntesis y olvidar el agua. Revisa ambas.' },
      'qu41-15': { piden: 'En qué muestra hay más átomos de oxígeno.', f: 'mol-avogadro', metodo: 'Pasa cada masa a moles y multiplica por el subíndice del oxígeno.',
        pasos: [p('Calcula las dos masas molares.', '¿No alcanza con comparar los gramos?', 'No. Los gramos incluyen a los otros elementos.'), p('Calcula los moles de O en cada una y compara.', '¿Hay que multiplicar por Avogadro?', 'No. El número es el mismo en las dos. Con los moles se compara.')],
        truco: 'Más gramos no asegura más oxígeno. Haz siempre las dos cuentas.' },
      'qu41-16': { piden: 'Los moles de átomos de ese elemento.', f: 'leer-formula-quimica', metodo: 'Moles del compuesto por el subíndice.',
        pasos: [p('Multiplica por el subíndice.', '¿Por qué no uso la masa molar?', 'No hay gramos en la pregunta. Es solo contar.')],
        truco: 'Dos docenas de triciclos: 6 docenas de ruedas. Es la misma cuenta.' },
      'qu41-17': { piden: 'El volumen o la masa del gas.', f: 'volumen-molar', metodo: 'Todo pasa por los moles. Un mol son 22,4 L en esas condiciones.',
        pasos: [p('Calcula la masa molar.', '¿El 22,4 depende del gas?', 'No. A igual temperatura y presión es casi igual para todos los gases.'), p('Pasa por los moles.', '¿Puedo multiplicar los gramos por 22,4?', 'No. Son 22,4 litros por mol, no por gramo.')],
        truco: 'Saca los moles y párate a mirar: 2 moles son 44,8 L; medio mol, 11,2 L.' },
      'qu42-1': { piden: 'Cómo se relacionan sus dos fórmulas.', f: 'formula-molecular', metodo: '¿Hay un número que divida a todos los subíndices? Ese número es n.',
        pasos: [p('Busca el mayor divisor común de los subíndices.', '¿Y si uno de ellos es 1?', T`Entonces $n = 1$. No se puede simplificar más.`)],
        truco: T`Hay un subíndice 1: las dos fórmulas son iguales. Ojo: en $\ce{C2H5OH}$ junta primero los H.` },
      'qu42-2': { piden: 'La masa de la fórmula ya simplificada.', f: 'formula-molecular', metodo: 'Simplifica primero. Suma después.',
        pasos: [p('Simplifica los subíndices y suma las masas.', '¿Qué pasa si sumo la fórmula original?', 'Obtienes la masa molecular. Es n veces más grande.')],
        truco: T`Atajo: divide la masa molecular para $n$.` },
      'qu42-3': { piden: 'La proporción más simple de átomos.', f: 'formula-empirica', metodo: 'Mira una sola molécula, cuenta sus átomos y simplifica.',
        pasos: [p('Cuenta los átomos de una molécula y simplifica.', '¿Da igual contar todo el recuadro?', 'Sí. Al simplificar llegas a lo mismo, pero con más trabajo.')],
        truco: 'Mantén el orden de los elementos de la pregunta. Invertirlo es la trampa.' },
      'qu42-4': { piden: 'Los moles de átomos de ese elemento.', f: 'moles-gramos', metodo: 'Gramos entre masa atómica.',
        pasos: [p('Divide para la masa atómica.', T`¿Por qué no uso $\ce{H2}$ u $\ce{O2}$?`, 'Dentro de un compuesto los átomos no van en pareja. Se cuentan de uno en uno.')],
        truco: 'Si la pregunta dice «átomos», usa la masa de un átomo.' },
      'qu42-5': { piden: 'Los subíndices más simples.', f: 'formula-empirica', metodo: 'A moles, entre el menor, hasta enteros.',
        pasos: [p('Haz una fila por elemento.', '¿Y si sale 1,5?', 'Multiplica todos por 2. No se redondea.')],
        truco: 'Con porcentajes, supón 100 g. Con gramos, usa los gramos: no hace falta pasar a porcentaje.' },
      'qu42-6': { piden: 'El valor de n, o la fórmula de la molécula.', f: 'formula-molecular', metodo: 'Masa molar real entre masa de la empírica.',
        pasos: [p('Calcula la masa de la fórmula empírica.', '¿Qué uso como empírica?', 'La proporción del enunciado, como si fueran subíndices.'), p('Divide y multiplica los subíndices.', '¿Puede salir un decimal?', 'No. Si sale, revisa la masa de la empírica.')],
        truco: 'Divide siempre la masa grande para la pequeña.' },
      'qu42-7': { piden: 'Si la afirmación es correcta.', f: 'formula-molecular', metodo: T`Calcula $n$. Son iguales solo si $n = 1$.`,
        pasos: [p('Compara la masa molar con la de la empírica.', '¿Se puede saber sin la masa molar?', 'No. Muchas sustancias distintas comparten la empírica.')],
        truco: '¿Las dos masas son iguales? Tiene razón. ¿No? Se equivoca.' },
      'qu42-8': { piden: 'La proporción de metal y oxígeno.', f: 'formula-empirica', metodo: 'Resta para hallar el oxígeno. Después, a moles.',
        pasos: [p('Resta las dos lecturas.', '¿Por qué pesa más después?', 'Se le unió oxígeno del aire. Lo que aumentó es oxígeno.'), p('Pasa las dos masas a moles y divide para la menor.', '¿Qué masa uso para el O?', T`$16$. Dentro del óxido los átomos no van en pareja.`)],
        truco: 'La segunda balanza no es el oxígeno: es metal más oxígeno.' },
      'qu42-9': { piden: 'La fórmula real de la molécula.', f: 'formula-molecular', metodo: 'Dos problemas en uno: primero la empírica y después n.',
        pasos: [p('Halla la proporción más simple.', '¿Qué hago con 1,99 o 2,01?', 'Redondea a 2. Es error de la medida.'), p(T`Calcula $n$ y multiplica los subíndices.`, '¿Cómo compruebo?', 'Suma la masa de tu fórmula. Tiene que dar la del enunciado.')],
        truco: 'Mira las opciones: quizá solo una tiene la masa molar del enunciado.' },
      'qu42-10': { piden: 'La fórmula real del hidrocarburo.', f: 'formula-molecular', metodo: 'Gramos a moles, proporción más simple y n.',
        pasos: [p('Pasa C y H a moles y divide para el menor.', '¿Por qué sale más H, si hay menos gramos?', 'El H es doce veces más ligero que el C.'), p(T`Calcula $n$ con la masa molar.`, '¿Para qué, si ya tengo la proporción?', 'La proporción no dice el tamaño de la molécula.')],
        truco: 'Atajo: calcula la masa molar de cada opción. Solo sirve la que da la del enunciado.' },
      'qu42-11': { piden: 'Por cuánto multiplicar para tener enteros.', f: 'formula-empirica', metodo: 'Divide entre el menor y mira el decimal.',
        pasos: [p('Divide y busca el factor.', '¿Por qué no redondeo?', 'Un medio o un tercio no es un error de medida. Es una fracción de verdad.')],
        truco: ',5 pide 2. ,33 y ,67 piden 3. ,25 y ,75 piden 4.' },
      'qu42-12': { piden: 'La fórmula real del hidrocarburo.', f: 'combustion-analisis', metodo: T`Del $\ce{CO2}$ sale el C. Del $\ce{H2O}$ sale el H, por dos.`,
        pasos: [p(T`Moles de C desde el $\ce{CO2}$.`, '¿Por qué uno a uno?', T`Cada $\ce{CO2}$ tiene un átomo de C.`), p(T`Moles de H desde el $\ce{H2O}$.`, '¿De dónde sale el 2?', T`Del subíndice del H en $\ce{H2O}$.`), p(T`Simplifica y calcula $n$.`, '¿Qué hago si sale 2,5?', T`Multiplica los dos por $2$: $1 : 2{,}5$ es $2 : 5$.`)],
        truco: 'Comprueba con masas: C más H tiene que dar la muestra entera.' },
      'qu42-13': { piden: 'La fórmula de un compuesto con oxígeno.', f: 'combustion-analisis', metodo: 'C y H desde los productos. El O, por resta.',
        pasos: [p('Calcula la masa de C, de H y lo que falta.', T`¿Por qué no saco el O del $\ce{CO2}$?`, 'Parte de ese oxígeno vino del aire. Solo la resta es segura.'), p(T`Pasa a moles, simplifica y calcula $n$.`, '¿Los moles se comparan en gramos?', 'No. Divide cada masa para su masa atómica antes de comparar.')],
        truco: T`$\dfrac{12}{44} = \dfrac{3}{11}$ y $\dfrac{2}{18} = \dfrac{1}{9}$. Con esas fracciones, la cuenta es rápida.` },
      'qu42-14': { piden: 'Los gramos del elemento que tenía la muestra.', f: 'combustion-analisis', metodo: 'Producto a moles, moles del elemento y gramos.',
        pasos: [p('Encadena las conversiones.', '¿Por qué puedo usar el producto?', 'Todo el C y todo el H de la muestra acabaron ahí. No se pierden átomos.')],
        truco: T`El C es $\dfrac{3}{11}$ del $\ce{CO2}$. El H es $\dfrac{1}{9}$ del agua.` },
      'qu42-15': { piden: 'Qué dato falta.', f: 'formula-molecular', metodo: 'La composición da la proporción. El tamaño lo da la masa molar.',
        pasos: [p(T`Mira qué necesita $n$.`, '¿No sirve pesar más muestra?', 'No. La proporción sería la misma. Hace falta saber cuánto pesa un mol.')],
        truco: 'Proporción sin tamaño: empírica. Con masa molar: molecular.' },
      'qu42-16': { piden: 'Qué óxido de nitrógeno es.', f: 'formula-empirica', metodo: 'Pasa los gramos a moles y simplifica.',
        pasos: [p('Haz una fila para N y otra para O.', '¿Puedo comparar los gramos?', T`No. Un N pesa $14$ y un O, $16$. Hay que contar.`)],
        truco: 'Divide mentalmente: gramos de N para 14, gramos de O para 16.' },
      'qu42-17': { piden: 'La fórmula que se puede, o no se puede, simplificar.', f: 'formula-empirica', metodo: 'Busca un divisor común de todos los subíndices.',
        pasos: [p('Prueba a dividir entre 2 y entre 3.', '¿Y si un solo subíndice no se deja?', 'Entonces la fórmula ya es empírica. Tienen que dividirse todos.')],
        truco: '¿Hay un elemento sin número? Vale 1. Esa fórmula ya es empírica.' },
      'qu42-18': { piden: 'La fórmula real, con el oxígeno escondido.', f: 'formula-molecular', metodo: 'Resta para hallar el O. Después, el método de siempre.',
        pasos: [p('Halla la masa de oxígeno.', '¿Por qué se resta?', 'La frase «y el resto es oxígeno» lo dice: total menos C menos H.'), p('Pasa los tres a moles y simplifica.', '¿Qué hago con el menor?', 'Divide los tres para él. El menor queda en 1.'), p(T`Calcula $n$ y multiplica.`, '¿A cuáles multiplico?', 'A los tres subíndices.')],
        truco: 'Si olvidas el oxígeno, te sale un hidrocarburo. Esa opción está puesta a propósito.' }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
