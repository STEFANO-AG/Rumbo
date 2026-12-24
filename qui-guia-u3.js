/* Rumbo · Química, Unidad 3, primera parte (qu31–qu33): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u3.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'enlace-ionico': {
        t: 'Enlace iónico', tema: 'qu31', exam: 'EPN',
        que: 'Es la atracción entre iones positivos y negativos que forman una red. No hay moléculas.',
        cuando: 'Un metal se junta con un no metal, o aparece el ion amonio.',
        como: ['El metal pierde sus electrones de valencia.', 'El no metal gana los que le faltan para 8.', 'Junta los iones en la proporción que da carga cero.'],
        porque: 'Al juntarse los iones en la red se libera mucha energía, más de la que costó formarlos.',
        ejemplo: T`Mg cede $2$ electrones y cada Cl acepta $1$. Hacen falta dos cloros: $\ce{MgCl2}$.`,
        error: T`Decir «molécula de $\ce{NaCl}$». Cada ion toca a seis vecinos: no hay parejas. La fórmula solo da la proporción.`,
        truco: 'Una bandeja de huevos rojos y blancos alternados. Nadie es pareja de nadie.',
        rel: ['propiedades-ionicos', 'fuerza-red-ionica', 'metodo-del-cruce', 'cargas-por-grupo']
      },
      'diferencia-electronegatividad': {
        t: 'Tipo de enlace por electronegatividad', tema: 'qu31', exam: 'EPN',
        formula: T`\Delta EN = EN_{\text{mayor}} - EN_{\text{menor}}`,
        letras: [[T`$\Delta EN$`, 'diferencia de electronegatividad'], [T`$EN$`, 'electronegatividad de cada átomo']],
        que: 'Dice qué tan desigual se reparten los electrones entre dos átomos.',
        cuando: 'Dan las electronegatividades y piden el tipo de enlace.',
        como: ['Resta la menor de la mayor.', 'Busca el resultado en la tabla.'],
        tabla: { cab: ['Diferencia', 'Tipo de enlace'], filas: [['0', 'covalente no polar'], ['entre 0 y 2,0', 'covalente polar'], ['2,0 o más', 'iónico']] },
        porque: 'Con diferencia cero, los dos jalan igual. Con una diferencia muy grande, uno se queda con el electrón.',
        ejemplo: T`$\ce{HCl}$: $3{,}0 - 2{,}1 = 0{,}9$, polar. $\ce{NaCl}$: $3{,}0 - 0{,}9 = 2{,}1$, iónico.`,
        error: 'Sumar en vez de restar, o dar un resultado negativo.',
        truco: 'Otros libros cortan en 1,7 y llaman no polar a menos de 0,5. Si la pregunta da su criterio, usa ese.',
        rel: ['electronegatividad', 'enlace-ionico', 'enlace-polar']
      },
      'fuerza-red-ionica': {
        t: '¿Qué sal funde a más temperatura?', tema: 'qu31', exam: 'EPN',
        que: 'Compara la fuerza con que se atraen los iones de dos compuestos.',
        cuando: 'Ordenas puntos de fusión de compuestos iónicos.',
        como: ['Compara las cargas. Más carga, más atracción.', 'Si las cargas son iguales, compara tamaños. Iones más pequeños, más atracción.'],
        porque: 'Las cargas grandes y cercanas se atraen con más fuerza. Cuesta más separarlas.',
        ejemplo: T`$\ce{NaCl}$, con cargas $1+$ y $1-$, funde a $801\,^{\circ}\mathrm{C}$. $\ce{MgO}$, con $2+$ y $2-$, pasa de $2800$.`,
        error: 'Ordenar por masa. Aquí la masa no decide.',
        truco: 'Primero carga, después tamaño. En ese orden.',
        rel: ['enlace-ionico', 'radio-ionico']
      },
      'propiedades-ionicos': {
        t: 'Cómo reconocer un compuesto iónico', tema: 'qu31', exam: 'EPN',
        que: 'Son las pistas que delatan a un sólido iónico en el laboratorio.',
        cuando: 'Dan propiedades y piden el tipo de sustancia, o al revés.',
        como: ['¿Funde a muy alta temperatura? Pista de iónico.', '¿No conduce sólido, pero sí fundido o disuelto? Confirmado.'],
        tabla: { cab: ['Propiedad', 'Iónico', 'Molecular'], filas: [['Punto de fusión', 'alto', 'bajo'], ['Conduce sólido', 'no', 'no'], ['Conduce fundido', 'sí', 'no'], ['Al golpearlo', 'se parte', 'suele ser blando']] },
        porque: 'Para conducir hacen falta cargas que se muevan. En el sólido los iones están atrapados; en el líquido, sueltos.',
        ejemplo: 'La sal seca no conduce. Disuelta en agua, sí.',
        error: 'Decir que conduce por electrones libres. Eso es de los metales. Aquí se mueven iones.',
        truco: 'Una sola pregunta: ¿se pueden mover los iones?',
        rel: ['enlace-ionico', 'fuerza-red-ionica', 'metal-no-metal']
      },
      'enlace-covalente': {
        t: 'Enlace covalente', tema: 'qu32', exam: 'EPN',
        que: 'Dos átomos comparten pares de electrones. Se da entre no metales y forma moléculas.',
        cuando: 'Armas una molécula o cuentas cuántos enlaces forma un átomo.',
        como: ['Mira cuántos electrones le faltan a cada átomo.', 'Ese es el número de enlaces que forma.', 'El H busca 2 electrones, no 8.'],
        tabla: { cab: ['Átomo', 'Enlaces que suele formar'], filas: [['H', '1'], ['F, Cl, Br, I', '1'], ['O, S', '2'], ['N, P', '3'], ['C, Si', '4']] },
        porque: 'El par compartido cuenta para los dos. Cada enlace le agrega un electrón a cada átomo.',
        ejemplo: T`En $\ce{NH3}$, al N le faltan $8 - 5 = 3$: forma tres enlaces.`,
        error: T`Creer que es débil porque el agua hierve a $100\,^{\circ}\mathrm{C}$. Al hervir se separan moléculas y sus enlaces quedan enteros.`,
        truco: 'H, O, N, C: 1, 2, 3, 4 enlaces.',
        rel: ['enlace-polar', 'enlace-multiple', 'enlace-dativo', 'metodo-lewis']
      },
      'enlace-polar': {
        t: 'Enlace polar', tema: 'qu32', exam: 'EPN',
        que: 'Es un enlace donde un átomo jala más el par compartido. Queda con una carga negativa pequeña, δ−.',
        cuando: 'Los dos átomos son distintos. Piden hacia dónde van los electrones o cuál enlace es más polar.',
        como: ['Compara las electronegatividades.', 'El mayor lleva δ− y el menor, δ+.', 'A mayor diferencia, enlace más polar.'],
        porque: 'El par pasa más tiempo cerca del átomo que más jala.',
        ejemplo: T`En $\ce{HCl}$: el Cl tiene $3{,}0$ y el H, $2{,}1$. El cloro queda $\delta^-$.`,
        error: 'Escribir cargas enteras, 1+ y 1−. Aquí nadie perdió su electrón: solo está más lejos.',
        truco: 'Dos personas con una cobija: si una jala más, la otra queda medio destapada, no sin cobija.',
        rel: ['diferencia-electronegatividad', 'electronegatividad', 'molecula-polar']
      },
      'enlace-multiple': {
        t: 'Enlace simple, doble y triple', tema: 'qu32', exam: 'EPN',
        que: 'Dice cuántos pares comparten dos átomos: 1, 2 o 3.',
        cuando: 'Comparas la longitud o la fuerza de dos enlaces entre los mismos elementos.',
        como: ['Cuenta los pares entre los dos átomos.', 'Más pares: más corto y más fuerte.'],
        tabla: { cab: ['Enlace', 'Pares', 'Electrones', 'Longitud con C'], filas: [['Simple', '1', '2', '154 pm'], ['Doble', '2', '4', '133 pm'], ['Triple', '3', '6', '120 pm']] },
        porque: 'Más electrones en el medio atraen más a los dos núcleos y los acercan.',
        ejemplo: T`El $\ce{N2}$ tiene enlace triple. Por eso casi no reacciona: romperlo cuesta mucho.`,
        error: 'Creer que el más largo es el más fuerte. Es al revés.',
        truco: 'Corto y fuerte van juntos.',
        rel: ['enlace-covalente', 'metodo-lewis', 'resonancia']
      },
      'enlace-dativo': {
        t: 'Enlace coordinado o dativo', tema: 'qu32', exam: 'EPN',
        formula: T`\ce{NH3 + H+ -> NH4+}`,
        que: 'Es un enlace covalente donde un mismo átomo pone los dos electrones.',
        cuando: T`Aparecen $\ce{NH4+}$, $\ce{H3O+}$ o $\ce{CO}$.`,
        como: ['Busca un átomo con un par libre.', 'Busca otro al que le falten dos electrones, como el H⁺.', 'El par libre pasa a ser compartido.'],
        porque: 'El H⁺ no tiene ningún electrón. Solo puede formar enlace si el otro pone los dos.',
        ejemplo: T`En $\ce{NH4+}$, el N puso los dos electrones de un enlace.`,
        error: 'Creer que ese enlace queda distinto. Los cuatro N–H del amonio son iguales.',
        rel: ['enlace-covalente', 'metodo-lewis']
      },
      'metodo-lewis': {
        t: 'Cómo dibujar una estructura de Lewis', tema: 'qu33', exam: 'EPN',
        que: 'Es un dibujo de la molécula: rayas para los pares compartidos y puntos para los libres.',
        cuando: 'Necesitas pares libres, geometría, polaridad o carga formal.',
        como: ['Suma los electrones de valencia. Carga negativa, suma; positiva, resta.', 'Pon al centro el menos electronegativo, nunca el H, y une con rayas.', 'Completa 8 en los de afuera. Lo que sobra va al centro.', '¿Al centro le faltan? Convierte un par libre de afuera en otro enlace.'],
        porque: 'Todos los electrones de valencia tienen que aparecer. Ni uno más ni uno menos.',
        ejemplo: T`$\ce{NH3}$: $5 + 3\cdot 1 = 8$ electrones. Tres enlaces usan $6$ y quedan $2$: un par libre en el N.`,
        error: 'Restar electrones en un ion negativo. Se suman: los ganó.',
        truco: 'Al terminar, cuenta los electrones dibujados. Deben ser los que contaste al principio.',
        rel: ['electrones-valencia', 'carga-formal', 'excepciones-octeto', 'resonancia']
      },
      'carga-formal': {
        t: 'Carga formal', tema: 'qu33', exam: 'EPN',
        formula: T`CF = V - L - \dfrac{B}{2}`,
        letras: [[T`$V$`, 'electrones de valencia del átomo suelto'], [T`$L$`, 'electrones libres dibujados sobre él'], [T`$B$`, 'electrones en sus enlaces']],
        que: 'Compara los electrones que un átomo tenía con los que le tocan en el dibujo.',
        cuando: 'Piden la carga formal, o hay que elegir entre dos estructuras.',
        como: ['Busca los de valencia en el grupo.', 'Resta los electrones libres, contados de uno en uno.', 'Resta uno por cada raya que toca al átomo.'],
        porque: 'De cada par compartido, a cada átomo le toca la mitad.',
        ejemplo: T`N en $\ce{NH4+}$: $5 - 0 - 4 = 1$. Tiene carga formal $+1$, igual a la del ion.`,
        error: 'Restar los dos electrones de cada enlace. Se resta uno por raya.',
        truco: 'La suma de todas las cargas formales es la carga de la especie. Úsalo para revisar.',
        rel: ['metodo-lewis', 'electrones-valencia']
      },
      'excepciones-octeto': {
        t: 'Cuando no hay ocho electrones', tema: 'qu33', exam: 'EPN',
        que: 'Son las moléculas donde el átomo central no queda con 8.',
        cuando: 'El centro es H, Be, B, o un elemento del período 3 en adelante.',
        como: ['¿Es H, Be o B? Tiene menos de 8.', '¿Es de la fila 3 o más abajo? Puede tener más de 8.', '¿Es C, N, O o F? Nunca más de 8.'],
        tabla: { cab: ['Caso', 'Ejemplo', 'Electrones del centro'], filas: [['Menos de 8', T`$\ce{BeCl2}$`, '4'], ['Menos de 8', T`$\ce{BF3}$`, '6'], ['Impar', T`$\ce{NO}$`, '7 en el N'], ['Más de 8', T`$\ce{PCl5}$`, '10'], ['Más de 8', T`$\ce{SF6}$`, '12']] },
        porque: 'Los átomos de la fila 2 son pequeños: no caben más de 4 pares a su alrededor.',
        ejemplo: T`$\ce{SF6}$: seis enlaces, $6\cdot 2 = 12$ electrones en el azufre.`,
        error: 'Pensar que un átomo «quiere» el octeto. Es una regla que ayuda, no una ley.',
        rel: ['metodo-lewis', 'geometria-rpecv']
      },
      'resonancia': {
        t: 'Resonancia', tema: 'qu33', exam: 'EPN',
        que: 'Una molécula que necesita varios dibujos de Lewis. La real es un promedio de todos.',
        cuando: 'Un doble enlace puede ir en dos o más lugares iguales.',
        como: ['Dibuja una estructura.', 'Mueve el doble enlace a otra posición equivalente. Los átomos no se mueven.', 'Reparte los pares entre los enlaces iguales: ese es el orden de enlace.'],
        porque: 'Los electrones del doble enlace están repartidos entre todos los lugares a la vez.',
        ejemplo: T`$\ce{CO3^2-}$: $4$ pares en $3$ enlaces. Cada uno es de orden $\dfrac{4}{3}$, entre simple y doble.`,
        error: 'Creer que la molécula salta de un dibujo a otro. Siempre es la misma, intermedia.',
        truco: 'Una mula no es caballo un rato y burro otro rato.',
        rel: ['metodo-lewis', 'enlace-multiple']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu31: [
        {
          t: 'Cómo nace un enlace iónico',
          para: 'Con el grupo de cada elemento sabes cuántos electrones se mueven y qué fórmula sale.',
          palabras: [['Ion', 'un átomo con carga.'], ['Ceder', 'perder electrones. Lo hacen los metales.'], ['Red', 'iones ordenados en todas las direcciones, sin fin.']],
          concreto: {
            t: 'El magnesio se junta con el cloro. ¿Qué pasa con los electrones?',
            pasos: [
              p(T`Mg está en el grupo $2$: cede $2$ y queda $\ce{Mg^2+}$.`, '¿Por qué cede y no gana?', T`Tiene solo $2$ electrones afuera. Es más corto perderlos.`),
              p(T`Cl está en el grupo $17$: le falta $1$ y queda $\ce{Cl-}$.`, T`¿Qué pasa con el otro electrón del Mg?`, 'Hace falta otro cloro que lo reciba.')
            ],
            cierre: T`Dos cloros por cada magnesio: $\ce{MgCl2}$.`
          },
          metodo: {
            t: 'Electrones que cede el metal = electrones que gana el no metal.',
            pasos: [
              p('Saca cuántos cede el metal.', '¿De dónde sale?', 'Del grupo: 1, 2 o 3 en el aluminio.'),
              p('Saca cuántos gana el no metal.', '¿De dónde sale?', 'De 8 menos sus electrones de valencia.'),
              p('Ajusta cuántos átomos hacen falta.', '¿Cómo reviso?', 'Suma las cargas: tienen que dar cero.')
            ],
            conecta: T`Mg cede $2$; dos Cl ganan $1$ cada uno: $2\cdot 1 = 2$.`
          },
          ejemplo2: {
            cambia: 'el no metal ahora recibe dos',
            t: '¿Y si el magnesio se junta con el oxígeno?',
            pasos: [
              p(T`Al O le faltan $8 - 6 = 2$.`, '¿Cuántos oxígenos hacen falta?', 'Uno solo: recibe los dos electrones.')
            ],
            cierre: T`Uno a uno: $\ce{MgO}$.`
          },
          error: 'Pensar que el metal cede «porque quiere tener ocho». Ceder le cuesta energía. Se forma porque la red libera mucha más.',
          fichas: ['enlace-ionico', 'cargas-por-grupo', 'metodo-del-cruce'],
          truco: 'Metal da, no metal recibe. Lo que uno da es lo que el otro recibe.',
          ahora: { q: T`¿Cuántos electrones se transfieren al formarse $5$ unidades de $\ce{Na2O}$?`, sol: [T`En cada unidad, dos Na ceden $1$ cada uno: $2\cdot 1 = 2$.`, T`En cinco unidades: $5\cdot 2 = 10$ electrones.`] }
        },
        {
          t: 'Una red, no moléculas',
          para: 'Es la idea que más se confunde de toda la unidad. Quien la entiende responde también las de propiedades.',
          palabras: [['Unidad fórmula', 'la proporción más pequeña de iones. No es una molécula.'], ['Cristal', 'un sólido con sus partículas ordenadas.']],
          concreto: {
            t: T`En un grano de sal, ¿con quién está unido un ion $\ce{Na+}$?`,
            pasos: [
              p(T`Tiene seis $\ce{Cl-}$ a su alrededor.`, '¿Cuál de los seis es su pareja?', 'Ninguno. Los seis lo atraen igual.'),
              p(T`Cada $\ce{Cl-}$ también toca seis $\ce{Na+}$.`, T`¿Entonces qué significa $\ce{NaCl}$?`, 'Que en todo el grano hay uno por cada uno.')
            ],
            cierre: 'Está unido a todos sus vecinos de carga opuesta. No hay moléculas.'
          },
          metodo: {
            t: 'Para cada propiedad, pregunta: ¿se pueden mover los iones?',
            pasos: [
              p('Sólido: los iones están fijos.', '¿Conduce?', 'No. Hay cargas, pero no se pueden mover.'),
              p('Fundido o disuelto: los iones se sueltan.', '¿Conduce?', 'Sí. Ahora las cargas viajan.'),
              p('Un golpe corre una capa.', '¿Por qué se parte?', 'Quedan enfrentados iones de igual carga y se repelen.')
            ],
            conecta: 'La sal: funde a 801 °C, se parte con un golpe y conduce solo fundida o en agua.'
          },
          ejemplo2: {
            cambia: 'ahora solo conoces las propiedades',
            t: T`Un sólido funde a $770\,^{\circ}\mathrm{C}$, no conduce seco y sí conduce fundido. ¿Qué es?`,
            pasos: [
              p('Funde muy alto: la atracción es fuerte.', '¿Podría ser molecular?', 'Difícil. Las moléculas suelen separarse a temperaturas bajas.'),
              p('Conduce solo fundido: hay iones que se sueltan.', '¿Y si fuera un metal?', 'Conduciría también en sólido.')
            ],
            cierre: 'Es un compuesto iónico.'
          },
          error: 'Decir que la sal fundida conduce porque tiene electrones libres. Lo que se mueve son los iones.',
          fichas: ['propiedades-ionicos', 'enlace-ionico'],
          truco: 'Sólido, atrapados: no conduce. Líquido o en agua, sueltos: conduce.',
          ahora: { q: '¿Por qué el agua con sal conduce y el agua con azúcar no?', sol: ['La sal se separa en iones que se mueven.', 'El azúcar es molecular: sus moléculas quedan enteras y sin carga.'] }
        },
        {
          t: 'Qué tan iónico y qué tan fuerte',
          para: 'Son dos comparaciones rápidas: con una resta sabes el tipo de enlace, y con las cargas, quién funde más alto.',
          palabras: [['Electronegatividad', 'cuánto jala un átomo los electrones de un enlace.'], ['Punto de fusión', 'la temperatura a la que un sólido se derrite.']],
          concreto: {
            t: T`¿Qué tipo de enlace hay entre Li ($1{,}0$) y O ($3{,}5$)?`,
            pasos: [
              p(T`Resta: $3{,}5 - 1{,}0 = 2{,}5$.`, '¿Por qué se resta?', 'Interesa cuánto más jala uno que otro.'),
              p(T`Pasa de $2{,}0$: es iónico.`, '¿Qué significa pasar ese límite?', 'La diferencia es tan grande que el oxígeno se queda con los electrones.')
            ],
            cierre: 'Es un enlace iónico.'
          },
          metodo: {
            t: T`$0$: no polar. Entre $0$ y $2{,}0$: polar. Desde $2{,}0$: iónico.`,
            pasos: [
              p('Resta la menor de la mayor.', '¿Y si no me dan los valores?', 'Usa la tabla periódica: más lejos entre sí, más iónico.'),
              p('Para comparar puntos de fusión, mira primero las cargas.', '¿Por qué las cargas mandan?', T`Con $2+$ y $2-$, la atracción es unas cuatro veces la de $1+$ y $1-$.`),
              p('Si las cargas empatan, gana el de iones más pequeños.', '¿Por qué?', 'Están más cerca y se atraen más.')
            ],
            conecta: T`Li y O: $2{,}5$, por encima del límite.`
          },
          ejemplo2: {
            cambia: 'ahora se comparan puntos de fusión',
            t: T`Ordena de menor a mayor punto de fusión: $\ce{MgO}$, $\ce{NaCl}$, $\ce{KCl}$.`,
            pasos: [
              p(T`$\ce{MgO}$ tiene cargas $2+$ y $2-$: es el más alto.`, '¿Y los otros dos?', T`Empatan en carga: los dos son $1+$ y $1-$.`),
              p(T`$\ce{K+}$ es más grande que $\ce{Na+}$.`, '¿Qué provoca eso?', T`En $\ce{KCl}$ los iones están más lejos y se atraen menos.`)
            ],
            cierre: T`$\ce{KCl} < \ce{NaCl} < \ce{MgO}$.`
          },
          error: T`Ordenar por masa. El $\ce{KCl}$ pesa más que el $\ce{MgO}$ y funde mucho antes.`,
          fichas: ['diferencia-electronegatividad', 'fuerza-red-ionica'],
          truco: 'Esquina contra esquina de la tabla: el enlace más iónico.',
          ahora: { q: T`Clasifica el enlace entre H ($2{,}1$) y Cl ($3{,}0$).`, sol: [T`$3{,}0 - 2{,}1 = 0{,}9$.`, T`Está entre $0$ y $2{,}0$: covalente polar.`] }
        }
      ],
      qu32: [
        {
          t: 'Compartir electrones',
          para: 'Casi todas las moléculas que conoces se forman así. Con una tabla de cuatro números las armas.',
          palabras: [['Par compartido', 'dos electrones que cuentan para los dos átomos.'], ['Molécula', 'átomos unidos que forman una partícula completa.']],
          concreto: {
            t: '¿Cuántos H necesita un átomo de nitrógeno?',
            pasos: [
              p(T`El N tiene $5$ electrones de valencia. Le faltan $8 - 5 = 3$.`, '¿Por qué hasta 8?', 'Con 8 completa su última capa, como un gas noble.'),
              p(T`Cada H comparte uno: hacen falta $3$.`, '¿El H también llega a 8?', 'No. El H solo necesita 2: su capa es pequeña.')
            ],
            cierre: T`Tres: se forma $\ce{NH3}$.`
          },
          metodo: {
            t: 'Enlaces que forma = electrones que le faltan. H 1, O 2, N 3, C 4.',
            pasos: [
              p('Saca los electrones de valencia.', '¿De dónde?', 'Del grupo: 14 da 4, 15 da 5, 16 da 6, 17 da 7.'),
              p('Resta de 8. En el H, resta de 2.', '¿Qué me da?', 'Los enlaces que ese átomo suele formar.'),
              p('Cuenta pares o electrones, según pidan.', '¿Cuál es la relación?', 'Cada par son 2 electrones.')
            ],
            conecta: T`N: $8 - 5 = 3$ enlaces. Tres H, y listo.`
          },
          ejemplo2: {
            cambia: 'los dos átomos son iguales y les falta más de uno',
            t: T`¿Cómo se une el $\ce{N2}$?`,
            pasos: [
              p(T`A cada N le faltan $3$. Comparten $3$ pares.`, '¿Se puede más de un par?', 'Sí. Dos pares son un enlace doble y tres, uno triple.'),
              p(T`Son $3\cdot 2 = 6$ electrones compartidos.`, '¿Por qué por 2?', 'Cada par tiene dos electrones.')
            ],
            cierre: 'Con un enlace triple.'
          },
          error: 'Creer que hervir agua rompe sus enlaces. Hervir separa moléculas. Romper los enlaces cuesta más de veinte veces más.',
          fichas: ['enlace-covalente', 'electrones-valencia'],
          truco: 'H-O-N-C: 1-2-3-4.',
          ahora: { q: 'El carbono se une con hidrógeno. ¿Qué fórmula sale?', sol: [T`Al C le faltan $8 - 4 = 4$ y cada H aporta $1$.`, T`Sale $\ce{CH4}$, el metano.`] }
        },
        {
          t: 'Repartir parejo o jalar más',
          para: 'La polaridad decide qué se disuelve en qué y a qué temperatura hierve. Empieza aquí.',
          palabras: [['No polar', 'los electrones quedan al medio.'], ['Polar', 'los electrones quedan más cerca de un átomo.'], ['δ− y δ+', 'cargas pequeñas, menores que una entera. Se leen «delta».']],
          concreto: {
            t: T`¿Dónde están los electrones en $\ce{H2}$ y en $\ce{HCl}$?`,
            pasos: [
              p(T`En $\ce{H2}$ los dos jalan igual: el par queda al medio.`, '¿Cómo sé que jalan igual?', 'Son el mismo elemento. La diferencia es cero.'),
              p(T`En $\ce{HCl}$: $3{,}0 - 2{,}1 = 0{,}9$. El cloro jala más.`, '¿Se lleva el electrón?', 'No del todo. Por eso se escribe δ− y no 1−.')
            ],
            cierre: T`$\ce{H2}$ es no polar. $\ce{HCl}$ es polar, con el cloro $\delta^-$.`
          },
          metodo: {
            t: 'Resta las electronegatividades. El mayor lleva δ−.',
            pasos: [
              p('Haz la resta de cada enlace.', '¿Y si hay varios enlaces?', 'Uno por uno. Dos enlaces de la misma molécula pueden ser distintos.'),
              p('Ordena: mayor diferencia, más polar.', '¿Influye la masa?', 'No. Solo cuenta la electronegatividad.'),
              p('Marca δ− en el que más jala.', '¿Cómo sé cuál es, sin datos?', 'El que está más cerca del flúor.')
            ],
            conecta: T`$\ce{HCl}$: diferencia $0{,}9$, y el Cl está más cerca del flúor.`
          },
          ejemplo2: {
            cambia: 'la molécula tiene dos tipos de enlace',
            t: T`En $\ce{H2O2}$ hay enlaces O–H y un enlace O–O. ¿Cuál es menos polar?`,
            pasos: [
              p(T`O–H: $3{,}5 - 2{,}1 = 1{,}4$.`, '¿Es polar?', T`Sí: está entre $0$ y $2{,}0$.`),
              p(T`O–O: $3{,}5 - 3{,}5 = 0$.`, '¿Qué significa?', 'Son iguales: comparten parejo.')
            ],
            cierre: 'El O–O, que es no polar.'
          },
          error: 'Llamar iónico a todo enlace polar. En el polar todavía se comparte; en el iónico, ya no.',
          fichas: ['enlace-polar', 'diferencia-electronegatividad', 'electronegatividad'],
          truco: 'Átomos iguales, no polar. No hace falta restar.',
          ahora: { q: T`¿Cuál es más polar: N–O o H–Cl? (N $3{,}0$; O $3{,}5$; H $2{,}1$; Cl $3{,}0$)`, sol: [T`N–O: $3{,}5 - 3{,}0 = 0{,}5$. H–Cl: $3{,}0 - 2{,}1 = 0{,}9$.`, 'H–Cl.'] }
        },
        {
          t: 'Simple, doble, triple y dativo',
          para: 'Comparar longitud y fuerza es una pregunta fija. Se resuelve contando rayas.',
          palabras: [['Longitud de enlace', 'la distancia entre los dos núcleos.'], ['Energía de enlace', 'lo que cuesta romperlo.'], ['Dativo', 'un enlace donde un solo átomo puso los dos electrones.']],
          concreto: {
            t: 'Entre dos carbonos puede haber una, dos o tres rayas. ¿Cuál enlace es más corto?',
            pasos: [
              p(T`Miden $154$, $133$ y $120\un{pm}$.`, '¿Por qué se acortan?', 'Cada par que se suma jala más a los dos núcleos hacia el centro.'),
              p('El triple es el más corto y también el más fuerte.', '¿Fuerte en qué sentido?', 'Cuesta más energía romperlo.')
            ],
            cierre: 'El triple.'
          },
          metodo: {
            t: 'Más rayas: más corto y más fuerte.',
            pasos: [
              p('Dibuja o recuerda cuántas rayas hay entre los átomos.', '¿Cómo lo sé sin dibujo?', 'Cuenta los enlaces que le faltan a cada átomo después de unir los H.'),
              p('Si todos son simples, mira el tamaño de los átomos.', '¿Qué pasa con átomos grandes?', 'El enlace es más largo y más débil.'),
              p('Si dan longitudes y piden fuerza, dale la vuelta al orden.', '¿Por qué?', 'El más corto es el más fuerte.')
            ],
            conecta: T`Carbonos: triple $120\un{pm}$, el más corto y el más fuerte.`
          },
          ejemplo2: {
            cambia: 'un solo átomo pone los dos electrones',
            t: T`El $\ce{NH3}$ recibe un $\ce{H+}$ y forma $\ce{NH4+}$. ¿Quién puso los electrones del enlace nuevo?`,
            pasos: [
              p(T`$\ce{H+}$ no tiene electrones.`, '¿Entonces cómo se une?', 'Usa los dos del par libre del nitrógeno.'),
              p('Ya formado, los cuatro enlaces N–H son iguales.', '¿No se nota cuál fue el último?', 'No. Miden lo mismo y tienen la misma fuerza.')
            ],
            cierre: 'El nitrógeno puso los dos. Es un enlace dativo.'
          },
          error: 'Creer que el enlace más largo es el más fuerte.',
          fichas: ['enlace-multiple', 'enlace-dativo'],
          truco: 'Piensa en ligas: con tres ligas, las manos quedan más juntas y cuesta más separarlas.',
          ahora: { q: T`¿Cuál enlace es más fuerte: el del $\ce{O2}$ (doble) o el O–O del $\ce{H2O2}$ (simple)?`, sol: ['Más rayas, más fuerte.', T`El del $\ce{O2}$.`] }
        }
      ],
      qu33: [
        {
          t: 'Contar y dibujar en cinco pasos',
          para: 'De un buen dibujo de Lewis salen la forma, la polaridad y las fuerzas. Es la herramienta central de la unidad.',
          palabras: [['Par libre', 'dos electrones que no se comparten. Se dibujan como dos puntos.'], ['Átomo central', 'el que está unido a todos los demás.'], ['Octeto', 'ocho electrones alrededor de un átomo.']],
          concreto: {
            t: T`Dibuja $\ce{NH3}$.`,
            pasos: [
              p(T`Cuenta: N aporta $5$ y cada H aporta $1$. Total: $5 + 3 = 8$.`, '¿Qué electrones se cuentan?', 'Solo los de valencia, que son los que participan.'),
              p('N al centro, unido con una raya a cada H.', '¿Por qué no el H al centro?', 'El H solo forma un enlace: no puede unir a los demás.'),
              p(T`Tres rayas usan $6$. Sobran $8 - 6 = 2$: un par libre en el N.`, '¿No van en los H?', 'No. Con una raya, cada H ya tiene sus 2.')
            ],
            cierre: 'Tres enlaces simples y un par libre sobre el nitrógeno.'
          },
          metodo: {
            t: 'Suma, centro, rayas, puntos afuera, puntos al centro. Si al centro le faltan, haz dobles.',
            pasos: [
              p('Suma los electrones de valencia y ajusta la carga.', '¿Cómo se ajusta?', 'Un ion negativo ganó electrones: suma. Uno positivo los perdió: resta.'),
              p('Pon al centro el menos electronegativo.', '¿Hay un atajo?', 'Suele ser el que aparece una sola vez en la fórmula. Nunca el H.'),
              p('Une, completa los de afuera y deja el resto en el centro.', '¿Y si al centro no le alcanza para 8?', 'Baja un par libre de un vecino y conviértelo en otra raya.')
            ],
            conecta: T`$\ce{NH3}$: $8$ electrones contados y $8$ dibujados.`
          },
          ejemplo2: {
            cambia: 'al centro le faltan electrones',
            t: T`Dibuja $\ce{CO2}$.`,
            pasos: [
              p(T`Cuenta: $4 + 2\cdot 6 = 16$.`, '¿Quién va al centro?', 'El carbono: es menos electronegativo y hay uno solo.'),
              p(T`Dos rayas usan $4$. Los $12$ que quedan completan a los oxígenos.`, '¿Cuántos tiene el carbono?', 'Solo 4. Le faltan otros 4.'),
              p('Cada oxígeno baja un par: salen dos dobles.', '¿Por qué uno de cada lado?', 'Los dos oxígenos son iguales. Así todos quedan con 8.')
            ],
            cierre: 'O=C=O, con dos pares libres en cada oxígeno.'
          },
          error: 'Restar electrones en un ion negativo.',
          fichas: ['metodo-lewis', 'electrones-valencia', 'enlace-multiple'],
          truco: 'Al terminar, cuenta los electrones dibujados. Tienen que ser los del primer paso.',
          ahora: { q: T`¿Cuántos electrones se reparten en $\ce{NH4+}$ y cuántos pares libres quedan?`, sol: [T`$5 + 4\cdot 1 - 1 = 8$.`, T`Cuatro enlaces usan los $8$: no queda ningún par libre.`] }
        },
        {
          t: 'Carga formal: el control de calidad',
          para: 'Es una resta corta que te dice si el dibujo es bueno. También se pregunta directamente.',
          palabras: [['Carga formal', 'los electrones que el átomo tenía, menos los que le tocan en el dibujo.']],
          concreto: {
            t: T`¿Qué carga formal tiene el N en $\ce{NH4+}$?`,
            pasos: [
              p(T`El N suelto tiene $5$ electrones de valencia.`, '¿De dónde salen?', 'De su grupo, el 15.'),
              p(T`En el dibujo tiene $4$ rayas y ningún punto: le tocan $4$.`, '¿Por qué uno por raya?', 'Cada par se reparte: uno para cada átomo.'),
              p(T`$5 - 4 = 1$: carga formal $+1$.`, '¿Por qué positiva?', 'Tiene un electrón menos de los que traía.')
            ],
            cierre: T`$+1$.`
          },
          metodo: {
            t: 'Valencia, menos puntos, menos rayas.',
            pasos: [
              p('Escribe los electrones de valencia del átomo suelto.', '¿Y si es un ion?', 'No los cambies. La carga aparecerá sola en el resultado.'),
              p('Resta los puntos, uno por uno.', '¿Un par libre cuánto resta?', 'Dos.'),
              p('Resta las rayas.', '¿Un doble cuánto resta?', 'Dos: son dos rayas.')
            ],
            conecta: T`N en el amonio: $5 - 0 - 4 = 1$.`
          },
          ejemplo2: {
            cambia: 'el átomo tiene pares libres y un doble',
            t: 'Un oxígeno tiene un enlace doble y dos pares libres. ¿Qué carga formal tiene?',
            pasos: [
              p(T`$6 - 4 - 2 = 0$.`, T`¿De dónde sale cada número?`, T`$6$ de valencia, $4$ puntos y $2$ rayas.`)
            ],
            cierre: 'Cero. Es la situación normal del oxígeno.'
          },
          error: 'Confundirla con el número de oxidación. En la formal el par se reparte a medias; en el otro, se lo lleva el que más jala.',
          fichas: ['carga-formal', 'metodo-lewis'],
          truco: 'Todas las cargas formales juntas suman la carga del ion. Si no, hay un error en el dibujo.',
          ahora: { q: 'Un oxígeno tiene un enlace simple y tres pares libres. ¿Qué carga formal tiene?', sol: [T`$6 - 6 - 1 = -1$.`, 'Es el oxígeno típico de los iones negativos.'] }
        },
        {
          t: 'Cuando la regla se rompe: excepciones y resonancia',
          para: 'Son pocas y siempre las mismas. Reconocerlas da puntos seguros.',
          palabras: [['Octeto incompleto', 'un centro con menos de 8.'], ['Octeto expandido', 'un centro con más de 8.'], ['Híbrido', 'la molécula real, promedio de varios dibujos.']],
          concreto: {
            t: T`¿Cuántos electrones rodean al boro en $\ce{BF3}$?`,
            pasos: [
              p(T`El B tiene $3$ de valencia y forma $3$ enlaces.`, '¿Le queda algún par libre?', 'No. Los usó todos.'),
              p(T`Alrededor hay $3\cdot 2 = 6$ electrones.`, '¿El dibujo está mal?', 'No. La molécula existe así. El octeto es una ayuda, no una ley.')
            ],
            cierre: T`Seis: es un octeto incompleto.`
          },
          metodo: {
            t: 'Fila 2: nunca más de 8. Fila 3 o más abajo: puede pasar de 8. Be y B: menos de 8.',
            pasos: [
              p('Mira en qué fila está el centro.', '¿Por qué importa?', 'Los átomos de la fila 2 son pequeños. Los de abajo tienen sitio para más pares.'),
              p('Cuenta los pares que lo rodean y multiplica por 2.', '¿Cuento también los libres?', 'Sí, los libres y los compartidos.'),
              p('¿Un doble puede ir en varios lugares iguales? Hay resonancia.', '¿Qué pasa con esos enlaces?', 'En la molécula real son todos iguales, entre simple y doble.')
            ],
            conecta: T`B es de la fila $2$ y tiene solo $3$ electrones: se queda con $6$.`
          },
          ejemplo2: {
            cambia: 'ahora hay varios dibujos posibles',
            t: T`En $\ce{CO3^2-}$, el doble enlace puede ir a cualquiera de los tres oxígenos. ¿Cómo es la molécula real?`,
            pasos: [
              p(T`Hay $3$ dibujos y todos valen igual.`, '¿La molécula cambia de uno a otro?', 'No. Es una sola, y es el promedio.'),
              p(T`Son $4$ pares repartidos en $3$ enlaces: $\dfrac{4}{3}$ cada uno.`, '¿Qué se mide en el laboratorio?', 'Tres enlaces iguales, más cortos que uno simple y más largos que uno doble.')
            ],
            cierre: 'Los tres enlaces son iguales, intermedios.'
          },
          error: 'Creer que la molécula salta de un dibujo a otro.',
          fichas: ['excepciones-octeto', 'resonancia'],
          truco: 'C, N, O y F: nunca más de 8. Memoriza esos cuatro.',
          ahora: { q: T`¿Cuántos electrones rodean al azufre en $\ce{SF6}$? ¿Es posible?`, sol: [T`Seis enlaces: $6\cdot 2 = 12$.`, 'Sí. El azufre está en la fila 3 y puede pasar de 8.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu31-1': { piden: 'El tipo de enlace entre dos átomos.', f: 'diferencia-electronegatividad', metodo: 'Resta las electronegatividades. Cero, no polar; menos de 2,0, polar; 2,0 o más, iónico.',
        pasos: [p('Haz la resta.', '¿Y si los átomos son iguales?', 'Da cero. No hace falta calcular.'), p('Compara con los límites.', '¿Por qué hay un límite?', 'Es un acuerdo para clasificar. El cambio de polar a iónico es gradual.')],
        truco: 'Metal con no metal, casi siempre iónico. Átomos iguales, siempre no polar.' },
      'qu31-2': { piden: 'Cuántos electrones pierde o gana cada átomo.', f: 'enlace-ionico', metodo: 'El metal cede todos los de valencia. El no metal gana los que le faltan para 8.',
        pasos: [p('Saca los de valencia de cada uno.', '¿Pregunta por uno o por todos?', 'Lee bien: «cada átomo» es uno solo, sin multiplicar por el subíndice.'), p('Escribe el ion que queda.', '¿Cómo reviso?', 'La carga del ion es igual a los electrones que movió.')],
        truco: 'Mira la carga del ion: ese es el número.' },
      'qu31-3': { piden: 'Qué hay de verdad en un sólido iónico.', f: 'enlace-ionico', metodo: 'Iones alternados en una red sin fin. La fórmula solo da la proporción.',
        pasos: [p('Descarta todo lo que hable de moléculas.', '¿Por qué no hay moléculas?', 'Cada ion atrae a todos sus vecinos por igual. No existe una pareja separada.')],
        truco: 'Metal con no metal: la palabra «molécula» delata la opción falsa.' },
      'qu31-4': { piden: 'El dibujo que representa al sólido iónico.', f: 'enlace-ionico', metodo: 'Busca iones con signo, alternados, en la proporción de la fórmula.',
        pasos: [p('Escribe la proporción de los iones.', '¿Qué reviso en el dibujo?', 'Que las cargas sumen cero al contar todos.'), p('Descarta los otros recuadros.', '¿Qué errores muestran?', 'Parejas sueltas, átomos sin carga o proporciones equivocadas.')],
        truco: 'Tres filtros: ¿tienen signo?, ¿están alternados?, ¿la cuenta es correcta?' },
      'qu31-5': { piden: 'La causa de una propiedad.', f: 'propiedades-ionicos', metodo: 'Piensa en los iones: qué tan fuerte se atraen y si se pueden mover.',
        pasos: [p('Une la propiedad con lo que hacen los iones.', '¿Por qué se parte con un golpe?', 'Una capa se corre y quedan juntos iones de igual signo, que se repelen.')],
        truco: 'Descarta las opciones con «electrones libres» o «moléculas».' },
      'qu31-6': { piden: 'Qué describe bien el dibujo de Lewis de un compuesto iónico.', f: 'enlace-ionico', metodo: 'El metal queda sin puntos. El no metal queda con 8, entre corchetes y con su carga.',
        pasos: [p('Cuenta lo que cede el metal y lo que recibe el no metal.', '¿Por qué el metal queda sin puntos?', 'Perdió todos sus electrones de afuera.'), p('Revisa que las cargas sumen cero.', '¿Se comparten electrones?', 'No. Aquí pasan de uno a otro.')],
        truco: 'Si una opción dice «comparte», no es iónico.' },
      'qu31-7': { piden: 'El subíndice de un elemento en la fórmula.', f: 'metodo-del-cruce', metodo: 'Del grupo sale la carga. Cruza y simplifica.',
        pasos: [p('Escribe los dos iones.', '¿Cómo saco la carga?', 'Grupos 1 y 2: positiva, igual al grupo. Grupos 16 y 17: lo que falta para 18, negativa.'), p('Arma la fórmula neutra y lee el subíndice.', '¿Qué hago si son 2 y 2?', 'Simplifica: es uno a uno.')],
        truco: 'El subíndice de uno es la carga del otro, ya simplificada.' },
      'qu31-8': { piden: 'Por qué se forma el compuesto.', f: 'enlace-ionico', metodo: 'Compara energías: arrancar electrones cuesta, juntar los iones en la red libera mucho más.',
        pasos: [p('Suma lo que cuesta y lo que se libera.', '¿El metal «quiere» ceder?', 'No. Los átomos no tienen deseos. Gana el arreglo con menos energía.')],
        truco: 'Tacha las opciones con «quiere», «busca» o «necesita».' },
      'qu31-9': { piden: 'A qué gas noble se parece cada ion.', f: 'electrones-de-un-ion', metodo: 'Cuenta los electrones del ion y busca el gas noble con ese número.',
        pasos: [p('Protones menos carga da los electrones.', '¿Se vuelve gas noble?', 'No. Tiene los mismos electrones, pero otro número de protones.')],
        truco: 'El metal retrocede al gas noble de la fila de arriba. El no metal avanza al de su misma fila.' },
      'qu31-10': { piden: 'El par con el enlace más iónico.', f: 'diferencia-electronegatividad', metodo: 'Gana el par con mayor diferencia de electronegatividad.',
        pasos: [p('Resta en cada par y compara.', '¿Puedo decidir sin restar?', 'Sí. Los dos más alejados en la tabla, abajo a la izquierda y arriba a la derecha.')],
        truco: 'Si hay flúor con un metal del grupo 1, casi seguro es ese.' },
      'qu31-11': { piden: 'La diferencia entre dos electronegatividades.', f: 'diferencia-electronegatividad', metodo: 'Resta la menor de la mayor.',
        pasos: [p('Resta y deja el resultado positivo.', '¿Por qué positivo?', 'Solo importa cuánto más jala uno que otro.'), p('Mira qué tipo de enlace es.', '¿Lo piden?', 'No siempre. Sirve para comprobar que el valor tiene sentido.')],
        truco: 'La mayor diferencia posible es 3,3. Si te sale más, sumaste.' },
      'qu31-12': { piden: 'Quién funde a mayor (o menor) temperatura.', f: 'fuerza-red-ionica', metodo: 'Primero compara cargas. Si empatan, compara tamaños.',
        pasos: [p('Escribe las cargas de cada compuesto y después mira los tamaños.', '¿Cómo influye el tamaño?', 'Iones pequeños quedan más cerca y se atraen más.')],
        truco: 'Con cargas 2+ y 2− está el más alto. Entre los de 1+ y 1−, el más bajo es el de iones más grandes.' },
      'qu31-13': { piden: 'El total de electrones que se transfieren.', f: 'enlace-ionico', metodo: 'Calcula los de una unidad y multiplica por cuántas hay.',
        pasos: [p('Halla los de una sola unidad.', '¿Cómo?', 'Átomos de metal por lo que cede cada uno.'), p('Multiplica por el número de unidades.', '¿Cuento también los que gana el no metal?', 'No. Son los mismos electrones: contarlos dos veces daría el doble.')],
        truco: 'Es subíndice del metal × carga × unidades.' },
      'qu31-14': { piden: 'Qué está mal en la explicación de un estudiante.', f: 'enlace-ionico', metodo: 'Separa la explicación en dos ideas y juzga cada una.',
        pasos: [p('Revisa «hay moléculas» y «lo hace para tener ocho».', '¿Por qué fallan las dos?', 'Hay una red, no moléculas. Y se forma porque libera energía, no por un propósito.')],
        truco: 'Si hay dos ideas, la respuesta tiene que hablar de las dos.' },
      'qu31-15': { piden: 'Cómo se dibuja un ion con puntos.', f: 'electrones-valencia', metodo: 'El ion positivo del metal queda sin puntos. El negativo, con 8 y entre corchetes.',
        pasos: [p('Cuenta los de valencia después de ceder o ganar.', '¿Dónde va la carga?', 'Arriba a la derecha, fuera de los corchetes.')],
        truco: 'Puntos: 0 en el metal, 8 en el no metal. Nada intermedio.' },

      'qu32-1': { piden: 'Si un enlace es polar o no polar.', f: 'enlace-polar', metodo: 'Resta las electronegatividades. Si da cero, no polar.',
        pasos: [p('Haz la resta.', '¿Influye que sea doble?', 'No. La polaridad depende de qué átomos son, no de cuántas rayas hay.'), p('Compara con el criterio.', '¿Cuándo sería iónico?', 'Con 2,0 o más. Entre dos no metales casi nunca pasa.')],
        truco: 'Átomos iguales, no polar. Distintos, polar.' },
      'qu32-2': { piden: 'Hacia qué átomo se cargan los electrones.', f: 'enlace-polar', metodo: 'Van hacia el más electronegativo, que queda δ−.',
        pasos: [p('Compara las dos electronegatividades.', '¿Decide el átomo más pesado?', 'No. Decide el que jala más, aunque sea más ligero.')],
        truco: 'El más cercano al flúor lleva δ−.' },
      'qu32-3': { piden: 'Cuántos pares o electrones se comparten.', f: 'enlace-multiple', metodo: 'Cada raya es un par. Cada par son dos electrones.',
        pasos: [p('Cuenta las rayas: un doble vale 2 y un triple, 3.', '¿Cuento los puntos?', 'No. Los pares libres no se comparten.'), p('Multiplica por 2 si piden electrones.', '¿Cómo no equivocarme?', 'Subraya la palabra «pares» o «electrones» en la pregunta.')],
        truco: 'Las dos respuestas, con y sin el doble, suelen estar entre las opciones.' },
      'qu32-4': { piden: 'Qué enlace es más largo, más corto o más fuerte.', f: 'enlace-multiple', metodo: 'Más rayas, más corto y más fuerte.',
        pasos: [p('Cuenta las rayas en cada sustancia.', '¿Cómo las saco de la fórmula?', 'Con menos H, a los otros átomos les faltan más enlaces y forman dobles o triples.')],
        truco: 'Entre dos carbonos: con seis H es simple, con cuatro es doble y con dos es triple.' },
      'qu32-5': { piden: 'Cuántos enlaces forma un átomo.', f: 'enlace-covalente', metodo: 'Los que le faltan para 8. En el hidrógeno, para 2.',
        pasos: [p('Resta los de valencia.', '¿Por qué no son los de valencia?', 'Interesan los que faltan, no los que tiene. Solo en el carbono coinciden.'), p('Comprueba con una molécula conocida.', '¿Cuál uso?', 'Agua para el O, amoníaco para el N y metano para el C.')],
        truco: 'H 1, O 2, N 3, C 4, halógenos 1.' },
      'qu32-6': { piden: 'Qué enlaces y pares libres muestra el dibujo.', f: 'metodo-lewis', metodo: 'Cuenta rayas y parejas de puntos por separado.',
        pasos: [p('Primero las rayas, después los puntos de cada átomo.', '¿Cuento los pares libres de todos?', 'Sí, si la pregunta dice «en total».')],
        truco: 'Comprueba: rayas más pares libres, por 2, da los electrones de valencia.' },
      'qu32-7': { piden: 'Quién pone los electrones, o cómo queda un enlace dativo.', f: 'enlace-dativo', metodo: 'Los dos electrones vienen del átomo con par libre. Ya formado, es un enlace igual a los demás.',
        pasos: [p('Busca quién tenía el par libre.', '¿Por qué no los puso el H⁺?', 'No tiene ninguno.')],
        truco: 'Los enlaces no recuerdan de dónde vinieron sus electrones.' },
      'qu32-8': { piden: 'La diferencia del enlace más (o menos) polar.', f: 'enlace-polar', metodo: 'Haz la lista de enlaces distintos y resta en cada uno.',
        pasos: [p('Escribe cada tipo de enlace con su resta.', '¿Qué se olvida más?', 'El enlace entre dos átomos iguales, que da cero.')],
        truco: 'Lee si piden el más o el menos polar. Los dos valores están entre las opciones.' },
      'qu32-9': { piden: 'Qué une a los átomos y qué hay entre moléculas.', f: 'enlace-covalente', metodo: 'Dentro de la molécula, enlaces. Entre moléculas, fuerzas mucho más débiles.',
        pasos: [p('Señala una sola molécula y mira qué hay dentro.', '¿Por qué es un gas?', 'Las fuerzas entre moléculas son tan débiles que casi no las retienen.')],
        truco: 'Dentro, fuerte. Entre, débil.' },
      'qu32-10': { piden: 'El orden de varios enlaces por polaridad.', f: 'enlace-polar', metodo: 'Resta en cada uno y ordena los resultados.',
        pasos: [p('Haz las restas y ordénalas.', '¿Importa la masa de los átomos?', 'No. Solo la diferencia de electronegatividad.')],
        truco: 'Halla solo los extremos y tacha las opciones que no los tengan.' },
      'qu32-11': { piden: 'Cuántos pares comparten dos átomos.', f: 'metodo-lewis', metodo: 'Cuenta electrones, une con rayas simples y mira cuántos faltan.',
        pasos: [p('Suma los de valencia y pon una raya por enlace.', '¿Y después?', 'Reparte lo que queda en puntos.'), p('Si faltan para el octeto, forma dobles o triples.', '¿Hay un camino corto?', 'Sí. Mira cuántos enlaces le faltan a cada átomo: H 1, O 2, N 3, C 4.')],
        truco: T`En $\ce{C2H2}$, cada C usa uno con el H y le quedan tres: triple.` },
      'qu32-12': { piden: 'Pasar de longitudes a energías, o al revés.', f: 'enlace-multiple', metodo: 'El más corto es el más fuerte. Invierte el orden.',
        pasos: [p('Ordena los datos y dale la vuelta.', '¿Por qué van al revés?', 'Si los núcleos están cerca, se atraen más con los electrones del medio.')],
        truco: 'Mayor longitud, menor energía. Solo busca el extremo que piden.' },
      'qu32-13': { piden: 'El enlace más (o menos) polar del dibujo.', f: 'enlace-polar', metodo: 'Mira solo los dos átomos de cada raya y resta.',
        pasos: [p('Resta en cada tipo de enlace del dibujo.', '¿Importa la forma de la molécula?', 'No para un enlace. Importa cuando preguntan por la molécula entera.')],
        truco: 'Raya entre átomos iguales: diferencia cero, la menos polar.' },
      'qu32-14': { piden: 'Cuántos enlaces son polares (o no polares).', f: 'enlace-polar', metodo: 'Recorre los enlaces uno por uno. Átomos distintos, polar; iguales, no polar.',
        pasos: [p('Cuenta uno por cada pareja de átomos unidos.', '¿Un doble cuenta dos?', 'Aquí no: la pregunta avisa que vale por uno.')],
        truco: 'En una molécula con un solo centro, hay tantos enlaces como átomos afuera.' },
      'qu32-15': { piden: 'Si la sustancia es iónica o molecular.', f: 'propiedades-ionicos', metodo: 'Funde alto y conduce fundida: iónica. Funde bajo y nunca conduce: molecular.',
        pasos: [p('Usa las dos pistas: temperatura y conducción.', '¿La solubilidad decide?', 'No sola. Hay sales que casi no se disuelven.'), p('Compara con un ejemplo real.', '¿Por qué conduce fundida?', 'Los iones quedan libres para moverse.')],
        truco: 'La pista que decide es si conduce al fundirse.' },

      'qu33-1': { piden: 'Cuántos electrones hay que repartir.', f: 'metodo-lewis', metodo: 'Suma los de valencia de todos los átomos. Después ajusta la carga.',
        pasos: [p('Multiplica cada valencia por su subíndice y suma.', '¿De dónde saco la valencia?', 'Del último dígito del grupo.'), p('Ajusta si es un ion.', '¿En qué sentido?', 'Negativo, suma. Positivo, resta.')],
        truco: 'Casi siempre es un número par. Si sale impar, revisa.' },
      'qu33-2': { piden: 'Cuántos puntos lleva el símbolo.', f: 'electrones-valencia', metodo: 'Los puntos son los electrones de valencia: los del grupo, más los ganados o menos los perdidos.',
        pasos: [p('Saca los del grupo y ajusta la carga.', '¿Cuántos lleva un ion negativo?', 'Ocho, si es de los comunes.')],
        truco: 'Átomo: dígito del grupo. Ion negativo: 8. Ion positivo de metal: 0.' },
      'qu33-3': { piden: 'La molécula con un átomo que no llega a 8 o se pasa.', f: 'excepciones-octeto', metodo: 'Mira el átomo central: Be y B quedan cortos. P, S, Cl y Xe con muchos vecinos se pasan.',
        pasos: [p('Cuenta los pares alrededor de cada centro.', '¿Cuáles descarto rápido?', 'Las de C, N y O con sus enlaces de siempre.')],
        truco: 'Cinco o seis vecinos: se pasa de 8 seguro.' },
      'qu33-4': { piden: 'Los pares libres del átomo del centro.', f: 'metodo-lewis', metodo: 'Total, menos los de enlace, menos los de afuera. Lo que queda está en el centro.',
        pasos: [p('Cuenta total, enlaces y pares de afuera.', '¿El H lleva pares libres?', 'Nunca. Con su raya ya tiene 2.'), p('Resta y divide para 2.', '¿Por qué para 2?', 'Un par son dos electrones.')],
        truco: 'Atajo: valencia del centro menos sus rayas, dividido para 2.' },
      'qu33-5': { piden: 'La carga formal de un átomo.', f: 'carga-formal', metodo: 'Valencia, menos puntos, menos rayas.',
        pasos: [p('Escribe los tres números.', '¿Cuántos puntos hay en un par?', 'Dos. Tres pares libres son seis.'), p('Resta.', '¿Por qué solo la mitad de los de enlace?', 'La otra mitad es del átomo vecino.')],
        truco: 'Aprende al oxígeno: con doble, 0; con simple, −1.' },
      'qu33-6': { piden: 'Cómo es de verdad una molécula con resonancia.', f: 'resonancia', metodo: 'Es una sola, promedio de los dibujos. Sus enlaces son iguales.',
        pasos: [p('Reparte los pares entre los enlaces equivalentes.', '¿Cómo saco el orden?', 'Pares totales entre los enlaces: 4 pares en 3 enlaces da 4/3.')],
        truco: 'Tacha «alterna», «salta» o «unos cortos y otros largos».' },
      'qu33-7': { piden: 'Un dato de los dibujos resonantes.', f: 'resonancia', metodo: 'Cuenta en cuántos lugares iguales puede ir el doble enlace.',
        pasos: [p('Un dibujo por cada posición del doble.', '¿Cuántos enlaces quedan iguales?', 'Todos los que en algún dibujo llevan el doble.')],
        truco: 'Tres oxígenos iguales: tres dibujos y orden 4/3. Dos: dos dibujos y orden 1,5.' },
      'qu33-8': { piden: 'Qué átomo va en el centro.', f: 'metodo-lewis', metodo: 'Descarta el H. De los demás, el menos electronegativo.',
        pasos: [p('Quita el hidrógeno y compara.', '¿Por qué nunca el H?', 'Forma un solo enlace: no puede unir a otros.')],
        truco: 'Si hay carbono, casi siempre es el centro.' },
      'qu33-9': { piden: 'Los pares libres de toda la molécula.', f: 'metodo-lewis', metodo: 'Total de electrones, menos los de enlace, dividido para 2.',
        pasos: [p('Cuenta el total y los que están en rayas.', '¿Cuánto vale cada raya?', 'Dos electrones. Un doble, cuatro.'), p('Resta y divide para 2.', '¿Tengo que dibujar?', 'Solo si dudas de cuántas rayas hay.')],
        truco: 'No olvides los pares de los átomos de afuera: cada halógeno trae tres.' },
      'qu33-10': { piden: 'La descripción correcta de la estructura.', f: 'metodo-lewis', metodo: 'Comprueba en orden: electrones, enlaces y pares del centro.',
        pasos: [p('Cuenta el total de electrones y arma los enlaces.', '¿Qué descarto con eso?', 'Las opciones con otro total.'), p('Mira qué queda en el centro.', '¿Cuándo hace falta un doble?', 'Cuando al centro le faltan electrones y no es Be ni B.')],
        truco: 'El número de electrones suele tachar una o dos opciones.' },
      'qu33-11': { piden: 'Qué demuestra una molécula que no cumple el octeto.', f: 'excepciones-octeto', metodo: 'Cuenta los electrones del centro. Si no son 8 y la molécula existe, la regla no es una ley.',
        pasos: [p('Cuenta los pares que rodean al centro.', '¿Entonces para qué sirve la regla?', 'Acierta casi siempre con C, N, O y F, que son los más comunes.')],
        truco: 'Fíjate en la fila del átomo que menciona la opción: fila 3 o más, puede pasarse.' },
      'qu33-12': { piden: 'Qué átomo puede (o no) pasar de 8 electrones.', f: 'excepciones-octeto', metodo: 'Fila 2, nunca. Fila 3 o más abajo, sí.',
        pasos: [p('Ubica la fila de cada opción.', '¿Por qué la fila 2 no puede?', 'Son átomos pequeños, donde solo caben cuatro pares.')],
        truco: 'C, N, O y F: nunca.' },
      'qu33-13': { piden: 'Cuántos electrones rodean al centro.', f: 'excepciones-octeto', metodo: 'Cuenta todos los pares que lo tocan y multiplica por 2.',
        pasos: [p('Suma rayas y pares libres del centro, por 2.', '¿Los de afuera cuentan?', 'No. Solo los que tocan al átomo central.')],
        truco: 'Un doble son dos pares: aporta cuatro.' },
      'qu33-14': { piden: 'Qué es cierto sobre el dibujo.', f: 'carga-formal', metodo: 'Revisa dos cosas: electrones alrededor del centro y su carga formal.',
        pasos: [p('Cuenta los electrones del centro y calcula su carga formal.', '¿Son lo mismo?', 'No. Alrededor cuentan los dos de cada raya. En la formal, solo uno.'), p('Suma las cargas formales de todos.', '¿Cuánto debe dar?', 'La carga de la molécula o del ion.')],
        truco: 'Compara primero el número de electrones: es lo más rápido de verificar.' },
      'qu33-15': { piden: 'La carga formal del centro, sin que te den el dibujo.', f: 'carga-formal', metodo: 'Dibuja primero. Después: valencia, menos puntos, menos rayas.',
        pasos: [p('Arma la estructura y anota pares libres y rayas del centro.', '¿Por qué hace falta el dibujo?', 'La cuenta depende de cuántas rayas tiene.'), p('Resta.', '¿Cómo reviso?', 'Suma las de todos los átomos: da la carga del ion.')],
        truco: 'N con cuatro rayas: +1. Con tres rayas y un par libre: 0.' },
      'qu33-16': { piden: 'La especie que necesita varios dibujos.', f: 'resonancia', metodo: 'Busca un doble que pueda ir en dos o más lugares iguales.',
        pasos: [p('Mira si hay oxígenos iguales y un doble enlace que se pueda mover.', '¿Alcanza con tener un doble?', T`No. En $\ce{CO2}$ los dos lados ya son dobles: no hay nada que mover.`)],
        truco: T`Las clásicas: $\ce{O3}$, $\ce{SO2}$, $\ce{NO2-}$, $\ce{NO3-}$ y $\ce{CO3^2-}$.` }
    }
  });
})(window);
