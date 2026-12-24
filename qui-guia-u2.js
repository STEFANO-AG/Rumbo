/* Rumbo · Química, Unidad 2, primera parte (qu21–qu22): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u2.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const FLECHA = p('Compáralos: ¿quién está más abajo y quién más a la izquierda?', '¿Hacia dónde crece?', 'El radio y lo metálico, hacia abajo y a la izquierda. La ionización y la electronegatividad, al revés.');

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'periodo-grupo-configuracion': {
        t: 'De la configuración a la casilla', tema: 'qu21', exam: 'EPN',
        que: 'Con la configuración electrónica se ubica un elemento sin mirar la tabla.',
        cuando: 'Dan una configuración o un número atómico y piden período, grupo o familia.',
        como: ['Período: el número de nivel más alto.', 'Mira en qué subnivel termina: ese es el bloque.', 'Bloque s: el grupo son los electrones s.', 'Bloque p: 12 más los electrones p. Bloque d: electrones s más electrones d.'],
        tabla: { cab: ['Termina en', 'Período', 'Grupo'], filas: [[T`$3s^2$`, '3', '2'], [T`$3s^2\,3p^4$`, '3', T`$12 + 4 = 16$`], [T`$4s^2\,3d^6$`, '4', T`$2 + 6 = 8$`]] },
        porque: 'La tabla se armó siguiendo el orden de llenado. Cada casilla agrega un electrón.',
        ejemplo: T`$[\mathrm{Ne}]\,3s^2\,3p^4$: período $3$, grupo $12 + 4 = 16$. Es el azufre.`,
        error: T`Decir que $4s^2\,3d^6$ está en el período $3$ porque termina en $3d$. El nivel más alto es el $4$.`,
        rel: ['bloques-tabla', 'electrones-valencia', 'orden-de-llenado']
      },
      'bloques-tabla': {
        t: 'Los bloques s, p, d y f', tema: 'qu21', exam: 'EPN',
        que: 'Son las cuatro zonas de la tabla. Cada una lleva el nombre del subnivel que se está llenando.',
        cuando: 'Preguntan el bloque, el último subnivel, o si un elemento es de transición.',
        como: ['Ubica la columna.', 'Mira la tabla de abajo.', 'En s y p, el nivel es el período. En d, el período menos 1.'],
        tabla: { cab: ['Bloque', 'Grupos', 'Tipo'], filas: [['s', '1 y 2, más el He', 'representativos'], ['p', '13 a 18', 'representativos'], ['d', '3 a 12', 'metales de transición'], ['f', 'las dos filas de abajo', 'lantánidos y actínidos']] },
        porque: 'El ancho de cada bloque es lo que cabe en su subnivel: 2, 6, 10 y 14 columnas.',
        ejemplo: T`Hierro: período $4$, grupo $8$. Bloque d, y llena el $3d$.`,
        error: 'Poner al helio en el bloque p por estar a la derecha. Tiene 1s²: es del bloque s.',
        truco: 'La tabla es el orden de llenado, dibujado.',
        rel: ['periodo-grupo-configuracion', 'capacidad-subniveles', 'familias-tabla']
      },
      'electrones-valencia': {
        t: 'Electrones de valencia', tema: 'qu21', exam: 'EPN',
        que: 'Son los electrones del nivel más externo. Son los que participan en los enlaces.',
        cuando: 'Buscas la carga de un ion, una estructura de Lewis o la familia.',
        como: ['Si sabes el grupo: en 1 y 2, es el grupo; en 13 a 18, réstale 10.', 'Si tienes la configuración: suma los s y p del nivel más alto.'],
        porque: 'Los de adentro están muy sujetos al núcleo. Solo los de afuera alcanzan a tocar a otro átomo.',
        ejemplo: T`Bromo, $[\mathrm{Ar}]\,4s^2\,3d^{10}\,4p^5$: $2 + 5 = 7$. Los $3d$ no cuentan.`,
        error: T`Contar los $3d$ llenos del bromo. Son del nivel $3$, no del $4$.`,
        truco: 'El helio es la excepción: está en el grupo 18 y tiene solo 2.',
        rel: ['cargas-por-grupo', 'periodo-grupo-configuracion']
      },
      'carga-nuclear-efectiva': {
        t: 'Carga nuclear efectiva', tema: 'qu22', exam: 'EPN',
        formula: T`Z_{\text{ef}} \approx Z - \text{electrones internos}`,
        letras: [[T`$Z_{\text{ef}}$`, 'la atracción que de verdad siente un electrón de afuera'], [T`$Z$`, 'número de protones']],
        que: 'Es la fuerza real con que el núcleo jala a los electrones externos. Los internos tapan una parte.',
        cuando: 'Piden explicar por qué cambia el radio o la energía de ionización.',
        como: ['¿Los elementos están en la misma fila? Explica con la carga efectiva: crece a la derecha.', '¿Están en la misma columna? Explica con las capas: hay una más en cada fila.'],
        porque: 'Al avanzar en una fila aumentan los protones, pero no las capas que tapan. El núcleo jala más.',
        ejemplo: T`Sodio: $11 - 10 = 1$. Cloro: $17 - 10 = 7$. El cloro jala mucho más a sus electrones externos.`,
        error: 'Mirar solo los protones y olvidar las capas. El potasio tiene más protones que el sodio y es más grande.',
        rel: ['radio-atomico', 'energia-ionizacion']
      },
      'radio-atomico': {
        t: 'Radio atómico', tema: 'qu22', exam: 'EPN',
        que: 'Es el tamaño del átomo. Crece hacia abajo y hacia la izquierda de la tabla.',
        cuando: 'Ordenas átomos por tamaño, o comparas dos.',
        como: ['Ubica cada elemento en la tabla.', 'El que está más abajo es más grande.', 'En la misma fila, el de más a la izquierda es más grande.'],
        porque: 'Hacia abajo hay más capas. Hacia la derecha las capas son las mismas y el núcleo jala más: el átomo se encoge.',
        ejemplo: T`Hacia abajo: Li $152$, Na $186$, K $227\un{pm}$. Hacia la derecha: de Na $186$ a Cl $99\un{pm}$.`,
        error: 'Creer que más electrones es más grande. El cloro tiene 17, el sodio 11, y el cloro mide casi la mitad.',
        truco: 'El más grande vive abajo a la izquierda (Cs). El más chico, arriba a la derecha.',
        rel: ['carga-nuclear-efectiva', 'radio-ionico', 'energia-ionizacion']
      },
      'radio-ionico': {
        t: 'Radio de los iones', tema: 'qu22', exam: 'EPN',
        formula: T`\text{catión} < \text{su átomo} < \text{anión}`,
        que: 'Dice cómo cambia el tamaño cuando un átomo pierde o gana electrones.',
        cuando: 'Comparas un ion con su átomo, o varios iones con los mismos electrones.',
        como: ['Un ion con su átomo: el positivo se encoge, el negativo crece.', 'Varios con los mismos electrones: más protones, más pequeño.'],
        porque: 'Al perder electrones, el núcleo jala a menos y suele quedarse sin una capa. Al ganarlos, se repelen más entre ellos.',
        ejemplo: T`Todos con $10$ electrones: $\ce{O^2-} > \ce{F-} > \ce{Na+} > \ce{Mg^2+}$. Van de $8$ a $12$ protones.`,
        error: T`Creer que $\ce{Na+}$ es más grande que $\ce{Na}$ por llevar un signo más. El + dice que PERDIÓ un electrón.`,
        rel: ['radio-atomico', 'electrones-de-un-ion', 'carga-nuclear-efectiva']
      },
      'energia-ionizacion': {
        t: 'Energía de ionización', tema: 'qu22', exam: 'EPN',
        formula: T`\ce{X(g)} + \text{energía} \rightarrow \ce{X+(g)} + e^-`,
        letras: [[T`$\ce{X(g)}$`, 'átomo en estado de gas'], [T`$e^-$`, 'el electrón que se arranca']],
        que: 'Es la energía que cuesta arrancar un electrón a un átomo. Crece hacia arriba y hacia la derecha.',
        cuando: 'Comparas qué átomo suelta más fácil un electrón, o calculas la energía para varios moles.',
        como: ['Ubica los elementos.', 'Más arriba y más a la derecha, cuesta más.', 'Si dan moles, multiplica: el dato es por cada mol.'],
        porque: 'En un átomo pequeño el electrón está cerca del núcleo y muy sujeto.',
        ejemplo: T`Sodio: $496\un{kJ/mol}$. Para $2\un{mol}$: $2\cdot 496 = 992\un{kJ}$.`,
        error: 'Olvidar dos bajadas en el camino: el magnesio cuesta más que el aluminio, y el nitrógeno más que el oxígeno.',
        truco: 'Va al revés que el radio: átomo grande, electrón fácil de quitar.',
        rel: ['radio-atomico', 'afinidad-electronica', 'carga-nuclear-efectiva']
      },
      'afinidad-electronica': {
        t: 'Afinidad electrónica', tema: 'qu22', exam: 'EPN',
        que: 'Es la energía que un átomo libera al ganar un electrón. En general crece hacia la derecha, hasta los halógenos.',
        cuando: 'Comparan no metales, o dan una masa y piden la energía liberada.',
        como: ['Ubica los elementos.', 'En una fila, el halógeno (grupo 17) es el máximo.', 'Si dan gramos, pásalos a moles y multiplica.'],
        porque: 'A un halógeno le falta un solo electrón para completar su capa. Al ganarlo queda muy estable.',
        ejemplo: T`El cloro libera $349\un{kJ/mol}$: es el mayor de todos, más que el flúor ($328$).`,
        error: 'Confundirla con la electronegatividad. La afinidad es de un átomo solo; la electronegatividad, dentro de un enlace.',
        rel: ['energia-ionizacion', 'electronegatividad']
      },
      'electronegatividad': {
        t: 'Electronegatividad', tema: 'qu22', exam: 'EPN',
        que: 'Dice cuánto atrae un átomo a los electrones que comparte en un enlace. Crece hacia arriba y a la derecha.',
        cuando: 'Decides el tipo de enlace, la polaridad, o qué átomo jala más.',
        como: ['Ubica los elementos.', 'El más cercano al flúor es el más electronegativo.', 'Para un enlace, resta el mayor menos el menor.'],
        tabla: { cab: ['F', 'O', 'N', 'Cl', 'C', 'H', 'Na'], filas: [['4,0', '3,5', '3,0', '3,0', '2,5', '2,1', '0,9']] },
        porque: 'Un átomo pequeño tiene su núcleo cerca del enlace. Por eso lo jala más.',
        ejemplo: T`En $\ce{HCl}$: $3{,}0 - 2{,}1 = 0{,}9$. El cloro jala más.`,
        error: 'Darle el valor más alto a los gases nobles. Casi no forman enlaces: por eso no se les suele dar valor.',
        truco: 'El flúor es el campeón. Todo se mide por la cercanía a él.',
        rel: ['caracter-metalico', 'afinidad-electronica', 'radio-atomico']
      },
      'caracter-metalico': {
        t: 'Carácter metálico', tema: 'qu22', exam: 'EPN',
        que: 'Dice con qué facilidad un elemento pierde electrones. Crece hacia abajo y hacia la izquierda.',
        cuando: 'Piden el elemento más metálico o el menos metálico.',
        como: ['Ubica los elementos.', 'Más abajo y más a la izquierda, más metálico.'],
        porque: 'En un átomo grande los electrones de afuera están lejos y sueltos. Los pierde fácil.',
        ejemplo: 'En el grupo 14, el carbono es no metal, el silicio es metaloide y el plomo es metal.',
        error: 'Medirlo por lo bien que conduce. La plata es la que mejor conduce y no es la más metálica.',
        truco: 'Va igual que el radio y al revés que la electronegatividad.',
        rel: ['metal-no-metal', 'radio-atomico', 'electronegatividad']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu21: [
        {
          t: 'De los electrones a la casilla',
          para: 'Con la configuración ubicas cualquier elemento, aunque no te den la tabla.',
          palabras: [['Período', 'la fila. Hay 7.'], ['Grupo', 'la columna. Hay 18.'], ['Electrones de valencia', 'los del nivel más externo.']],
          concreto: {
            t: T`Un átomo termina en $3s^2\,3p^4$. ¿Dónde está en la tabla?`,
            pasos: [
              p(T`El nivel más alto es $3$: período $3$.`, '¿Por qué el nivel da la fila?', 'Cada fila nueva empieza cuando los electrones abren un nivel nuevo.'),
              p(T`Termina en p: está en los grupos $13$ a $18$.`, '¿Por qué esos?', 'El bloque p tiene 6 columnas, una por cada electrón p.'),
              p(T`Tiene $4$ electrones p: grupo $12 + 4 = 16$.`, T`¿De dónde sale el $12$?`, 'Son las columnas que hay antes: 2 del bloque s y 10 del bloque d.')
            ],
            cierre: T`Período $3$, grupo $16$: es el azufre.`
          },
          metodo: {
            t: T`Período: el nivel más alto. Grupo: según el bloque donde termina.`,
            pasos: [
              p('Busca el número de nivel más alto.', '¿Es el último que escribí?', T`No siempre. En $4s^2\,3d^6$ el más alto es el $4$.`),
              p('Mira la letra donde termina.', '¿Qué hago con cada letra?', 'Con s, cuenta los s. Con p, 12 más los p. Con d, los s más los d.'),
              p('Revisa con los de valencia.', '¿Cómo?', 'En los grupos 13 a 18, grupo menos 10 da los electrones de valencia.')
            ],
            conecta: T`En el azufre: $16 - 10 = 6$, y tiene $2 + 4 = 6$ electrones en el nivel $3$.`
          },
          ejemplo2: {
            cambia: 'ahora termina en d',
            t: T`¿Dónde está $[\mathrm{Ar}]\,4s^2\,3d^6$?`,
            pasos: [
              p(T`El nivel más alto es $4$: período $4$.`, T`¿No es el $3$, por el $3d$?`, T`No. El $3d$ se llena tarde, cuando el $4s$ ya abrió la cuarta fila.`),
              p(T`Grupo: $2 + 6 = 8$.`, '¿Por qué ahora se suman?', 'Antes del bloque d solo están las 2 columnas del bloque s.')
            ],
            cierre: T`Período $4$, grupo $8$: es el hierro.`
          },
          error: T`Tomar el $3d$ como período $3$. Los d siempre van un nivel atrás de su fila.`,
          fichas: ['periodo-grupo-configuracion', 'bloques-tabla'],
          truco: T`Fila d: el nivel del d más $1$ es el período.`,
          ahora: { q: T`¿En qué período y grupo está $[\mathrm{Ne}]\,3s^2\,3p^5$?`, sol: [T`Nivel más alto: $3$. Período $3$.`, T`Bloque p: $12 + 5 = 17$. Grupo $17$: es el cloro.`] }
        },
        {
          t: 'Por qué la tabla tiene esa forma',
          para: 'Si entiendes la forma, no memorizas: cuentas casillas.',
          palabras: [['Bloque', 'una zona de la tabla donde se llena el mismo tipo de subnivel.'], ['Representativos', 'los de los bloques s y p.'], ['De transición', 'los del bloque d, en el centro.']],
          concreto: {
            t: T`El argón tiene $Z = 18$ y cierra el período $3$. ¿Qué número tiene el elemento del período $4$, grupo $6$?`,
            pasos: [
              p(T`Después del argón se cuenta casilla por casilla.`, '¿Por qué se puede contar?', 'Cada casilla tiene un protón más que la anterior.'),
              p(T`$18 + 6 = 24$.`, '¿No hay que saltarse nada?', 'En el período 4 no: están las 18 columnas completas.')
            ],
            cierre: T`$Z = 24$: es el cromo.`
          },
          metodo: {
            t: T`$Z$ = el del gas noble anterior + las casillas que avanzas.`,
            pasos: [
              p('Ubica el gas noble que cierra la fila anterior.', '¿Cuáles son?', T`He $2$, Ne $10$, Ar $18$, Kr $36$, Xe $54$.`),
              p('Suma las casillas hasta tu columna.', '¿Qué pasa en las filas 2 y 3?', 'No tienen bloque d. Del grupo 2 se salta al 13: resta 10 al número del grupo.'),
              p('Recuerda el orden: por protones.', '¿No es por masa?', 'No. El argón pesa más que el potasio y va antes. Por masa, el potasio caería entre los gases nobles.')
            ],
            conecta: T`En el cromo: gas noble $18$, y avanzas $6$.`
          },
          ejemplo2: {
            cambia: 'la fila no tiene bloque d',
            t: T`¿Qué $Z$ tiene el del período $3$, grupo $16$?`,
            pasos: [
              p(T`El gas noble anterior es el neón, con $10$.`, '¿Por qué el neón?', 'Cierra el período 2.'),
              p(T`Casillas reales: $16 - 10 = 6$. Entonces $10 + 6 = 16$.`, T`¿Por qué resto $10$?`, 'Las columnas 3 a 12 están vacías en esa fila.')
            ],
            cierre: T`$Z = 16$: es el azufre.`
          },
          error: 'Decir que la tabla está ordenada por masa. Se ordena por número de protones.',
          fichas: ['bloques-tabla', 'familias-tabla', 'capacidad-subniveles'],
          truco: 'Anchos de los bloques: 2, 6, 10 y 14. Son los mismos que los electrones que caben.',
          ahora: { q: T`El germanio tiene $Z = 32$. ¿Qué $Z$ tiene el que está justo debajo?`, sol: [T`Del período $4$ al $5$ hay $18$ casillas.`, T`$32 + 18 = 50$: es el estaño.`] }
        },
        {
          t: 'Electrones de valencia, familias e iones',
          para: 'Es la puerta a los enlaces y a las fórmulas. Se usa en todo lo que viene.',
          palabras: [['Familia', 'los elementos de una misma columna. Reaccionan parecido.'], ['Ion', 'un átomo con carga, porque perdió o ganó electrones.']],
          concreto: {
            t: T`¿Qué ion forma el calcio, del grupo $2$?`,
            pasos: [
              p(T`Tiene $2$ electrones de valencia.`, '¿Cómo lo sé tan rápido?', 'En los grupos 1 y 2, el número del grupo es la respuesta.'),
              p(T`Le conviene perder $2$: queda $\ce{Ca^2+}$.`, T`¿Por qué no ganar $6$?`, 'Perder 2 cuesta mucho menos que ganar 6. Además queda con los electrones del argón.')
            ],
            cierre: T`Forma $\ce{Ca^2+}$.`
          },
          metodo: {
            t: 'Grupo → electrones de valencia → camino más corto a un gas noble → carga.',
            pasos: [
              p('Saca los de valencia del grupo.', '¿Y en los grupos 13 a 18?', 'Resta 10: el grupo 16 tiene 6.'),
              p('Decide si pierde o gana.', '¿Cuál es la regla?', 'Con 1, 2 o 3, pierde. Con 5, 6 o 7, gana los que faltan para 8.'),
              p('Escribe la carga.', '¿Con qué signo?', 'Si perdió, positiva. Si ganó, negativa.')
            ],
            conecta: T`Calcio: grupo $2$, dos de valencia, los pierde, carga $2+$.`
          },
          ejemplo2: {
            cambia: 'ahora es un no metal',
            t: T`¿Qué ion forma el azufre, del grupo $16$?`,
            pasos: [
              p(T`Valencia: $16 - 10 = 6$.`, '¿Pierde los 6?', 'No. Costaría demasiada energía.'),
              p(T`Le faltan $8 - 6 = 2$: los gana y queda $\ce{S^2-}$.`, '¿Por qué negativo?', 'Tiene dos electrones más que protones.')
            ],
            cierre: T`Forma $\ce{S^2-}$.`
          },
          error: 'Llamar metal alcalino al hidrógeno por estar en la primera columna. Es un no metal.',
          fichas: ['electrones-valencia', 'cargas-por-grupo', 'familias-tabla'],
          truco: 'Mismo grupo, misma valencia, misma familia, misma carga. Con saber uno, sabes los cuatro.',
          ahora: { q: T`Un elemento está en el período $2$, grupo $15$. ¿Qué carga tiene su ion?`, sol: [T`Valencia: $15 - 10 = 5$. Le faltan $8 - 5 = 3$.`, T`Gana $3$: carga $3-$. Es el nitrógeno.`] }
        }
      ],
      qu22: [
        {
          t: 'El tamaño de los átomos',
          para: 'Todas las propiedades periódicas salen del tamaño. Aprende bien esta y las demás son gratis.',
          palabras: [['Radio atómico', 'el tamaño de un átomo, en picómetros (pm).'], ['Capa', 'cada nivel de electrones.']],
          concreto: {
            t: T`El sodio tiene $11$ electrones y el cloro $17$. ¿Cuál es más grande?`,
            pasos: [
              p('Los dos tienen 3 capas: están en la misma fila.', '¿Entonces empatan?', 'No. Falta ver con cuánta fuerza jala cada núcleo.'),
              p(T`El cloro tiene $17$ protones y el sodio $11$.`, '¿Qué provoca eso?', 'El núcleo del cloro jala más y aprieta las capas.')
            ],
            cierre: T`El sodio es más grande: $186\un{pm}$ contra $99$ del cloro.`
          },
          metodo: {
            t: 'El radio crece hacia abajo y hacia la izquierda.',
            pasos: [
              p('Ubica los elementos en la tabla.', '¿Y si no me la dan?', 'Sácalos de la configuración: nivel más alto, fila; valencia, columna.'),
              p('Compara filas primero.', '¿Por qué crece hacia abajo?', 'Cada fila agrega una capa.'),
              p('Si están en la misma fila, mira la columna.', '¿Por qué baja hacia la derecha?', 'Hay más protones y las mismas capas. El núcleo jala más.')
            ],
            conecta: 'Sodio y cloro: misma fila. El sodio está a la izquierda, es más grande.'
          },
          ejemplo2: {
            cambia: 'ahora están en la misma columna',
            t: '¿Cuál es más grande, el litio o el potasio?',
            pasos: [
              p(T`El litio tiene $2$ capas y el potasio $4$.`, '¿Los protones del potasio no jalan más?', 'Tiene más, pero las capas de adentro tapan casi todos.')
            ],
            cierre: T`El potasio: $227\un{pm}$ contra $152$ del litio.`
          },
          error: 'Creer que más electrones es más grande. En una misma fila pasa justo lo contrario.',
          fichas: ['radio-atomico', 'carga-nuclear-efectiva'],
          truco: 'El gigante es el cesio, abajo a la izquierda.',
          ahora: { q: 'Ordena de menor a mayor radio: K, Cl, Na.', sol: ['Cl y Na están en la fila 3, y el Cl más a la derecha: es el menor.', T`K está en la fila $4$: es el mayor. $\ce{Cl} < \ce{Na} < \ce{K}$.`] }
        },
        {
          t: 'Quién suelta y quién atrae electrones',
          para: 'Son las tres propiedades que más se preguntan. Con dos esquinas de la tabla las resuelves todas.',
          palabras: [['Energía de ionización', 'lo que cuesta arrancar un electrón.'], ['Electronegatividad', 'cuánto jala un átomo los electrones de un enlace.'], ['Carácter metálico', 'la facilidad para perder electrones.']],
          concreto: {
            t: '¿A cuál cuesta más quitarle un electrón: al sodio o al cloro?',
            pasos: [
              p('El cloro es más pequeño.', '¿Qué tiene que ver el tamaño?', 'En un átomo pequeño, el electrón está cerca del núcleo y bien sujeto.')
            ],
            cierre: 'Cuesta más con el cloro. Su energía de ionización es mayor.'
          },
          metodo: {
            t: 'Dos esquinas. Arriba a la derecha, el flúor: atrae y no suelta. Abajo a la izquierda, el cesio: suelta fácil.',
            pasos: [
              p('Pregunta si la propiedad es de atraer o de soltar.', '¿Cuál es cuál?', 'Ionización, afinidad y electronegatividad: de atraer. Radio y carácter metálico: de soltar.'),
              p('De atraer: gana el más cercano al flúor.', '¿Y los gases nobles?', 'Tienen la mayor energía de ionización. En electronegatividad no compiten: casi no forman enlaces.'),
              p('De soltar: gana el más cercano al cesio.', '¿Por qué?', 'Es el átomo más grande de los que se estudian, y su electrón está lejos.')
            ],
            conecta: 'El cloro está cerca del flúor: atrae y no suelta.'
          },
          ejemplo2: {
            cambia: 'ahora hay que calcular la energía de varios moles',
            t: T`Ionizar $1\un{mol}$ de sodio cuesta $496\un{kJ}$. ¿Cuánto cuesta ionizar $46\un{g}$?`,
            pasos: [
              p(T`Pasa a moles: $\dfrac{46}{23} = 2\un{mol}$.`, T`¿De dónde sale $23$?`, 'Es la masa de un mol de sodio.'),
              p(T`Multiplica: $2\cdot 496 = 992\un{kJ}$.`, '¿Por qué se multiplica?', 'El dato vale para un mol. Con el doble de átomos, el doble de energía.')
            ],
            cierre: T`Cuesta $992\un{kJ}$.`
          },
          error: 'Decir que el sodio «quiere» perder su electrón. Arrancarlo siempre cuesta energía. Solo cuesta menos que en otros.',
          fichas: ['energia-ionizacion', 'electronegatividad', 'caracter-metalico', 'afinidad-electronica'],
          truco: 'Flúor: pequeño y tacaño. Cesio: grande y generoso.',
          ahora: { q: 'Ordena de menor a mayor electronegatividad: O, Al, Rb, Si.', sol: ['Rb está abajo a la izquierda: es el menor. O está junto al flúor: es el mayor.', T`Al y Si son vecinos y el Si está más a la derecha. $\ce{Rb} < \ce{Al} < \ce{Si} < \ce{O}$.`] }
        },
        {
          t: 'El tamaño de los iones',
          para: 'Es la pregunta trampa favorita de esta unidad. Se resuelve con dos reglas.',
          palabras: [['Catión', 'ion positivo: perdió electrones.'], ['Anión', 'ion negativo: ganó electrones.'], ['Isoelectrónicos', 'con el mismo número de electrones.']],
          concreto: {
            t: T`¿Cuál es más grande, $\ce{Na}$ o $\ce{Na+}$?`,
            pasos: [
              p(T`$\ce{Na+}$ perdió su único electrón de la capa $3$.`, '¿Qué pasa con esa capa?', 'Queda vacía. El ion tiene una capa menos.')
            ],
            cierre: T`$\ce{Na}$ es más grande. El catión siempre se encoge.`
          },
          metodo: {
            t: T`Catión $<$ su átomo $<$ anión. Con iguales electrones, más protones es más pequeño.`,
            pasos: [
              p('Mira si comparas un ion con su propio átomo.', '¿Qué regla uso?', 'Positivo se encoge, negativo crece.'),
              p('Si son elementos distintos, cuenta electrones.', '¿Y si tienen los mismos?', 'Mira los protones. El que más tiene jala más y es el más pequeño.')
            ],
            conecta: T`$\ce{Na}$ y $\ce{Na+}$: mismo elemento, el positivo se encoge.`
          },
          ejemplo2: {
            cambia: 'son elementos distintos con los mismos electrones',
            t: T`Ordena de mayor a menor: $\ce{Mg^2+}$, $\ce{O^2-}$, $\ce{Na+}$.`,
            pasos: [
              p(T`Electrones: $12 - 2 = 10$, $8 + 2 = 10$ y $11 - 1 = 10$.`, '¿Para qué los cuento?', 'Para saber si vale la regla de los protones. Vale: todos tienen 10.'),
              p(T`Protones: O $8$, Na $11$, Mg $12$.`, '¿Quién es el más grande?', 'El oxígeno. Con menos protones, jala menos a esos 10 electrones.')
            ],
            cierre: T`$\ce{O^2-} > \ce{Na+} > \ce{Mg^2+}$.`
          },
          error: 'Creer que el signo + significa «más grande». Significa que faltan electrones.',
          fichas: ['radio-ionico', 'electrones-de-un-ion'],
          truco: 'Con los mismos electrones, ordena por carga: el más negativo es el más grande.',
          ahora: { q: T`Ordena de menor a mayor: $\ce{S^2-}$, $\ce{Ca^2+}$, $\ce{Cl-}$.`, sol: [T`Los tres tienen $18$ electrones.`, T`Protones: Ca $20$, Cl $17$, S $16$. Más protones, más pequeño: $\ce{Ca^2+} < \ce{Cl-} < \ce{S^2-}$.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu21-1': { piden: 'La columna y la fila de una casilla.', f: 'familias-tabla', metodo: 'El grupo es la columna y se lee arriba. El período es la fila y se lee a la izquierda.',
        pasos: [p('Sube por la columna hasta el número de arriba.', '¿Cuántas columnas hay?', 'Dieciocho. Las filas son solo siete.'), p('Ve hacia la izquierda hasta el número de la fila.', '¿Las dos filas de abajo cuentan aparte?', 'No. Pertenecen a los períodos 6 y 7; se dibujan abajo para que la tabla quepa.')],
        truco: 'Un número mayor que 7 solo puede ser un grupo.' },
      'qu21-2': { piden: 'El nombre de la familia de un elemento.', f: 'familias-tabla', metodo: 'Halla el grupo. Cada grupo tiene su nombre de familia.',
        pasos: [p('Escribe cómo termina su configuración.', '¿Para qué?', 'Para hallar el grupo si no te dan la tabla.'), p('Lee el período y el grupo.', '¿Cuál de los dos da la familia?', 'El grupo. El período no dice cómo reacciona.'), p('Pasa del grupo al nombre.', '¿Cuáles debo saber?', '1 alcalinos, 2 alcalinotérreos, 17 halógenos y 18 gases nobles.')],
        truco: 'Una letra s con 1 electrón: alcalino. Con 2: alcalinotérreo. Cuidado con H y He.' },
      'qu21-3': { piden: 'Cuántos electrones de valencia tiene.', f: 'electrones-valencia', metodo: 'En los grupos 1 y 2, el grupo. En los grupos 13 a 18, el grupo menos 10.',
        pasos: [p('Mira el grupo.', '¿Qué significa el número romano?', 'Es la numeración antigua. En los grupos A, da los de valencia sin restar nada.'), p('Resta 10 si el grupo pasa de 12.', '¿Por qué 10?', 'Son las diez columnas del bloque d, que no cuentan aquí.')],
        truco: 'Mira la última cifra del grupo: 15 da 5, 17 da 7.' },
      'qu21-4': { piden: 'Si es metal, no metal o metaloide, y cómo se comporta.', f: 'metal-no-metal', metodo: 'Ubícalo respecto a la escalera: izquierda, metal; derecha, no metal; sobre ella, metaloide.',
        pasos: [p('Ubica el elemento y une el tipo con sus propiedades.', '¿Qué ion forma cada uno?', 'Los metales pierden electrones y dan positivos. Los no metales ganan y dan negativos.')],
        truco: 'Descarta primero las opciones que se contradicen, como «metal que gana electrones».' },
      'qu21-5': { piden: 'La zona de la tabla y el último subnivel que se llena.', f: 'bloques-tabla', metodo: 'Bloque según la columna. En s y p, el nivel es la fila. En d, la fila menos 1.',
        pasos: [p('Lee la fila y la columna.', '¿Cuál da el bloque?', 'La columna.'), p('Ubica el bloque.', '¿Cómo se reparten?', 'Grupos 1 y 2, s. Del 3 al 12, d. Del 13 al 18, p.'), p('Escribe el nivel delante de la letra.', '¿Por qué el d va un nivel atrás?', 'El 3d se llena después del 4s, cuando ya se está en la fila 4.')],
        truco: 'Bloque d en la fila 4 es 3d. En la fila 5 es 4d.' },
      'qu21-6': { piden: 'Qué comparten dos elementos.', f: 'familias-tabla', metodo: 'Misma columna: igual valencia y química parecida. Misma fila: igual número de niveles.',
        pasos: [p('Ubica el primero.', '¿Qué anoto?', 'Su fila y su columna.'), p('Ubica el segundo y busca qué coincide.', '¿Qué pasa si coincide la fila?', 'Tienen los mismos niveles ocupados, pero no se parecen al reaccionar.')],
        truco: 'Columna, comportamiento. Fila, niveles.' },
      'qu21-7': { piden: 'El período y el grupo a partir de la configuración.', f: 'periodo-grupo-configuracion', metodo: 'Período: el nivel más alto. Grupo: depende de la letra donde termina.',
        pasos: [p('Busca el nivel más alto.', '¿Es el del último subnivel escrito?', 'No siempre. En los de transición, el 4s manda sobre el 3d.'), p('Mira la letra final.', '¿Para qué?', 'Dice qué cuenta usar para el grupo.'), p('Calcula el grupo.', '¿Cuál es la cuenta?', 'Con s, los s. Con p, 12 más los p. Con d, los s más los d.')],
        truco: 'Con el período ya puedes tachar la mitad de las opciones.' },
      'qu21-8': { piden: 'Los electrones de valencia, desde la configuración.', f: 'electrones-valencia', metodo: 'Suma los electrones s y p del nivel más alto.',
        pasos: [p('Encierra el nivel más alto.', '¿Qué hago con los d?', 'No cuentan si están llenos y son de un nivel de adentro.'), p('Suma sus electrones.', '¿Y los s?', 'Sí cuentan. Es un olvido común.')],
        truco: 'El resultado va de 1 a 8. Si sale más, contaste un d.' },
      'qu21-9': { piden: 'La carga del ion que forma.', f: 'cargas-por-grupo', metodo: 'Saca los de valencia. Con pocos, los pierde; con muchos, gana los que faltan para 8.',
        pasos: [p('Pasa del grupo a los electrones de valencia.', '¿Cuántos son pocos?', 'Uno, dos o tres.'), p('Decide si pierde o gana y escribe la carga.', '¿Por qué no al revés?', 'Va por el camino más corto a un gas noble. Es el que menos energía cuesta.')],
        truco: 'En los grupos 15 a 17, resta 18 al grupo: 16 − 18 = −2.' },
      'qu21-10': { piden: 'Las dos casillas de la misma columna.', f: 'familias-tabla', metodo: 'Una familia es una columna. Busca dos casillas con el mismo grupo.',
        pasos: [p('Escribe el grupo de cada casilla y busca el repetido.', '¿Sirve que sean vecinas?', 'No si son vecinas de lado. Tienen que estar en la misma vertical.')],
        truco: 'Pasa una regla vertical por la tabla.' },
      'qu21-11': { piden: 'El número atómico, contando casillas.', f: 'bloques-tabla', metodo: 'Suma al gas noble anterior las casillas hasta la columna. En las filas 2 y 3, resta 10 a los grupos 13 a 18.',
        pasos: [p('Suma las casillas al número del gas noble.', '¿Por qué funciona?', 'Cada casilla tiene un protón más que la anterior.')],
        truco: 'He 2, Ne 10, Ar 18, Kr 36. Con esos cuatro se llega a casi todo.' },
      'qu21-12': { piden: 'Los dos números atómicos de la misma columna.', f: 'periodo-grupo-configuracion', metodo: 'Resta a cada número el gas noble anterior y mira cómo termina.',
        pasos: [p('Escribe el final de cada configuración y su grupo.', '¿Qué busco?', 'Dos que terminen igual, con la misma letra y los mismos electrones.')],
        truco: 'Atajo: en una familia, los números se separan 8, 18 o 32 casillas.' },
      'qu21-13': { piden: 'La descripción completa de un elemento.', f: 'periodo-grupo-configuracion', metodo: 'Saca cuatro datos en orden: período, bloque, grupo y tipo.',
        pasos: [p('Período: el nivel más alto.', '¿Cuál es la trampa?', 'Usar el nivel del d, que va uno atrás.'), p('Bloque: la letra donde termina.', '¿Qué decide el bloque?', 'Si es representativo (s, p) o de transición (d).'), p('Grupo: según el bloque.', '¿Cómo se cuenta en d?', 'Se suman los s y los d.'), p('Tipo de elemento.', '¿Todos los del bloque d son metales?', 'Sí, todos.')],
        truco: 'Tacha una opción en cuanto falle un dato. Casi nunca hace falta llegar al cuarto.' },
      'qu21-14': { piden: 'La única afirmación cierta sobre la tabla.', f: 'periodo-grupo-configuracion', metodo: 'Prueba cada afirmación con un elemento conocido, como el sodio o el cloro.',
        pasos: [p('Busca un ejemplo que la contradiga.', '¿Alcanza con uno?', 'Sí. Un solo ejemplo en contra la vuelve falsa.')],
        truco: 'Desconfía de «todos» y «siempre». El H y el He suelen romper la regla.' },
      'qu21-15': { piden: 'Qué tipo de elemento hay en una casilla.', f: 'metal-no-metal', metodo: 'Mira de qué lado de la escalera está la casilla.',
        pasos: [p('Lee la fila y la columna.', '¿Dónde está la escalera?', 'Baja del boro hacia el astato, a la derecha de la tabla.'), p('Decide la zona y une con sus propiedades.', '¿Hay más metales o no metales?', 'Metales, por mucho: casi cuatro de cada cinco elementos.')],
        truco: 'Centro o izquierda, metal seguro. Solo dudas cerca de la escalera.' },
      'qu21-16': { piden: 'El número atómico del vecino de arriba o de abajo.', f: 'bloques-tabla', metodo: 'De una fila a la siguiente hay 8, 18 o 32 casillas. Súmalas al bajar y réstalas al subir.',
        pasos: [p('Averigua cuántas casillas hay entre los dos.', '¿Cómo lo sé?', 'Cuenta avanzando por la fila, casilla por casilla, hasta la misma columna.'), p('Suma o resta esa cantidad.', '¿Qué hago si suben?', 'Resta: hacia arriba los números bajan.')],
        truco: 'Compruébalo con los gases nobles: 2, 10, 18, 36, 54. Los saltos son 8, 8, 18, 18.' },

      'qu22-1': { piden: 'El átomo más pequeño (o el más grande).', f: 'radio-atomico', metodo: 'El radio crece hacia abajo y hacia la izquierda.', pasos: [FLECHA], truco: 'Compara primero filas. La columna solo decide entre los de la misma fila.' },
      'qu22-2': { piden: 'La casilla que gana en una propiedad.', f: 'electronegatividad', metodo: 'Las flechas marcan hacia dónde crece. Gana la casilla que está más lejos en ese sentido.',
        pasos: [p('Lee la fila y la columna de cada casilla y sigue las flechas.', '¿Y si una va más arriba y otra más a la derecha?', 'Compara con un tercer elemento conocido, o mira cuál está más cerca de la esquina.')],
        truco: 'Pon el dedo en la esquina adonde apuntan las flechas. Gana la más cercana.' },
      'qu22-3': { piden: 'La diferencia entre dos electronegatividades.', f: 'electronegatividad', metodo: 'Resta la menor de la mayor.',
        pasos: [p('Resta y deja el resultado positivo.', '¿Para qué sirve esta resta?', 'Dice qué tan desigual se reparten los electrones: decide el tipo de enlace.')],
        truco: 'Nunca se suma, y el resultado nunca es negativo.' },
      'qu22-4': { piden: 'Qué le pasa a una propiedad al moverse por la tabla, y por qué.', f: 'carga-nuclear-efectiva', metodo: 'Primero mira si te mueves por una fila o una columna. Cada una tiene su causa.',
        pasos: [p('Mira hacia dónde te mueves.', '¿Por qué importa el orden en que los nombran?', 'De A a B no es lo mismo que de B a A. La propiedad sube o baja según el sentido.'), p('Nombra la causa.', '¿Cuáles son las dos causas?', 'En una columna, las capas. En una fila, la atracción del núcleo.'), p('Di si la propiedad sube o baja.', '¿Cómo lo deduzco?', 'Más lejos del núcleo: más grande, más metálico y más fácil de ionizar.')],
        truco: 'Tacha las opciones con la causa equivocada: en una fila el número de capas no cambia.' },
      'qu22-5': { piden: 'El átomo al que cuesta más (o menos) quitarle un electrón.', f: 'energia-ionizacion', metodo: 'Cuesta más cuanto más arriba y más a la derecha.', pasos: [FLECHA], truco: 'Es el orden contrario al del tamaño: el más grande es el más fácil.' },
      'qu22-6': { piden: 'El elemento que gana en electronegatividad o en carácter metálico.', f: 'caracter-metalico', metodo: 'Electronegativo: cerca del flúor. Metálico: cerca del cesio.', pasos: [FLECHA], truco: 'El más electronegativo y el menos metálico son el mismo.' },
      'qu22-7': { piden: 'La afirmación cierta sobre el tamaño de un ion.', f: 'radio-ionico', metodo: 'El positivo es más pequeño que su átomo. El negativo, más grande.',
        pasos: [p('Mira si el átomo perdió o ganó electrones.', '¿Qué dice el signo?', 'Positivo, perdió. Negativo, ganó.'), p('Decide si creció o se encogió.', '¿Por qué crece al ganar?', 'Hay más electrones repeliéndose y los mismos protones para sujetarlos.')],
        truco: 'Signo +, más chico. Signo −, más grande. Al revés de lo que parece.' },
      'qu22-8': { piden: 'El orden de varios elementos según una propiedad.', f: 'radio-atomico', metodo: 'Ubica todos y ordena según hacia dónde crece la propiedad.',
        pasos: [p('Escribe la fila y la columna de cada uno.', '¿Por dónde empiezo a ordenar?', 'Por los extremos. El más cercano al flúor y el más cercano al cesio van en las puntas.'), p('Acomoda los del medio.', '¿Cómo reviso?', 'Lee otra vez si pedían de menor a mayor o al revés.')],
        truco: 'Halla solo el primero y el último. Casi siempre queda una opción.' },
      'qu22-9': { piden: 'El orden de tamaño de varios iones.', f: 'radio-ionico', metodo: 'Si todos tienen los mismos electrones, el de más protones es el más pequeño.',
        pasos: [p('Cuenta protones y electrones de cada uno.', '¿Por qué los electrones?', 'Si son iguales, el tamaño depende solo de cuánto jala el núcleo.'), p('Ordena por número de protones.', '¿Por qué el de más protones es el menor?', 'Jala con más fuerza a los mismos electrones.')],
        truco: 'Ordénalos por carga: el más negativo es el más grande.' },
      'qu22-10': { piden: 'Qué muestra la gráfica y cuál es la causa.', f: 'carga-nuclear-efectiva', metodo: 'Mira si sube o baja. Después busca la causa según sea fila, columna o iones.',
        pasos: [p('Lee el primer punto.', '¿Qué más miro?', 'El título y los ejes: dicen qué propiedad es y qué elementos son.'), p('Lee el último punto.', '¿Por qué solo los dos extremos?', 'Dan la tendencia general. Entre medio puede haber pequeñas excepciones.'), p('Escribe si sube o baja, con su causa.', '¿Qué causa corresponde?', 'Columna, más capas. Fila, más atracción. Iones con iguales electrones, los protones.')],
        truco: 'Tacha primero las opciones con el sentido equivocado. Después decide por la causa.' },
      'qu22-11': { piden: 'La única afirmación cierta.', f: 'carga-nuclear-efectiva', metodo: 'Compara cada una con las dos esquinas: flúor atrae, cesio suelta.',
        pasos: [p('Prueba cada frase con dos elementos conocidos.', '¿Cuáles uso?', 'Sodio y cloro para una fila. Litio y potasio para una columna.')],
        truco: 'Revisa el sentido y también la causa. Muchas opciones fallan en la segunda mitad.' },
      'qu22-12': { piden: 'La casilla que gana en una propiedad, sin flechas de ayuda.', f: 'electronegatividad', metodo: 'Recuerda hacia dónde crece y busca la casilla más cercana a esa esquina.',
        pasos: [p('Lee la fila y la columna de cada casilla y compara.', '¿Hacia dónde crece?', 'Atraer electrones, hacia el flúor. Tamaño y carácter metálico, hacia el cesio.')],
        truco: 'Dibuja tú la flecha antes de mirar las casillas.' },
      'qu22-13': { piden: 'La energía para ionizar cierta cantidad de moles.', f: 'energia-ionizacion', metodo: 'El dato es por cada mol. Multiplícalo por los moles.',
        pasos: [p('Multiplica los moles por la energía de cada uno.', '¿Por qué se borran los moles?', 'Están arriba en un dato y abajo en el otro. Quedan kilojulios.')],
        truco: 'Con más de 1 mol, la respuesta es mayor que el dato. Con menos, es menor.' },
      'qu22-14': { piden: 'El orden de tres elementos dados por su configuración.', f: 'periodo-grupo-configuracion', metodo: 'Saca la fila y la columna de cada uno. Después ordena.',
        pasos: [p('Pasa cada configuración a su casilla.', '¿Cómo lo hago rápido?', 'Nivel más alto, fila. Letra final y sus electrones, columna.'), p('Ordena según la propiedad.', '¿Hace falta saber qué elementos son?', 'No. Con la fila y la columna alcanza.')],
        truco: 'Dibuja una tabla en miniatura con tres puntos.' },
      'qu22-15': { piden: 'El orden de tres elementos dados por su número atómico.', f: 'periodo-grupo-configuracion', metodo: 'Resta el gas noble anterior para hallar la columna. Después ordena.',
        pasos: [p('Pasa cada número a su casilla.', '¿Cómo, sin tabla?', 'Con 2, 10, 18 y 36. El 16 está 6 casillas después del 10: fila 3, grupo 16.'), p('Ordena según la propiedad.', '¿Un número mayor significa más electronegativo?', 'No. Depende de la casilla.')],
        truco: 'Mira cuántas casillas faltan para el gas noble siguiente: una, halógeno; dos, grupo 16.' },
      'qu22-16': { piden: 'La energía para una muestra dada en gramos.', f: 'energia-ionizacion', metodo: 'Dos pasos: gramos a moles, y moles a energía.',
        pasos: [p('Divide la masa para la masa molar.', '¿Por qué no uso los gramos directo?', 'La energía está dada por mol, no por gramo.'), p('Multiplica los moles por la energía.', '¿Se gasta o se libera?', 'Quitar un electrón gasta energía. En la afinidad, ganarlo la libera.')],
        truco: 'Casi siempre los moles salen 0,5, 1, 2 o 4. Si no, revisa la división.' },
      'qu22-17': { piden: 'El átomo que libera más (o menos) energía al ganar un electrón.', f: 'afinidad-electronica', metodo: 'En una fila crece, en general, hacia la derecha. El máximo es el halógeno.',
        pasos: [p('Ubica cada uno y compara sus valores.', '¿Por qué ganan los halógenos?', 'Les falta un solo electrón para completar la capa.')],
        truco: 'Si hay un halógeno entre las opciones, casi seguro es el mayor.' }
    }
  });
})(window);
