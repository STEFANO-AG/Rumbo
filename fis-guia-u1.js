/* Rumbo · Física, Unidad 1, primera parte (f11–f13): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u1.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const pide = (q, x) => q.s && q.s.incog === x;

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'primera-ley-newton': {
        t: 'Primera ley de Newton', tema: 'f11', exam: 'EPN',
        formula: T`\textstyle\sum \vec F = 0 \;\Longleftrightarrow\; \vec v = \text{constante}`,
        que: 'Si las fuerzas sobre un cuerpo se anulan, su velocidad no cambia. Si estaba quieto, sigue quieto; si se movía, sigue en línea recta a la misma rapidez.',
        cuando: 'El cuerpo está en reposo o va en línea recta con rapidez constante. Se mira desde el suelo, no desde algo que acelera.',
        como: ['Pregunta: ¿cambia la velocidad?', 'Si no cambia, la fuerza neta es cero.', 'Si cambia la rapidez o la dirección, hay una fuerza neta.'],
        porque: 'Las fuerzas no mueven las cosas: cambian su movimiento. Lo que detiene a un objeto es otra fuerza, casi siempre el rozamiento.',
        ejemplo: T`Empujas una caja con $30\un{N}$ y avanza siempre a $2\un{m/s}$. El rozamiento vale $30\un{N}$ hacia atrás.`,
        error: 'Creer que fuerza neta cero obliga a estar quieto.',
        truco: 'Las fuerzas no mueven: cambian el movimiento.',
        rel: ['inercia', 'equilibrio', 'segunda-ley']
      },
      'inercia': {
        t: 'Inercia', tema: 'f11', exam: 'EPN',
        que: 'Es la tendencia de todo cuerpo a mantener su velocidad. La masa la mide: más masa, más cuesta cambiar su movimiento.',
        cuando: 'Algo arranca, frena o da una curva y los objetos de adentro parecen moverse solos.',
        como: ['Mira qué velocidad tenía el cuerpo antes.', 'Pregunta si alguna fuerza lo obliga a cambiarla.', 'Si no hay fuerza, sigue igual aunque lo demás cambie.'],
        porque: 'Un cuerpo no cambia su velocidad por sí solo. Hace falta que otro cuerpo lo empuje o lo jale.',
        ejemplo: 'El bus frena y tú te vas hacia adelante: tu cuerpo seguía a la velocidad del bus.',
        error: 'Tratarla como una fuerza. Nadie empuja a los pasajeros cuando el bus frena.',
        rel: ['primera-ley-newton', 'masa-y-peso']
      },
      'vector-escalar': {
        t: 'Vectores y escalares', tema: 'f12', exam: 'EPN',
        que: 'Un escalar solo tiene tamaño. Un vector tiene tamaño y dirección.',
        cuando: 'Vas a sumar cantidades. Los escalares se suman como números; los vectores, no siempre.',
        tabla: { cab: ['Escalares', 'Vectores'], filas: [['masa', 'peso y toda fuerza'], ['distancia', 'desplazamiento'], ['rapidez', 'velocidad'], ['tiempo', 'aceleración'], ['energía y trabajo', 'momento lineal']] },
        como: ['Pregunta: «¿hacia dónde?».', 'Si la pregunta tiene sentido, es un vector.', 'Si no lo tiene, es un escalar.'],
        porque: 'Empujar una puerta hacia ti o hacia afuera da resultados distintos, aunque la fuerza sea del mismo tamaño.',
        ejemplo: T`$5\un{kg}$ de arroz es un escalar. $5\un{N}$ hacia el norte es un vector.`,
        error: 'Dar solo el tamaño cuando preguntan una velocidad o una fuerza neta.',
        rel: ['suma-vectores']
      },
      'suma-vectores': {
        t: 'Sumar vectores', tema: 'f12', exam: 'EPN',
        formula: [T`\text{misma línea: } R = A \pm B`, T`\text{perpendiculares: } R = \sqrt{A^2 + B^2}`],
        que: 'Es hallar una sola flecha que haga lo mismo que varias juntas. Se llama resultante.',
        cuando: 'Hay dos o más fuerzas, desplazamientos o velocidades. Pitágoras solo sirve si forman 90°.',
        como: ['Dibuja las flechas punta con cola.', 'En la misma línea: suma con signo.', 'Perpendiculares: usa Pitágoras.', 'Con otro ángulo: usa componentes.'],
        porque: 'Cada flecha es un paso. La resultante va del punto de salida al punto de llegada.',
        ejemplo: T`$3\un{N}$ y $4\un{N}$: mismo lado, $7\un{N}$; lados opuestos, $1\un{N}$; en ángulo recto, $5\un{N}$.`,
        error: 'Sumar los tamaños sin mirar la dirección.',
        rel: ['rango-resultante', 'componentes-vector', 'pitagoras', 'triangulo-37-53']
      },
      'rango-resultante': {
        t: 'Entre qué valores está la resultante', tema: 'f12', exam: 'EPN',
        formula: T`|A - B| \le R \le A + B`,
        que: 'Dice el tamaño más pequeño y el más grande que puede tener la suma de dos vectores.',
        cuando: 'No conoces el ángulo, o quieres revisar si un resultado es posible.',
        como: ['El mayor: suma los dos tamaños (apuntan igual).', 'El menor: réstalos (apuntan al contrario).', 'Cualquier valor entre esos dos es posible con algún ángulo.'],
        porque: 'Lo más que se ayudan es apuntando igual. Lo más que se estorban es apuntando al contrario.',
        ejemplo: T`Con $5\un{N}$ y $8\un{N}$, la fuerza neta está entre $3\un{N}$ y $13\un{N}$.`,
        error: 'Creer que la única respuesta es la suma.',
        rel: ['suma-vectores']
      },
      'componentes-vector': {
        t: 'Sumar por componentes', tema: 'f12', exam: 'EPN',
        formula: [T`R_x = A_x + B_x \qquad R_y = A_y + B_y`, T`R = \sqrt{R_x^2 + R_y^2}`],
        que: 'Se parte cada flecha en su parte horizontal y su parte vertical, y se suma por separado.',
        cuando: 'Las flechas no están en la misma línea ni forman 90°.',
        como: ['Halla la parte x y la parte y de cada flecha.', 'Pon signo: derecha y arriba, más; izquierda y abajo, menos.', 'Suma todas las x. Suma todas las y.', 'Junta las dos con Pitágoras.'],
        letras: [T`$A_x = A\cos\theta$ y $A_y = A\sen\theta$, si $\theta$ se mide desde el eje x.`],
        porque: 'Lo horizontal y lo vertical no se estorban. Cada dirección se suma como números.',
        ejemplo: T`$10\un{N}$ a $37^{\circ}$: $A_x = 8\un{N}$ y $A_y = 6\un{N}$.`,
        error: 'Perder el signo menos de lo que apunta a la izquierda o hacia abajo.',
        rel: ['componentes-con-angulo', 'suma-vectores', 'fuerza-neta']
      },
      'fuerza-neta': {
        t: 'Fuerza neta y diagrama de cuerpo libre', tema: 'f12', exam: 'EPN',
        formula: T`\vec F_{neta} = \textstyle\sum \vec F`,
        que: 'Es la suma vectorial de todas las fuerzas que actúan sobre UN cuerpo.',
        cuando: 'Siempre que quieras saber qué hará un cuerpo: quedarse igual o acelerar.',
        como: ['Dibuja el cuerpo como un punto.', 'Busca quién lo toca: piso, cuerda, mano. Cada contacto es una fuerza.', 'Agrega el peso, hacia abajo.', 'Suma por ejes, con signo.'],
        porque: 'El cuerpo responde al total, no a cada fuerza por separado.',
        ejemplo: T`Jalas con $50\un{N}$ a la derecha y el rozamiento es $20\un{N}$ a la izquierda. La fuerza neta es $30\un{N}$ a la derecha.`,
        error: 'Sumar fuerzas que actúan sobre cuerpos distintos.',
        truco: 'Si no puedes decir quién hace la fuerza, esa fuerza no existe.',
        rel: ['suma-vectores', 'segunda-ley', 'equilibrio']
      },
      'equilibrio': {
        t: 'Equilibrio', tema: 'f13', exam: 'EPN',
        formula: T`\textstyle\sum F_x = 0 \qquad \sum F_y = 0`,
        que: 'Las fuerzas se anulan en cada dirección. La velocidad no cambia.',
        cuando: 'El cuerpo está quieto, o va en línea recta con velocidad constante.',
        como: ['Dibuja todas las fuerzas sobre el cuerpo.', 'Elige los ejes.', 'En cada eje: lo que va a un lado es igual a lo que va al otro.', 'Despeja.'],
        porque: 'Es la primera ley: sin cambio de velocidad, la fuerza neta es cero.',
        ejemplo: T`Lámpara de $2\un{kg}$ colgada: pesa $20\un{N}$ y el cable jala $20\un{N}$.`,
        error: 'Pensar que equilibrio es solo reposo. Un ascensor que sube a velocidad constante también está en equilibrio.',
        rel: ['primera-ley-newton', 'fuerza-normal', 'tension', 'dos-cuerdas']
      },
      'fuerza-normal': {
        t: 'Fuerza normal', tema: 'f13', exam: 'EPN',
        formula: [T`\text{piso horizontal, solo el peso: } N = m\,g`, T`\text{plano inclinado: } N = m\,g\cos\theta`],
        que: 'Es el empuje de una superficie sobre lo que la toca. «Normal» aquí significa perpendicular.',
        cuando: 'Hay contacto con un piso, una mesa, una pared o una rampa.',
        como: ['Dibuja las fuerzas en la dirección perpendicular a la superficie.', 'Lo que empuja hacia la superficie es igual a lo que se aleja de ella.', 'Despeja N.'],
        porque: 'La superficie se aplasta un poquito y empuja de vuelta, como una esponja.',
        ejemplo: T`Caja de $10\un{kg}$ que jalas hacia arriba con $20\un{N}$: $N = 100 - 20 = 80\un{N}$.`,
        error: 'Escribir siempre N = mg. Si alguien jala hacia arriba, presiona hacia abajo o el piso está inclinado, cambia.',
        rel: ['equilibrio', 'peso-en-plano', 'peso-aparente']
      },
      'tension': {
        t: 'Tensión de una cuerda', tema: 'f13', exam: 'EPN',
        que: 'Es la fuerza con que jala una cuerda, a lo largo de ella. Una cuerda nunca empuja.',
        cuando: 'Un cuerpo cuelga, es jalado o está unido a otro. La cuerda no pesa ni se estira.',
        como: ['Dibuja la tensión saliendo del cuerpo, por la cuerda.', 'Si el cuerpo está en equilibrio, suma cero en cada eje.', 'Si acelera, usa la segunda ley.'],
        porque: 'Cada pedazo de cuerda jala al siguiente. Por eso la tensión es la misma en toda la cuerda ideal.',
        ejemplo: T`Una lámpara de $20\un{N}$ colgada de un cable vertical: $T = 20\un{N}$.`,
        error: 'Creer que la tensión siempre es igual al peso. Con cuerdas inclinadas o con aceleración, no lo es.',
        rel: ['equilibrio', 'dos-cuerdas', 'sistemas-ligados']
      },
      'dos-cuerdas': {
        t: 'Cuerpo colgado de dos cuerdas iguales', tema: 'f13', exam: 'EPN',
        formula: T`2\,T\sen\theta = m\,g \;\Rightarrow\; T = \dfrac{m\,g}{2\sen\theta}`,
        que: 'Las partes verticales de las dos tensiones, juntas, sostienen el peso.',
        cuando: 'Las dos cuerdas tienen la misma inclinación y el ángulo se mide desde la horizontal.',
        como: ['Halla la parte vertical de cada cuerda con seno.', 'Son dos: suma las dos.', 'Iguala al peso y despeja T.'],
        letras: [T`$T$: tensión de cada cuerda, en N.`, T`$\theta$: ángulo de cada cuerda con el techo o la horizontal.`],
        porque: 'Las partes horizontales jalan a lados contrarios y se anulan. Solo la parte vertical carga.',
        ejemplo: T`$20\un{N}$ con cuerdas a $30^{\circ}$: $T = \dfrac{20}{2\cdot 0{,}5} = 20\un{N}$ cada una.`,
        error: 'Dar la mitad del peso a cada cuerda. Eso solo vale si están verticales.',
        truco: 'Una hamaca muy estirada jala más fuerte: mientras más acostada la cuerda, mayor la tensión.',
        rel: ['tension', 'equilibrio', 'componentes-con-angulo']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f11: [
        {
          t: 'Sin fuerza neta, la velocidad no cambia',
          para: 'Es la idea que más se falla en Física. Si la entiendes, muchas preguntas de la EPN se vuelven cortas.',
          palabras: [['Fuerza', 'un empujón o un jalón. Se mide en newtons (N).'], ['Fuerza neta', 'el resultado de juntar todas las fuerzas sobre un cuerpo.'], ['Reposo', 'estar quieto.'], ['Rozamiento', 'la fuerza que frena cuando dos superficies se rozan.']],
          concreto: {
            t: T`Empujas una caja con $30\un{N}$ y avanza siempre a $2\un{m/s}$. ¿Cuánto vale el rozamiento?`,
            pasos: [
              p(T`La velocidad no cambia: siempre $2\un{m/s}$.`, '¿Por qué mirar eso primero?', 'Una fuerza neta cambia la velocidad. Si no cambia, no hay fuerza neta.'),
              p(T`Entonces las fuerzas se anulan: $30 - 30 = 0$. El rozamiento es $30\un{N}$ hacia atrás.`, '¿No debería ganar mi empujón para avanzar?', 'Solo si quieres que vaya cada vez más rápido. Para seguir igual, las fuerzas empatan.')
            ],
            cierre: T`El rozamiento vale $30\un{N}$, igual que tu empujón.`
          },
          metodo: {
            t: 'Pregunta siempre: ¿cambia la velocidad? Si no cambia, la fuerza neta es cero, aunque el cuerpo se mueva.',
            pasos: [
              p('Quieto, o en línea recta con la misma rapidez: fuerza neta cero.', '¿Moverse y estar quieto son lo mismo?', 'Para las fuerzas, sí. En los dos casos la velocidad se mantiene.'),
              p('Más rápido, más lento o girando: hay fuerza neta.', '¿Por qué girar cuenta?', 'Al girar cambia la dirección de la velocidad. Eso también es un cambio.')
            ],
            conecta: 'La caja iba siempre igual: por eso las dos fuerzas empatan.'
          },
          ejemplo2: {
            cambia: 'ahora no hay rozamiento y nadie empuja',
            t: T`Un disco se desliza sobre hielo casi perfecto a $5\un{m/s}$. Nadie lo toca. ¿A qué rapidez va $10\un{s}$ después?`,
            pasos: [
              p('En horizontal no hay fuerzas: la fuerza neta es cero.', '¿Y la fuerza del golpe inicial?', 'Terminó cuando el palo dejó de tocarlo. El disco no la lleva guardada.'),
              p(T`La velocidad no cambia: sigue a $5\un{m/s}$.`, '¿No se cansa de avanzar?', 'No. Un objeto no necesita que lo empujen para seguir. Necesita que lo empujen para cambiar.')
            ],
            cierre: T`Sigue a $5\un{m/s}$, en línea recta.`
          },
          error: 'Pensar que para moverse hace falta una fuerza hacia adelante. Hace falta para arrancar o ganar rapidez, no para seguir.',
          fichas: ['primera-ley-newton', 'fuerza-neta'],
          truco: 'Las fuerzas no mueven: cambian el movimiento.',
          ahora: { q: T`Un auto va recto a $90\un{km/h}$ constantes. Las resistencias suman $800\un{N}$. ¿Qué fuerza lo empuja hacia adelante?`, sol: ['La velocidad no cambia: la fuerza neta es cero.', T`Son $800\un{N}$, igual que las resistencias.`] }
        },
        {
          t: 'Si nada lo empuja, ¿por qué se detiene?',
          para: 'En la vida diaria todo se para. Parece que la primera ley miente. Aquí ves qué pasa de verdad.',
          palabras: [['Superficie', 'la parte de un cuerpo que toca a otro: el piso, el hielo, una alfombra.'], ['Resistencia del aire', 'la fuerza con que el aire frena lo que se mueve.']],
          concreto: {
            t: 'Empujas igual la misma caja sobre tres pisos: alfombra, baldosa y hielo. Mira dónde se detiene en este ejemplo.',
            pasos: [
              p(T`Alfombra: $1\un{m}$. Baldosa: $5\un{m}$. Hielo: $50\un{m}$.`, '¿Qué cambió entre los tres?', 'Solo el rozamiento. La caja y el empujón fueron iguales.'),
              p('Menos rozamiento, más lejos llega.', '¿Y si no hubiera nada de rozamiento?', 'No habría ninguna razón para detenerse. Seguiría siempre a la misma velocidad.')
            ],
            cierre: 'Lo que detiene a la caja es una fuerza: el rozamiento. No es que se le «acabe» el movimiento.'
          },
          metodo: {
            t: 'Cuando algo se frena, busca quién lo frena: rozamiento, aire o un choque.',
            pasos: [
              p('Dibuja solo las fuerzas que existen ahora.', '¿Cómo sé si una fuerza existe?', 'Di quién la hace. «El piso», «el aire», «la Tierra». Si no hay quién, no existe.'),
              p('La fuerza del empujón se acaba al soltar.', '¿Entonces qué lleva la caja?', 'Lleva velocidad, no fuerza. La velocidad se mantiene sola hasta que algo la cambia.')
            ],
            conecta: 'Sobre hielo casi no hay quién frene. Por eso la caja llega tan lejos.'
          },
          ejemplo2: {
            cambia: 'el objeto está en el espacio',
            t: 'Una sonda espacial apaga sus motores, lejos de todo. ¿Se detiene poco a poco?',
            pasos: [
              p('Busca quién la frena: no hay aire, no hay piso.', '¿Y la gravedad?', 'Está muy lejos de estrellas y planetas. Ahí casi no se nota.'),
              p('Sin fuerza, su velocidad no cambia.', '¿Cuánto tiempo puede seguir?', 'Todo el que quieras. Las sondas Voyager llevan décadas viajando casi sin usar motores.')
            ],
            cierre: 'Sigue en línea recta y a la misma rapidez.'
          },
          error: 'Creer que el objeto lleva una fuerza adentro que se va gastando. Lo que lleva es velocidad.',
          fichas: ['primera-ley-newton', 'inercia'],
          truco: 'Si dibujas una fuerza, escribe al lado quién la hace. Las que no tienen dueño se borran.',
          ahora: { q: 'Pateas un balón y rueda por el césped. Ya no lo tocas. ¿Qué fuerzas horizontales actúan sobre él?', sol: ['Tu patada ya terminó.', 'Solo el césped y el aire, hacia atrás. Por eso se frena.'] }
        },
        {
          t: 'Inercia: buses, curvas y masa',
          para: 'Frenazos, arranques y curvas salen mucho en el examen. Todos se explican igual.',
          palabras: [['Inercia', 'la tendencia de un cuerpo a mantener la velocidad que tiene.'], ['Masa', 'cuánta materia tiene un cuerpo. Se mide en kilogramos y dice cuánta inercia tiene.'], ['Tangente', 'la línea recta que sigue la dirección del movimiento en un punto de la curva.']],
          concreto: {
            t: 'Vas de pie en el Metro y frena de golpe. ¿Por qué te vas hacia adelante?',
            pasos: [
              p('Antes de frenar, tú y el tren iban a la misma velocidad.', '¿Por qué empezar por ahí?', 'La inercia mantiene la velocidad de antes. Hay que saber cuál era.'),
              p('El tren frena y también tus pies, por el rozamiento con el piso. Tu tronco sigue igual.', '¿Quién me empujó?', 'Nadie. Los frenos actúan sobre el tren, no sobre tu tronco.')
            ],
            cierre: 'No te empujaron hacia adelante: el tren se frenó y tú seguiste.'
          },
          metodo: {
            t: 'Mira la escena desde la vereda, no desde adentro del bus. Pregunta qué velocidad traía cada cosa.',
            pasos: [
              p('Al arrancar: el bus avanza y tu tronco se queda.', '¿Por qué parece que te vas atrás?', 'Porque te comparas con el bus. Desde la vereda, tú casi no te mueves y el bus se adelanta.'),
              p('En la curva: el bus gira y tú sigues recto.', '¿No hay una fuerza hacia afuera?', 'Desde la vereda no se ve ninguna. Tu cuerpo tiende a seguir recto y la pared del bus te obliga a girar.')
            ],
            conecta: 'En los tres casos, el bus cambia de velocidad y tú tiendes a conservar la tuya.'
          },
          ejemplo2: {
            cambia: 'ahora se corta la cuerda de algo que gira',
            t: 'Haces girar una piedra con una cuerda y la cuerda se rompe. ¿Hacia dónde sale la piedra?',
            pasos: [
              p('La cuerda era la que doblaba su camino. Al romperse, ya no hay fuerza que lo doble.', '¿No sale hacia afuera, lejos del centro?', 'No. Nada la empuja hacia afuera. Solo dejó de haber algo que la jalara hacia adentro.'),
              p('Sigue recto, en la dirección que tenía en ese instante.', '¿Cómo se llama esa dirección?', 'Tangente. Es la recta que apenas toca al círculo en ese punto.')
            ],
            cierre: 'Sale en línea recta, tangente al círculo.'
          },
          error: 'Decir que «la fuerza de inercia te empuja». La inercia no es una fuerza: nadie la hace.',
          fichas: ['inercia', 'primera-ley-newton'],
          truco: 'Más masa, más terco: cuesta más arrancarlo, frenarlo y desviarlo.',
          ahora: { q: 'Un camión vacío y uno lleno van a la misma velocidad. ¿Cuál cuesta más frenar?', sol: ['El lleno: tiene más masa y, por eso, más inercia.', 'Necesita más fuerza o más tiempo para detenerse.'] }
        }
      ],
      f12: [
        {
          t: 'Vectores: importa hacia dónde',
          para: 'Dos fuerzas iguales pueden sumar mucho o anularse. Todo depende de la dirección.',
          palabras: [['Vector', 'una cantidad con tamaño y dirección. Se dibuja con una flecha.'], ['Escalar', 'una cantidad que solo tiene tamaño, como la masa o el tiempo.'], ['Magnitud', 'el tamaño del vector: el largo de la flecha.'], ['Resultante', 'la flecha que reemplaza a todas juntas.']],
          concreto: {
            t: T`Dos amigos jalan una caja con $3\un{N}$ y $4\un{N}$. ¿Cuál es la fuerza total?`,
            pasos: [
              p(T`Los dos al mismo lado: $3 + 4 = 7$, o sea $7\un{N}$.`, '¿Por qué se suman?', 'Se ayudan: los dos jalan hacia donde mismo.'),
              p(T`Uno a cada lado: $4 - 3 = 1$, o sea $1\un{N}$ hacia el que jala más.`, '¿Por qué se restan?', 'Se estorban. Tres newtons de uno anulan tres del otro.')
            ],
            cierre: T`Las mismas fuerzas dan $7\un{N}$ o $1\un{N}$. La dirección decide.`
          },
          metodo: {
            t: 'En una misma línea, elige un sentido positivo y suma con signo.',
            pasos: [
              p(T`Derecha positiva: $+4$ y $-3$. Suma: $4 + (-3) = 1$.`, '¿Qué dice el signo del resultado?', 'Hacia dónde queda la fuerza. Positivo es hacia la derecha.'),
              p('Dibuja las flechas punta con cola.', '¿Para qué dibujar?', 'La resultante va desde donde empieza la primera hasta donde termina la última. Ves el resultado antes de calcular.')
            ],
            conecta: T`El $1$ es la misma resta del caso, hecha con signos.`
          },
          ejemplo2: {
            cambia: 'hay tres fuerzas en la misma línea',
            t: T`Sobre una caja actúan $20\un{N}$ a la derecha, $5\un{N}$ a la izquierda y $8\un{N}$ a la izquierda. ¿Cuál es la fuerza neta?`,
            pasos: [
              p(T`Con signos: $20 - 5 - 8 = 7$.`, '¿Importa el orden?', 'No. Puedes juntar primero las de la izquierda y después restar.'),
              p(T`Sale positivo: $7\un{N}$ a la derecha.`, '¿Por qué hay que decir hacia dónde?', T`Porque es un vector. «$7\un{N}$» solo, está incompleto.`)
            ],
            cierre: T`La fuerza neta es $7\un{N}$ hacia la derecha.`
          },
          error: 'Sumar los tamaños como si fueran naranjas, sin mirar la dirección.',
          fichas: ['vector-escalar', 'suma-vectores', 'fuerza-neta'],
          truco: '¿Vector o escalar? Pregunta «¿hacia dónde?». Si tiene sentido, es vector.',
          ahora: { q: T`Un equipo jala con $300\un{N}$ al este y otro con $340\un{N}$ al oeste. ¿Cuál es la fuerza neta?`, sol: [T`$340 - 300 = 40$.`, T`Es de $40\un{N}$ hacia el oeste.`] }
        },
        {
          t: 'Perpendiculares: Pitágoras',
          para: 'Este y norte, horizontal y vertical: cuando forman 90°, no se suman ni se restan. Se usa un triángulo.',
          palabras: [['Perpendicular', 'que forma un ángulo de 90°, como las esquinas de una hoja.'], ['Rumbo N 37° E', 'mira al norte y gira 37° hacia el este.']],
          concreto: {
            t: T`Caminas $3$ cuadras al este y $4$ al norte. ¿A cuántas cuadras estás de tu casa, en línea recta?`,
            pasos: [
              p(T`Dibuja las dos flechas. Forman un triángulo con lados $3$ y $4$.`, '¿Por qué es un triángulo rectángulo?', 'El este y el norte forman 90°.'),
              p(T`Pitágoras: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.`, T`¿Por qué no son $7$?`, T`$7$ cuadras son las que caminaste. En línea recta estás más cerca.`)
            ],
            cierre: T`Estás a $5$ cuadras de tu casa.`
          },
          metodo: {
            t: T`Si las flechas forman 90°: $R = \sqrt{A^2 + B^2}$. La dirección sale de la tangente.`,
            pasos: [
              p('Tamaño: eleva cada una, suma y saca la raíz.', '¿Se puede usar con cualquier ángulo?', 'No. Pitágoras solo vale con 90°.'),
              p(T`Dirección: $\tan\theta = \dfrac{\text{norte}}{\text{este}} = \dfrac{4}{3}$, que es $53^{\circ}$ desde el este.`, '¿Desde dónde se mide el ángulo?', T`Desde donde empieza la cuenta. Desde el norte serían $37^{\circ}$: es la misma flecha.`)
            ],
            conecta: T`Tu casa y tú: $5$ cuadras, con $53^{\circ}$ desde el este.`
          },
          ejemplo2: {
            cambia: 'son fuerzas y los números son más grandes',
            t: T`Sobre un anillo actúan $60\un{N}$ al este y $80\un{N}$ al sur. ¿Cuál es la fuerza neta?`,
            pasos: [
              p(T`$\sqrt{60^2 + 80^2} = \sqrt{10\,000} = 100$.`, '¿Hay un camino más corto?', T`Sí. Es el triángulo $3$-$4$-$5$ multiplicado por $20$: $60$, $80$ y $100$.`),
              p(T`Está entre $20$ y $140$.`, '¿Para qué sirve revisar eso?', T`La suma de dos flechas nunca sale de ese rango: $80 - 60 = 20$ y $80 + 60 = 140$.`)
            ],
            cierre: T`La fuerza neta es $100\un{N}$, hacia el sureste.`
          },
          error: T`Sumar $3 + 4 = 7$ con flechas perpendiculares. El $7$ solo sale si apuntan al mismo lado.`,
          fichas: ['suma-vectores', 'rango-resultante', 'pitagoras'],
          truco: 'Antes de calcular, di entre qué valores debe estar. Eso ya descarta opciones.',
          ahora: { q: T`Dos fuerzas perpendiculares de $5\un{N}$ y $12\un{N}$. ¿Cuánto vale la resultante?`, sol: [T`$\sqrt{25 + 144} = \sqrt{169} = 13$.`, T`Vale $13\un{N}$: está entre $7$ y $17$.`] }
        },
        {
          t: 'Flechas inclinadas: por componentes',
          para: 'Es el método que sirve siempre, para cualquier ángulo y cualquier número de fuerzas.',
          palabras: [['Componente', 'la parte de una flecha en una dirección: una horizontal (x) y otra vertical (y).'], [T`$\hat{\imath}\;$ y $\;\hat{\jmath}\;$`, T`formas cortas de decir «hacia la derecha» y «hacia arriba». Un $3$ delante de la primera es $3$ hacia la derecha.`]],
          concreto: {
            t: T`Dos fuerzas: $10\un{N}$ a $37^{\circ}$ del suelo y $4\un{N}$ horizontal hacia la izquierda. ¿Cuánto suman en cada dirección?`,
            pasos: [
              p(T`Parte la inclinada: $x = 10\cdot 0{,}8 = 8$; $y = 10\cdot 0{,}6 = 6$.`, '¿Por qué coseno en x?', 'El lado horizontal toca el ángulo. El lado que toca el ángulo usa coseno.'),
              p(T`Suma las x: $8 - 4 = 4$. Suma las y: $6 + 0 = 6$.`, '¿Por qué se puede sumar cada una por separado?', 'Dentro de una misma línea, las flechas se suman con signo, como números.')
            ],
            cierre: T`La fuerza neta tiene $4\un{N}$ a la derecha y $6\un{N}$ hacia arriba.`
          },
          metodo: {
            t: 'Parte cada flecha, suma las x, suma las y, y al final usa Pitágoras.',
            pasos: [
              p(T`Tamaño: $\sqrt{4^2 + 6^2} = \sqrt{52} \approx 7{,}2$.`, '¿Por qué Pitágoras al final?', 'Las sumas de x y de y ya son perpendiculares. Forman 90°.'),
              p('Haz una tabla con dos columnas, x e y.', '¿Para qué la tabla?', 'Evita mezclar una x con una y, que es el error más común.')
            ],
            conecta: T`En el caso, la tabla tiene $8$ y $-4$ en x, y $6$ y $0$ en y.`
          },
          ejemplo2: {
            cambia: 'son tres fuerzas y una apunta hacia abajo',
            t: T`Fuerzas: $50\un{N}$ a $53^{\circ}$ sobre el este, $10\un{N}$ al sur y $10\un{N}$ al este. Halla la fuerza neta.`,
            pasos: [
              p(T`La inclinada: $x = 50\cdot 0{,}6 = 30$; $y = 50\cdot 0{,}8 = 40$.`, T`¿Por qué ahora el $0{,}6$ va en x?`, T`El ángulo es $53^{\circ}$: su coseno es $0{,}6$ y su seno es $0{,}8$.`),
              p(T`x: $30 + 10 = 40$. y: $40 - 10 = 30$.`, '¿Por qué el menos?', 'El sur es hacia abajo, contrario al norte.'),
              p(T`$\sqrt{40^2 + 30^2} = 50$.`, '¿Es razonable?', T`Sí. Es menor que la suma de los tres tamaños, $50 + 10 + 10 = 70$.`)
            ],
            cierre: T`La fuerza neta es $50\un{N}$.`
          },
          error: 'Sumar una componente x con una y. Son direcciones distintas y nunca se suman directo.',
          fichas: ['componentes-vector', 'componentes-con-angulo', 'fuerza-neta'],
          truco: 'Izquierda y abajo llevan signo menos. Escríbelo apenas partes la flecha.',
          ahora: { q: T`$\vec A = 2\,\hat{\imath} + 5\,\hat{\jmath}\;$ y $\vec B = 4\,\hat{\imath} + 3\,\hat{\jmath}$. ¿Cuánto mide la suma?`, sol: [T`x: $2 + 4 = 6$. y: $5 + 3 = 8$.`, T`$\sqrt{6^2 + 8^2} = 10$.`] }
        }
      ],
      f13: [
        {
          t: 'La mesa empuja y la cuerda jala',
          para: 'Antes de resolver equilibrios hay que ver fuerzas que no se notan: la normal y la tensión.',
          palabras: [['Peso', T`la fuerza con que la Tierra jala: $W = m\,g$, hacia abajo.`], ['Normal', 'el empuje de una superficie. Va perpendicular a ella.'], ['Tensión', 'el jalón de una cuerda, a lo largo de ella.'], ['Equilibrio', 'cuando las fuerzas se anulan.']],
          concreto: {
            t: T`Una lámpara de $2\un{kg}$ cuelga de un cable. ¿Con qué fuerza jala el cable? Usa $g = 10\un{m/s^2}$.`,
            pasos: [
              p(T`La Tierra jala hacia abajo: $2\cdot 10 = 20$, o sea $20\un{N}$.`, T`¿Por qué no son $2\un{N}$?`, T`$2\un{kg}$ es la masa. La fuerza es la masa por $g$.`),
              p(T`La lámpara está quieta: el cable jala $20\un{N}$ hacia arriba.`, '¿Qué pasaría si jalara menos?', 'Ganaría el peso y la lámpara caería. Si jalara más, subiría.')
            ],
            cierre: T`La tensión es $20\un{N}$.`
          },
          metodo: {
            t: 'Dibuja las fuerzas sobre el cuerpo. En cada dirección, lo que va a un lado es igual a lo que va al otro.',
            pasos: [
              p(T`Hacia arriba igual a hacia abajo: $T = m\,g$.`, '¿Siempre sale igual al peso?', 'No. Solo si no hay otra fuerza vertical y el cuerpo no acelera.'),
              p('Con una mesa es lo mismo, pero empuja la normal.', '¿Una mesa puede empujar?', 'Sí. Pon un libro sobre una esponja: se hunde y lo sostiene. La mesa hace lo mismo sin que se note.')
            ],
            conecta: T`En la lámpara: $20$ hacia arriba y $20$ hacia abajo.`
          },
          ejemplo2: {
            cambia: 'alguien ayuda jalando hacia arriba',
            t: T`Una caja de $10\un{kg}$ está en el piso. La jalas hacia arriba con $30\un{N}$ y no se levanta. ¿Cuánto vale la normal?`,
            pasos: [
              p(T`Hacia abajo: $10\cdot 10 = 100$, o sea $100\un{N}$. Hacia arriba: tus $30\un{N}$ y la normal.`, '¿Por qué hay dos hacia arriba?', 'El piso empuja y tú jalas. Los dos ayudan a sostener la caja.'),
              p(T`$N + 30 = 100$, así que $N = 70\un{N}$.`, T`¿Por qué no es $100$?`, T`Tú ya cargas $30$. Al piso le queda menos.`)
            ],
            cierre: T`La normal es $70\un{N}$, menor que el peso.`
          },
          error: 'Escribir N = mg sin mirar. Solo vale en piso horizontal y sin otras fuerzas verticales.',
          fichas: ['equilibrio', 'fuerza-normal', 'tension'],
          truco: 'Ponte en el lugar del piso: si alguien ayuda a cargar, sientes menos; si alguien presiona, sientes más.',
          ahora: { q: T`Un libro de $1\un{kg}$ está en una mesa y lo presionas hacia abajo con $5\un{N}$. ¿Cuánto vale la normal? ($g = 10\un{m/s^2}$)`, sol: [T`Hacia abajo: $10 + 5 = 15$.`, T`La mesa empuja $15\un{N}$ hacia arriba.`] }
        },
        {
          t: 'En equilibrio y en movimiento',
          para: 'La EPN puede preguntar por ascensores y paracaidistas a velocidad constante. La respuesta sorprende.',
          palabras: [['Equilibrio dinámico', 'moverse en línea recta con velocidad constante. La fuerza neta es cero.'], ['Velocidad terminal', 'la velocidad constante que alcanza algo que cae en el aire.']],
          concreto: {
            t: T`Un ascensor de $600\un{kg}$ sube a velocidad constante. ¿Cuánto jala el cable? Usa $g = 10\un{m/s^2}$.`,
            pasos: [
              p(T`Peso: $600\cdot 10 = 6000$, o sea $6000\un{N}$ hacia abajo.`, '¿Por qué se empieza por el peso?', 'Siempre está y se calcula directo.'),
              p(T`La velocidad no cambia: el cable jala $6000\un{N}$.`, '¿No debería jalar más, si sube?', 'Si jalara más todo el tiempo, subiría cada vez más rápido. Solo jala más al arrancar.')
            ],
            cierre: T`El cable jala $6000\un{N}$, igual que si estuviera quieto.`
          },
          metodo: {
            t: 'Velocidad constante significa fuerza neta cero, sin importar hacia dónde va.',
            pasos: [
              p('Busca en el enunciado: «quieto», «velocidad constante», «sin acelerar».', '¿Qué hago al encontrarlas?', 'Iguala las fuerzas opuestas. Es la misma cuenta para las tres frases.'),
              p('Si dice «arranca», «frena» o «acelera», ya no hay equilibrio.', '¿Qué se usa entonces?', T`La segunda ley, $\sum F = m\,a$. La verás en la unidad 2.`)
            ],
            conecta: 'El ascensor sube, pero a velocidad constante: cuenta como equilibrio.'
          },
          ejemplo2: {
            cambia: 'ahora cae, y la otra fuerza es del aire',
            t: T`Un paracaidista de $80\un{kg}$ baja a velocidad constante. ¿Cuánto vale la resistencia del aire?`,
            pasos: [
              p(T`Peso: $80\cdot 10 = 800$, o sea $800\un{N}$.`, '¿Qué fuerza lo equilibra?', 'La del aire en el paracaídas, hacia arriba.'),
              p(T`Velocidad constante: el aire empuja $800\un{N}$ hacia arriba.`, '¿Entonces por qué sigue bajando?', 'Ya venía bajando. Sin fuerza neta, conserva esa velocidad.')
            ],
            cierre: T`La resistencia del aire es $800\un{N}$, igual al peso.`
          },
          error: '«Baja porque el peso gana.» Si ganara, bajaría cada vez más rápido.',
          fichas: ['equilibrio', 'primera-ley-newton'],
          truco: 'Cambia «velocidad constante» por «quieto» y resuelve. El resultado es el mismo.',
          ahora: { q: T`Una grúa baja una viga de $200\un{kg}$ a velocidad constante. ¿Cuál es la tensión del cable? ($g = 10\un{m/s^2}$)`, sol: ['Velocidad constante: fuerza neta cero.', T`$200\cdot 10 = 2000$: la tensión es $2000\un{N}$.`] }
        },
        {
          t: 'Rampas y cuerdas inclinadas',
          para: 'Son los problemas de equilibrio más completos. Se parte en dos ejes y se resuelve uno a la vez.',
          palabras: [['Plano inclinado', 'una rampa.'], ['Eje', 'la línea en la que mides. En una rampa conviene girarlo para que siga la rampa.']],
          concreto: {
            t: T`Una lámpara de $20\un{N}$ cuelga de dos cables iguales, a $30^{\circ}$ del techo. ¿Cuánto jala cada uno?`,
            pasos: [
              p(T`Cada cable jala hacia arriba $T\sen 30^{\circ} = 0{,}5\,T$.`, '¿Por qué seno?', 'El lado vertical está enfrente del ángulo que se mide desde el techo.'),
              p(T`Los dos juntos sostienen el peso: $2\cdot 0{,}5\,T = 20$.`, '¿Y las partes horizontales?', 'Una jala a la izquierda y la otra a la derecha, igual. Se anulan.'),
              p(T`$T = 20\un{N}$ cada uno.`, T`¿No deberían ser $10\un{N}$ cada uno?`, 'Eso sería con cables verticales. Inclinados, parte de la fuerza se gasta jalando hacia los lados.')
            ],
            cierre: T`Cada cable jala $20\un{N}$.`
          },
          metodo: {
            t: 'Elige ejes cómodos, parte las fuerzas inclinadas y escribe «suma cero» en cada eje.',
            pasos: [
              p('Con cuerdas: ejes horizontal y vertical.', '¿Por qué esos?', 'El peso ya es vertical. Solo hay que partir las tensiones.'),
              p('En una rampa: un eje a lo largo y otro perpendicular.', '¿Por qué girarlos?', 'Casi todas las fuerzas siguen la rampa o son perpendiculares a ella. Así solo se parte el peso.')
            ],
            conecta: T`En la lámpara, el eje vertical dio la tensión.`
          },
          ejemplo2: {
            cambia: 'ahora es una rampa y la cuerda va paralela a ella',
            t: T`Un carrito de $10\un{kg}$ está quieto en una rampa lisa de $37^{\circ}$, sujeto por una cuerda. ¿Cuál es la tensión?`,
            pasos: [
              p(T`El peso es $100\un{N}$. Su parte a lo largo de la rampa: $100\cdot 0{,}6 = 60$.`, '¿Por qué a lo largo va el seno?', T`Prueba con $0^{\circ}$: en el piso plano nada resbala, y $\sen 0^{\circ} = 0$.`),
              p(T`La cuerda la equilibra: $T = 60\un{N}$.`, '¿Quién sostiene el resto?', T`La rampa, con la normal: $100\cdot 0{,}8 = 80$.`)
            ],
            cierre: T`La cuerda jala $60\un{N}$, menos que el peso.`
          },
          error: 'Dar la mitad del peso a cada cuerda inclinada. Mientras más acostadas, más jalan.',
          fichas: ['dos-cuerdas', 'tension', 'peso-en-plano', 'equilibrio'],
          truco: 'Rampa: seno resbala, coseno aprieta. En 0° nada resbala y todo aprieta.',
          ahora: { q: T`Un cuadro de $24\un{N}$ cuelga de dos cuerdas iguales a $37^{\circ}$ de la horizontal. ¿Cuál es cada tensión?`, sol: [T`$2\,T\cdot 0{,}6 = 24$.`, T`$\dfrac{24}{1{,}2} = 20$: cada una jala $20\un{N}$.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f11-1': {
        piden: 'Qué pasa con el movimiento, o cuánto vale la fuerza, cuando nada frena al objeto.', f: 'primera-ley-newton',
        metodo: 'Pregunta si cambia la velocidad. Sin fuerza neta, no cambia.',
        pasos: [
          p('Busca quién podría empujar o frenar al objeto.', '¿Qué cuento como fuerza?', 'Solo lo que tiene dueño: piso, aire, mano, motor encendido. Si nadie la hace, no existe.'),
          p('Si no hay fuerza neta, la velocidad se queda igual.', '¿Por qué no se frena solo?', 'Frenar también es cambiar la velocidad. Para eso hace falta una fuerza.')
        ],
        truco: 'Las fuerzas no mueven: cambian el movimiento.',
        si: { 'fuerza-mov': 'Supusiste que para moverse hace falta una fuerza. Pero una fuerza neta cambiaría su velocidad.', impetu: 'Supusiste que el objeto lleva un impulso que se gasta. Pero lleva velocidad, y esa no cambia sin una fuerza.' }
      },
      'f11-2': {
        piden: 'Por qué se mueven así los cuerpos cuando el vehículo o la superficie cambia de velocidad.', f: 'inercia',
        metodo: 'Mira la escena desde la vereda y pregunta qué velocidad traía cada cosa.',
        pasos: [
          p('Di qué velocidad tenía el cuerpo justo antes.', '¿Por qué justo antes?', 'La inercia mantiene esa velocidad. Es el punto de partida para saber qué hará.'),
          p('Di qué cambió: el bus, el tren o la alfombra. El cuerpo tiende a seguir igual.', '¿Quién empuja al cuerpo?', 'Nadie. Parece que se mueve porque lo comparas con algo que sí cambió.')
        ],
        truco: 'Descarta toda opción que invente una fuerza sin dueño.',
        si: { 'fuerza-mov': 'Pusiste una fuerza que empuja al cuerpo. Pero nadie la hace: el cuerpo solo conserva su velocidad.', impetu: 'Supusiste que el vehículo le pasó una fuerza. Pero lo que comparten es la velocidad.', 'masa-peso': 'Usaste el peso. Pero el peso es vertical y no cambia al arrancar.' }
      },
      'f11-3': q => (/unidad/.test(q.q) ? {
        piden: 'La unidad con que se mide la inercia.', f: 'inercia', metodo: 'La inercia de un cuerpo se mide con su masa.',
        pasos: [
          p('Recuerda qué mide la inercia: cuánto cuesta cambiar la velocidad.', '¿De qué depende?', 'Solo de la masa. Con más masa, cuesta más arrancar, frenar o girar.'),
          p('La masa se mide en kilogramos.', '¿Por qué no en newtons?', 'El newton mide fuerza. La inercia no es una fuerza.')
        ],
        truco: 'Kilogramo es masa e inercia. Newton es fuerza y peso.'
      } : {
        piden: 'En qué caso cuesta más cambiar la velocidad.', f: 'inercia', metodo: 'Compara las masas. La masa mide la inercia.',
        pasos: [
          p('Compara la masa en los dos casos.', '¿Por qué la masa y no el peso?', 'El peso cambia de un lugar a otro. La masa no, y es la que se resiste al cambio.'),
          p('Más masa, más difícil. Igual masa, igual de difícil.', '¿Y la velocidad?', 'Aquí no marca la diferencia entre los dos casos. La marca la masa.')
        ],
        truco: 'En la Luna, una caja pesa menos, pero cuesta lo mismo empujarla de lado.',
        si: { 'masa-peso': 'Usaste el peso. Pero lo que se opone al cambio de velocidad es la masa, y no varía con el lugar.', 'fuerza-mov': 'Miraste solo la velocidad. Pero con la misma velocidad, el de más masa cuesta más.' }
      }),
      'f11-4': {
        piden: 'El camino que sigue el objeto cuando ya nada lo obliga a girar.', f: 'inercia',
        metodo: 'Sin la fuerza que lo doblaba, el objeto sigue recto, en la dirección que tenía en ese instante.',
        pasos: [
          p('Busca qué lo hacía girar: la cuerda, la pared del tubo o las llantas.', '¿Por qué hace falta algo para girar?', 'Girar es cambiar de dirección. Eso necesita una fuerza hacia el centro.'),
          p('Quita esa fuerza: sigue en línea recta, tangente a la curva.', '¿Por qué no sale hacia afuera?', 'Nada lo empuja hacia afuera. Conserva la dirección que ya llevaba.')
        ],
        truco: 'Dibuja la flecha de la velocidad en el punto de salida. Esa flecha es el camino.',
        si: { centrifuga: 'Lo mandaste hacia afuera del centro. Pero ninguna fuerza lo empuja hacia afuera: solo dejó de haber una hacia adentro.', impetu: 'Supusiste que «recuerda» la curva. Pero sin fuerza que lo doble, sigue recto de inmediato.', 'fuerza-mov': 'Supusiste que se detiene o cambia al quedarse sin fuerza. Pero sin fuerza conserva su velocidad.' }
      },
      'f11-5': {
        piden: 'La fuerza que equilibra a la otra cuando la velocidad es constante.', f: 'primera-ley-newton',
        metodo: 'Velocidad constante significa fuerza neta cero: las fuerzas opuestas son iguales.',
        pasos: [
          p('Subraya «velocidad constante».', '¿Qué dice esa frase?', 'Que no acelera. La fuerza neta vale cero, aunque se mueva.'),
          p('Iguala lo que empuja hacia adelante con lo que frena.', '¿No tiene que ganar la de adelante?', 'Si ganara, iría cada vez más rápido. Para mantener la velocidad, empatan.')
        ],
        truco: 'Cambia «velocidad constante» por «quieto» y responde. Las fuerzas son las mismas.',
        si: { 'fuerza-mov': 'Supusiste que hacia adelante debe haber más fuerza. Pero entonces la velocidad aumentaría.', 'normal-mg': 'Usaste el peso. Pero el peso es vertical; aquí se equilibran las fuerzas horizontales.' }
      },
      'f11-6': {
        piden: 'La rapidez después de un tiempo, sin fuerzas horizontales.', f: 'primera-ley-newton',
        pasos: [
          p('Sin fuerza neta, la aceleración es cero.', '¿Cómo se ve en la fórmula?', T`$0 = m\,a$. La masa no es cero, así que $a = 0$.`),
          p('Pon aceleración cero en la ecuación de la velocidad.', '¿Qué pasa con el tiempo?', 'Multiplica a cero. Por eso no importa cuántos segundos pasen.')
        ],
        truco: 'La masa y el tiempo están de adorno. En el examen también puede haber datos que no se usan.',
        si: { 'fuerza-mov': 'Supusiste que se detiene sin fuerza. Pero detenerse es cambiar de velocidad, y eso necesita una fuerza.', impetu: 'Supusiste que la velocidad cambia con el tiempo. Pero sin fuerza se queda igual.' }
      },
      'f12-1': {
        piden: 'La fuerza neta de dos jalones en la misma línea.', f: 'suma-vectores',
        pasos: [
          p('Pon signo a cada fuerza: hacia el este, más; hacia el oeste, menos.', '¿Por qué hacen falta signos?', 'El signo guarda la dirección. Sin él, sumarías fuerzas que se estorban.'),
          p('Suma con los signos.', '¿Cómo sé si va bien?', 'Mismo sentido: sale mayor que cualquiera. Sentidos contrarios: sale la diferencia.')
        ],
        truco: 'Imagina la escena: ¿se ayudan o se estorban?',
        si: { 'vec-suma': 'Usaste la operación que no toca con esas direcciones. Mira si jalan al mismo lado (suma) o a lados contrarios (resta).' }
      },
      'f12-2': {
        piden: 'El tamaño de la suma de dos flechas que forman 90°.', f: 'suma-vectores',
        pasos: [
          p('Dibuja las flechas punta con cola y escribe Pitágoras.', '¿Por qué Pitágoras?', 'Forman un ángulo recto. La suma es el lado más largo de ese triángulo.'),
          p('Eleva cada una, suma y saca la raíz.', '¿Hay un atajo?', T`Busca el triángulo $3$-$4$-$5$ multiplicado por algo. $9$-$12$-$15$ es tres veces ese.`)
        ],
        truco: 'La respuesta es mayor que cada flecha y menor que su suma. Eso descarta opciones.',
        si: { 'vec-suma': 'Sumaste o restaste los tamaños. Eso vale solo si están en la misma línea; aquí forman 90°.', cuadrado: 'Te faltó sacar la raíz al final.' }
      },
      'f12-3': {
        piden: 'La parte de la fuerza que va en una sola dirección.', f: 'componentes-con-angulo',
        pasos: [
          p('Elige seno o coseno según el lado que buscas.', '¿Cómo decido?', 'El ángulo se mide desde la horizontal. La horizontal lo toca: coseno. La vertical está enfrente: seno.'),
          p('Multiplica la tensión por ese valor.', '¿Qué pasa con el resto de la fuerza?', 'Va en la otra dirección. No se pierde: las dos partes juntas forman la fuerza completa.')
        ],
        truco: 'Con ángulo pequeño, casi toda la fuerza es horizontal.',
        si: { 'cos-sen': 'Hallaste la otra componente. Mira si piden la que avanza (horizontal) o la que levanta (vertical).', componentes: 'Usaste la fuerza completa. Pero está inclinada: solo una parte va en esa dirección.', 'vec-suma': 'Restaste las componentes. Pero piden una sola.' }
      },
      'f12-4': {
        piden: 'El tamaño de la suma de tres fuerzas, una de ellas inclinada.', f: 'componentes-vector',
        pasos: [
          p('Parte la fuerza inclinada en x e y.', '¿Por qué solo esa?', 'Las otras dos ya van justo por un eje. No hay nada que partir.'),
          p('Suma todas las x y, aparte, todas las y, con sus signos.', '¿Qué lleva signo menos?', 'Lo que va al oeste o al sur. El este y el norte son positivos.'),
          p('Junta los dos totales con Pitágoras.', '¿Por qué ahora sí Pitágoras?', 'Quedaron solo dos flechas, y forman 90°.')
        ],
        truco: 'Haz una tabla con dos columnas, x e y. Evita mezclar direcciones.',
        si: { 'vec-suma': 'Sumaste los tamaños, o los totales de x e y, como números. Pero apuntan a lados distintos.', cuadrado: 'Te faltó la raíz al final.', componentes: 'Una componente quedó mal repartida o sin signo. Revisa la tabla.' }
      },
      'f12-5': {
        piden: 'Qué valores puede tener la fuerza neta de dos fuerzas.', f: 'rango-resultante',
        metodo: 'Halla el valor más grande y el más pequeño. Cualquier valor entre los dos es posible.',
        pasos: [
          p('El mayor: suma los dos tamaños.', '¿Cuándo pasa?', 'Cuando apuntan al mismo lado y se ayudan por completo.'),
          p('El menor: réstalos.', '¿Cuándo pasa?', 'Cuando apuntan a lados contrarios y se estorban por completo.'),
          p('Revisa qué opción queda entre los dos.', '¿Cómo se logra un valor intermedio?', 'Abriendo el ángulo entre las dos fuerzas. Mientras más abierto, menor la suma.')
        ],
        truco: 'Fuera de ese rango, nada es posible. Tacha esas opciones primero.',
        si: { 'vec-suma': 'Ese valor queda fuera del rango, o no corresponde a esa posición de las fuerzas. Compáralo con la suma y con la resta.' }
      },
      'f12-6': {
        piden: 'El tamaño de la resultante, contando cuadros.', f: 'componentes-vector',
        pasos: [
          p('Cuenta cuántos cuadros avanza y cuántos sube cada flecha.', T`¿Qué significan $\hat{\imath}\;$ y $\;\hat{\jmath}$?`, T`Direcciones: $\hat{\imath}\;$ es hacia la derecha y $\;\hat{\jmath}\;$ hacia arriba. $3\,\hat{\imath}\;$ son tres cuadros a la derecha.`),
          p('Suma los cuadros a la derecha y los cuadros hacia arriba, y usa Pitágoras.', '¿Por qué no se suman los largos de las flechas?', 'Tienen distinta inclinación. Los largos solo se suman si van en la misma línea.')
        ],
        truco: 'También puedes contar directo desde la cola de A hasta la punta de B.',
        si: { 'vec-suma': 'Sumaste los largos, o los cuadros de x con los de y. Suma cada dirección aparte y después usa Pitágoras.' }
      },
      'f12-7': {
        piden: 'A qué distancia y en qué dirección quedó el dron.', f: 'suma-vectores',
        pasos: [
          p('El tamaño sale con Pitágoras.', '¿Por qué no se suman los tramos?', 'La suma es lo que voló. Piden la línea recta del inicio al final.'),
          p('El rumbo sale con la tangente, medida desde el norte.', '¿Por qué el este va arriba en la fracción?', 'El ángulo se mide desde el norte. El tramo hacia el este queda enfrente de ese ángulo.')
        ],
        truco: 'Si voló más al norte, el ángulo desde el norte es menor que 45°. Si voló más al este, es mayor.',
        si: { 'vec-suma': 'Sumaste los dos tramos. Esa es la distancia volada, no el desplazamiento.', 'trig-angulo': 'Ese ángulo está medido desde el este. El rumbo N…E se mide desde el norte.' }
      },
      'f13-1': {
        piden: 'La fuerza con que jala el cable.', f: 'tension',
        pasos: [
          p('Escribe que las fuerzas verticales se anulan.', '¿Por qué suman cero?', 'El objeto está quieto. Su velocidad no cambia.'),
          p('Deja sola la tensión: es igual al peso.', '¿Siempre es igual al peso?', 'No. Aquí sí, porque hay un solo cable, vertical, y nada acelera.'),
          p('Multiplica la masa por g.', '¿Por qué no alcanza con la masa?', 'La masa se mide en kilogramos. Una fuerza se mide en newtons y sale de multiplicar por g.')
        ],
        truco: 'Si una opción repite el número de la masa con unidad N, descártala.',
        si: { 'masa-peso': 'Usaste la masa como si fuera una fuerza. Falta multiplicarla por g.', 'vec-suma': 'Duplicaste o partiste el peso. Pero hay un solo cable y carga todo.' }
      },
      'f13-2': {
        piden: 'Cuánto empuja el piso hacia arriba.', f: 'fuerza-normal',
        pasos: [
          p('Escribe las fuerzas verticales: normal, parte vertical de la cuerda y peso.', '¿Por qué solo la parte vertical?', 'La parte horizontal mueve la caja de lado. No ayuda a sostenerla.'),
          p('Deja sola la normal.', '¿Por qué se restan?', 'La cuerda ya sostiene una parte del peso. El piso carga lo que queda.'),
          p('Pon los números.', '¿Tiene que salir menor que el peso?', 'Sí, si jalan hacia arriba. Si empujaran hacia abajo, saldría mayor.')
        ],
        truco: 'Ponte en el lugar del piso: si alguien ayuda a cargar, sientes menos.',
        si: { 'normal-mg': 'Usaste N = mg. Pero alguien jala hacia arriba y le quita carga al piso.', signo: 'Sumaste la fuerza de la cuerda. Pero jala hacia arriba: le quita carga al piso.', 'cos-sen': 'Usaste la parte horizontal de la fuerza. La vertical lleva seno, porque el ángulo se mide desde el suelo.' }
      },
      'f13-3': q => {
        const n = pide(q, 'N');
        return {
          piden: n ? 'Cuánto empuja la rampa, perpendicular a ella.' : 'Cuánto lo sostiene el rozamiento para que no resbale.', f: 'peso-en-plano',
          pasos: [
            p(n ? 'En la dirección perpendicular a la rampa, las fuerzas se anulan.' : 'A lo largo de la rampa, las fuerzas se anulan.', '¿Por qué se giran los ejes?', 'La normal y el rozamiento ya siguen esos ejes. Solo queda por partir el peso.'),
            p(n ? 'La normal es igual a la parte del peso que aprieta.' : 'El rozamiento es igual a la parte del peso que resbala.', n ? '¿Por qué coseno?' : '¿Por qué seno?', n ? T`En piso plano, $0^{\circ}$, el bloque aprieta con todo su peso. $\cos 0^{\circ} = 1$.` : T`En piso plano, $0^{\circ}$, nada resbala. $\sen 0^{\circ} = 0$.`),
            p('Calcula el peso y multiplícalo.', '¿Por qué sale menor que el peso?', 'La rampa reparte el peso en dos partes. Cada una es menor que el total.')
          ],
          truco: 'Seno resbala, coseno aprieta.',
          si: { 'cos-sen': n ? 'Hallaste la parte que resbala. La normal equilibra la parte que aprieta, con coseno.' : 'Hallaste la parte que aprieta. El rozamiento equilibra la que resbala, con seno.', 'normal-mg': 'Usaste el peso completo. Pero la rampa lo reparte en dos partes.', 'masa-peso': 'Usaste la masa sin multiplicar por g.' }
        };
      },
      'f13-4': q => (pide(q, 'T') ? {
        piden: 'Cuánto jala cada una de las dos cuerdas iguales.', f: 'dos-cuerdas',
        pasos: [
          p('Las dos partes verticales juntas sostienen el peso.', '¿Y las partes horizontales?', 'Una jala a la izquierda y otra a la derecha con la misma fuerza. Se anulan.'),
          p('Deja sola la tensión.', '¿De dónde sale el 2?', 'Son dos cuerdas iguales. Cada una pone la misma parte.'),
          p('Pon el peso y el seno del ángulo.', '¿Por qué sale más que la mitad del peso?', 'Parte del jalón se va de lado. La cuerda tiene que jalar más para sostener lo mismo.')
        ],
        truco: 'Si el ángulo es pequeño, la tensión es grande. Piensa en una hamaca muy estirada.',
        si: { 'vec-suma': 'Repartiste el peso en dos mitades. Eso solo vale con cuerdas verticales.', 'cos-sen': 'Usaste coseno. La parte vertical está enfrente del ángulo con el techo: lleva seno.', 'tension-peso': 'Diste todo el peso a cada cuerda. Revisa la cuenta con el seno.' }
      } : {
        piden: 'Cuánto jala uno de los dos cables, que tienen inclinaciones distintas.', f: 'equilibrio',
        pasos: [
          p('En horizontal, un cable jala a la izquierda y el otro a la derecha: iguales.', '¿Por qué empezar por la horizontal?', 'El peso no aparece ahí. Sale directo la relación entre las dos tensiones.'),
          p('En vertical, las dos partes juntas sostienen el peso.', '¿Por qué se reemplaza una tensión por la otra?', 'Así queda una sola incógnita y se puede despejar.'),
          p('Calcula una tensión y después la otra.', T`¿Por qué salen $0{,}6$ y $0{,}8$ del peso?`, T`Los cables forman $37^{\circ}$ y $53^{\circ}$: entre ellos hay $90^{\circ}$ y sale un triángulo $3$-$4$-$5$.`)
        ],
        truco: 'El cable más parado carga más.',
        si: { 'cos-sen': 'Es la tensión del otro cable. El más vertical, el de 53°, carga más.', 'vec-suma': 'Repartiste el peso en partes iguales. Pero los cables tienen inclinaciones distintas.', 'tension-peso': 'Diste todo el peso a un solo cable. Los dos comparten la carga.' }
      }),
      'f13-5': q => (/libro/.test(q.q) ? {
        piden: 'Cómo es la fuerza de la mesa cuando alguien presiona el libro.', f: 'fuerza-normal', metodo: 'El libro está quieto: lo que empuja hacia arriba iguala a lo que empuja hacia abajo.',
        pasos: [
          p('Junta las fuerzas hacia abajo: el peso y la mano.', '¿Por qué cuenta la mano?', 'También empuja el libro contra la mesa. La mesa tiene que sostener las dos.'),
          p('La normal iguala esa suma.', '¿La mesa puede empujar más que el peso?', 'Sí. Empuja lo necesario para que el libro no se hunda.')
        ],
        truco: 'La normal se adapta: no es siempre igual al peso.'
      } : {
        piden: 'Cuánto vale la fuerza hacia arriba cuando la velocidad es constante.', f: 'equilibrio', metodo: 'Velocidad constante significa fuerza neta cero, aunque suba o baje.',
        pasos: [
          p('Subraya «velocidad constante».', '¿Importa si sube o baja?', 'No. Lo que importa es que la velocidad no cambia.'),
          p('Iguala la fuerza hacia arriba con el peso.', '¿Entonces por qué sigue moviéndose?', 'Ya venía moviéndose. Sin fuerza neta, conserva esa velocidad.')
        ],
        truco: 'Reemplaza «velocidad constante» por «quieto». La respuesta no cambia.',
        si: { 'fuerza-mov': 'Supusiste que debe ganar la fuerza en el sentido del movimiento. Pero entonces la velocidad cambiaría.', 'masa-peso': 'Diste la masa como si fuera una fuerza. Falta multiplicar por g.' }
      }),
      'f13-6': {
        piden: 'Cuánto jala la cuerda que sostiene el carrito en la rampa.', f: 'peso-en-plano',
        pasos: [
          p('A lo largo de la rampa, la cuerda y una parte del peso se anulan.', '¿Por qué no aparece la normal?', 'Es perpendicular a la rampa. No ayuda ni estorba en esta dirección.'),
          p('Deja sola la tensión.', '¿Por qué seno?', T`La parte que resbala crece con la inclinación. En piso plano es cero: $\sen 0^{\circ} = 0$.`),
          p('Multiplica masa, g y seno.', '¿Cómo reviso?', 'Tiene que salir menor que el peso: la rampa carga una parte.')
        ],
        truco: 'Seno resbala, coseno aprieta.',
        si: { 'cos-sen': 'Usaste la parte que aprieta contra la rampa. La cuerda equilibra la que resbala.', 'tension-peso': 'Usaste todo el peso. Eso sería con la cuerda vertical; aquí la rampa ayuda.', 'masa-peso': 'Falta multiplicar la masa por g.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
