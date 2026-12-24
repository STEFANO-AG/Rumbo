/* Rumbo · Química, Nivel 0 (qu01–qu03): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-n0.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'leer-formula-quimica': {
        t: 'Leer una fórmula química', tema: 'qu02', exam: 'EPN',
        formula: T`\text{átomos} = \text{número de delante}\times\text{subíndice de fuera}\times\text{subíndice de dentro}`,
        que: 'Una fórmula dice qué elementos hay y cuántos átomos de cada uno.',
        cuando: 'Cuentas átomos, balanceas o calculas masas molares.',
        como: ['Lee cada símbolo. Empieza con mayúscula.', 'El número pequeño a su derecha cuenta sus átomos. Si no hay, es 1.', 'El número tras un paréntesis multiplica todo lo de adentro.', 'El número grande de delante multiplica la fórmula entera.'],
        porque: 'El número de delante cuenta grupos. El de abajo dice cuántos átomos hay dentro de cada grupo.',
        ejemplo: T`$\ce{3 H2O}$: $3\cdot 2 = 6$ de H y $3\cdot 1 = 3$ de O. En total, $9$ átomos.`,
        error: T`En $\ce{Ca(OH)2}$, aplicar el $2$ solo al H. También multiplica al O.`,
        truco: 'Tres combos de «2 panes y 1 queso»: el 3 cuenta combos y el 2 está dentro de cada uno.',
        rel: ['elemento-compuesto-mezcla', 'simbolos-frecuentes', 'elementos-diatomicos']
      },
      'elemento-compuesto-mezcla': {
        t: 'Elemento, compuesto o mezcla', tema: 'qu02', exam: 'EPN',
        que: 'Son las tres formas de clasificar lo que hay en un recipiente.',
        cuando: 'Dan una fórmula, un dibujo de partículas o un ensayo de laboratorio.',
        como: ['¿Hay más de una clase de partícula? Es una mezcla.', '¿Una sola clase, con átomos distintos unidos? Compuesto.', '¿Una sola clase, con átomos iguales? Elemento.'],
        tabla: { cab: ['', 'Partículas', 'Ejemplo'], filas: [['Elemento', 'un solo tipo de átomo', T`$\ce{Fe}$, $\ce{O2}$`], ['Compuesto', 'átomos distintos, unidos', T`$\ce{H2O}$, $\ce{CO2}$`], ['Mezcla', 'sustancias juntas, sin unirse', 'aire, agua con sal']] },
        porque: 'Unir átomos crea una sustancia nueva. Juntar sustancias, no.',
        ejemplo: T`El agua es un compuesto: el H y el O están unidos, siempre $2$ a $1$. El agua de mar es una mezcla.`,
        error: 'Llamar mezcla al agua porque tiene H y O, o compuesto al oxígeno porque tiene dos átomos.',
        rel: ['leer-formula-quimica', 'elementos-diatomicos']
      },
      'simbolos-frecuentes': {
        t: 'Símbolos que debes saber', tema: 'qu02', exam: 'EPN',
        que: 'Son los símbolos que más salen en los ejercicios. Los difíciles vienen del latín.',
        cuando: 'Siempre. Sin ellos no se puede leer una fórmula.',
        como: ['Primero aprende los que no se parecen a su nombre.', 'Repásalos con las tarjetas, pocos cada día.', 'Primera letra mayúscula; la segunda, minúscula.'],
        tabla: { cab: ['Elemento', 'Símbolo', 'Viene de'], filas: [['Sodio', T`$\ce{Na}$`, 'natrium'], ['Potasio', T`$\ce{K}$`, 'kalium'], ['Hierro', T`$\ce{Fe}$`, 'ferrum'], ['Cobre', T`$\ce{Cu}$`, 'cuprum'], ['Plata', T`$\ce{Ag}$`, 'argentum'], ['Oro', T`$\ce{Au}$`, 'aurum'], ['Plomo', T`$\ce{Pb}$`, 'plumbum'], ['Mercurio', T`$\ce{Hg}$`, 'hydrargyrum'], ['Estaño', T`$\ce{Sn}$`, 'stannum'], ['Azufre', T`$\ce{S}$`, 'sulphur'], ['Fósforo', T`$\ce{P}$`, 'phosphorus']] },
        porque: 'Los químicos de todo el mundo usan los mismos símbolos. Por eso no cambian con el idioma.',
        ejemplo: T`$\ce{Co}$ es cobalto, un elemento. $\ce{CO}$ son dos: carbono y oxígeno.`,
        error: 'Confundir K (potasio) con P (fósforo).',
        rel: ['leer-formula-quimica', 'familias-tabla']
      },
      'elementos-diatomicos': {
        t: 'Elementos que van de a dos', tema: 'qu02', exam: 'EPN',
        formula: T`\ce{H2}\quad \ce{N2}\quad \ce{O2}\quad \ce{F2}\quad \ce{Cl2}\quad \ce{Br2}\quad \ce{I2}`,
        que: 'Siete elementos que, solos, forman moléculas de dos átomos.',
        cuando: 'Escribes uno de ellos sin combinar: «oxígeno», «gas hidrógeno», «cloro».',
        como: ['¿El elemento está solo? Escríbelo con 2.', '¿Está dentro de un compuesto? Usa el número que le toque.'],
        porque: 'Un átomo suelto de estos no es estable. Dos juntos comparten electrones y se estabilizan.',
        ejemplo: T`Quemar hidrógeno: $\ce{2 H2 + O2 -> 2 H2O}$.`,
        error: T`Escribir $\ce{O}$ en vez de $\ce{O2}$ en una ecuación.`,
        truco: 'En la tabla dibujan un 7 que empieza en el N: N, O, F y hacia abajo Cl, Br, I. El H va aparte.',
        rel: ['elemento-compuesto-mezcla', 'familias-tabla']
      },
      'familias-tabla': {
        t: 'Grupos, períodos y familias', tema: 'qu03', exam: 'EPN',
        que: 'La columna se llama grupo (1 a 18). La fila se llama período (1 a 7). Los de un mismo grupo se parecen.',
        cuando: 'Preguntan por la ubicación, la familia o qué elemento se parece a otro.',
        como: ['Ubica el elemento.', 'Cuenta la columna: es el grupo.', 'Cuenta la fila: es el período.'],
        tabla: { cab: ['Grupo', 'Familia', 'Ejemplos'], filas: [['1', 'alcalinos (sin el H)', 'Li, Na, K'], ['2', 'alcalinotérreos', 'Mg, Ca, Ba'], ['3 a 12', 'metales de transición', 'Fe, Cu, Zn'], ['16', 'anfígenos o calcógenos', 'O, S'], ['17', 'halógenos', 'F, Cl, Br, I'], ['18', 'gases nobles', 'He, Ne, Ar']] },
        porque: 'Los de un grupo tienen los mismos electrones en la última capa. Eso decide cómo reaccionan.',
        ejemplo: 'Na y K, los dos del grupo 1, reaccionan con fuerza con el agua. Ar, de la misma fila que Na, casi no reacciona.',
        error: 'Confundir fila con columna, o poner al hidrógeno con los metales.',
        truco: 'Como un calendario: los días de una columna se parecen, todos son lunes.',
        rel: ['cargas-por-grupo', 'metal-no-metal', 'simbolos-frecuentes']
      },
      'cargas-por-grupo': {
        t: 'Del grupo a la carga del ion', tema: 'qu03', exam: 'EPN',
        que: 'El grupo dice cuántos electrones pierde o gana un elemento al formar un ion.',
        cuando: 'Buscas la carga de un ion o la fórmula de un compuesto iónico.',
        como: ['Grupos 1, 2 y 13: pierden 1, 2 y 3. Carga positiva.', 'Grupos 15, 16 y 17: les faltan 3, 2 y 1 para llegar a 18. Carga negativa.', 'Grupo 18: no forman iones comunes.'],
        tabla: { cab: ['Grupo', '1', '2', '13 (Al)', '15', '16', '17', '18'], filas: [['Electrones de valencia', '1', '2', '3', '5', '6', '7', '8'], ['Ion', '1+', '2+', '3+', '3−', '2−', '1−', '—']] },
        porque: 'Todos buscan quedar como el gas noble más cercano. Van por el camino más corto: perder pocos o ganar pocos.',
        ejemplo: T`Oxígeno, grupo $16$: $16 - 18 = -2$. Forma $\ce{O^2-}$.`,
        error: 'Dar 6+ al oxígeno por estar en el grupo 16. Perder seis electrones cuesta demasiado.',
        truco: 'En los grupos 13 a 18, quita el 1 del principio: grupo 17, 7 electrones de valencia.',
        rel: ['familias-tabla', 'metal-no-metal']
      },
      'metal-no-metal': {
        t: 'Metales, no metales y metaloides', tema: 'qu03', exam: 'EPN',
        que: 'Son las tres zonas de la tabla. Dicen cómo se ve el elemento y si cede o gana electrones.',
        cuando: 'Clasificas un elemento o decides qué tipo de compuesto forma.',
        como: ['Izquierda y centro: metales.', 'Arriba a la derecha, más el H: no metales.', 'En la escalera entre las dos zonas: metaloides (B, Si, Ge, As, Sb, Te).'],
        tabla: { cab: ['', 'Metal', 'No metal'], filas: [['Brillo', 'sí', 'casi nunca'], ['Conduce la electricidad', 'sí', 'casi nunca'], ['Al golpearlo', 'se dobla', 'se quiebra'], ['Electrones', 'los cede', 'los gana o comparte']] },
        porque: 'Los metales tienen pocos electrones afuera y los sueltan. A los no metales les faltan pocos y los atraen.',
        ejemplo: 'El yodo es un sólido oscuro que se quiebra y no conduce: es un no metal.',
        error: 'Creer que todo metal es sólido. El mercurio es líquido.',
        rel: ['familias-tabla', 'cargas-por-grupo']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu01: [
        {
          t: 'Partes y porcentajes',
          para: 'La Química pregunta siempre «¿qué parte de esto es…?». Con esta lección respondes sin calculadora.',
          palabras: [['Porcentaje', 'cuántos de cada 100.'], ['Pureza', 'el porcentaje de una muestra que es la sustancia que te interesa.']],
          concreto: {
            t: T`Una funda de $50\un{kg}$ de abono tiene $20\,\%$ de nitrógeno. ¿Cuántos kilogramos de nitrógeno hay?`,
            pasos: [
              p(T`El $10\,\%$ se halla corriendo la coma: $5\un{kg}$.`, '¿Por qué correr la coma?', T`El $10\,\%$ es una décima parte: $\dfrac{50}{10} = 5$.`),
              p(T`El $20\,\%$ es el doble: $5\cdot 2 = 10$ kilogramos.`, '¿Cómo reviso?', T`Con la fórmula: $\dfrac{20}{100}\cdot 50 = 10$.`)
            ],
            cierre: T`Hay $10\un{kg}$ de nitrógeno.`
          },
          metodo: {
            t: T`Parte $=\dfrac{\text{porcentaje}}{100}\times$ total. Y al revés: porcentaje $=\dfrac{\text{parte}}{\text{total}}\times 100$.`,
            pasos: [
              p('Pregunta cuál es el total.', '¿Por qué importa tanto?', 'Es el error más común. En una muestra impura, el total es la muestra entera, no lo puro.'),
              p('Decide si buscas la parte, el total o el porcentaje.', '¿Cómo sé si voy bien?', 'La parte siempre es menor que el total. Si sale mayor, dividiste al revés.')
            ],
            conecta: T`En el abono: total $50$, parte $10$, porcentaje $20$.`
          },
          ejemplo2: {
            cambia: 'conoces la parte y buscas el total',
            t: T`Necesitas $10\un{kg}$ de nitrógeno. ¿Cuánto abono de $20\,\%$ compras?`,
            pasos: [
              p(T`$20\,\%$ del abono es $10$: $0{,}20\cdot x = 10$.`, T`¿Por qué $0{,}20$?`, T`Es $\dfrac{20}{100}$ escrito como decimal.`),
              p(T`$x = \dfrac{10}{0{,}20} = 50$ kilogramos.`, '¿Por qué ahora se divide?', 'Buscas el total, que es más grande que la parte. Dividir para un número menor que 1 agranda.')
            ],
            cierre: T`Compras $50\un{kg}$.`
          },
          error: 'Calcular el porcentaje sobre la parte equivocada. Primero encierra el total en un círculo.',
          fichas: ['porcentaje', 'multiplicar-fracciones'],
          truco: 'Con el 10 %, el 5 % (la mitad) y el 1 % armas casi cualquier porcentaje.',
          ahora: { q: T`Una muestra de $80\un{g}$ tiene $20\un{g}$ de impurezas. ¿Qué porcentaje es puro?`, sol: [T`Puro: $80 - 20 = 60\un{g}$.`, T`$\dfrac{60}{80}\cdot 100 = 75$: es $75\,\%$ puro.`] }
        },
        {
          t: 'Regla de tres: multiplicar, no sumar',
          para: 'Es la base de los cálculos con moles. Si la haces bien aquí, la estequiometría será corta.',
          palabras: [['Proporción directa', 'cuando una cantidad se duplica, la otra también.'], ['Factor', 'el número por el que se multiplica.']],
          concreto: {
            t: T`En $10\un{g}$ de un mineral hay $5\un{g}$ de aluminio. ¿Cuánto hay en $30\un{g}$?`,
            pasos: [
              p(T`$30$ es $3$ veces $10$.`, T`¿Y no son $20$ más?`, T`También, pero sumar no sirve. Son tres pedazos iguales de $10\un{g}$, cada uno con $5\un{g}$ de aluminio.`),
              p(T`$5\cdot 3 = 15$ gramos.`, '¿Cómo reviso?', T`La parte tiene que ser la misma: $\dfrac{5}{10} = \dfrac{15}{30}$.`)
            ],
            cierre: T`Hay $15\un{g}$ de aluminio.`
          },
          metodo: {
            t: T`Escribe $\dfrac{a}{b} = \dfrac{c}{x}$ y multiplica en cruz: $x = \dfrac{b\cdot c}{a}$.`,
            pasos: [
              p('Pon la misma cosa en la misma fila.', '¿Qué pasa si las mezclo?', 'La cuenta sale al revés. Mineral arriba en los dos lados, aluminio abajo en los dos.'),
              p('Antes de usarla, pregunta: ¿si duplico una, se duplica la otra?', '¿Cuándo no?', 'Si una sube y la otra baja. Más obreros, menos días. Ahí se multiplica y después se divide.')
            ],
            conecta: T`En el mineral: $x = \dfrac{5\cdot 30}{10} = 15$.`
          },
          ejemplo2: {
            cambia: 'los números no son múltiplos cómodos',
            t: T`En $4\un{g}$ de una roca hay $1{,}5\un{g}$ de hierro. ¿Cuánto hay en $10\un{g}$?`,
            pasos: [
              p(T`$x = \dfrac{1{,}5\cdot 10}{4} = \dfrac{15}{4}$.`, '¿Por qué multiplicar primero?', 'Así evitas arrastrar decimales. La división queda para el final.'),
              p(T`$\dfrac{15}{4} = 3{,}75$ gramos.`, '¿Tiene sentido?', T`Sí: $10$ es dos veces y media $4$, y $1{,}5\cdot 2{,}5 = 3{,}75$.`)
            ],
            cierre: T`Hay $3{,}75\un{g}$ de hierro.`
          },
          error: T`Sumar: «son $20$ más de roca, así que $20$ más de aluminio». Las cantidades crecen multiplicando.`,
          fichas: ['regla-de-tres', 'despejar-formula'],
          truco: 'Prueba con el pan: 2 cuestan 30 centavos, 4 cuestan 60. Nadie diría 32.',
          ahora: { q: T`En $5\un{g}$ de sal hay $2\un{g}$ de sodio. ¿Cuánto sodio hay en $20\un{g}$ de sal?`, sol: [T`$20$ es $4$ veces $5$.`, T`$2\cdot 4 = 8\un{g}$.`] }
        },
        {
          t: 'Potencias de 10 sin calculadora',
          para: 'Los átomos son muchísimos y muy pequeños. Sin potencias de 10 no se pueden escribir.',
          palabras: [['Notación científica', T`un número entre $1$ y $10$, por una potencia de $10$.`], ['Exponente', T`el número pequeño de arriba. En $10^5$ es el $5$.`]],
          concreto: {
            t: T`Escribe $500\,000$ y $0{,}0005$ en notación científica.`,
            pasos: [
              p(T`$500\,000$: corre la coma $5$ lugares a la izquierda. Queda $5\times 10^{5}$.`, '¿Por qué exponente positivo?', 'El número es grande. Hay que multiplicar por 10 cinco veces para recuperarlo.'),
              p(T`$0{,}0005$: corre la coma $4$ lugares a la derecha. Queda $5\times 10^{-4}$.`, '¿Por qué negativo?', 'El número es menor que 1. Hay que dividir para 10 cuatro veces.')
            ],
            cierre: T`$5\times 10^{5}$ y $5\times 10^{-4}$.`
          },
          metodo: {
            t: 'Números con números, potencias con potencias. Al multiplicar, suma exponentes. Al dividir, réstalos.',
            pasos: [
              p('Si el número de delante no queda entre 1 y 10, ajústalo.', '¿Cómo se ajusta?', T`Si lo haces $10$ veces mayor, baja el exponente en $1$: $0{,}2 = 2\times 10^{-1}$.`),
              p('Para comparar, mira primero el exponente.', '¿Y el número de delante?', T`Solo desempata: $1\times 10^{4}$ es mayor que $8\times 10^{3}$.`)
            ],
            conecta: T`Al multiplicar los dos del ejemplo: $5\cdot 5 = 25$ y $5 + (-4) = 1$. Da $25\times 10^{1} = 250$.`
          },
          ejemplo2: {
            cambia: 'ahora hay una división que pide ajuste',
            t: T`Calcula $\dfrac{1\times 10^{4}}{5\times 10^{2}}$.`,
            pasos: [
              p(T`Números: $\dfrac{1}{5} = 0{,}2$. Exponentes: $4 - 2 = 2$.`, '¿Por qué se restan?', 'Los ceros de abajo cancelan ceros de arriba.'),
              p(T`$0{,}2\times 10^{2} = 2\times 10^{1}$.`, '¿Cómo reviso?', T`$\dfrac{10000}{500} = 20$. Coincide.`)
            ],
            cierre: T`Da $2\times 10^{1}$, o sea $20$.`
          },
          error: 'Comparar solo el número de delante. Manda el exponente.',
          fichas: ['notacion-cientifica', 'operar-potencias-diez'],
          truco: 'Número grande, exponente positivo. Menor que 1, negativo.',
          ahora: { q: T`Calcula $(3\times 10^{5})\cdot (2\times 10^{-2})$.`, sol: [T`$3\cdot 2 = 6$ y $5 + (-2) = 3$.`, T`Da $6\times 10^{3}$, o sea $6000$.`] }
        }
      ],
      qu02: [
        {
          t: 'Elemento, compuesto y mezcla',
          para: 'Son las tres palabras con que empieza toda la Química. El examen las pregunta con dibujos.',
          palabras: [['Átomo', 'la partícula más pequeña de un elemento.'], ['Molécula', 'un grupo de átomos unidos.'], ['Materia', 'todo lo que tiene masa y ocupa espacio. El aire también.']],
          concreto: {
            t: T`Tienes tres frascos: uno con $\ce{O2}$, otro con $\ce{H2O}$ y otro con $\ce{O2}$ y $\ce{N2}$ juntos. ¿Qué es cada uno?`,
            pasos: [
              p(T`$\ce{O2}$: una sola clase de partícula y todos sus átomos son iguales. Es un elemento.`, '¿No es compuesto, si tiene dos átomos?', 'No. Para ser compuesto necesita átomos de elementos DISTINTOS.'),
              p(T`$\ce{H2O}$: una sola clase de partícula, con átomos distintos unidos. Es un compuesto.`, '¿No es una mezcla de hidrógeno y oxígeno?', 'No. Están unidos y siempre 2 a 1. El agua no se parece en nada a los dos gases.'),
              p(T`$\ce{O2}$ y $\ce{N2}$: dos clases de partículas. Es una mezcla.`, '¿Cómo se nota en un dibujo?', 'Verías dos tipos de moléculas distintas, sin unirse.')
            ],
            cierre: 'Elemento, compuesto y mezcla, en ese orden.'
          },
          metodo: {
            t: 'Dos preguntas: ¿cuántas clases de partículas hay? ¿De qué átomos está hecha cada una?',
            pasos: [
              p('Más de una clase: mezcla. Una sola: sigue a la segunda pregunta.', '¿Cuento átomos o moléculas?', 'Moléculas. Cada grupo unido cuenta como una partícula.'),
              p('Átomos iguales: elemento. Átomos distintos: compuesto.', '¿Y si no hay dibujo, sino un ensayo?', 'Si se separa sin cambiar, es mezcla. Si se descompone en otras sustancias, es compuesto. Si no se puede descomponer, es elemento.')
            ],
            conecta: 'Con esas dos preguntas clasificaste los tres frascos.'
          },
          ejemplo2: {
            cambia: 'un frasco tiene un elemento y un compuesto',
            t: T`Un frasco tiene $\ce{He}$ y $\ce{CO2}$. ¿Qué es?`,
            pasos: [
              p('Hay dos clases de partículas: es una mezcla.', '¿No importa que una sea un compuesto?', 'No. Importa que hay dos sustancias juntas sin unirse.'),
              p('Es una mezcla de un elemento y un compuesto.', '¿Cómo lo digo completo?', T`$\ce{He}$ es el elemento y $\ce{CO2}$ el compuesto.`)
            ],
            cierre: 'Una mezcla de un elemento y un compuesto.'
          },
          error: '«Un átomo de cobre es rojizo.» El color sale de millones de átomos juntos. Un ladrillo tampoco tiene ventanas; la casa sí.',
          fichas: ['elemento-compuesto-mezcla', 'elementos-diatomicos'],
          truco: 'Mezcla: puedes elegir cuánto pones de cada uno. Compuesto: la proporción es fija.',
          ahora: { q: T`Clasifica: $\ce{N2}$, $\ce{NH3}$ y el agua con azúcar.`, sol: [T`$\ce{N2}$: elemento, átomos iguales. $\ce{NH3}$: compuesto.`, 'Agua con azúcar: mezcla, dos sustancias sin unirse.'] }
        },
        {
          t: 'Leer una fórmula',
          para: 'Contar átomos bien es la mitad de balancear y de calcular masas.',
          palabras: [['Símbolo', 'una o dos letras que representan un elemento. La primera, mayúscula.'], ['Subíndice', 'el número pequeño, abajo y a la derecha. Cuenta átomos.'], ['Paréntesis', 'encierra un grupo que se repite completo.']],
          concreto: {
            t: T`¿Cuántos átomos hay en una unidad de $\ce{Ca(OH)2}$?`,
            pasos: [
              p(T`$\ce{Ca}$ no tiene número: hay $1$.`, '¿Por qué 1 y no 0?', 'El símbolo ya cuenta uno. El 1 no se escribe.'),
              p(T`El $2$ está fuera del paréntesis: multiplica al O y al H. Hay $2$ y $2$.`, '¿No es solo del H?', 'No. El paréntesis dice «este grupo, dos veces»: OH y OH.'),
              p(T`Total: $1 + 2 + 2 = 5$ átomos.`, '¿Cuántos elementos distintos son?', 'Tres. Elementos y átomos son cuentas distintas.')
            ],
            cierre: T`Hay $5$ átomos.`
          },
          metodo: {
            t: 'Multiplica de adentro hacia afuera: subíndice de dentro por subíndice de fuera.',
            pasos: [
              p('Separa los símbolos por sus mayúsculas.', '¿Por qué por mayúsculas?', T`$\ce{CO}$ son dos elementos y $\ce{Co}$ es uno. La mayúscula avisa dónde empieza cada uno.`),
              p('Haz una lista: elemento y número. Después suma.', '¿Para qué la lista?', 'La vas a usar igual para balancear y para la masa molar.')
            ],
            conecta: T`En $\ce{Ca(OH)2}$: Ca 1, O 2, H 2.`
          },
          ejemplo2: {
            cambia: 'dentro del paréntesis también hay un subíndice',
            t: T`¿Cuántos átomos de oxígeno hay en $\ce{Al2(SO4)3}$?`,
            pasos: [
              p(T`Dentro hay $4$ y el grupo se repite $3$ veces: $4\cdot 3 = 12$.`, '¿Por qué se multiplica?', 'Son tres grupos con 4 oxígenos cada uno.'),
              p(T`Lista completa: Al $2$, S $3$, O $12$.`, T`¿El $2$ del Al afecta al resto?`, 'No. Solo cuenta aluminios: está pegado a él.')
            ],
            cierre: T`Hay $12$ átomos de oxígeno.`
          },
          error: 'Aplicar el número de fuera solo al último átomo del paréntesis.',
          fichas: ['leer-formula-quimica', 'simbolos-frecuentes'],
          truco: 'Escribe el grupo repetido si dudas: OH, OH.',
          ahora: { q: T`¿Cuántos átomos hay en total en una unidad de $\ce{Mg(NO3)2}$?`, sol: [T`Mg $1$, N $2$, O $3\cdot 2 = 6$.`, T`$1 + 2 + 6 = 9$ átomos.`] }
        },
        {
          t: 'El número grande y el número pequeño',
          para: 'Confundirlos es el error que más daño hace al balancear.',
          palabras: [['Coeficiente', 'el número grande, delante de la fórmula. Cuenta moléculas.'], ['Subíndice', 'el número pequeño, dentro de la fórmula. Cuenta átomos de cada molécula.']],
          concreto: {
            t: T`¿Cuántos átomos hay en $\ce{3 H2O}$?`,
            pasos: [
              p(T`El $3$ dice que hay tres moléculas de agua.`, '¿No son 3 hidrógenos?', 'No. El número de delante cuenta moléculas enteras.'),
              p(T`Cada una tiene $2$ H y $1$ O: $3$ átomos.`, '¿Y el subíndice del O?', 'No se escribe: es 1.'),
              p(T`$3\cdot 3 = 9$ átomos: $6$ de H y $3$ de O.`, '¿Cómo lo imagino?', 'Tres combos de 2 panes y 1 queso. Hay 6 panes y 3 quesos.')
            ],
            cierre: T`Hay $9$ átomos.`
          },
          metodo: {
            t: 'El coeficiente multiplica toda la fórmula. El subíndice, solo su símbolo.',
            pasos: [
              p('Cambiar el coeficiente cambia cuánta sustancia hay.', '¿Y cambiar el subíndice?', T`Cambia la sustancia: $\ce{H2O}$ es agua y $\ce{H2O2}$ es agua oxigenada.`),
              p('Para contar: coeficiente por subíndice.', '¿Y si hay varias sustancias?', 'Cuenta cada una por separado y suma.')
            ],
            conecta: T`En el agua: $3\cdot 2 = 6$ de H y $3\cdot 1 = 3$ de O.`
          },
          ejemplo2: {
            cambia: 'hay un coeficiente y además un paréntesis',
            t: T`¿Cuántos átomos de oxígeno hay en $\ce{2 Al(OH)3}$?`,
            pasos: [
              p(T`En una unidad: $1\cdot 3 = 3$.`, T`¿Por qué el $3$?`, 'Está fuera del paréntesis y multiplica al O y al H.'),
              p(T`En dos unidades: $2\cdot 3 = 6$.`, '¿En qué orden multiplico?', 'Da igual. Primero lo de dentro ayuda a no olvidar nada.')
            ],
            cierre: T`Hay $6$ átomos de oxígeno.`
          },
          error: T`Creer que $\ce{3 SO2}$ y $\ce{SO3}$ son parecidos. El primero son tres moléculas; el segundo es otra sustancia.`,
          fichas: ['leer-formula-quimica'],
          truco: 'Grande y delante: cuántas moléculas. Pequeño y abajo: qué hay adentro.',
          ahora: { q: T`¿Cuántos átomos de carbono y de hidrógeno hay en $\ce{4 C2H6}$?`, sol: [T`Carbono: $4\cdot 2 = 8$.`, T`Hidrógeno: $4\cdot 6 = 24$.`] }
        }
      ],
      qu03: [
        {
          t: 'Filas y columnas de la tabla',
          para: 'La tabla no se memoriza entera. Se aprende a leer, como un mapa.',
          palabras: [['Período', 'una fila de la tabla. Hay 7.'], ['Grupo', 'una columna. Hay 18.'], ['Familia', 'los elementos de un mismo grupo.']],
          concreto: {
            t: '¿Dónde está el cloro? ¿A quién se parece más: al azufre, su vecino de fila, o al bromo, su vecino de columna?',
            pasos: [
              p('Está en la fila 3 y la columna 17.', '¿Cuál se dice primero?', 'Da igual, pero nómbralas: período 3, grupo 17.'),
              p('Se parece al bromo.', '¿Por qué no al azufre, si está al lado?', 'Los de una columna tienen los mismos electrones en la última capa. Eso decide cómo reaccionan.')
            ],
            cierre: 'Período 3, grupo 17. Se parece al bromo.'
          },
          metodo: {
            t: 'Fila = período. Columna = grupo. Se parecen los de la misma columna.',
            pasos: [
              p('Cuenta la columna desde la izquierda, hasta 18.', '¿Hay columnas que conviene saber?', 'Sí: 1 y 2 a la izquierda; 13 a 18 a la derecha. Son las que más preguntan.'),
              p('Aprende los nombres de cinco familias.', '¿Cuáles?', 'Alcalinos (1), alcalinotérreos (2), anfígenos (16), halógenos (17) y gases nobles (18).')
            ],
            conecta: 'El cloro es un halógeno: grupo 17.'
          },
          ejemplo2: {
            cambia: 'dan la ubicación y piden el elemento',
            t: 'Un elemento está en el período 3 y el grupo 1. ¿Cuál es y a qué familia pertenece?',
            pasos: [
              p('Fila 3, columna 1: el sodio.', '¿Cómo lo recuerdo?', 'La columna 1 baja así: H, Li, Na, K, Rb, Cs. El tercero es Na.'),
              p('Es un metal alcalino.', '¿El hidrógeno también?', 'No. Está en esa columna, pero es un no metal.')
            ],
            cierre: 'Es el sodio, un metal alcalino.'
          },
          error: '«Los de una misma fila se parecen.» En la fila 3 están el sodio, que reacciona con violencia, y el argón, que casi no reacciona.',
          fichas: ['familias-tabla', 'simbolos-frecuentes'],
          truco: 'Piensa en un calendario: la columna de los lunes se parece; la fila es una semana con de todo.',
          ahora: { q: '¿En qué se parece el calcio (período 4, grupo 2): al potasio o al magnesio?', sol: ['El magnesio también está en el grupo 2.', 'Se parece al magnesio.'] }
        },
        {
          t: 'Metales, no metales y la escalera',
          para: 'Saber si un elemento es metal decide casi todo lo que sigue: su ion, su enlace y su nombre.',
          palabras: [['Metal', 'elemento que brilla, conduce y se dobla. Cede electrones.'], ['No metal', 'elemento que no conduce. Gana o comparte electrones.'], ['Metaloide', 'elemento intermedio, como el silicio.']],
          concreto: {
            t: 'Clasifica: hierro, azufre, silicio y neón.',
            pasos: [
              p('Hierro: en el centro. Metal.', '¿Cuántos elementos son metales?', 'La mayoría. Toda la izquierda y el centro.'),
              p('Azufre y neón: arriba a la derecha. No metales.', '¿Los gases nobles también son no metales?', 'Sí. Son un grupo especial dentro de los no metales.'),
              p('Silicio: en la escalera. Metaloide.', '¿Dónde está la escalera?', 'Baja desde el boro hacia la derecha, entre las dos zonas.')
            ],
            cierre: 'Metal, no metal, metaloide y no metal.'
          },
          metodo: {
            t: 'Mira la zona: izquierda y centro, metal; arriba a la derecha, no metal; escalera, metaloide.',
            pasos: [
              p('Si dan propiedades, tradúcelas a una zona.', '¿Qué pistas dan?', 'Brilla, conduce, se dobla: metal. Se quiebra y no conduce: no metal.'),
              p('Cuidado con el hidrógeno.', '¿Qué tiene de raro?', 'Está sobre los alcalinos, pero es un gas y un no metal.')
            ],
            conecta: 'El azufre es amarillo, se quiebra y no conduce: coincide con su zona.'
          },
          ejemplo2: {
            cambia: 'hay que contar con dos condiciones a la vez',
            t: 'De Li, Na, Ne y Cu, ¿cuántos son metales Y están en el período 2?',
            pasos: [
              p('Metales: Li, Na y Cu.', '¿Y el Ne?', 'Es un gas noble: no metal.'),
              p('De esos, en el período 2: solo Li.', '¿Por qué no cuento el Ne, que sí está en el período 2?', 'La palabra «y» pide las dos cosas a la vez.')
            ],
            cierre: 'Uno solo: el litio.'
          },
          error: '«Todos los metales son sólidos.» El mercurio es líquido a temperatura ambiente.',
          fichas: ['metal-no-metal', 'familias-tabla'],
          truco: 'Metaloides más preguntados: B, Si, Ge, As. Bajan como una escalera.',
          ahora: { q: 'Una muestra es gris, brilla y conduce la electricidad muy bien. ¿Es yodo, cobre o carbono en forma de carbón?', sol: ['Brillo y buena conducción: metal.', 'De los tres, solo el cobre es metal.'] }
        },
        {
          t: 'Del grupo a la carga y a la fórmula',
          para: 'Con el número del grupo escribes la fórmula de cientos de compuestos sin memorizarlos.',
          palabras: [['Ion', 'un átomo con carga, porque ganó o perdió electrones.'], ['Catión', 'ion positivo: perdió electrones.'], ['Anión', 'ion negativo: ganó electrones.']],
          concreto: {
            t: 'El sodio (grupo 1) y el cloro (grupo 17) forman la sal. ¿Cuál es su fórmula?',
            pasos: [
              p(T`El sodio pierde $1$ electrón: $\ce{Na+}$.`, '¿Por qué queda positivo?', 'Perdió una carga negativa. Le sobra una positiva.'),
              p(T`Al cloro le falta $1$ para llegar a $18$: gana uno. $\ce{Cl-}$.`, '¿Por qué 18?', 'Los gases nobles, del grupo 18, son los más estables. Todos buscan parecerse a ellos.'),
              p(T`Una carga $+$ y una $-$ se anulan: $\ce{NaCl}$.`, '¿Por qué deben anularse?', 'Un compuesto es neutro. Si sobrara carga, atraería más iones hasta anularla.')
            ],
            cierre: T`La sal es $\ce{NaCl}$.`
          },
          metodo: {
            t: 'Grupos 1, 2, 13: pierden 1, 2, 3. Grupos 15, 16, 17: ganan 3, 2, 1. Junta hasta que la carga sea cero.',
            pasos: [
              p('Escribe el ion de cada elemento.', '¿Hay una cuenta rápida para los de la derecha?', T`Grupo menos 18. Oxígeno: $16 - 18 = -2$.`),
              p('Busca cuántos de cada uno hacen falta.', '¿Hay un atajo?', 'Cruza los números de las cargas y ponlos como subíndices. Después simplifica.')
            ],
            conecta: T`En la sal: $1$ y $-1$ suman cero, uno de cada uno.`
          },
          ejemplo2: {
            cambia: 'el metal es del grupo 2',
            t: '¿Qué fórmula forman el magnesio (grupo 2) y el cloro (grupo 17)?',
            pasos: [
              p(T`$\ce{Mg^2+}$ y $\ce{Cl-}$.`, '¿Por qué el magnesio pierde dos?', 'Tiene dos electrones en la última capa. Al soltarlos queda como el neón.'),
              p(T`Hacen falta dos cloros: $\ce{MgCl2}$.`, '¿Cómo reviso?', T`Suma las cargas: $2 + 2\cdot (-1) = 0$.`)
            ],
            cierre: T`La fórmula es $\ce{MgCl2}$.`
          },
          error: 'Decir que el oxígeno es 6+ porque está en el grupo 16. Le faltan dos: es 2−.',
          fichas: ['cargas-por-grupo', 'metal-no-metal'],
          truco: 'Izquierda pierde, derecha gana. Por el camino más corto al gas noble.',
          ahora: { q: 'El sodio (grupo 1) y el oxígeno (grupo 16), ¿qué fórmula forman?', sol: [T`$\ce{Na+}$ y $\ce{O^2-}$: hacen falta dos sodios.`, T`$\ce{Na2O}$: $2\cdot 1 + (-2) = 0$.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu01-1': { piden: 'Una parte de la muestra, en gramos.', f: 'multiplicar-fracciones',
        pasos: [p('Multiplica la cantidad por el número de arriba y divide para el de abajo.', '¿Qué hace cada número?', 'El de abajo reparte en partes iguales. El de arriba dice cuántas tomas.')],
        truco: 'Divide primero: los números quedan pequeños.' },
      'qu01-2': { piden: 'La misma fracción, escrita de otra forma.', f: 'porcentaje',
        pasos: [p('Divide el número de arriba para el de abajo.', '¿Y si piden porcentaje?', 'Multiplica por 100: corre la coma dos lugares a la derecha.')],
        truco: 'Aprende las de octavos: 1/8 es 0,125. Las demás son sumas.' },
      'qu01-3': { piden: 'Los gramos de una parte, a partir de su porcentaje.', f: 'porcentaje',
        pasos: [p('Pasa el porcentaje a decimal y multiplica por el total.', '¿Por qué se divide para 100?', 'Por ciento significa «de cada cien».')],
        truco: 'Halla el 10 % corriendo la coma y multiplica las veces que haga falta.' },
      'qu01-4': { piden: 'Cuánto metal hay en una muestra más grande.', f: 'regla-de-tres',
        pasos: [p('Escribe la proporción: mineral con mineral, metal con metal.', '¿Por qué una igualdad de fracciones?', 'El mineral es el mismo: la parte de metal no cambia.'), p('Multiplica en cruz y divide.', '¿Hay un camino más corto?', 'Sí. Mira cuántas veces mayor es la muestra y multiplica por eso.')],
        truco: 'Busca el factor entre las dos muestras. Casi siempre es entero.' },
      'qu01-5': { piden: 'Qué porcentaje del dibujo es un elemento.', f: 'porcentaje',
        pasos: [p('Cuenta los de ese elemento, cuenta todos, divide y multiplica por 100.', '¿Por qué todos y no los otros?', 'El porcentaje compara con el total, que incluye a los dos.')],
        truco: 'Cuenta por filas y tacha. El error suele estar en el conteo.' },
      'qu01-6': { piden: 'El número más grande (o más pequeño) entre varios con potencias de 10.', f: 'notacion-cientifica',
        pasos: [p('Compara los exponentes.', '¿Por qué primero el exponente?', 'Cada unidad del exponente vale 10 veces. Pesa más que el número de delante.'), p('El número de delante solo desempata.', '¿Y con exponentes negativos?', 'Cuidado: −2 es mayor que −5. Está más a la derecha en la recta.')],
        truco: 'Ordena solo los exponentes y tacha el resto.' },
      'qu01-7': { piden: 'La lectura con menos decimales.', f: 'cifras-significativas', metodo: 'Guarda las cifras que piden. La primera que quitas decide si la anterior sube.',
        pasos: [p('Mira la primera cifra que vas a quitar.', '¿Cuándo sube la anterior?', 'Si la que quitas es 5 o más. Si es menor, la anterior se queda igual.')],
        truco: 'Tapa lo que sobra y mira solo la primera cifra tapada.' },
      'qu01-8': { piden: 'El número escrito con una potencia de 10.', f: 'notacion-cientifica',
        pasos: [p('Corre la coma hasta que quede una sola cifra delante.', '¿Por qué una sola?', 'El número de delante debe estar entre 1 y 10.'), p('Los lugares que corriste son el exponente.', '¿Positivo o negativo?', 'Positivo si el número era grande. Negativo si era menor que 1.')],
        truco: 'Compruébalo al revés: recupera el número original.' },
      'qu01-9': { piden: 'Qué porcentaje del total es una parte.', f: 'porcentaje',
        pasos: [p('Divide la parte para el total y multiplica por 100.', '¿Cuál es el total?', 'La muestra completa. Siempre es el número más grande.')],
        truco: 'Si sale más de 100 %, dividiste al revés.' },
      'qu01-10': { piden: 'Una letra de la fórmula, con los demás datos conocidos.', f: 'despejar-formula',
        pasos: [p('Deja sola la letra que buscas.', '¿Cómo se mueve lo que estorba?', 'Con la operación contraria: si divide, pasa a multiplicar.'), p('Reemplaza los números.', '¿Cómo reviso?', 'Con las unidades: tienen que dar la de la letra que buscas.')],
        truco: 'Deja que las unidades te digan si multiplicar o dividir.' },
      'qu01-11': { piden: 'Cuánto metal hay en otra cantidad de roca.', f: 'regla-de-tres',
        pasos: [p('Escribe la proporción con cada cosa en su fila.', '¿Cambian algo los decimales?', 'No. El planteo es igual que con enteros.'), p('Multiplica en cruz y divide.', '¿Qué hago si las unidades son distintas?', 'Pásalas a la misma antes de plantear.')],
        truco: 'Antes de calcular, decide si tiene que salir más o menos.' },
      'qu01-12': { piden: 'Una suma o una resta de fracciones de la muestra.', f: 'sumar-fracciones',
        pasos: [p('Busca un número de abajo común y suma solo los de arriba.', '¿Por qué no se suman los de abajo?', 'Dicen el tamaño de los pedazos. Primero hay que cortarlos iguales.'), p('Si piden lo que queda, réstalo de 1.', '¿Qué representa el 1?', 'La muestra completa.')],
        truco: 'Subraya si piden lo usado o lo que QUEDA.' },
      'qu01-13': { piden: 'El resultado de una operación con potencias de 10.', f: 'operar-potencias-diez',
        pasos: [p('Opera los números de delante y, aparte, los exponentes.', '¿Se suman o se restan los exponentes?', 'Al multiplicar se suman. Al dividir se restan.'), p('Junta las dos partes.', '¿Qué reviso al final?', 'Que el número de delante quede entre 1 y 10.')],
        truco: 'Haz los exponentes primero: suelen descartar dos opciones.' },
      'qu01-14': { piden: 'En qué recuadro hay mayor PORCENTAJE, no mayor cantidad.', f: 'porcentaje',
        pasos: [p('Calcula el porcentaje del recuadro A.', '¿Por qué no comparo las cantidades directo?', 'Los recuadros tienen distinto total. 20 de 50 es menos que 15 de 30.'), p('Haz lo mismo con el B y compara.', '¿Hace falta el número exacto?', 'No siempre. A veces alcanza con ver si pasa de la mitad.')],
        truco: 'Compara cada uno con la mitad: 50 %.' },
      'qu01-15': { piden: 'Qué le pasa a una cantidad cuando la otra se multiplica.', f: 'prop-directa', metodo: 'En una muestra pura, más partículas es más masa, en la misma proporción.',
        pasos: [p('Aplica el mismo factor a las dos cantidades.', '¿Por qué no se suma?', 'Cada parte igual que agregas trae su propia masa. Cuatro partes, cuatro masas.')],
        truco: 'Prueba con números: 1 y 10. Si uno pasa a 4, el otro pasa a 40.' },
      'qu01-16': { piden: 'El mismo número, escrito sin (o con) potencia de 10.', f: 'notacion-cientifica', metodo: 'El exponente dice cuántos lugares se corre la coma, y su signo, hacia dónde.',
        pasos: [p('Traduce la potencia de 10.', '¿Qué significa el exponente negativo?', T`Dividir para $10$ esas veces: $10^{-2} = 0{,}01$.`), p('Multiplica: es solo correr la coma.', '¿Hacia dónde?', 'Izquierda si el exponente es negativo. Derecha si es positivo.')],
        truco: 'Con exponente −4, la cifra queda en el cuarto lugar después de la coma.' },
      'qu01-17': { piden: 'El porcentaje puro de una muestra con impurezas.', f: 'porcentaje',
        pasos: [p('Resta las impurezas del total.', '¿Por qué no uso las impurezas directo?', 'Darían el porcentaje de impureza. Piden el puro.'), p('Divide lo puro para la muestra completa y multiplica por 100.', '¿Por qué para la completa?', 'La pureza se mide sobre toda la muestra.')],
        truco: 'Atajo: porcentaje de impurezas, y réstalo de 100.' },
      'qu01-18': { piden: 'Los gramos que quedan después de dos porcentajes seguidos.', f: 'pct-sucesivos',
        pasos: [p('Aplica el primer porcentaje a la muestra.', '¿Puedo sumar los porcentajes?', 'No. El segundo se aplica a lo que dejó el primero, no al total.'), p('Aplica el segundo a ese resultado.', '¿Importa el orden?', 'No. Al multiplicar da lo mismo.')],
        truco: 'Multiplica los dos decimales primero y después por la masa.' },
      'qu01-19': { piden: 'El resultado, con el número de delante entre 1 y 10.', f: 'operar-potencias-diez',
        pasos: [p('Opera los números de delante y los exponentes por separado.', '¿Por qué no termino aquí?', 'El número de delante quedó fuera del rango de 1 a 10.'), p('Corre la coma y ajusta el exponente.', '¿Sube o baja?', 'Si agrandas el número, baja el exponente. Si lo achicas, sube. Uno compensa al otro.')],
        truco: 'Número más grande, exponente más pequeño. Un sube y baja.' },
      'qu01-20': { piden: 'El volumen que ocupan los dos líquidos juntos.', f: 'despejar-formula',
        pasos: [p('Volumen del primero: masa para densidad.', '¿De dónde sale?', 'De densidad igual a masa para volumen. Se despeja el volumen.'), p('Volumen del segundo, con su propia densidad.', '¿Por qué no sumo las masas primero?', 'Cada líquido ocupa distinto espacio por gramo.'), p('Suma los volúmenes.', '¿Siempre se pueden sumar?', 'Aquí lo dice el enunciado. Algunos líquidos ocupan un poco menos al mezclarse.')],
        truco: 'Densidad mayor, menos espacio por gramo. Úsalo para revisar.' },
      'qu01-21': { piden: 'Los gramos que reaccionan, tras una fracción y un porcentaje.', f: 'multiplicar-fracciones',
        pasos: [p('Aplica la fracción a la muestra completa.', '¿Qué es ese resultado?', 'Lo que se tomó para el ensayo. Es el nuevo total.'), p('Aplica el porcentaje a esa parte.', '¿Por qué no al total de antes?', 'Dice «de lo que se toma reacciona». Ese es su total.')],
        truco: 'Escribe al lado de cada número «de qué»: de la muestra, de lo tomado.' },
      'qu01-22': { piden: 'Una división redondeada.', f: 'cifras-significativas',
        pasos: [p('Divide con un decimal más de los que piden.', '¿Por qué uno más?', 'Esa cifra decide si la anterior sube.'), p('Mira la que sobra y redondea.', '¿Cuándo sube?', 'Con 5 o más.')],
        truco: 'Multiplica de vuelta: tiene que dar casi el número inicial.' },
      'qu01-23': { piden: 'Qué está mal, o si es posible, un resultado.', f: 'porcentaje', metodo: 'Una parte nunca puede ser mayor que el total.',
        pasos: [p('Compara la parte con el total antes de calcular.', '¿Qué significa pasar de 100 %?', 'Que la parte sería más grande que todo. Es imposible en una muestra.')],
        truco: 'Haz esta revisión con todas tus respuestas. Toma dos segundos.' },
      'qu01-24': { piden: 'La densidad, con datos leídos en dos instrumentos.', f: 'despejar-formula',
        pasos: [p('Lee la masa en la balanza y el volumen en la probeta. Divide.', '¿Dónde se lee la probeta?', 'En la parte más baja de la curva del líquido, con los ojos a esa altura.')],
        truco: 'g/mL se lee «gramos por cada mililitro»: gramos arriba.' },

      'qu02-1': { piden: 'Lo que NO es materia (o lo que sí es).', f: 'elemento-compuesto-mezcla', metodo: 'Materia es lo que tiene masa y ocupa espacio.',
        pasos: [p('Hazle a cada opción dos preguntas: ¿pesa?, ¿ocupa lugar?', '¿Y el aire, que no se ve?', 'Pesa y ocupa lugar: llena un globo. Es materia. La luz, el calor y el sonido no.')],
        truco: 'Si se puede guardar en un frasco y pesar, es materia.' },
      'qu02-2': { piden: 'Distinguir elemento de compuesto por la fórmula.', f: 'elemento-compuesto-mezcla', metodo: 'Cuenta elementos DISTINTOS, no átomos.',
        pasos: [p('Busca las mayúsculas: cada una es un elemento.', T`¿Y $\ce{O2}$, que tiene dos átomos?`, 'Los dos son oxígeno: es un elemento. El número pequeño no crea un compuesto.')],
        truco: 'Una mayúscula: elemento. Dos o más: compuesto.' },
      'qu02-3': { piden: 'Cuántos átomos de un elemento hay en una unidad.', f: 'leer-formula-quimica',
        pasos: [p('Mira el número pequeño a la derecha de su símbolo.', '¿Y si no hay número?', 'Hay un átomo. El 1 no se escribe.')],
        truco: 'El número pertenece al símbolo que tiene a su izquierda.' },
      'qu02-4': { piden: 'Cuántos átomos hay en total en una molécula.', f: 'leer-formula-quimica',
        pasos: [p('Haz la lista: elemento y número de átomos.', '¿Por qué una lista?', 'Evita olvidar los que no tienen número, que valen 1.'), p('Suma.', '¿No es lo mismo que contar elementos?', 'No. Hay pocos elementos distintos y muchos átomos.')],
        truco: 'Cuenta también los símbolos sin número.' },
      'qu02-5': { piden: 'Qué representa el dibujo de partículas.', f: 'elemento-compuesto-mezcla', metodo: 'Primero cuenta clases de partículas. Después mira los átomos de cada una.',
        pasos: [p('¿Hay partículas distintas? Mezcla. ¿Todas iguales? Mira sus átomos.', '¿Qué cuenta como una partícula?', 'Cada grupo de esferas unidas, o cada esfera suelta.')],
        truco: 'Dibuja una partícula de cada clase al lado. Si dibujas dos, es mezcla.' },
      'qu02-6': { piden: 'El símbolo de un elemento, o su nombre.', f: 'simbolos-frecuentes', metodo: 'Se sabe de memoria. Muchos vienen del nombre en latín.',
        pasos: [p('Pregunta si es de los que no se parecen a su nombre.', '¿Cuáles son?', 'Na, K, Fe, Cu, Ag, Au, Pb, Hg y Sn. Conviene aprenderlos juntos, con las tarjetas.')],
        truco: 'Asócialo a una palabra: ferretería, Fe; argentino, Ag; plomero, Pb.' },
      'qu02-7': { piden: 'Qué información da una fórmula.', f: 'leer-formula-quimica',
        pasos: [p('Lee símbolo por símbolo, con su número.', '¿Por qué son átomos y no moléculas?', 'El número pequeño está dentro de la fórmula: cuenta átomos de UNA molécula.')],
        truco: 'Si la opción dice «moléculas de…» por un número pequeño, descártala.' },
      'qu02-8': { piden: 'Átomos de un elemento, con paréntesis en la fórmula.', f: 'leer-formula-quimica',
        pasos: [p('Multiplica el número de dentro por el de fuera del paréntesis.', '¿A quiénes afecta el de fuera?', 'A todos los que están dentro. A los de fuera, no.')],
        truco: 'Escribe el grupo repetido si dudas.' },
      'qu02-9': { piden: 'Átomos de un elemento en varias unidades.', f: 'leer-formula-quimica',
        pasos: [p('Multiplica el número de delante por el pequeño.', '¿Por qué se multiplican y no se suman?', 'Hay varias unidades iguales, y cada una trae los suyos.')],
        truco: 'Combos: número de combos por panes en cada uno.' },
      'qu02-10': { piden: 'La diferencia entre el número grande y el pequeño.', f: 'leer-formula-quimica',
        pasos: [p('El número de delante cuenta moléculas de la misma sustancia.', '¿Cambia la sustancia?', 'No. Solo hay más cantidad.'), p('El número pequeño es parte de la sustancia.', '¿Qué pasa si lo cambio?', 'Es otra sustancia, con otras propiedades.')],
        truco: 'Grande y delante: cantidad. Pequeño y dentro: identidad.' },
      'qu02-11': { piden: 'La notación que describe el dibujo.', f: 'leer-formula-quimica',
        pasos: [p('Escribe la fórmula de una molécula y cuenta cuántas hay.', '¿Por qué no cuento átomos?', 'El número de delante cuenta moléculas enteras. Los átomos ya están en el número pequeño.')],
        truco: 'Encierra cada molécula en un círculo y cuenta círculos.' },
      'qu02-12': { piden: 'Clasificar según lo que pasó en el ensayo.', f: 'elemento-compuesto-mezcla', metodo: 'Mira qué pasó: ¿se separó, se descompuso o siguió igual?',
        pasos: [p('¿Se separó sin cambiar? Mezcla. ¿Se descompuso en otras? Compuesto. ¿No se pudo? Elemento.', '¿Fundirse no es cambiar?', 'No de sustancia. Sigue siendo la misma, en otro estado.')],
        truco: 'Busca en el texto «se obtienen dos sustancias» o «sigue siendo la misma».' },
      'qu02-13': { piden: 'Qué porcentaje de los átomos es de un elemento.', f: 'porcentaje',
        pasos: [p('Cuenta todos los átomos.', '¿Es lo mismo que el porcentaje en masa?', 'No. Aquí cada átomo cuenta uno, pese lo que pese.'), p('Divide los del elemento para el total, por 100.', '¿Cómo reviso?', 'Los porcentajes de todos los elementos suman 100.')],
        truco: 'Lee bien: «de los átomos» no es «de la masa».' },
      'qu02-14': { piden: 'Átomos con número de delante, paréntesis y números pequeños.', f: 'leer-formula-quimica',
        pasos: [p('Cuenta en una sola unidad.', '¿Por qué empezar por una?', 'Así resuelves primero el paréntesis, que es donde se falla.'), p('Multiplica por el número de delante.', '¿A cuáles multiplica?', 'A todos los átomos de la fórmula.')],
        truco: 'De adentro hacia afuera: dentro, paréntesis, delante.' },
      'qu02-15': { piden: 'Átomos de un elemento en dos sustancias juntas.', f: 'leer-formula-quimica',
        pasos: [p('Cuenta en la primera sustancia.', '¿Y si el elemento aparece dos veces en la fórmula?', T`Suma las dos: en $\ce{CH3OH}$ hay $3 + 1 = 4$ de H.`), p('Cuenta en la segunda.', '¿Por qué por separado?', 'Cada una tiene su propio número de delante.'), p('Suma.', '¿Cómo reviso?', 'El total tiene que ser mayor que cada parte.')],
        truco: 'Haz una línea por sustancia. No lo hagas todo en la cabeza.' },
      'qu02-16': { piden: 'Átomos de un elemento en todo el recuadro.', f: 'leer-formula-quimica',
        pasos: [p('Cuenta las moléculas de cada tipo y multiplica por sus átomos.', '¿Por qué no cuento esferas directo?', 'También sirve, pero es más fácil saltarse una.')],
        truco: 'Tacha cada molécula al contarla.' },
      'qu02-17': { piden: 'Qué recuadro cumple con la descripción.', f: 'elemento-compuesto-mezcla', metodo: 'Clasifica cada recuadro con las dos preguntas: ¿cuántas clases?, ¿qué átomos?',
        pasos: [p('Mira el recuadro A: anota su clase.', '¿Qué busco primero?', 'Si hay más de una clase de partícula.'), p('Mira el B.', '¿Y si todas son iguales?', 'Mira si sus átomos son iguales o distintos.'), p('Mira el C.', '¿Puede una mezcla tener elementos y compuestos?', 'Sí. Sigue siendo mezcla.'), p('Mira el D y compara con lo que piden.', '¿Puedo parar antes?', 'Sí, si ya encontraste uno que cumple. Solo hay uno.')],
        truco: 'Descarta primero las mezclas: se ven rápido.' },
      'qu02-18': { piden: 'Qué significa que un elemento se escriba con un 2.', f: 'elementos-diatomicos',
        pasos: [p('El 2 cuenta átomos unidos en una molécula.', '¿Por qué no es un compuesto?', 'Los dos átomos son del mismo elemento.')],
        truco: 'Siete van de a dos: H, N, O, F, Cl, Br, I.' },
      'qu02-19': { piden: 'La afirmación correcta sobre una fórmula con paréntesis.', f: 'leer-formula-quimica',
        pasos: [p('Haz la lista completa de átomos y compárala con cada opción.', '¿Por qué antes de leer las opciones?', 'Las opciones traen los errores típicos. Con tu lista no te confunden.')],
        truco: 'Una sola parte falsa vuelve falsa toda la opción.' },

      'qu03-1': { piden: 'Qué elemento ocupa la casilla marcada.', f: 'familias-tabla',
        pasos: [p('Cuenta la fila y la columna.', '¿Desde dónde cuento la columna?', 'Desde la izquierda, hasta 18. Las filas 2 y 3 saltan de la 2 a la 13.')],
        truco: 'Usa un vecino conocido como punto de partida: Na, Fe, Cl.' },
      'qu03-2': { piden: 'La fila y la columna de un elemento.', f: 'familias-tabla',
        pasos: [p('Período es la fila; grupo es la columna.', '¿Cómo no confundirlos?', 'Los períodos llegan a 7 y los grupos a 18. Un número mayor que 7 es un grupo.')],
        truco: 'Una fila se lee de izquierda a derecha, como un renglón: eso es un período.' },
      'qu03-3': { piden: 'Solo la fila o solo la columna de un elemento.', f: 'familias-tabla',
        pasos: [p('Ubica el elemento y lee lo que piden.', '¿Qué pide exactamente?', 'Grupo es columna. Período es fila. La opción trampa suele ser la otra.')],
        truco: 'Subraya la palabra «grupo» o «período» antes de contestar.' },
      'qu03-4': { piden: 'Qué elemento es de cierta clase.', f: 'metal-no-metal',
        pasos: [p('Ubica cada opción en su zona.', '¿Y el hidrógeno?', 'Está a la izquierda, pero es un no metal.')],
        truco: 'La mayoría son metales. Busca los pocos que están arriba a la derecha.' },
      'qu03-5': { piden: 'El nombre de la familia resaltada.', f: 'familias-tabla',
        pasos: [p('Mira en qué columna están y recuerda su nombre.', '¿Por qué se nombra por columnas?', 'Los de una columna se parecen: tienen los mismos electrones de valencia.')],
        truco: 'De los extremos: 1 y 2, alcalinos y alcalinotérreos; 17 y 18, halógenos y gases nobles.' },
      'qu03-6': { piden: 'La clase de los elementos resaltados.', f: 'metal-no-metal',
        pasos: [p('Mira la zona que ocupan todos.', '¿Por qué todos y no uno?', 'Un solo elemento podría ser una excepción, como el H.')],
        truco: 'Escalera: metaloides. A su izquierda, metales. A su derecha, no metales.' },
      'qu03-7': { piden: 'Si dos casillas comparten fila, columna o ninguna.', f: 'familias-tabla',
        pasos: [p('Traza una línea entre las dos.', '¿Qué me dice la línea?', 'Vertical: mismo grupo. Horizontal: mismo período. Inclinada: ninguno.')],
        truco: 'Vertical es grupo. Se parecen.' },
      'qu03-8': { piden: 'El elemento que está en un cruce de fila y columna.', f: 'familias-tabla',
        pasos: [p('Baja hasta la fila y avanza hasta la columna.', '¿En qué orden van los números?', 'Lee sus nombres: período es fila y grupo es columna.')],
        truco: 'Empieza por la columna: recuerda la familia y baja hasta la fila.' },
      'qu03-9': { piden: 'El elemento más parecido a otro.', f: 'familias-tabla',
        pasos: [p('Busca el que está en la misma columna.', '¿Por qué no el de al lado?', 'El de al lado tiene otro número de electrones de valencia. Reacciona distinto.')],
        truco: 'Se parecen hacia arriba y hacia abajo, no hacia los lados.' },
      'qu03-10': { piden: 'La carga o el estado de oxidación más común.', f: 'cargas-por-grupo',
        pasos: [p('Mira el grupo: ¿pierde o gana?', '¿Cuántos?', 'Izquierda: pierde 1, 2 o 3. Derecha: gana lo que falta para llegar a 18.')],
        truco: 'Para la derecha: grupo menos 18.' },
      'qu03-11': { piden: 'Qué casilla pertenece a una familia.', f: 'familias-tabla',
        pasos: [p('Identifica la casilla A.', '¿Con qué la identifico?', 'Con su columna o con su zona.'), p('Identifica la B.', '¿Dónde están los metales de transición?', 'En el centro: columnas 3 a 12.'), p('Identifica la C.', '¿Y los metaloides?', 'En la escalera, entre metales y no metales.'), p('Identifica la D y elige.', '¿Tengo que hacer las cuatro?', 'No. Piensa primero dónde está esa familia y busca la casilla ahí.')],
        truco: 'Primero la familia, después la casilla.' },
      'qu03-12': { piden: 'Cuántos de la lista son de cierta clase.', f: 'metal-no-metal',
        pasos: [p('Clasifica uno por uno y cuenta.', '¿Cuáles confunden más?', 'El H es no metal. B, Si, Ge, As, Sb y Te son metaloides: no cuentan.')],
        truco: 'Escribe M o N sobre cada símbolo.' },
      'qu03-13': { piden: 'El ion que forma un elemento, a partir de su ubicación.', f: 'cargas-por-grupo',
        pasos: [p('Encuentra el elemento en el cruce.', '¿Para qué el período?', 'Distingue entre los de la misma columna: F, Cl, Br, I.'), p('Con el grupo, escribe su carga.', '¿Por qué no hace falta el período aquí?', 'Todos los de un grupo forman iones con la misma carga.')],
        truco: 'El período da el elemento. El grupo da la carga.' },
      'qu03-14': { piden: 'Cuántos cumplen las dos condiciones a la vez.', f: 'metal-no-metal',
        pasos: [p('Aplica una condición y, sobre los que quedan, la otra.', '¿Por cuál empiezo?', 'Por la que descarte más. Suele ser el período.')],
        truco: 'La palabra «Y» pide las dos. Uno que cumple solo una no cuenta.' },
      'qu03-15': { piden: 'La fórmula del compuesto entre dos casillas.', f: 'cargas-por-grupo',
        pasos: [p('Identifica los elementos y escribe sus iones.', '¿Cómo sé la carga?', 'Por el grupo: el metal pierde, el no metal gana.'), p('Cruza las cargas como subíndices.', '¿Por qué funciona?', 'Hace que la carga total sea cero.'), p('Simplifica si se puede.', '¿Cuándo se simplifica?', T`Si los dos números tienen un divisor común: $2$ y $2$ quedan $1$ y $1$.`), p('Escribe primero el metal.', '¿Cómo reviso?', 'Suma las cargas: tiene que dar cero.')],
        truco: 'Cargas iguales: uno de cada uno.' },
      'qu03-16': { piden: 'La zona de la tabla, a partir de las propiedades.', f: 'metal-no-metal',
        pasos: [p('Traduce las propiedades a una clase, y la clase a una zona.', '¿Qué pista pesa más?', 'La conducción. Los metales conducen muy bien; los metaloides, a medias; los no metales, casi nada.')],
        truco: 'Se quiebra y no conduce: arriba a la derecha.' },
      'qu03-17': { piden: 'El elemento que cumple todas las pistas.', f: 'cargas-por-grupo',
        pasos: [p('Usa la primera pista para quedarte con pocos.', '¿Cuál descarta más?', 'El grupo o el período: deja una sola columna o fila.'), p('Aplica la segunda.', '¿Qué me dice un ion?', 'La carga da el grupo, y el símbolo da el elemento.'), p('Aplica la tercera.', '¿Y si ya tengo uno solo?', 'Úsala para comprobar.'), p('Verifica que cumpla todas.', '¿Por qué todas?', 'Las opciones trampa cumplen dos de tres.')],
        truco: 'Tacha opciones con cada pista.' },
      'qu03-18': { piden: 'El estado de oxidación, o cómo se escribe la carga.', f: 'cargas-por-grupo',
        pasos: [p('Halla el valor con el grupo y revisa que el compuesto sume cero.', '¿Cuál es la diferencia entre −1 y 1−?', 'El estado de oxidación lleva el signo antes. La carga de un ion lo lleva después.')],
        truco: 'Signo antes: estado de oxidación. Signo después: carga del ion.' }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
