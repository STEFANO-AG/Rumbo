/* Rumbo · Física, Unidad 2, primera parte (f21–f23): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u2.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const pide = (q, x) => q.s && q.s.incog === x;

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'segunda-ley': {
        t: 'Segunda ley de Newton', tema: 'f21', exam: 'EPN',
        formula: T`\textstyle\sum F = m\,a`,
        que: 'La fuerza neta dice cuánto cambia la velocidad cada segundo. Más fuerza neta, más aceleración. Más masa, menos aceleración.',
        cuando: 'Un cuerpo acelera, frena o gira, y su masa no cambia.',
        como: ['Dibuja todas las fuerzas sobre el cuerpo.', 'Suma las que van en la línea del movimiento, con signo.', 'Iguala esa suma a masa por aceleración.', 'Despeja lo que falta.'],
        letras: [T`$\sum F$: fuerza neta, en N.`, T`$m$: masa, en kg.`, T`$a$: aceleración, en $\mathrm{m/s^2}$.`],
        porque: 'La fuerza neta es lo que sobra después de que las fuerzas se anulan entre sí. Eso es lo que cambia el movimiento.',
        ejemplo: T`Empujas $2\un{kg}$ con $10\un{N}$ y el rozamiento es $4\un{N}$: $\dfrac{10 - 4}{2} = 3$, o sea $3\un{m/s^2}$.`,
        error: 'Usar solo tu empujón, sin restar el rozamiento.',
        truco: 'La fuerza neta da aceleración, no rapidez.',
        rel: ['fuerza-neta', 'dcl-metodo', 'mruv-velocidad', 'primera-ley-newton']
      },
      'dcl-metodo': {
        t: 'Diagrama de cuerpo libre, paso a paso', tema: 'f21', exam: 'EPN',
        que: 'Es un dibujo del cuerpo solo, con una flecha por cada fuerza que actúa sobre él.',
        cuando: 'Siempre, antes de escribir ecuaciones. Un dibujo por cada cuerpo.',
        como: ['Dibuja el cuerpo como un punto.', 'Pon el peso, hacia abajo.', 'Busca qué lo toca: piso (normal y rozamiento), cuerda (tensión), mano (empuje).', 'Elige los ejes: uno en la dirección del movimiento.'],
        porque: 'Obliga a separar lo que actúa sobre el cuerpo de lo que el cuerpo hace a otros.',
        ejemplo: 'Bloque en una rampa con rozamiento: peso, normal y rozamiento. Son tres flechas.',
        error: 'Dibujar «ma» o la «fuerza del movimiento» como una fuerza más.',
        truco: 'A cada flecha pregúntale «¿quién te hace?». Sin respuesta, se borra.',
        rel: ['fuerza-neta', 'fuerza-normal', 'tension', 'segunda-ley']
      },
      'peso-en-plano': {
        t: 'El peso en una rampa', tema: 'f21', exam: 'EPN',
        formula: [T`\text{a lo largo: } m\,g\sen\theta`, T`\text{contra la rampa: } m\,g\cos\theta`, T`\text{sin rozamiento: } a = g\sen\theta`],
        que: 'En una rampa, el peso se reparte en dos: una parte resbala y la otra aprieta contra la superficie.',
        cuando: 'El ángulo se mide desde la horizontal.',
        como: ['Gira los ejes: uno a lo largo de la rampa y otro perpendicular.', 'La parte que resbala lleva seno.', 'La parte que aprieta lleva coseno y es igual a la normal.'],
        porque: 'Con la rampa acostada (0°), nada resbala: el seno de 0° es 0. Con la rampa vertical (90°), todo cae: el seno de 90° es 1.',
        ejemplo: T`$100\un{N}$ de peso a $37^{\circ}$: resbala con $100\cdot 0{,}6 = 60$ y aprieta con $100\cdot 0{,}8 = 80$ newtons.`,
        error: 'Cambiar seno por coseno.',
        truco: 'Seno resbala, coseno aprieta.',
        rel: ['componentes-con-angulo', 'fuerza-normal', 'plano-con-rozamiento']
      },
      'peso-aparente': {
        t: 'Peso aparente en un ascensor', tema: 'f21', exam: 'EPN',
        formula: T`N = m\,(g + a)`,
        que: 'Es lo que marca la balanza: la fuerza con que el piso te empuja. Puede ser distinta de tu peso.',
        cuando: 'Estás en algo que acelera en vertical. La aceleración es positiva si apunta hacia arriba.',
        como: ['Mira hacia dónde ACELERA, no hacia dónde se mueve.', 'Aceleración hacia arriba: la balanza marca más.', 'Aceleración hacia abajo: marca menos.', 'Velocidad constante: marca tu peso.'],
        tabla: { cab: ['El ascensor', 'Acelera hacia', 'Balanza'], filas: [['arranca subiendo', 'arriba', 'más'], ['frena al subir', 'abajo', 'menos'], ['arranca bajando', 'abajo', 'menos'], ['frena al bajar', 'arriba', 'más'], ['velocidad constante', 'no acelera', 'igual']] },
        porque: 'Para acelerarte hacia arriba, el piso debe empujar más que tu peso. La diferencia es la fuerza neta.',
        ejemplo: T`$60\un{kg}$ y acelera $2\un{m/s^2}$ hacia arriba: $60\cdot (10 + 2) = 720$ newtons.`,
        error: 'Mirar si sube o baja en vez de hacia dónde acelera.',
        rel: ['segunda-ley', 'fuerza-normal', 'ingravidez']
      },
      'sistemas-ligados': {
        t: 'Cuerpos unidos por una cuerda', tema: 'f21', exam: 'EPN',
        formula: [T`a = \dfrac{\text{fuerza que mueve} - \text{fuerza que frena}}{\text{masa total}}`, T`\text{después, un solo cuerpo: } \textstyle\sum F = m\,a`],
        que: 'Dos cuerpos unidos se mueven con la misma aceleración. La tensión es igual en toda la cuerda.',
        cuando: 'La cuerda no se estira ni pesa y la polea gira libre.',
        como: ['Mira el conjunto: suma las fuerzas que lo mueven y divide para la masa total.', 'Escoge un solo cuerpo.', 'Escribe su segunda ley y despeja la tensión.'],
        porque: 'La fuerza que mueve tiene que acelerar a todos, no solo al que cuelga.',
        ejemplo: T`$6\un{kg}$ en mesa lisa y $4\un{kg}$ colgando: $\dfrac{40}{10} = 4$, o sea $4\un{m/s^2}$. Tensión: $6\cdot 4 = 24$ newtons.`,
        error: 'Creer que la tensión es el peso del que cuelga. Si lo fuera, ese cuerpo no aceleraría.',
        truco: 'Comprueba con el otro cuerpo: tiene que dar la misma tensión.',
        rel: ['segunda-ley', 'tension', 'fuerza-de-contacto']
      },
      'fuerza-inclinada': {
        t: 'Jalar con una cuerda inclinada', tema: 'f21', exam: 'EPN',
        formula: [T`a = \dfrac{F\cos\theta}{m}`, T`N = m\,g - F\sen\theta`],
        que: 'Solo la parte horizontal acelera. La parte vertical le quita carga al piso.',
        cuando: 'Se jala hacia arriba y hacia adelante, sin rozamiento, y el cuerpo no se levanta.',
        como: ['Parte la fuerza en dos.', 'Horizontal: masa por aceleración.', 'Vertical: las fuerzas se anulan, porque no se levanta.'],
        porque: 'Cada dirección tiene su propia cuenta. En vertical no hay movimiento.',
        ejemplo: T`$50\un{N}$ a $37^{\circ}$ sobre $4\un{kg}$: $\dfrac{50\cdot 0{,}8}{4} = 10$, o sea $10\un{m/s^2}$.`,
        error: 'Usar toda la fuerza para acelerar, o escribir N = mg.',
        rel: ['componentes-con-angulo', 'fuerza-normal', 'segunda-ley']
      },
      'masa-y-peso': {
        t: 'Masa y peso', tema: 'f22', exam: 'EPN',
        formula: T`W = m\,g`,
        que: 'La masa es cuánta materia hay y no cambia de lugar a lugar. El peso es la fuerza con que el planeta la jala.',
        cuando: 'Te dan kilogramos y necesitas una fuerza, o cambia el planeta.',
        tabla: { cab: ['', 'Masa', 'Peso'], filas: [['Qué es', 'cantidad de materia', 'fuerza de gravedad'], ['Unidad', 'kg', 'N'], ['¿Cambia con el lugar?', 'no', 'sí'], ['Tipo', 'escalar', 'vector, hacia abajo']] },
        como: ['Mira la unidad: kg es masa, N es peso.', 'De masa a peso: multiplica por la g de ese lugar.', 'De peso a masa: divide para g.'],
        porque: 'La materia de un cuerpo es la misma en todas partes. Lo que cambia es cuánto la jalan.',
        ejemplo: T`$60\un{kg}$: en la Tierra pesa $60\cdot 10 = 600$ newtons; en la Luna, $60\cdot 1{,}6 = 96$.`,
        error: 'Decir «pesa 60 kg». En Física, pesa 600 N.',
        rel: ['inercia', 'gravitacion-universal']
      },
      'gravitacion-universal': {
        t: 'Ley de gravitación universal', tema: 'f22', exam: 'EPN',
        formula: [T`F = G\,\dfrac{m_1\,m_2}{r^2}`, T`g = \dfrac{G\,M}{R^2}`],
        que: 'Todo cuerpo con masa atrae a los demás. La fuerza crece con las masas y baja con el cuadrado de la distancia.',
        cuando: 'Son esferas o cuerpos muy separados. La distancia va de centro a centro.',
        como: ['Escribe la distancia entre centros.', 'Si solo cambian los datos, usa factores: masas arriba, distancia al cuadrado abajo.', 'Con números, pasa los kilómetros a metros.'],
        letras: [T`$G$: constante, $6{,}67\times 10^{-11}\un{N\cdot m^2/kg^2}$.`, T`$r$: distancia entre los centros, en m.`, T`$M$ y $R$: masa y radio del planeta.`],
        porque: 'La atracción se reparte en una esfera cada vez más grande. Al doble de distancia, la esfera tiene cuatro veces el área.',
        ejemplo: T`Distancia por $3$: la fuerza queda en $\dfrac{1}{3^2} = \dfrac19$.`,
        error: 'Medir la distancia desde la superficie, o no elevarla al cuadrado.',
        truco: 'r: al centro, al cuadrado y abajo.',
        rel: ['gravedad-en-altura', 'metodo-factor', 'prop-cuadratica', 'tercera-ley']
      },
      'gravedad-en-altura': {
        t: 'Gravedad lejos del suelo', tema: 'f22', exam: 'EPN',
        formula: T`g_h = g\left(\dfrac{R_T}{R_T + h}\right)^2`,
        que: 'La gravedad baja al alejarse, pero no llega a cero.',
        cuando: 'Estás fuera del planeta, a una altura h sobre el suelo.',
        como: ['Suma radio y altura: esa es la distancia al centro.', 'Mira cuántas veces el radio es.', 'Divide g para ese número al cuadrado.'],
        porque: 'Solo cambió la distancia al centro, y la fuerza va con su cuadrado inverso.',
        ejemplo: T`A una altura igual al radio, la distancia al centro se duplica: $\dfrac{10}{2^2} = 2{,}5$, o sea $2{,}5\un{m/s^2}$.`,
        error: 'Usar solo h en vez de R + h.',
        rel: ['gravitacion-universal', 'orbita-circular', 'ingravidez']
      },
      'ingravidez': {
        t: 'Flotar en una nave', tema: 'f22', exam: 'EPN',
        que: 'Es sentir peso cero. Pasa cuando tú y lo que te rodea caen juntos.',
        cuando: 'Astronautas en órbita, o un ascensor en caída libre.',
        como: ['Pregunta: ¿con qué aceleración cae la persona?', '¿Y su nave?', 'Si es la misma, ninguna empuja a la otra: la balanza marca cero.'],
        porque: 'Lo que sientes no es tu peso, sino el empuje del piso. Si el piso cae contigo, no te empuja.',
        ejemplo: T`A $400\un{km}$ de altura, g vale casi el $90\,\%$ de la del suelo. Aun así, flotan.`,
        error: 'Decir que arriba no hay gravedad.',
        rel: ['peso-aparente', 'orbita-circular', 'gravedad-en-altura']
      },
      'rozamiento-estatico': {
        t: 'Rozamiento estático', tema: 'f23', exam: 'EPN',
        formula: [T`f_s \le \mu_s\,N`, T`f_{s,\text{máx}} = \mu_s\,N`],
        que: 'Es la fuerza que evita que algo empiece a resbalar. Vale lo necesario, hasta un máximo.',
        cuando: 'El cuerpo no resbala: está quieto, o rueda, o camina.',
        como: ['Halla cuánto hace falta para que no resbale, con suma de fuerzas cero.', 'Calcula el máximo con μs por N.', 'Si lo necesario es menor que el máximo, no se mueve.'],
        letras: [T`$\mu_s$: coeficiente estático, sin unidades.`, T`$N$: fuerza normal, en N.`],
        porque: 'El piso solo responde a lo que intentas. Si empujas poco, frena poco.',
        ejemplo: T`Baúl de $20\un{kg}$ con $\mu_s = 0{,}5$: máximo $0{,}5\cdot 200 = 100$ newtons. Si empujas con $30$, el rozamiento es $30$.`,
        error: 'Poner siempre el máximo, aunque se empuje poco.',
        truco: 'Estático: el necesario. Cinético: el fijo.',
        rel: ['rozamiento-cinetico', 'fuerza-normal', 'equilibrio', 'curva-plana']
      },
      'rozamiento-cinetico': {
        t: 'Rozamiento cinético', tema: 'f23', exam: 'EPN',
        formula: T`f_k = \mu_k\,N`,
        que: 'Es la fuerza que frena algo que ya resbala. No depende de la rapidez ni del área.',
        cuando: 'Las superficies resbalan una sobre otra.',
        como: ['Halla la normal con las fuerzas perpendiculares a la superficie.', 'Multiplica por μk.', 'Dibújala contraria al resbalón.'],
        letras: [T`$\mu_k$: coeficiente cinético, sin unidades. Casi siempre es menor que $\mu_s$.`],
        porque: 'Mientras más se aprietan las superficies, más se traban. Por eso depende de la normal.',
        ejemplo: T`Caja de $5\un{kg}$, $\mu_k = 0{,}3$, piso horizontal: $0{,}3\cdot 50 = 15$ newtons.`,
        error: 'Usar el peso en vez de la normal en una rampa, o cuando jalan hacia arriba.',
        rel: ['rozamiento-estatico', 'fuerza-normal', 'plano-con-rozamiento', 'segunda-ley']
      },
      'plano-con-rozamiento': {
        t: 'Bajar una rampa con rozamiento', tema: 'f23', exam: 'EPN',
        formula: T`a = g\,(\sen\theta - \mu_k\cos\theta)`,
        que: 'La parte del peso que resbala menos el rozamiento, para la masa.',
        cuando: 'El cuerpo baja resbalando y solo actúan peso, normal y rozamiento.',
        como: ['Normal: el peso por coseno.', 'Rozamiento: μk por la normal, hacia arriba de la rampa.', 'Segunda ley a lo largo de la rampa.'],
        porque: 'Todas las fuerzas llevan la masa. Al dividir, la masa se cancela.',
        ejemplo: T`A $53^{\circ}$ con $\mu_k = 0{,}5$: $10\cdot (0{,}8 - 0{,}5\cdot 0{,}6) = 5$, o sea $5\un{m/s^2}$.`,
        error: 'Sumar el rozamiento al bajar, o usar N = mg.',
        truco: 'Un bloque quieto empieza a resbalar cuando la tangente del ángulo pasa de μs.',
        rel: ['peso-en-plano', 'rozamiento-cinetico', 'segunda-ley']
      },
      'caida-con-aire': {
        t: 'Caer con aire y velocidad terminal', tema: 'f23', exam: 'EPN',
        formula: [T`a = \dfrac{m\,g - F_{aire}}{m}`, T`\text{terminal: } F_{aire} = m\,g,\ a = 0`],
        que: 'El aire frena más mientras más rápido caes. Llega un momento en que iguala al peso y la rapidez ya no cambia.',
        cuando: 'La caída es larga o el objeto es liviano y ancho: paracaídas, hojas, gotas.',
        como: ['Al soltar: aire cero, aceleración g.', 'Al ganar rapidez: el aire crece y la aceleración baja.', 'Cuando el aire iguala al peso: aceleración cero y rapidez constante.'],
        porque: 'Con más rapidez se choca con más aire cada segundo. La fuerza neta se va achicando.',
        ejemplo: T`$80\un{kg}$ de masa y $400\un{N}$ de aire: $\dfrac{800 - 400}{80} = 5$, o sea $5\un{m/s^2}$.`,
        error: 'Creer que velocidad terminal es detenerse. Sigue bajando, a rapidez constante.',
        truco: 'La aceleración baja mientras la rapidez sube. No son lo mismo.',
        rel: ['caida-libre', 'segunda-ley', 'equilibrio']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f21: [
        {
          t: 'La fuerza neta da la aceleración',
          para: 'Es la ley más usada de la Física. Con ella unes fuerzas y movimiento.',
          palabras: [['Fuerza neta', 'lo que queda al sumar todas las fuerzas con su signo.'], ['Aceleración', 'cuánto cambia la velocidad cada segundo.'], [T`$\sum F$`, 'se lee «suma de fuerzas». Es la fuerza neta.']],
          concreto: {
            t: T`Empujas un carrito de $2\un{kg}$ con $10\un{N}$. El rozamiento es $4\un{N}$. ¿Cómo se mueve?`,
            pasos: [
              p(T`Fuerza neta: $10 - 4 = 6$ newtons.`, '¿Por qué se resta?', 'El rozamiento va al contrario. Se come una parte de tu empujón.'),
              p(T`Reparte entre los kilogramos: $\dfrac{6}{2} = 3$. La aceleración es $3\un{m/s^2}$.`, '¿Por qué se divide para la masa?', 'La misma fuerza mueve menos a algo más pesado. Cada kilogramo recibe su parte.'),
              p(T`Rapidez a los $1, 2, 3\un{s}$: $3, 6, 9\un{m/s}$.`, '¿No debería ir a rapidez constante, si la fuerza es constante?', 'No. Fuerza constante da ACELERACIÓN constante. La rapidez crece sin parar.')
            ],
            cierre: T`Acelera a $3\un{m/s^2}$: gana $3\un{m/s}$ cada segundo.`
          },
          metodo: {
            t: T`$\sum F = m\,a$. Primero suma todas las fuerzas; después divide para la masa.`,
            pasos: [
              p('Suma solo las fuerzas de la línea del movimiento.', '¿Y el peso y la normal?', 'Son verticales. En un piso horizontal se anulan entre sí.'),
              p('La aceleración apunta igual que la fuerza neta.', '¿Y si el cuerpo va hacia el otro lado?', 'Entonces frena. La fuerza neta puede apuntar al contrario del movimiento.')
            ],
            conecta: T`En el carrito: $6 = 2\cdot 3$.`
          },
          ejemplo2: {
            cambia: 'ahora se conoce el movimiento y se busca la fuerza',
            t: T`Un auto de $1000\un{kg}$ pasa de $0$ a $20\un{m/s}$ en $10\un{s}$. ¿Qué fuerza neta actuó?`,
            pasos: [
              p(T`Aceleración: $\dfrac{20 - 0}{10} = 2$, o sea $2\un{m/s^2}$.`, '¿Por qué empezar por la aceleración?', 'Es el puente entre el movimiento y la fuerza. Aparece en las dos partes.'),
              p(T`Fuerza: $1000\cdot 2 = 2000$ newtons.`, '¿Es la fuerza del motor?', 'No. Es la neta: lo que empuja las llantas menos todas las resistencias.')
            ],
            cierre: T`La fuerza neta fue $2000\un{N}$.`
          },
          error: '«Más fuerza es más rapidez.» Más fuerza neta es más aceleración. Un auto rápido puede tener fuerza neta cero.',
          fichas: ['segunda-ley', 'fuerza-neta'],
          truco: 'Antes de dividir, pregunta: ¿ya resté lo que frena?',
          ahora: { q: T`Una caja de $5\un{kg}$ recibe $30\un{N}$ a la derecha y $10\un{N}$ a la izquierda. ¿Cuál es su aceleración?`, sol: [T`Neta: $30 - 10 = 20$ newtons.`, T`$\dfrac{20}{5} = 4$, o sea $4\un{m/s^2}$ hacia la derecha.`] }
        },
        {
          t: 'Dibujar fuerzas sin olvidar ni inventar',
          para: 'Con un buen dibujo, el problema casi se resuelve solo. Con uno malo, no hay cuenta que lo salve.',
          palabras: [['Diagrama de cuerpo libre', 'el dibujo de un cuerpo solo, con las fuerzas que actúan sobre él. Se abrevia DCL.'], ['Fuerza de contacto', 'la que necesita tocar: normal, rozamiento, tensión, empuje.'], ['Fuerza a distancia', 'la que actúa sin tocar. Aquí, solo el peso.']],
          concreto: {
            t: T`Jalas un trineo de $4\un{kg}$ sobre hielo liso con $50\un{N}$ a $37^{\circ}$ del suelo. ¿Qué fuerzas actúan y cuánto acelera?`,
            pasos: [
              p(T`Peso: $4\cdot 10 = 40$ newtons, hacia abajo.`, '¿Por qué va primero?', 'Es la única que actúa sin tocar. Está siempre.'),
              p('Lo tocan dos cosas: la cuerda (tensión) y el hielo (normal).', '¿Y el rozamiento?', 'El hielo es liso: aquí no hay.'),
              p(T`Horizontal: $50\cdot 0{,}8 = 40$ newtons. Aceleración: $\dfrac{40}{4} = 10$.`, T`¿Por qué no se usan los $50$?`, 'Parte del jalón va hacia arriba. Esa parte no lo mueve hacia adelante.')
            ],
            cierre: T`Son tres fuerzas y acelera a $10\un{m/s^2}$.`
          },
          metodo: {
            t: 'Aísla el cuerpo, pon el peso, busca los contactos y elige los ejes.',
            pasos: [
              p('A cada flecha pregúntale quién la hace.', '¿Qué se descarta así?', 'La «fuerza del movimiento» y la «fuerza ma». Nadie las hace: no se dibujan.'),
              p('Pon un eje en la dirección en que se mueve.', '¿Qué se gana?', 'Toda la aceleración queda en un solo eje. En el otro, la suma es cero.')
            ],
            conecta: T`En el trineo, vertical: $N + 50\cdot 0{,}6 = 40$, así que $N = 10\un{N}$.`
          },
          ejemplo2: {
            cambia: 'el cuerpo está en una rampa',
            t: T`Un bloque baja por una rampa lisa de $30^{\circ}$. ¿Qué fuerzas tiene y cuánto acelera?`,
            pasos: [
              p('Dos fuerzas: el peso y la normal.', '¿No hay una fuerza que lo empuja hacia abajo de la rampa?', 'Es una parte del peso, no una fuerza nueva. No se dibuja dos veces.'),
              p(T`A lo largo de la rampa: $m\,g\sen 30^{\circ} = m\,a$, así que $a = g\sen 30^{\circ}$.`, '¿Dónde quedó la masa?', 'Está en los dos lados y se cancela. Un bloque grande y uno pequeño bajan igual.'),
              p(T`$10\cdot 0{,}5 = 5$, o sea $5\un{m/s^2}$.`, '¿Cómo reviso?', T`Con $90^{\circ}$ caería libre: $10\cdot 1 = 10$. Con $0^{\circ}$ no se movería. $5$ está en el medio.`)
            ],
            cierre: T`Acelera a $5\un{m/s^2}$, sin importar su masa.`
          },
          error: 'Dibujar una fuerza hacia adelante «porque se mueve». Si nadie la hace, no existe.',
          fichas: ['dcl-metodo', 'peso-en-plano', 'fuerza-inclinada'],
          truco: 'Cuenta los contactos: cada cosa que toca al cuerpo hace una fuerza (el piso puede hacer dos).',
          ahora: { q: T`Un bloque baja por una rampa lisa de $37^{\circ}$. ¿Cuál es su aceleración? ($g = 10\un{m/s^2}$)`, sol: [T`$a = g\sen 37^{\circ}$.`, T`$10\cdot 0{,}6 = 6$, o sea $6\un{m/s^2}$.`] }
        },
        {
          t: 'Ascensores y poleas',
          para: 'Son los dos montajes clásicos. Los dos se resuelven con la misma ley, sin fórmulas nuevas.',
          palabras: [['Peso aparente', 'lo que marca una balanza: el empuje del piso.'], ['Polea', 'una rueda por donde pasa la cuerda. Cambia la dirección del jalón.'], ['Máquina de Atwood', 'dos cuerpos que cuelgan de la misma cuerda, uno a cada lado de una polea.']],
          concreto: {
            t: T`Pesas $600\un{N}$ (tu masa es $60\un{kg}$). El ascensor arranca hacia arriba a $2\un{m/s^2}$. ¿Qué marca la balanza?`,
            pasos: [
              p(T`Fuerza neta que necesitas: $60\cdot 2 = 120$ newtons hacia arriba.`, '¿De dónde sale?', 'De la segunda ley. Para acelerarte a ti hace falta esa fuerza.'),
              p(T`El piso debe cargar tu peso y además eso: $600 + 120 = 720$.`, '¿Por eso me siento más pesado?', 'Sí. Tu peso es el mismo, pero el piso te empuja más.')
            ],
            cierre: T`La balanza marca $720\un{N}$.`
          },
          metodo: {
            t: T`Escribe $\sum F = m\,a$ para cada cuerpo. Mira hacia dónde acelera, no hacia dónde va.`,
            pasos: [
              p(T`Acelera hacia arriba: $N = m(g + a)$. Hacia abajo: $N = m(g - a)$.`, '¿Y si sube frenando?', 'Acelera hacia abajo, aunque suba. La balanza marca menos.'),
              p('Con cuerdas: primero el conjunto, después un solo cuerpo.', '¿Por qué primero el conjunto?', 'La tensión jala a uno y frena al otro. En el conjunto se cancela y queda solo la aceleración.')
            ],
            conecta: T`En el ascensor: $60\cdot (10 + 2) = 720$.`
          },
          ejemplo2: {
            cambia: 'ahora hay dos cuerpos unidos por una cuerda',
            t: T`Un bloque de $6\un{kg}$ en una mesa lisa está unido a otro de $4\un{kg}$ que cuelga. Halla la aceleración y la tensión.`,
            pasos: [
              p(T`Lo que mueve al conjunto: el peso que cuelga, $4\cdot 10 = 40$ newtons.`, '¿Y el peso del otro bloque?', 'Lo sostiene la mesa. No ayuda ni estorba.'),
              p(T`Masa total: $6 + 4 = 10$. Aceleración: $\dfrac{40}{10} = 4$.`, T`¿Por qué se divide para los $10\un{kg}$?`, 'Esa fuerza tiene que mover a los dos bloques a la vez.'),
              p(T`Bloque de la mesa: lo jala solo la cuerda. $T = 6\cdot 4 = 24$ newtons.`, T`¿Por qué no son $40$?`, 'Si la cuerda jalara 40, el bloque que cuelga tendría fuerza neta cero. No aceleraría.')
            ],
            cierre: T`Aceleran a $4\un{m/s^2}$ y la tensión es $24\un{N}$.`
          },
          error: 'Creer que «sube» significa «marca más». Si sube frenando, la balanza marca menos.',
          fichas: ['peso-aparente', 'sistemas-ligados', 'segunda-ley'],
          truco: T`Comprueba con el otro cuerpo: $40 - 24 = 16$ y $4\cdot 4 = 16$. Coincide.`,
          ahora: { q: T`Dos pesas de $3\un{kg}$ y $2\un{kg}$ cuelgan de una polea. ¿Con qué aceleración se mueven? ($g = 10\un{m/s^2}$)`, sol: [T`Mueve la diferencia: $30 - 20 = 10$ newtons.`, T`Masa total $5\un{kg}$: $\dfrac{10}{5} = 2$, o sea $2\un{m/s^2}$.`] }
        }
      ],
      f22: [
        {
          t: 'Masa y peso no son lo mismo',
          para: 'En la calle decimos «peso 60 kilos». En el examen, esa frase cuesta puntos.',
          palabras: [['Masa', 'cuánta materia tiene un cuerpo. Se mide en kilogramos.'], ['Peso', 'la fuerza con que un planeta atrae a ese cuerpo. Se mide en newtons.'], [T`$g$`, T`cuántos newtons pesa cada kilogramo en ese lugar. En la Tierra, unos $10$.`]],
          concreto: {
            t: T`Tu masa es $60\un{kg}$. ¿Cuánto pesas en la Tierra y en la Luna?`,
            pasos: [
              p(T`Tierra: $60\cdot 10 = 600$ newtons.`, T`¿Qué significa el $10$?`, 'Que la Tierra jala con 10 newtons a cada kilogramo.'),
              p(T`Luna: $60\cdot 1{,}6 = 96$ newtons.`, '¿Adelgazaste?', T`No. Sigues con $60\un{kg}$ de materia. La Luna jala menos.`)
            ],
            cierre: T`Pesas $600\un{N}$ o $96\un{N}$, pero tu masa siempre es $60\un{kg}$.`
          },
          metodo: {
            t: T`$W = m\,g$, con la $g$ del lugar. La masa no se toca.`,
            pasos: [
              p('Mira la unidad: kg es masa, N es peso.', '¿Y si dan el peso y piden la masa?', T`Divide para $g$. Por ejemplo, $\dfrac{600}{10} = 60$.`),
              p('Balanza de platillos: compara masas. Báscula de resorte: mide fuerza.', '¿Qué pasa si las llevas a la Luna?', 'La de platillos marca igual: los dos lados pesan menos. La de resorte marca menos.')
            ],
            conecta: T`En la Luna, una báscula de resorte marcaría tus $96\un{N}$.`
          },
          ejemplo2: {
            cambia: 'se conoce el peso en otro planeta',
            t: T`Un robot pesa $185\un{N}$ en Marte, donde $g = 3{,}7\un{m/s^2}$. ¿Cuánto pesa en la Tierra?`,
            pasos: [
              p(T`Masa: $\dfrac{185}{3{,}7} = 50$ kilogramos.`, '¿Por qué hallar primero la masa?', 'Es lo único que no cambia en el viaje. Une los dos lugares.'),
              p(T`Peso en la Tierra: $50\cdot 10 = 500$ newtons.`, '¿Tiene sentido?', 'Sí. La Tierra jala casi el triple que Marte.')
            ],
            cierre: T`En la Tierra pesa $500\un{N}$.`
          },
          error: T`Escribir que pesa $60\un{kg}$. El kilogramo mide masa; el peso va en newtons.`,
          fichas: ['masa-y-peso'],
          truco: 'La masa viaja contigo. El peso se queda en cada planeta.',
          ahora: { q: T`Una roca tiene $20\un{kg}$ en la Tierra. ¿Cuáles son su masa y su peso en la Luna? ($g = 1{,}6\un{m/s^2}$)`, sol: [T`Masa: $20\un{kg}$, igual que aquí.`, T`Peso: $20\cdot 1{,}6 = 32$ newtons.`] }
        },
        {
          t: 'La gravedad baja con el cuadrado de la distancia',
          para: 'El examen casi nunca pide usar G. Pide saber qué pasa si cambian las masas o la distancia.',
          palabras: [['Gravitación', 'la atracción entre dos cuerpos por tener masa.'], ['Cuadrado inverso', 'al doble de distancia, la cuarta parte; al triple, la novena parte.'], [T`$r$`, 'la distancia entre los CENTROS de los dos cuerpos.']],
          concreto: {
            t: T`Dos asteroides se atraen con $36\un{N}$. Se alejan hasta el triple de distancia. ¿Con cuánta fuerza se atraen?`,
            pasos: [
              p(T`La distancia está al cuadrado: $3^2 = 9$.`, '¿Por qué al cuadrado?', 'La atracción se reparte en una esfera. Con el triple de radio, el área es nueve veces mayor.'),
              p(T`Está abajo en la fórmula, así que divide: $\dfrac{36}{9} = 4$.`, '¿Cómo sé que divide?', 'Más lejos, menos fuerza. Tiene que salir menor.')
            ],
            cierre: T`Se atraen con $4\un{N}$.`
          },
          metodo: {
            t: T`$F = G\,\dfrac{m_1 m_2}{r^2}$: las masas multiplican; la distancia al cuadrado divide.`,
            pasos: [
              p('Escribe solo los factores que cambian.', T`¿Y la $G$?`, 'Es la misma antes y después. No afecta la comparación.'),
              p('Mide siempre de centro a centro.', '¿Por qué no desde el suelo?', 'La Tierra atrae como si toda su masa estuviera en su centro.')
            ],
            conecta: T`En los asteroides, el factor fue $\dfrac{1}{3^2} = \dfrac19$.`
          },
          ejemplo2: {
            cambia: 'cambian una masa y la distancia a la vez',
            t: 'Una masa se multiplica por 8 y la distancia por 2. ¿Qué pasa con la fuerza?',
            pasos: [
              p(T`Arriba: $8$. Abajo: $2^2 = 4$.`, '¿Por qué solo se eleva la distancia?', 'En la fórmula, el cuadrado está solo sobre r.'),
              p(T`$\dfrac{8}{4} = 2$.`, '¿Qué significa?', 'La fuerza nueva es el doble de la de antes.')
            ],
            cierre: 'La fuerza se duplica.'
          },
          error: 'Dividir para 2 cuando la distancia se duplica. Se divide para 4.',
          fichas: ['gravitacion-universal', 'metodo-factor'],
          truco: 'r: al centro, al cuadrado y abajo.',
          ahora: { q: 'Las dos masas se duplican y la distancia también. ¿Qué pasa con la fuerza?', sol: [T`Arriba: $2\cdot 2 = 4$. Abajo: $2^2 = 4$.`, T`$\dfrac{4}{4} = 1$: no cambia.`] }
        },
        {
          t: 'Gravedad en otras alturas y planetas',
          para: 'Explica por qué los astronautas flotan aunque la gravedad no se acabó.',
          palabras: [['Radio terrestre', T`del centro al suelo: unos $6400\un{km}$. Se escribe $R_T$.`], ['Ingravidez', 'sentir peso cero porque todo cae junto.']],
          concreto: {
            t: T`Un satélite está a una altura igual al radio de la Tierra. ¿Cuánto vale $g$ ahí?`,
            pasos: [
              p(T`Distancia al centro: un radio hasta el suelo y otro hasta el satélite: $2R_T$.`, '¿Por qué no es un solo radio?', 'La altura se cuenta desde el suelo. Falta la parte del centro al suelo.'),
              p(T`El doble de distancia: $\dfrac{10}{2^2} = 2{,}5$.`, '¿No era cero allá arriba?', 'No. Baja, pero no desaparece.')
            ],
            cierre: T`$g$ vale $2{,}5\un{m/s^2}$.`
          },
          metodo: {
            t: T`Cuenta cuántos radios hay hasta el centro y divide $g$ para ese número al cuadrado.`,
            pasos: [
              p(T`Para otro planeta: $g$ se multiplica por el factor de la masa y se divide para el del radio al cuadrado.`, '¿De dónde sale?', T`De $g = \dfrac{G M}{R^2}$: es la misma ley, para un kilogramo en el suelo.`),
              p('Los astronautas flotan porque caen junto con su nave.', '¿Y la gravedad?', T`A $400\un{km}$: $\left(\dfrac{6400}{6800}\right)^2 \approx 0{,}89$. Queda el $89\,\%$.`)
            ],
            conecta: T`El satélite está a dos radios: por eso se divide para $4$.`
          },
          ejemplo2: {
            cambia: 'es otro planeta, con otra masa y otro radio',
            t: T`Un planeta tiene $8$ veces la masa de la Tierra y el doble de radio. ¿Cuánto pesa allí alguien de $50\un{kg}$?`,
            pasos: [
              p(T`Gravedad: $10\cdot \dfrac{8}{2^2} = 20$, o sea $20\un{m/s^2}$.`, T`¿Por qué el radio divide?`, 'En el suelo de un planeta más grande, estás más lejos de su centro.'),
              p(T`Peso: $50\cdot 20 = 1000$ newtons.`, '¿Y su masa?', T`Sigue en $50\un{kg}$.`)
            ],
            cierre: T`Pesa $1000\un{N}$, el doble que en la Tierra.`
          },
          error: '«En el espacio no hay gravedad.» Es la gravedad la que mantiene a la nave girando.',
          fichas: ['gravedad-en-altura', 'ingravidez', 'gravitacion-universal'],
          truco: 'Altura = 1 radio, divide para 4. Altura = 2 radios, divide para 9.',
          ahora: { q: T`¿Cuánto vale $g$ a una altura de dos radios terrestres? ($g = 10\un{m/s^2}$ en el suelo)`, sol: [T`Distancia al centro: $1 + 2 = 3$ radios.`, T`$\dfrac{10}{3^2} \approx 1{,}1$, o sea $1{,}1\un{m/s^2}$.`] }
        }
      ],
      f23: [
        {
          t: 'Rozamiento estático: responde solo lo necesario',
          para: 'Explica por qué un mueble no se mueve aunque lo empujes, y cómo puedes caminar.',
          palabras: [['Rozamiento estático', 'el que evita que algo empiece a resbalar.'], [T`$\mu_s$`, 'se lee «mu ese». Dice qué tan ásperas son dos superficies cuando no resbalan. No tiene unidades.'], ['Máximo', T`lo más que puede aguantar: $\mu_s N$.`]],
          concreto: {
            t: T`Un baúl de $20\un{kg}$ está quieto. Con $\mu_s = 0{,}5$, ¿cuánto vale el rozamiento si empujas con $30\un{N}$?`,
            pasos: [
              p(T`Máximo que aguanta: $0{,}5\cdot 200 = 100$ newtons.`, T`¿De dónde salen los $200$?`, T`Es la normal. En piso horizontal es igual al peso: $20\cdot 10 = 200$.`),
              p(T`Empujas $30$, menos que $100$: no se mueve.`, '¿Qué pasa si empujo 60?', T`Tampoco se mueve. Mientras no pases de $100$, el piso aguanta.`),
              p(T`Está quieto: el rozamiento iguala tu empujón, $30\un{N}$.`, T`¿Por qué no vale $100$?`, T`Si el piso empujara con $100$ y tú con $30$, el baúl se movería hacia ti. Eso nunca pasa.`)
            ],
            cierre: T`El rozamiento vale $30\un{N}$, no $100\un{N}$.`
          },
          metodo: {
            t: 'Calcula lo que hace falta para que no resbale. Compáralo con el máximo.',
            pasos: [
              p('Lo necesario sale de «suma de fuerzas igual a cero».', '¿Cuándo uso el máximo?', 'Solo cuando el problema dice «a punto de resbalar» o pide el límite.'),
              p('El rozamiento estático también puede empujar hacia adelante.', '¿Cuándo?', 'Al caminar: tu pie empuja el piso hacia atrás y el piso te empuja hacia adelante.')
            ],
            conecta: T`En el baúl: lo necesario, $30$; el máximo, $100$. Aguanta.`
          },
          ejemplo2: {
            cambia: 'el bloque está quieto en una rampa',
            t: T`Un bloque de $10\un{kg}$ está quieto en una rampa de $37^{\circ}$. ¿Cuánto vale el rozamiento?`,
            pasos: [
              p(T`La parte del peso que resbala: $100\cdot 0{,}6 = 60$ newtons.`, '¿Por qué seno?', 'Es la parte a lo largo de la rampa. Seno resbala, coseno aprieta.'),
              p(T`Está quieto: el rozamiento es $60\un{N}$, hacia arriba de la rampa.`, T`¿No hace falta $\mu_s$?`, 'No. Está quieto: el rozamiento vale justo lo necesario.')
            ],
            cierre: T`Vale $60\un{N}$, hacia arriba de la rampa.`
          },
          error: T`Escribir siempre $\mu_s N$. Eso es el máximo, no lo que vale en cada caso.`,
          fichas: ['rozamiento-estatico', 'equilibrio'],
          truco: 'Estático: el necesario. Cinético: el fijo.',
          ahora: { q: T`Un sofá de $40\un{kg}$ con $\mu_s = 0{,}4$. Lo empujas con $90\un{N}$. ¿Se mueve? ¿Cuánto vale el rozamiento?`, sol: [T`Máximo: $0{,}4\cdot 400 = 160$ newtons.`, T`$90$ es menor que $160$: no se mueve y el rozamiento vale $90\un{N}$.`] }
        },
        {
          t: 'Rozamiento cinético: ya resbala',
          para: 'Cuando algo resbala, el rozamiento tiene un valor fijo. Con él hallas aceleraciones y frenados.',
          palabras: [['Rozamiento cinético', 'el que frena algo que ya resbala.'], [T`$\mu_k$`, 'se lee «mu ka». Casi siempre es menor que el estático: cuesta más arrancar que seguir.']],
          concreto: {
            t: T`El mismo baúl de $20\un{kg}$, con $\mu_k = 0{,}3$. Lo empujas con $120\un{N}$ y resbala. ¿Cuánto acelera?`,
            pasos: [
              p(T`Rozamiento: $0{,}3\cdot 200 = 60$ newtons.`, '¿Cambia si va más rápido?', 'No. En este modelo no depende de la rapidez ni del área.'),
              p(T`Neta: $120 - 60 = 60$. Aceleración: $\dfrac{60}{20} = 3$.`, '¿Por qué ahora sí se mueve?', T`$120$ pasa del máximo estático, que era $100$. Una vez que arranca, frena solo con $60$.`)
            ],
            cierre: T`Acelera a $3\un{m/s^2}$.`
          },
          metodo: {
            t: T`Halla la normal, multiplica por $\mu_k$ y usa la segunda ley.`,
            pasos: [
              p('La normal no siempre es mg.', '¿Cuándo cambia?', 'En una rampa es mg por coseno. Si jalan hacia arriba, es menor.'),
              p('El rozamiento apunta contra el resbalón.', '¿Y si nadie lo empuja?', T`Es la única fuerza horizontal: el cuerpo frena con $a = \mu_k\,g$.`)
            ],
            conecta: T`En el baúl, la normal era $200\un{N}$ por estar en piso horizontal.`
          },
          ejemplo2: {
            cambia: 'el bloque baja por una rampa',
            t: T`Un bloque baja por una rampa de $53^{\circ}$ con $\mu_k = 0{,}5$. ¿Cuánto acelera?`,
            pasos: [
              p(T`Resbala con $g\sen 53^{\circ} = 10\cdot 0{,}8 = 8$ por cada kilogramo.`, '¿Por qué «por cada kilogramo»?', 'La masa está en todas las fuerzas y se cancela. Puedes hacer la cuenta con un kilogramo.'),
              p(T`Rozamiento por kilogramo: $0{,}5\cdot 10\cdot 0{,}6 = 3$.`, T`¿Por qué aparece el $0{,}6$?`, 'Es el coseno de 53°. La normal es solo la parte del peso que aprieta.'),
              p(T`$8 - 3 = 5$, o sea $5\un{m/s^2}$.`, '¿Por qué se resta?', 'Baja resbalando y el rozamiento apunta hacia arriba de la rampa.')
            ],
            cierre: T`Acelera a $5\un{m/s^2}$ hacia abajo.`
          },
          error: 'Usar N = mg en una rampa. Ahí la normal es menor: solo la parte del peso que aprieta.',
          fichas: ['rozamiento-cinetico', 'plano-con-rozamiento', 'segunda-ley'],
          truco: 'Primero la normal, después el rozamiento, al final la aceleración. Siempre en ese orden.',
          ahora: { q: T`Una caja resbala sola en un piso con $\mu_k = 0{,}2$. ¿Con qué aceleración frena? ($g = 10\un{m/s^2}$)`, sol: [T`Solo el rozamiento actúa en horizontal: $\mu_k m g = m a$.`, T`$0{,}2\cdot 10 = 2$: frena a $2\un{m/s^2}$.`] }
        },
        {
          t: 'Caer con aire: la velocidad terminal',
          para: 'Aquí se separa quien entiende fuerza, aceleración y rapidez de quien las confunde.',
          palabras: [['Resistencia del aire', 'la fuerza con que el aire frena. Crece con la rapidez y con el área.'], ['Velocidad terminal', 'la rapidez que ya no cambia, porque el aire iguala al peso.']],
          concreto: {
            t: T`Un paracaidista de $80\un{kg}$ salta. Su peso es $800\un{N}$. ¿Cómo cambia su aceleración?`,
            pasos: [
              p(T`Al saltar: aire $0$. Aceleración: $\dfrac{800 - 0}{80} = 10$.`, '¿Por qué el aire empieza en cero?', 'Todavía no se mueve. Sin rapidez, no choca con el aire.'),
              p(T`Más rápido: aire $400$. Aceleración: $\dfrac{800 - 400}{80} = 5$.`, '¿Va más lento?', 'No. Va más rápido que antes, pero gana rapidez más despacio.'),
              p(T`Aire $800$: aceleración $\dfrac{800 - 800}{80} = 0$.`, '¿Se detiene?', 'No. Deja de ganar rapidez. Sigue bajando siempre igual.')
            ],
            cierre: 'La aceleración baja de 10 a 0, mientras la rapidez sube hasta la terminal.'
          },
          metodo: {
            t: T`$a = \dfrac{m\,g - F_{aire}}{m}$. Haz la cuenta en cada momento de la caída.`,
            pasos: [
              p('Separa tres columnas: fuerza neta, aceleración y rapidez.', '¿Por qué separarlas?', 'La fuerza neta y la aceleración bajan juntas. La rapidez hace lo contrario: sube.'),
              p('Al abrir el paracaídas, el aire supera al peso.', '¿Entonces sube?', 'No. Va bajando y frena, hasta una rapidez terminal más pequeña.')
            ],
            conecta: T`En el salto: aceleraciones $10$, $5$ y $0$.`
          },
          ejemplo2: {
            cambia: 'se comparan dos esferas iguales por fuera y de distinta masa',
            t: T`Dos esferas del mismo tamaño, de $1\un{kg}$ y $4\un{kg}$, caen en el aire desde muy alto. ¿Cuál llega a mayor rapidez?`,
            pasos: [
              p(T`La de $1\un{kg}$ deja de acelerar cuando el aire llega a $10\un{N}$. La otra, cuando llega a $40\un{N}$.`, '¿Por qué esos números?', 'Son sus pesos. La velocidad terminal llega cuando el aire los iguala.'),
              p('Para tener más aire en contra hay que ir más rápido: la pesada alcanza mayor rapidez.', '¿No caían todas igual?', 'Sin aire, sí. Con aire, la más liviana se queda sin fuerza neta antes.')
            ],
            cierre: T`La de $4\un{kg}$ llega a mayor rapidez y toca el suelo primero.`
          },
          error: '«Velocidad terminal es detenerse.» Lo que vale cero es la aceleración, no la velocidad.',
          fichas: ['caida-con-aire', 'peso-no-importa-al-caer', 'equilibrio'],
          truco: 'Fuerza neta y aceleración van de la mano. La rapidez va por su cuenta.',
          ahora: { q: T`Un saco de $50\un{kg}$ cae y el aire lo frena con $200\un{N}$. ¿Cuál es su aceleración? ($g = 10\un{m/s^2}$)`, sol: [T`Neta: $500 - 200 = 300$ newtons.`, T`$\dfrac{300}{50} = 6$, o sea $6\un{m/s^2}$ hacia abajo.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f21-1': {
        piden: 'La aceleración que producen dos fuerzas opuestas.', f: 'segunda-ley',
        pasos: [
          p('Suma las fuerzas de la línea del movimiento, con su signo.', '¿Por qué no aparecen el peso y la normal?', 'Son verticales y se anulan. No empujan de lado.'),
          p('Divide la fuerza neta para la masa.', '¿Por qué la masa divide?', 'La misma fuerza acelera menos a un cuerpo con más masa.'),
          p('Pon los números.', '¿Hacia dónde acelera?', 'Hacia donde apunta la fuerza mayor.')
        ],
        truco: 'Primero la fuerza neta, después la división. Nunca al revés.',
        si: { dcl: 'Usaste una sola fuerza. Pero la otra también actúa: hay que restarla.', 'vec-suma': 'Sumaste las dos fuerzas. Pero apuntan a lados contrarios.', despeje: 'Dividiste la masa para la fuerza. Es al revés: fuerza para masa.' }
      },
      'f21-2': {
        piden: 'La aceleración cuando se jala con una cuerda inclinada.', f: 'fuerza-inclinada',
        pasos: [
          p('Usa solo la parte horizontal de la fuerza.', '¿Qué hace la otra parte?', 'Jala hacia arriba. Le quita carga al piso, pero no hace avanzar.'),
          p('Divide para la masa.', '¿Por qué coseno?', 'La horizontal es el lado que toca el ángulo.'),
          p('Pon los números.', '¿Cómo reviso?', 'Tiene que salir menos que si jalaran horizontal con toda la fuerza.')
        ],
        truco: 'Con piso liso no necesitas el peso ni la normal.',
        si: { 'cos-sen': 'Usaste la parte vertical. La que hace avanzar es la horizontal, con coseno.', componentes: 'Usaste toda la fuerza. Pero está inclinada: solo una parte hace avanzar.', despeje: 'Multiplicaste por la masa. La aceleración es fuerza para masa.' }
      },
      'f21-3': {
        piden: 'La aceleración de un bloque que baja una rampa lisa.', f: 'peso-en-plano',
        pasos: [
          p('A lo largo de la rampa solo actúa una parte del peso.', '¿Y la normal?', 'Es perpendicular a la rampa. No acelera ni frena.'),
          p('La masa está en los dos lados: se cancela.', '¿Un bloque más pesado no baja más rápido?', 'Lo jalan más, pero también cuesta más moverlo. Baja igual.'),
          p('Multiplica g por el seno.', '¿Por qué seno?', T`En piso plano no resbala: $\sen 0^{\circ} = 0$.`)
        ],
        truco: 'El resultado siempre está entre 0 y g.',
        si: { 'cos-sen': 'Usaste coseno. Esa es la parte que aprieta contra la rampa.', componentes: 'Usaste toda la gravedad. Eso sería caer en vertical, sin rampa.', 'masa-peso': 'Dejaste la masa. Pero se cancela en los dos lados.' }
      },
      'f21-4': {
        piden: 'Lo que marca la báscula: la fuerza con que el piso empuja a la persona.', f: 'peso-aparente',
        pasos: [
          p('Escribe la segunda ley en vertical, con el signo de la aceleración.', '¿Cómo sé el signo?', 'Mira hacia dónde acelera, no hacia dónde va. Frenar al subir es acelerar hacia abajo.'),
          p('Deja sola la normal.', '¿Qué cambia con el signo?', 'Si acelera hacia arriba, se suma a g. Si acelera hacia abajo, se resta.'),
          p('Pon los números.', '¿Cómo reviso?', 'Si acelera hacia arriba, sale más que el peso. Si acelera hacia abajo, menos.')
        ],
        truco: 'Recuerda un ascensor real: al arrancar hacia arriba te sientes más pesado.',
        si: { 'normal-mg': 'Diste el peso. Pero el ascensor acelera: el piso empuja más o menos que eso.', signo: 'Cambiaste el signo de la aceleración. Mira hacia dónde acelera, no hacia dónde se mueve.', dcl: 'Diste solo masa por aceleración. Eso es la fuerza neta, no lo que marca la báscula.' }
      },
      'f21-5': q => {
        const at = /Atwood/.test(q.q), te = pide(q, 'T');
        return {
          piden: te ? 'La fuerza con que jala la cuerda.' : 'La aceleración con que se mueven los dos bloques.', f: 'sistemas-ligados',
          pasos: [
            p('Escribe la segunda ley de cada bloque, por separado.', '¿Por qué los dos tienen la misma aceleración?', 'La cuerda no se estira. Si uno avanza un metro, el otro también.'),
            p('Suma las dos ecuaciones: la tensión se cancela.', '¿Qué queda?', at ? 'La diferencia de pesos, que mueve a la masa total.' : 'El peso del que cuelga, que mueve a los dos bloques.'),
            p('Calcula la aceleración y, con ella, la tensión.', '¿Por qué la tensión no es igual al peso del que baja?', 'Si fuera igual, ese bloque no aceleraría.')
          ],
          truco: 'Comprueba la tensión con el otro bloque. Tiene que dar lo mismo.',
          si: { 'masa-total': 'Usaste mal las masas. La fuerza que mueve se divide para la masa de TODOS los bloques.', 'tension-peso': 'Pusiste la tensión igual a un peso. Pero entonces ese bloque no aceleraría.', despeje: 'Dividiste para una sola masa, o al revés. Los dos bloques se mueven juntos.', dcl: 'Dejaste fuera una de las fuerzas. Dibuja cada bloque por separado.' }
        };
      },
      'f21-6': {
        piden: 'Cómo es la fuerza neta o el movimiento en esa situación.', f: 'segunda-ley',
        metodo: 'La fuerza neta y la aceleración siempre van juntas: misma dirección, y si una es cero, la otra también.',
        pasos: [
          p('Pregunta cómo cambia la velocidad: ¿crece, baja o sigue igual?', '¿Por qué no preguntar hacia dónde va?', 'La fuerza no dice hacia dónde va. Dice hacia dónde CAMBIA la velocidad.'),
          p('La fuerza neta apunta hacia ese cambio.', '¿Y al frenar?', 'La velocidad baja: la fuerza neta apunta al contrario del movimiento.')
        ],
        truco: 'Velocidad constante, fuerza neta cero. Aunque suba.',
        si: { 'fuerza-mov': 'Buscaste la fuerza en el sentido del movimiento. Pero la fuerza neta sigue a la aceleración.', impetu: 'Supusiste que el movimiento guarda una fuerza. Busca quién la hace.', 'roz-contra-mov': 'Supusiste que el rozamiento siempre frena. Aquí evita que resbale y empuja hacia adelante.', 'fuerza-prop-v': 'Supusiste que la fuerza da rapidez. Pero da aceleración.' }
      },
      'f21-7': {
        piden: 'La rapidez al final de la rampa.', f: 'peso-en-plano',
        pasos: [
          p('Hacen falta dos leyes: una da la aceleración y otra la rapidez.', '¿Por qué dos?', 'La segunda ley no habla de distancias. La ecuación sin tiempo, sí.'),
          p('Halla la aceleración y despeja la rapidez.', '¿Por qué la velocidad inicial es cero?', 'Se suelta desde el reposo.'),
          p('Pon los números y saca la raíz.', '¿Qué distancia se usa?', 'La que recorre: el largo de la rampa, no su altura.')
        ],
        truco: 'Atajo con energía: v = √(2gh), con h igual al largo por el seno.',
        si: { 'cos-sen': 'Usaste coseno. La parte que resbala lleva seno.', componentes: 'Usaste toda la gravedad. En la rampa solo acelera una parte.', cuadrado: 'Te faltó sacar la raíz.' }
      },
      'f21-8': {
        piden: 'La fuerza neta que hace falta para ganar esa rapidez.', f: 'segunda-ley',
        pasos: [
          p('Escribe las dos fórmulas: aceleración y fuerza.', '¿Por qué dos?', 'El problema da un movimiento y pide una fuerza. La aceleración las une.'),
          p('Pasa la rapidez a m/s y halla la aceleración.', '¿Por qué convertir?', 'El tiempo está en segundos y la fuerza se mide en newtons, que usan metros y segundos.'),
          p('Multiplica por la masa.', '¿Es la fuerza del motor?', 'Es la neta: lo que empuja menos lo que frena.')
        ],
        truco: 'Movimiento → aceleración → fuerza. La aceleración siempre es el puente.',
        si: { kmh: 'Usaste los km/h sin convertir. Divide para 3,6 primero.', 'normal-mg': 'Diste el peso. Pero piden la fuerza que lo acelera de lado.', dcl: 'Multiplicaste la masa por la rapidez. Falta dividir para el tiempo.' }
      },
      'f22-1': q => (pide(q, 'W') ? {
        piden: 'El peso en otro lugar.', f: 'masa-y-peso',
        pasos: [
          p('Peso es masa por la gravedad de ese lugar.', T`¿Qué $g$ se usa?`, 'La del lugar donde está ahora, no la de la Tierra.'),
          p('Multiplica.', '¿Y la masa cambió?', 'No. Es la misma en cualquier parte.')
        ],
        truco: 'Mira la unidad que piden: newtons es peso, kilogramos es masa.',
        si: { 'masa-peso': 'Confundiste masa y peso, o usaste la gravedad de la Tierra. El peso es masa por la g del lugar.' }
      } : {
        piden: 'La masa en otro lugar.', f: 'masa-y-peso',
        pasos: [
          p('La masa no cambia con el lugar.', '¿Por qué no se multiplica por g?', 'Eso daría el peso, que es una fuerza. La masa es cuánta materia hay, y viaja completa.')
        ],
        truco: 'Si preguntan masa, la respuesta ya está en el enunciado.',
        si: { 'masa-peso': 'Hiciste una cuenta con g. Pero la masa no depende de la gravedad.' }
      }),
      'f22-2': {
        piden: 'Qué cambia y qué no cambia con el lugar.', f: 'masa-y-peso',
        metodo: 'La masa es fija. El peso depende de la gravedad, y la gravedad baja al alejarse del centro.',
        pasos: [
          p('Separa las dos cantidades: ¿hablan de masa o de peso?', '¿Cómo las distingo?', 'La masa es materia, en kilogramos. El peso es un jalón, en newtons.'),
          p('Masa: igual en todas partes. Peso: cambia con g.', '¿Qué mide cada balanza?', 'La de platillos compara masas. La de resorte mide la fuerza con que la jalan.')
        ],
        truco: 'La masa viaja contigo; el peso lo pone cada planeta.',
        si: { 'masa-peso': 'Trataste masa y peso como si fueran lo mismo. Solo el peso cambia con el lugar.', 'orbita-sin-g': 'Supusiste que no hay gravedad. En la Luna sí hay, más débil.' }
      },
      'f22-3': q => ({
        piden: pide(q, 'W') ? 'El peso a esa altura.' : 'La gravedad a esa altura.', f: 'gravedad-en-altura',
        pasos: [
          p('Halla la distancia al centro: radio más altura.', '¿Por qué desde el centro?', 'La Tierra atrae como si toda su masa estuviera en su centro.'),
          p('Divide g para el cuadrado de esas veces.', '¿Por qué al cuadrado?', 'La gravedad se reparte en una esfera. Su área crece con el cuadrado de la distancia.'),
          p(pide(q, 'W') ? 'Calcula g y multiplícala por la masa.' : 'Calcula.', '¿Puede dar cero?', 'No. Baja mucho al alejarse, pero nunca llega a cero.')
        ],
        truco: 'Altura de 1 radio: divide para 4. Altura de 2 radios: divide para 9.',
        si: { cuadrado: 'Dividiste sin elevar al cuadrado.', 'h-r': 'Mediste desde el suelo. Hay que sumar el radio de la Tierra.', 'orbita-sin-g': 'Supusiste que arriba no hay gravedad. Es menor, pero no cero.', 'masa-peso': 'Diste la masa o la gravedad en vez del peso.' }
      }),
      'f22-4': {
        piden: 'La fuerza nueva comparada con la anterior.', f: 'gravitacion-universal',
        metodo: 'Pon cada factor en su lugar: las masas arriba, la distancia abajo y al cuadrado.',
        pasos: [
          p('Arriba: multiplica los factores de las masas.', '¿Y si cambian las dos masas?', 'Se multiplican los dos factores. Cada masa cuenta.'),
          p('Abajo: eleva al cuadrado el factor de la distancia.', '¿Por qué abajo?', 'Más lejos, menos fuerza. Tiene que dividir.')
        ],
        truco: 'r: al centro, al cuadrado y abajo.',
        si: { cuadrado: 'No elevaste la distancia, elevaste una masa, o pusiste la distancia arriba.' }
      },
      'f22-5': {
        piden: 'El peso de una persona en otro planeta.', f: 'gravitacion-universal',
        pasos: [
          p('Compara la gravedad del planeta con la de la Tierra.', '¿Por qué comparar y no calcular?', 'Así G y los números enormes se cancelan. Solo quedan las veces.'),
          p('Multiplica por el factor de la masa y divide para el del radio al cuadrado.', '¿Por qué el radio divide?', 'En el suelo de un planeta más grande, estás más lejos de su centro.'),
          p('Con esa gravedad, halla el peso.', '¿Cambia la masa?', 'No. Usa la misma masa que en la Tierra.')
        ],
        truco: 'Haz primero solo los factores, sin unidades.',
        si: { cuadrado: 'No elevaste al cuadrado el factor del radio.', 'masa-peso': 'Diste la masa en vez del peso. Falta multiplicar por g.' }
      },
      'f22-6': {
        piden: 'La gravedad del planeta, sacada de la gráfica peso–masa.', f: 'pendiente-fisica',
        pasos: [
          p('Peso es masa por g: g es la pendiente de la recta.', '¿Por qué la pendiente?', 'Dice cuántos newtons aumenta el peso por cada kilogramo. Eso es g.'),
          p('Elige un punto y divide peso para masa.', '¿Aquí se puede dividir directo?', 'Sí. La recta sale del origen: sin masa, no hay peso.')
        ],
        truco: 'Mira las unidades: N dividido para kg es lo mismo que m/s².',
        si: { 'graf-altura': 'Leíste un valor del eje sin dividir para la masa.', despeje: 'Dividiste la masa para el peso. Es al revés.' }
      },
      'f23-1': {
        piden: 'La fuerza de rozamiento mientras resbala.', f: 'rozamiento-cinetico',
        pasos: [
          p('Halla la normal y escribe la fórmula del rozamiento.', '¿Por qué primero la normal?', 'El rozamiento depende de cuánto se aprietan las superficies.'),
          p('Multiplica el coeficiente por la normal.', '¿El rozamiento depende de la rapidez?', 'En este modelo, no. Vale lo mismo rápido o lento.')
        ],
        truco: 'Con un coeficiente menor que 1, el rozamiento es menor que el peso.',
        si: { 'masa-peso': 'Usaste la masa en lugar del peso. Falta multiplicar por g.', 'normal-mg': 'Diste la normal. Falta multiplicarla por el coeficiente.', despeje: 'Dividiste para el coeficiente. Se multiplica.' }
      },
      'f23-2': {
        piden: 'El coeficiente de rozamiento.', f: 'rozamiento-cinetico',
        pasos: [
          p('Velocidad constante: el empuje es igual al rozamiento.', '¿Por qué son iguales?', 'La velocidad no cambia. La fuerza neta es cero.'),
          p('Deja solo el coeficiente.', '¿Qué dice ese número?', 'Qué parte del peso hace falta para arrastrarlo.'),
          p('Pon los números.', '¿Por qué no tiene unidades?', 'Son newtons divididos para newtons. Se cancelan.')
        ],
        truco: 'Si empujas con menos que el peso, el coeficiente sale menor que 1.',
        si: { despeje: 'Dividiste al revés: peso para empuje.', 'masa-peso': 'Dividiste para la masa. Hay que usar el peso, en newtons.' }
      },
      'f23-3': {
        piden: 'Cuánto resbala hasta detenerse.', f: 'mruv-sin-tiempo',
        pasos: [
          p('El rozamiento es la única fuerza horizontal: da la aceleración.', '¿Dónde quedó la masa?', 'Está en el rozamiento y en la segunda ley. Se cancela.'),
          p('Usa la ecuación sin tiempo y deja sola la distancia.', '¿Por qué esa?', 'No dan ni piden el tiempo.'),
          p('Pon los números.', '¿Y si fuera al doble de rapidez?', 'Resbalaría cuatro veces más: la rapidez está al cuadrado.')
        ],
        truco: 'Una caja llena y una vacía resbalan la misma distancia.',
        si: { mitad: 'Olvidaste el 2 del denominador.', cuadrado: 'No elevaste la rapidez.', 'masa-peso': 'Olvidaste la g. La aceleración es el coeficiente por g.' }
      },
      'f23-4': q => (/camina/.test(q.q) ? {
        piden: 'La fuerza que te hace avanzar al caminar.', f: 'rozamiento-estatico', metodo: 'Busca qué te toca: solo el piso. Él te empuja.',
        pasos: [
          p('Tu pie empuja el piso hacia atrás.', '¿Cómo se nota?', 'En hielo o jabón el pie se va hacia atrás. Ese era el empujón.'),
          p('El piso te empuja hacia adelante, con rozamiento estático.', '¿El rozamiento no frena siempre?', 'No. Se opone a que el PIE resbale. Por eso apunta hacia adelante.')
        ],
        truco: 'Sin rozamiento no se puede caminar. Entonces no puede ser lo que te frena.',
        si: { 'roz-contra-mov': 'Pusiste el rozamiento hacia atrás. Pero evita que el pie resbale hacia atrás: empuja hacia adelante.', 'fuerza-mov': 'Pusiste una fuerza que viene de ti mismo. Pero para acelerar hace falta que otro cuerpo te empuje.', 'normal-mg': 'La normal es vertical: no puede empujarte hacia adelante.' }
      } : {
        piden: 'Cuánto vale el rozamiento cuando el cuerpo no se mueve.', f: 'rozamiento-estatico', metodo: 'No se mueve: el rozamiento vale justo lo necesario para equilibrar.',
        pasos: [
          p('Halla la fuerza que intenta moverlo.', '¿Cuál es?', 'Tu empujón en el piso, o la parte del peso que resbala en una rampa.'),
          p('El rozamiento es igual y contrario.', T`¿No es $\mu_s N$?`, 'Ese es el máximo que aguanta. Solo vale eso cuando está a punto de resbalar.')
        ],
        truco: 'Estático: el necesario. Cinético: el fijo.',
        si: { 'estatico-max': 'Diste el máximo. Pero el rozamiento estático solo responde lo necesario.', 'normal-mg': 'Diste el peso o la normal. El rozamiento equilibra lo que intenta moverlo.', 'cos-sen': 'Usaste coseno. La parte del peso que resbala lleva seno.' }
      }),
      'f23-5': {
        piden: 'La aceleración cuando se jala y hay rozamiento.', f: 'rozamiento-cinetico',
        pasos: [
          p('Halla la normal y escribe la segunda ley.', '¿Por qué el rozamiento lleva signo menos?', 'Va contra el resbalón. Le quita fuerza al jalón.'),
          p('Deja sola la aceleración.', '¿Qué representa la parte de arriba?', 'La fuerza neta: lo que jala menos lo que frena.'),
          p('Pon los números.', '¿Cómo reviso?', 'Tiene que salir menos que sin rozamiento.')
        ],
        truco: 'Orden fijo: normal, rozamiento, neta, aceleración.',
        si: { dcl: 'Olvidaste el rozamiento. Dividiste toda la fuerza para la masa.', signo: 'Sumaste el rozamiento. Pero frena: se resta.', 'masa-peso': 'Usaste la masa en vez del peso para el rozamiento.' }
      },
      'f23-6': q => (/abre el paraca/.test(q.q) ? {
        piden: 'Qué pasa justo después de abrir el paracaídas.', f: 'caida-con-aire', metodo: 'Compara el aire con el peso antes y después de abrirlo.',
        pasos: [
          p('Antes: el aire igualaba al peso.', '¿Qué cambia al abrir?', 'El área. Con más área, el aire frena mucho más a la misma rapidez.'),
          p('Después: el aire supera al peso y la fuerza neta apunta hacia arriba.', '¿Entonces sube?', 'No. Venía bajando. Frena hasta que las dos fuerzas vuelven a ser iguales.')
        ],
        truco: 'Fuerza neta hacia arriba, mientras baja, es frenar.',
        si: { 'fuerza-mov': 'Supusiste que se mueve hacia donde apunta la fuerza neta, o que nada cambia. Pero la fuerza neta solo cambia su rapidez.', 'masa-peso': 'El peso no cambia. Lo que cambia es la fuerza del aire.' }
      } : {
        piden: 'Qué pasa cuando la curva de rapidez se vuelve horizontal.', f: 'caida-con-aire', metodo: 'Línea horizontal en v–t es rapidez constante: aceleración cero.',
        pasos: [
          p('La rapidez ya no cambia: la aceleración es cero.', '¿Se detuvo?', 'No. Su rapidez es alta y constante. Estaría quieto si la línea estuviera en cero.'),
          p('Entonces la fuerza neta es cero: el aire iguala al peso.', '¿Desapareció el peso?', 'No. Hay una fuerza igual en contra.')
        ],
        truco: 'Horizontal en v–t: fuerzas en empate.',
        si: { 'terminal-quieto': 'Supusiste que se detuvo. Pero la línea horizontal está arriba, no en cero.', 'fuerza-mov': 'Supusiste que una fuerza gana porque se mueve. Pero a rapidez constante empatan.', 'masa-peso': 'El peso no cambia durante la caída.' }
      }),
      'f23-7': {
        piden: 'La aceleración al bajar una rampa con rozamiento.', f: 'plano-con-rozamiento',
        pasos: [
          p('Normal: la parte del peso que aprieta. Después, la segunda ley a lo largo de la rampa.', '¿Por qué la normal no es mg?', 'La rampa solo sostiene la parte que la aprieta. El resto resbala.'),
          p('La masa se cancela.', '¿Por qué el rozamiento resta?', 'El bloque baja, así que el rozamiento apunta hacia arriba de la rampa.'),
          p('Pon los números.', '¿Cómo reviso?', 'Tiene que salir menor que g por seno, que es sin rozamiento.')
        ],
        truco: 'Haz la cuenta para un kilogramo: resbala g·sen θ y frena μ·g·cos θ.',
        si: { 'cos-sen': 'Cambiaste seno por coseno. Seno resbala, coseno aprieta.', dcl: 'Olvidaste el rozamiento.', signo: 'Sumaste el rozamiento. Pero frena la bajada: se resta.' }
      },
      'f23-8': {
        piden: 'La aceleración en un momento de la caída, con la fuerza del aire conocida.', f: 'caida-con-aire',
        pasos: [
          p('Halla el peso y resta la fuerza del aire.', '¿Por qué se resta?', 'El peso jala hacia abajo y el aire empuja hacia arriba.'),
          p('Divide la fuerza neta para la masa.', '¿Por qué no es 10, si está cayendo?', T`$10\un{m/s^2}$ es solo sin aire. Aquí el aire le quita una parte.`)
        ],
        truco: 'El resultado siempre está entre 0 y g mientras gana rapidez.',
        si: { 'pesado-cae': 'Usaste g. Pero eso solo vale sin aire.', dcl: 'Usaste solo la fuerza del aire. Falta el peso.', signo: 'Sumaste el aire al peso. Pero apuntan a lados contrarios.' }
      },
      'f23-9': {
        piden: 'Cómo cambian la fuerza neta, la aceleración y la rapidez durante la caída.', f: 'caida-con-aire',
        metodo: 'Sigue la cadena: más rapidez, más aire, menos fuerza neta, menos aceleración.',
        pasos: [
          p('Mientras gana rapidez, el aire empuja más y la fuerza neta baja.', '¿El peso cambia?', 'No. Lo que crece es la fuerza del aire.'),
          p('Con menos fuerza neta hay menos aceleración, pero la rapidez sigue subiendo.', '¿Cómo puede subir si acelera menos?', 'Todavía acelera hacia abajo. Gana rapidez, solo que cada segundo gana menos.')
        ],
        truco: 'Fuerza neta y aceleración bajan juntas. La rapidez sube.',
        si: { 'fuerza-prop-v': 'Supusiste que la rapidez sigue a la fuerza. Pero la fuerza neta manda sobre la aceleración.', 'terminal-quieto': 'Supusiste que al final se detiene. Pero la rapidez queda alta y constante.' }
      },
      'f23-10': {
        piden: 'Cuál llega primero cuando sí hay aire, o cuando no lo hay.', f: 'caida-con-aire',
        metodo: 'Pregunta primero si hay aire. Sin aire empatan; con aire, la más liviana se frena antes.',
        pasos: [
          p('Busca en el enunciado: ¿aire o vacío?', '¿Por qué cambia todo?', 'Sin aire solo actúa el peso y la masa se cancela. Con aire aparece otra fuerza que no se cancela.'),
          p('Con aire: la de menos masa llega antes al empate entre peso y aire.', '¿Y después del empate?', 'Ya no gana rapidez. La más pesada sigue acelerando y llega primero.')
        ],
        truco: 'Mismo tamaño, misma fuerza del aire a la misma rapidez. Lo que cambia es el peso.',
        si: { 'pesado-cae': 'Revisa si hay aire. Sin aire la masa no importa; con aire, sí.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
