/* Rumbo · Química, Nivel 2 (qu50): lecciones, fichas y explicaciones paso a paso de los problemas combinados. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-n2.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  // Los problemas combinados cambian de número de renglones según el caso: cada renglón toma el paso que le corresponde por su texto.
  const segun = (base, reglas) => q => Object.assign({}, base, {
    pasos: (q.s.pasos || []).map(fila => { const x = reglas.find(r => r[0].test([].concat(fila).join(' '))); return x ? x[1] : {}; })
  });
  const PARES = 'Cuenta como región cada átomo unido y cada par libre del centro. Un doble cuenta como uno.';

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'mapa-estequiometria': {
        t: 'Mapa: el mol en el centro', tema: 'qu50', exam: 'EPN',
        que: 'Es el plano de todos los cálculos con cantidades. Todo camino pasa por el mol.',
        cuando: 'No sabes por dónde empezar un cálculo.',
        como: ['Marca dónde estás: gramos, litros o partículas.', 'Entra al mol.', '¿Cambias de sustancia? Usa los coeficientes.', 'Sal hacia lo que piden.'],
        tabla: { cab: ['De', 'A moles', 'Desde moles'], filas: [['gramos', 'divide para la masa molar', 'multiplica por la masa molar'], ['partículas', T`divide para $6{,}02 \times 10^{23}$`, T`multiplica por $6{,}02 \times 10^{23}$`], ['litros de gas (0 °C y 1 atm)', 'divide para 22,4', 'multiplica por 22,4'], ['otra sustancia', '—', 'busco arriba, tengo abajo']] },
        porque: 'La ecuación habla en partículas. El mol las cuenta. Los gramos no.',
        ejemplo: T`De gramos de $\ce{CaCO3}$ a litros de $\ce{CO2}$: gramos → moles → moles de $\ce{CO2}$ → litros.`,
        error: 'Saltar de gramos de una sustancia a gramos de otra.',
        truco: 'Dibuja el mapa en la hoja de borrador al empezar el examen. Son diez segundos.',
        rel: ['moles-gramos', 'mol-avogadro', 'relacion-molar', 'volumen-molar']
      },
      'elegir-camino-quimica': {
        t: '¿Qué método uso?', tema: 'qu50', exam: 'EPN',
        que: 'Las palabras del enunciado avisan qué método toca.',
        cuando: 'En los primeros quince segundos de cada pregunta.',
        como: ['Lee la última frase: qué piden.', 'Subraya la palabra que avisa.', 'Busca el método en la tabla.'],
        tabla: { cab: ['Si lees…', 'Usa'], filas: [['cantidades de dos reactivos', 'reactivo limitante'], ['«se obtuvieron», «se recogen»', 'rendimiento'], ['«impuro», «mineral», «al 80 %»', 'pureza'], ['porcentajes de cada elemento', 'fórmula empírica'], ['además, la masa molar', 'fórmula molecular'], ['«hierve», «se evapora», «se disuelve»', 'fuerzas entre moléculas'], ['«forma», «ángulo», «polar»', 'Lewis y regiones'], ['una configuración electrónica', 'grupo y período']] },
        porque: 'Los números se parecen en todos los problemas. Las palabras no.',
        ejemplo: '«Se mezclan 28 g de N₂ con 3 g de H₂». Son dos reactivos: limitante.',
        error: 'Aplicar el último método que estudiaste, sin mirar la señal.',
        truco: 'Si aparecen dos señales, son dos problemas en cadena. Resuélvelos en orden.',
        rel: ['mapa-estequiometria', 'ritmo-dos-minutos', 'reactivo-limitante', 'fuerzas-intermoleculares']
      },
      'ritmo-dos-minutos': {
        t: 'Cómo repartir el tiempo', tema: 'qu50', exam: 'EPN',
        que: 'Son 20 preguntas en 40 minutos. Tienes unos 2 minutos para cada una.',
        cuando: 'En los simulacros y en el examen.',
        como: ['Primera vuelta: las que salen sin calcular.', 'Segunda vuelta: las de cálculo que sabes hacer.', 'Tercera vuelta: el resto. Descarta por unidades y por tamaño.', 'No dejes ninguna en blanco: una respuesta mala vale lo mismo que ninguna.'],
        porque: 'Todas valen igual. Gastar seis minutos en una te cuesta otras dos.',
        ejemplo: 'Nombres, tabla periódica y geometría suelen salir en 40 segundos. Ese tiempo ganado paga un problema de limitante.',
        error: 'Resolver en el orden en que vienen y quedarse atascado en la 4.',
        truco: '¿Pasaron 2 minutos y no hay plan? Marca una opción, anota el número y sigue.',
        rel: ['elegir-camino-quimica', 'mapa-estequiometria']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu50: [
        {
          t: 'Leer el problema al revés',
          para: 'Los problemas largos no son difíciles. Son varios fáciles, uno detrás de otro. Hay que ver la cadena.',
          palabras: [['Plan', 'los pasos escritos, sin números.'], ['Dato que sobra', 'información que no hace falta para responder.']],
          concreto: {
            t: 'Quieres hacer un ceviche. ¿Por dónde empiezas?',
            pasos: [
              p('Por el plato terminado: qué lleva.', '¿Y después?', 'Miras qué tienes en casa y qué falta.'),
              p('Recién entonces cocinas.', '¿Qué pasa si empiezo a cortar sin plan?', 'Puedes terminar con ingredientes que no iban.')
            ],
            cierre: 'En química es igual: qué piden, qué necesito, qué tengo.'
          },
          metodo: {
            t: 'Tres preguntas antes de tocar un número.',
            pasos: [
              p('¿Qué piden? Escríbelo con su unidad.', '¿Por qué la unidad?', 'Te dice cómo termina el camino: gramos, porcentaje o un nombre.'),
              p('¿Qué necesito para llegar ahí?', '¿Hasta dónde sigo preguntando?', 'Hasta llegar a algo que el enunciado ya da.'),
              p('¿Qué tengo? Une los dos extremos.', '¿Y si sobra un dato?', 'Déjalo. No todos los datos se usan.')
            ],
            conecta: 'Cada flecha del plan es una lección que ya hiciste.'
          },
          ejemplo2: {
            cambia: 'ahora es un problema de verdad',
            t: T`¿Cuánto cloruro ferroso se forma con $56$ g de Fe y $36{,}5$ g de $\ce{HCl}$?`,
            pasos: [
              p(T`Nombre a fórmula: ferroso es $\ce{Fe^2+}$, entonces $\ce{FeCl2}$.`, '¿Por qué empiezo por el nombre?', 'Sin la fórmula no hay ecuación ni masa molar.'),
              p(T`Ecuación: $\ce{Fe + 2HCl -> FeCl2 + H2}$.`, '¿Qué señal veo?', 'Dan dos reactivos. Hay limitante.'),
              p(T`Moles: $1$ y $1$. Entre el coeficiente: $1$ y $\dfrac{1}{2} = 0{,}5$. Limita el $\ce{HCl}$.`, '¿Con los mismos moles?', T`Sí. El $\ce{HCl}$ se gasta de dos en dos.`),
              p(T`$0{,}5$ mol de $\ce{FeCl2}$ por $127$ g/mol: $63{,}5$ g.`, '¿Cómo compruebo?', T`Sobran $28$ g de Fe y sale $1$ g de $\ce{H2}$. Total $92{,}5$, igual que al inicio.`)
            ],
            cierre: 'Cuatro lecciones cortas en un solo problema. Salen 63,5 g.'
          },
          error: 'Empezar a operar con los primeros números que aparecen.',
          fichas: ['mapa-estequiometria', 'elegir-camino-quimica', 'reactivo-limitante', 'tres-nomenclaturas'],
          truco: 'Escribe el plan con flechas: nombre → fórmula → moles → limitante → gramos. Si puedes escribirlo, ya casi está.',
          ahora: { q: 'Sin calcular: ¿qué plan sigues si dan el porcentaje de cada elemento y la masa molar, y piden la fórmula molecular?', sol: ['Porcentajes → gramos en 100 g → moles → entre el menor: la empírica.', 'Masa molar entre la de la empírica → multiplicar los subíndices.'] }
        },
        {
          t: 'De la fórmula a las propiedades',
          para: 'Con solo la fórmula puedes saber si algo se disuelve en agua o si hierve antes que otra cosa.',
          palabras: [['Cadena estructural', 'Lewis → regiones → forma → polaridad → fuerzas → propiedad.']],
          concreto: {
            t: 'Una fila de dominó. ¿Puedes tumbar la última sin tocar las demás?',
            pasos: [
              p('No. Cada ficha empuja a la siguiente.', '¿Cuál es la primera?', 'La estructura de Lewis. De ahí sale todo.')
            ],
            cierre: 'Si te saltas una ficha, adivinas.'
          },
          metodo: {
            t: 'Cinco fichas, siempre en el mismo orden.',
            pasos: [
              p('¿Tiene un metal? Es iónico y la cadena termina ahí.', '¿Por qué lo miro primero?', 'Un compuesto iónico no forma moléculas. No tiene forma ni fuerzas entre moléculas.'),
              p('Lewis y regiones del centro.', '¿Qué busco?', 'Cuántos átomos unidos y cuántos pares libres.'),
              p('Forma y polaridad.', '¿Cuándo es no polar?', 'Átomos de afuera iguales y ningún par libre en el centro.'),
              p('Fuerza principal: puente, dipolo o London.', '¿Cómo reconozco el puente?', 'Un H unido a F, O o N.'),
              p('Propiedad: a más fuerza, hierve más alto.', '¿Y para disolver?', 'Lo polar con lo polar. Lo no polar con lo no polar.')
            ],
            conecta: 'Son las lecciones de enlace, una detrás de otra.'
          },
          ejemplo2: {
            cambia: 'ahora con dos sustancias',
            t: T`¿Cuál hierve a más temperatura: $\ce{NH3}$ o $\ce{CH4}$?`,
            pasos: [
              p(T`$\ce{CH4}$: cuatro H iguales y ningún par libre. No polar, solo London.`, '¿Los H no hacen puente?', 'No. Están unidos a carbono.'),
              p(T`$\ce{NH3}$: tres H y un par libre. Polar, y con H unido a N: puente de hidrógeno.`, '¿Pesa casi lo mismo?', T`Sí: $17$ contra $16$ g/mol. Decide la fuerza.`)
            ],
            cierre: T`Hierve más alto el $\ce{NH3}$: a $-33\,^{\circ}\mathrm{C}$ contra $-161$.`
          },
          error: 'Explicar la ebullición por la fuerza de los enlaces de adentro. Al hervir, la molécula sigue entera.',
          fichas: ['contar-regiones', 'molecula-polar', 'fuerzas-intermoleculares', 'comparar-ebullicion', 'semejante-disuelve'],
          truco: 'Si las masas son muy distintas, London puede ganar. Mira las masas antes de decidir.',
          ahora: { q: T`¿El $\ce{CCl4}$ se disuelve en agua?`, sol: ['Cuatro Cl iguales y ningún par libre: no polar.', 'El agua es polar. No se mezclan.'] }
        },
        {
          t: 'Veinte preguntas en cuarenta minutos',
          para: 'Saber química y rendir bien el examen son dos habilidades. La segunda también se entrena.',
          palabras: [['Descartar', 'tachar opciones que no pueden ser.'], ['Vuelta', 'una pasada por todo el examen.']],
          concreto: {
            t: 'En un árbol hay mangos bajos y mangos altos. Tienes poco tiempo. ¿Cuáles coges primero?',
            pasos: [
              p('Los bajos. Todos valen lo mismo.', '¿Y los altos?', 'Al final, con el tiempo que quede.')
            ],
            cierre: 'En el examen, los mangos bajos son las preguntas sin cálculo.'
          },
          metodo: {
            t: 'Tres vueltas. ¿Esta sale ya, sale con cuenta o no sale?',
            pasos: [
              p('Vuelta 1: nombres, tabla periódica, formas y conceptos.', '¿Cuánto tardo?', 'Menos de un minuto en cada una.'),
              p('Vuelta 2: los cálculos que reconoces.', '¿Cómo voy más rápido?', 'Deja las fracciones y simplifica antes de multiplicar.'),
              p('Vuelta 3: las difíciles, descartando.', '¿Con qué descarto?', 'Con la unidad, con el tamaño y con la conservación de la masa.')
            ],
            conecta: 'Practícalo en cada simulacro. El día del examen ya será costumbre.'
          },
          ejemplo2: {
            cambia: 'ahora descartas en una pregunta real',
            t: T`¿Cuánto $\ce{CaO}$ sale de $50$ g de $\ce{CaCO3}$? Opciones: $22$, $28$, $50$ y $112$ g.`,
            pasos: [
              p(T`Se va un gas: tiene que salir menos de $50$. Tacha $50$ y $112$.`, '¿Ya sin calcular?', 'Sí. La masa no puede crecer si solo hay un reactivo.'),
              p(T`$0{,}5$ mol por $56$: $28$ g.`, '¿Qué era el 22?', T`La masa del $\ce{CO2}$. Es la trampa: responde otra cosa.`)
            ],
            cierre: 'Son 28 g. La mitad del trabajo la hizo el descarte.'
          },
          error: 'Quedarse seis minutos en una pregunta porque «ya casi sale».',
          fichas: ['ritmo-dos-minutos', 'elegir-camino-quimica', 'mapa-estequiometria'],
          truco: 'Haz un problema combinado por semana, sin ayuda y con el plan escrito antes. Es la mejor práctica.',
          ahora: { q: 'Quedan 5 minutos y 4 preguntas sin responder. ¿Qué haces?', sol: ['Marca algo en las cuatro: las respuestas malas no restan.', 'Después usa el tiempo en la que mejor conozcas.'] }
        }
      ]
    },

    // ---------- Explicaciones paso a paso ----------
    expl: {
      'qu50-1': segun({ piden: 'La fórmula más simple y su nombre.', f: 'formula-empirica', metodo: 'Gramos → moles → proporción → fórmula → nombre.', truco: 'Los dos elementos ya descartan opciones. Halla la fórmula y mira solo las que la tienen.' }, [
        [/^n\(/, p('Pasa los gramos de este elemento a moles.', '¿Por qué no comparo gramos?', 'Cada átomo pesa distinto. Los subíndices cuentan átomos.')],
        [/Fórmula/, p('Escribe la fórmula.', '¿Quién va primero?', 'El que tiene número de oxidación positivo. En la pregunta ya vienen en orden.')],
        [/Nombre/, p('Ponle nombre.', '¿Cómo elijo el sistema?', 'Lo dice la pregunta. Revisa si pide prefijos, número romano o terminación.')],
        [/Rightarrow x/, p('Halla el número de oxidación.', '¿Para qué, si ya tengo la fórmula?', 'El número romano y las terminaciones oso e ico salen de aquí.')],
        [/ : /, p('Divide para el menor y busca enteros.', '¿Y si sale 1,5?', 'Multiplica los dos por 2. No se redondea.')]
      ]),
      'qu50-2': segun({ piden: 'La fórmula real, y su nombre si lo piden.', f: 'formula-molecular', metodo: 'Primero la proporción. Después, la masa molar dice el tamaño.', truco: 'Calcula la masa molar de las opciones. Solo una da la del enunciado.' }, [
        [/^n\(/, p('Pasa los gramos de este elemento a moles.', '¿Qué masa uso para el oxígeno?', T`$16$. Dentro del compuesto se cuentan átomos.`)],
        [/fórmula empírica|Proporción:/, p('Busca la proporción más simple.', '¿Ya es la respuesta?', 'Todavía no. Falta comparar con la masa molar.')],
        [/^M_/, p('Calcula la masa de la fórmula empírica.', '¿Para qué?', 'Es lo que pesa un bloque de la molécula.')],
        [/^n =/, p('Mira cuántas veces cabe.', '¿Qué hago con ese número?', 'Multiplica todos los subíndices.')],
        [/fórmula molecular/, p('Usa la masa molar para fijar la fórmula.', '¿Por qué no la más simple?', 'La más simple pesa la mitad. No coincide con el dato.')],
        [/peróxido/, p('Reconoce el peróxido.', '¿Cómo lo distingo de un óxido?', T`Los dos O van unidos, como $\ce{O2^2-}$. Cada uno vale $-1$.`)]
      ]),
      'qu50-3': { piden: 'El porcentaje de un elemento, a partir del nombre.', f: 'composicion-porcentual', metodo: 'Nombre → fórmula → masa molar → parte entre total.',
        pasos: [p('Pasa del nombre a la fórmula.', '¿Y si me equivoco aquí?', 'Todo lo demás sale mal. Comprueba que las cargas sumen cero.'), p('Calcula la masa molar.', '¿Qué representa?', 'El total: el 100 % de la masa.'), p('Divide la parte para el total.', '¿Cuenta el subíndice?', 'Sí. Suma todos los átomos de ese elemento.')],
        truco: 'Los porcentajes de los dos elementos suman 100. Estima cuál pesa más.' },
      'qu50-4': { piden: 'Cuántos gramos de un elemento hay en la muestra.', f: 'composicion-porcentual', metodo: 'Nombre → fórmula → moles → gramos del elemento.',
        pasos: [p('Escribe la fórmula y calcula su masa molar.', '¿De dónde sale la fórmula?', 'Del nombre, con las cargas de cada ion.'), p('Encadena las conversiones.', '¿Dónde entra el subíndice?', 'En el paso de moles de compuesto a moles del elemento.')],
        truco: 'La respuesta siempre es menor que la muestra. Descarta las demás.' },
      'qu50-5': segun({ piden: 'La forma, y un dato más de la molécula.', f: 'geometria-rpecv', metodo: 'Lewis → regiones → forma → polaridad.', truco: 'Cuenta primero los electrones: descarta opciones en segundos.' }, [
        [/Electrones de valencia/, p('Cuenta los electrones de valencia.', '¿Qué hago si es un ion?', 'Carga positiva: resta. Carga negativa: suma.')],
        [/Átomo central/, p('Cuenta regiones en el átomo central.', '¿Un enlace doble cuenta dos veces?', PARES)],
        [/geometría electrónica/, p('Lee la forma en la tabla.', '¿Por qué hay dos geometrías?', 'La electrónica cuenta los pares libres. La molecular solo mira los átomos.')],
        [/./, p('Decide si es polar.', '¿Cuándo se cancelan los tirones?', 'Cuando los átomos de afuera son iguales y están repartidos parejo.')]
      ]),
      'qu50-6': segun({ piden: 'Las fuerzas entre las moléculas.', f: 'fuerzas-intermoleculares', metodo: 'Lewis → forma → polaridad → fuerza.', truco: 'London está siempre. Si una opción no la incluye en la lista completa, táchala.' }, [
        [/Electrones de valencia/, p('Cuenta los electrones de valencia.', '¿Para qué, si piden fuerzas?', 'Para saber si el centro tiene pares libres. De eso depende la forma.')],
        [/geometría molecular/, p('Halla la forma.', '¿Qué cuento?', PARES)],
        [/Fuerzas presentes/, p('Escribe las fuerzas.', '¿Los enlaces covalentes cuentan?', 'No. Están dentro de la molécula. Aquí se pregunta por lo que hay entre una y otra.')],
        [/Molécula (no )?polar/, p('Decide si es polar y busca H unido a F, O o N.', '¿Qué cambia si es polar?', 'Se suma dipolo-dipolo. Con H unido a F, O o N, también el puente.')],
        [/./, p('Mira si los tirones se cancelan.', '¿Qué los cancela?', 'Una forma pareja con átomos de afuera iguales.')]
      ]),
      'qu50-7': { piden: 'Cuál hierve a más temperatura y por qué.', f: 'comparar-ebullicion', metodo: 'Compara la fuerza principal de cada una.',
        pasos: [p('Analiza la primera molécula.', '¿Qué busco?', 'Si es polar y si tiene H unido a F, O o N.'), p('Analiza la segunda.', '¿Qué hago si tienen la misma fuerza?', 'Gana la de más electrones, que suele ser la de más masa.'), p('Compara y decide.', '¿Se rompen los enlaces al hervir?', 'No. Se separan moléculas enteras.')],
        truco: 'La explicación importa tanto como la sustancia. Descarta las que hablan de romper enlaces.' },
      'qu50-8': { piden: 'El orden de menor a mayor ebullición.', f: 'comparar-ebullicion', metodo: 'Clasifica cada una por su fuerza y ordena.',
        pasos: [p('Clasifica la primera sustancia.', '¿Qué fuerza apunto?', 'La más intensa que tenga.'), p('Clasifica la segunda.', '¿La masa ya decide?', 'Solo si la fuerza es del mismo tipo.'), p('Clasifica la tercera y ordena.', '¿En qué orden van las fuerzas?', 'London, dipolo-dipolo, puente de hidrógeno: de menor a mayor, con masas parecidas.')],
        truco: 'Ubica primero los extremos. Con el mayor y el menor suele quedar una sola opción.' },
      'qu50-9': { piden: 'El mejor disolvente y la razón.', f: 'semejante-disuelve', metodo: 'Semejante disuelve a semejante.',
        pasos: [p('Clasifica lo que se disuelve.', '¿Qué opciones hay?', 'Iónico, polar o no polar.'), p('Elige el disolvente parecido.', T`¿Qué tipo es cada disolvente?`, T`El agua es polar. El $\ce{CCl4}$ y el hexano son no polares.`)],
        truco: 'Primero descarta por el disolvente. Si quedan dos opciones, decide la razón.' },
      'qu50-10': { piden: 'El máximo de producto.', f: 'reactivo-limitante', metodo: 'Dos cantidades de reactivos: hay limitante.',
        pasos: [p('Lee los coeficientes.', '¿Cuáles importan?', 'Los de los dos reactivos y el del producto pedido.'), p('Calcula las masas molares.', '¿Con coeficiente?', 'No. La masa molar es de una sola fórmula.'), p('Pasa el primer reactivo a moles.', '¿Ya puedo decidir?', 'No. Falta el otro.'), p('Pasa el segundo reactivo a moles.', '¿Cómo decido?', 'Divide cada uno para su coeficiente. El menor limita.'), p('Comprueba en la tabla quién llega a cero.', '¿Qué más dice la tabla?', 'Cuánto sobra del otro.'), p('Convierte el limitante en producto.', '¿Y el que sobra?', 'No interviene en esta cuenta.')],
        truco: 'Calcula el producto con cada reactivo y quédate con el menor.' },
      'qu50-11': { piden: 'Los gramos de reactivo que quedan sin usar.', f: 'tabla-icf', metodo: 'Lo que sobra es lo inicial menos lo que se gastó.',
        pasos: [p('Lee los coeficientes.', '¿Para qué?', 'Para saber cuánto gasta uno por cada mol del otro.'), p('Calcula las masas molares.', '¿También la del producto?', 'No hace falta. La pregunta es del reactivo.'), p('Pasa el primer reactivo a moles.', '¿Y ahora?', 'Compáralo con el otro.'), p('Pasa el segundo reactivo a moles.', '¿Cuál sobra?', 'El de mayor cociente entre moles y coeficiente.'), p('Busca el sobrante en la fila final.', '¿En qué unidad está?', 'En moles. Falta un paso.'), p('Pásalo a gramos.', '¿Qué error evito?', 'Dar los gramos que se gastaron, en vez de los que quedan.')],
        truco: 'La respuesta es menor que la masa inicial de ese reactivo.' },
      'qu50-12': { piden: 'La masa que sale de verdad.', f: 'rendimiento-porcentual', metodo: 'Limitante → masa teórica → por el rendimiento.',
        pasos: [p('Lee los coeficientes.', '¿Qué señales veo?', 'Dos reactivos y la palabra rendimiento. Son dos problemas en cadena.'), p('Calcula las masas molares.', '¿De cuáles?', 'De los dos reactivos y del producto.'), p('Pasa el primer reactivo a moles.', '¿Aplico ya el rendimiento?', 'No. El rendimiento va al final, sobre el producto.'), p('Pasa el segundo reactivo a moles.', '¿Cuál limita?', 'El de menor cociente entre moles y coeficiente.'), p('Comprueba en la tabla.', '¿Cómo lo reconozco?', 'Su final es cero.'), p('Calcula la masa teórica.', '¿Ya es la respuesta?', 'Es lo máximo posible. En el laboratorio sale menos.'), p('Aplica el rendimiento.', '¿Multiplico o divido?', 'Multiplica: lo real es menor que lo teórico.')],
        truco: 'Una opción es la masa teórica. Si tu respuesta coincide con ella, te faltó el último paso.' },
      'qu50-13': { piden: 'El rendimiento en porcentaje.', f: 'rendimiento-porcentual', metodo: 'Limitante → masa teórica → real entre teórica.',
        pasos: [p('Lee los coeficientes.', '¿Dónde está el dato real?', 'En la frase «se recogen». Guárdalo para el final.'), p('Calcula las masas molares.', '¿De cuáles?', 'De los dos reactivos y del producto.'), p('Pasa el primer reactivo a moles.', '¿Para qué, si ya tengo lo recogido?', 'Falta saber cuál era el máximo.'), p('Pasa el segundo reactivo a moles.', '¿Cuál limita?', 'El de menor cociente entre moles y coeficiente.'), p('Comprueba en la tabla.', '¿Cómo lo reconozco?', 'Su final es cero.'), p('Calcula la masa teórica.', '¿Con qué reactivo?', 'Solo con el limitante.'), p('Divide lo real para lo teórico.', '¿Qué va abajo?', 'Lo teórico, porque es el total.')],
        truco: 'Si sale más de 100, usaste el reactivo que no era o invertiste la fracción.' },
      'qu50-14': { piden: 'La masa real, con muestra impura.', f: 'pureza', metodo: 'Pureza a la entrada. Rendimiento a la salida.',
        pasos: [p('Lee la relación entre las dos sustancias.', '¿Las impurezas cuentan?', 'No. No reaccionan.'), p('Calcula las masas molares.', '¿De cuáles?', 'Del reactivo puro y del producto.'), p('Quita la impureza y llega a la masa teórica.', '¿Dónde entra la pureza?', 'Al principio, antes de pasar a moles.'), p('Aplica el rendimiento.', '¿Puedo aplicarlo antes?', 'El número sale igual, porque todo se multiplica. En orden es más claro.')],
        truco: 'Los dos porcentajes achican. Multiplica las dos fracciones y ahorra una cuenta.' },
      'qu50-15': { piden: 'La masa real, con las tres trampas juntas.', f: 'elegir-camino-quimica', metodo: 'Pureza → moles → limitante → teórica → rendimiento.',
        pasos: [p('Lee los coeficientes.', '¿Cuántas señales hay?', 'Tres: pureza, dos reactivos y rendimiento. Van en ese orden.'), p('Calcula las masas molares.', '¿De cuáles?', 'De los dos reactivos y del producto.'), p('Quita la impureza y pasa a moles.', '¿A qué reactivo se aplica?', 'Solo al que dice la pregunta. El otro es puro.'), p('Pasa el otro reactivo a moles.', '¿Cuál limita?', 'El de menor cociente entre moles y coeficiente.'), p('Comprueba en la tabla.', '¿Puede cambiar el limitante por la impureza?', 'Sí. Por eso la pureza va primero.'), p('Calcula la masa teórica.', '¿Con cuál?', 'Con el limitante.'), p('Aplica el rendimiento.', '¿Es el último paso?', 'Sí. Siempre va al final.')],
        truco: 'Es la pregunta más larga. Déjala para la segunda vuelta del examen.' },
      'qu50-16': { piden: 'La masa de producto, partiendo de nombres.', f: 'elegir-camino-quimica', metodo: 'Nombres → fórmulas → ecuación → limitante → gramos.',
        pasos: [p('Escribe las fórmulas y balancea.', '¿Cómo compruebo las fórmulas?', 'Las cargas de cada compuesto suman cero.'), p('Calcula las masas molares.', '¿De cuáles?', 'De los dos reactivos y del producto pedido.'), p('Pasa el primer reactivo a moles.', '¿Ya sé cuál limita?', 'Falta el otro.'), p('Pasa el segundo reactivo a moles.', '¿Y ahora?', 'Divide cada uno para su coeficiente. El menor limita.'), p('Comprueba en la tabla.', '¿Cómo lo reconozco?', 'Su final es cero.'), p('Convierte el limitante en producto.', '¿Qué compruebo al final?', 'La suma de masas: la misma antes y después.')],
        truco: 'Si la suma de las dos masas está entre las opciones, es trampa: algo sobra.' },
      'qu50-17': { piden: 'Lo que hay en el recipiente al final.', f: 'reactivo-limitante', metodo: '¿Cuántas veces alcanza cada reactivo? La menor manda.',
        pasos: [p('Escribe la ecuación balanceada.', '¿Cuento átomos o moléculas?', 'Moléculas. Los coeficientes cuentan moléculas.'), p('Divide las partículas del primero para su coeficiente.', '¿Qué significa?', 'Cuántas veces alcanza para hacer la reacción.'), p('Haz lo mismo con el segundo.', '¿Cuál uso?', 'El menor de los dos.'), p('Multiplica la receta por ese número.', '¿Qué queda al final?', 'Los productos y lo que sobró del otro reactivo.')],
        truco: 'Tacha en el dibujo una receta completa cada vez. Lo que no puedas tachar, sobra.' },
      'qu50-18': { piden: 'El lugar del elemento en la tabla.', f: 'periodo-grupo-configuracion', metodo: 'Nivel más alto: período. Electrones de afuera: grupo.',
        pasos: [p('Busca el nivel más alto.', T`¿Y si termina en $3d$?`, T`Mira el $4s$. El período es el número más grande, no el último escrito.`), p('Cuenta los electrones y halla el grupo.', '¿Cuándo sumo 10?', T`Si termina en $p$: grupo = $10$ más los de valencia.`)],
        truco: 'El período ya descarta la mitad de las opciones.' },
      'qu50-19': { piden: 'El elemento, su grupo y los electrones sin pareja.', f: 'configuracion-iones', metodo: T`Electrones del ion más la carga: da $Z$.`,
        pasos: [p(T`Halla $Z$.`, '¿Por qué sumo la carga?', 'El catión perdió esos electrones. Hay que devolverlos.'), p('Busca el elemento y su grupo.', T`¿De dónde salieron los que perdió?`, T`Del $4s$ primero. Por eso el ion no tiene $4s$.`), p('Cuenta los desapareados del ion.', '¿Del ion o del átomo?', T`Del ion. Reparte sus electrones $d$ en cinco casillas, de uno en uno.`)],
        truco: T`$d^5$ tiene $5$ sin pareja, el máximo. Desde $d^6$ empiezan a emparejarse.` },
      'qu50-20': { piden: 'El orden de los tres átomos.', f: 'periodo-grupo-configuracion', metodo: 'Configuración → lugar en la tabla → tendencia.',
        pasos: [p('Ubica el primer átomo.', '¿Qué miro?', 'El nivel más alto da el período. Los electrones de afuera, el grupo.'), p('Ubica el segundo.', '¿Hace falta saber su nombre?', 'No. Con período y grupo es suficiente.'), p('Ubica el tercero y ordena.', '¿Cuál es la tendencia?', 'El radio crece hacia abajo y a la izquierda. La energía de ionización y la electronegatividad, al revés.')],
        truco: 'Revisa si piden de menor a mayor o al revés antes de marcar.' },
      'qu50-21': { piden: 'El elemento y cómo cambia su tamaño.', f: 'radio-ionico', metodo: 'Electrones del ion, con la carga, dan Z. El signo da el tamaño.',
        pasos: [p(T`Halla $Z$.`, '¿Sumo o resto?', 'Ion positivo: suma lo que perdió. Ion negativo: resta lo que ganó.'), p('Busca el elemento y su grupo.', '¿Es un gas noble, por su configuración?', 'No. El ion tiene los mismos electrones que uno, pero otros protones.'), p('Compara el tamaño.', '¿Por qué el negativo es más grande?', 'Tiene más electrones que se repelen, con los mismos protones.')],
        truco: 'Positivo, pequeño. Negativo, grande. Siempre frente a su propio átomo.' },
      'qu50-22': segun({ piden: 'La fórmula, el nombre y el tipo de enlace.', f: 'metodo-del-cruce', metodo: 'Configuración → elemento → carga → fórmula → enlace.', truco: 'Metal con no metal: iónico. Descarta por el enlace antes de mirar el nombre.' }, [
        [/^\\mathrm\{X\}/, p('Ubica el primer elemento.', '¿Qué me da el grupo?', 'La carga que forma, o los electrones que le faltan.')],
        [/^\\mathrm\{Z\}/, p('Ubica el segundo.', '¿Cuál de los dos es el metal?', 'El que tiene pocos electrones de valencia: 1, 2 o 3. El hidrógeno es la excepción.')],
        [/longrightarrow/, p('Junta las cargas hasta que sumen cero.', '¿Cómo lo hago rápido?', 'Cruza los números de las cargas y simplifica.')],
        [/Delta EN/, p('Compara las electronegatividades.', '¿Dónde está el límite?', T`En Rumbo, $2{,}0$ o más es iónico. Menos es covalente.`)],
        [/Nombre/, p('Ponle nombre.', '¿Quién se nombra primero?', 'En español, el no metal, con la terminación -uro u óxido. Después, el metal.')]
      ])
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
