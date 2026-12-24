/* Rumbo · Física, Unidad 3, primera parte (f31–f33): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u3.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const inc = q => (q.s && q.s.incog) || '';

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'trabajo': {
        t: 'Trabajo de una fuerza', tema: 'f31', exam: 'EPN',
        formula: T`W = F\,d\cos\theta`,
        que: 'Es la energía que una fuerza le da o le quita a un cuerpo mientras se mueve.',
        cuando: 'La fuerza es constante y el cuerpo se desplaza.',
        como: ['Halla el ángulo entre la fuerza y el desplazamiento.', 'Multiplica fuerza, distancia y coseno.', 'Revisa el signo: a favor, positivo; en contra, negativo.'],
        letras: [T`$F$: fuerza, en N.`, T`$d$: distancia recorrida, en m.`, T`$\theta$: ángulo entre la fuerza y el movimiento.`, T`$W$: trabajo, en joules (J).`],
        porque: 'Solo la parte de la fuerza que va en la línea del movimiento le cambia la energía.',
        ejemplo: T`Jalas con $50\un{N}$ a $37^{\circ}$ durante $10\un{m}$: $50\cdot 10\cdot 0{,}8 = 400$ joules.`,
        error: 'Olvidar el ángulo, o decir que hay trabajo si nada se mueve.',
        truco: 'Coseno manda: 0° da todo, 90° da cero, 180° da negativo.',
        rel: ['signo-del-trabajo', 'componentes-con-angulo', 'trabajo-energia-cinetica']
      },
      'signo-del-trabajo': {
        t: 'Signo del trabajo', tema: 'f31', exam: 'EPN',
        que: 'Dice si la fuerza le da energía al cuerpo o se la quita.',
        cuando: 'Preguntan si el trabajo es positivo, negativo o cero.',
        como: ['Dibuja la flecha del desplazamiento.', 'Dibuja la flecha de la fuerza.', 'Compara hacia dónde apuntan.'],
        tabla: { cab: ['La fuerza va', 'Trabajo', 'Ejemplo'], filas: [['a favor', 'positivo', 'el peso al caer'], ['en contra', 'negativo', 'el rozamiento al frenar'], ['perpendicular', 'cero', 'la normal en el piso'], ['no hay desplazamiento', 'cero', 'sostener una pesa']] },
        porque: 'Una fuerza de lado cambia la dirección, no la rapidez. No le da ni le quita energía.',
        ejemplo: 'Bajas una caja despacio: tu mano empuja hacia arriba y la caja baja. Tu trabajo es negativo.',
        error: 'Pensar que cansarse es hacer trabajo. Una mesa sostiene un libro sin gastar nada.',
        rel: ['trabajo', 'fuerza-conservativa']
      },
      'trabajo-area': {
        t: 'Trabajo en una gráfica F–x', tema: 'f31', exam: 'EPN',
        formula: T`W = \text{área entre la gráfica y el eje } x`,
        que: 'Cuando la fuerza cambia, el trabajo es el área bajo la gráfica de fuerza contra posición.',
        cuando: 'Dan una gráfica con la fuerza en el eje vertical y la posición en el horizontal.',
        como: ['Parte la figura en rectángulos y triángulos.', 'Rectángulo: base por altura.', 'Triángulo: base por altura, para 2.', 'Suma. Lo que está bajo el eje resta.'],
        porque: 'Altura por base es fuerza por distancia. Eso es trabajo.',
        ejemplo: T`Triángulo de $4\un{m}$ y $10\un{N}$: $\dfrac{4\cdot 10}{2} = 20$ joules.`,
        error: 'Usar la fuerza máxima por toda la distancia.',
        rel: ['trabajo', 'area-bajo-curva', 'trabajo-energia-cinetica']
      },
      'potencia': {
        t: 'Potencia', tema: 'f31', exam: 'EPN',
        formula: [T`P = \dfrac{W}{t}`, T`P = F\,v`],
        que: 'Es la rapidez con que se hace un trabajo: cuántos joules por segundo.',
        cuando: 'Aparece el tiempo, o algo se mueve a rapidez constante empujado por una fuerza.',
        como: ['Halla el trabajo.', 'Divide para el tiempo en segundos.', 'Si va a rapidez constante, multiplica fuerza por rapidez.'],
        letras: [T`$P$: potencia, en watts (W). Un watt es un joule por segundo.`],
        porque: 'Subir la misma carga en la mitad del tiempo pide el doble de potencia, con el mismo trabajo.',
        ejemplo: T`Subes $80\un{N}$ a $1{,}5\un{m}$ en $2\un{s}$: $\dfrac{80\cdot 1{,}5}{2} = 60$ watts.`,
        error: 'Confundir la W de trabajo con la W de watt, o dejar los minutos.',
        rel: ['trabajo', 'eficiencia', 'kwh']
      },
      'eficiencia': {
        t: 'Eficiencia', tema: 'f31', exam: 'EPN',
        formula: [T`\eta = \dfrac{\text{útil}}{\text{entra}}`, T`\text{entra} = \text{útil} + \text{perdida}`],
        que: 'Es la parte de la energía que entra y se aprovecha.',
        cuando: 'Hay motores, bombas, focos o centrales, y un porcentaje.',
        como: ['Pasa el porcentaje a decimal: 80 % es 0,8.', 'Para lo útil, multiplica lo que entra por la eficiencia.', 'Para lo que entra, divide lo útil para la eficiencia.'],
        letras: [T`$\eta$: eficiencia. Se lee «eta». No tiene unidades.`],
        porque: 'La energía no desaparece. Lo que no se aprovecha se vuelve, casi todo, calor.',
        ejemplo: T`Entran $500\un{J}$ y salen $400\un{J}$ útiles: $\dfrac{400}{500} = 0{,}8$, es decir, 80 %.`,
        error: 'Invertir la fracción. Si pasa de 100 %, está al revés.',
        rel: ['potencia', 'cadena-de-energia']
      },
      'energia-cinetica': {
        t: 'Energía cinética', tema: 'f32', exam: 'EPN',
        formula: T`E_c = \tfrac12\,m\,v^2`,
        que: 'Es la energía de lo que se mueve.',
        cuando: 'Hablan de masa y rapidez, o preguntan qué pasa si cambia la rapidez.',
        como: ['Pasa la rapidez a m/s.', 'Elévala al cuadrado.', 'Multiplica por la masa y divide para 2.'],
        letras: [T`$E_c$: energía cinética, en J.`, T`$v$: rapidez, en m/s.`],
        porque: 'Para ganar rapidez hay que empujar durante más distancia. Al doble de rapidez, la distancia es cuatro veces mayor.',
        ejemplo: T`$2\un{kg}$ a $6\un{m/s}$: $\dfrac{2\cdot 6^2}{2} = 36$ joules.`,
        error: 'No elevar la rapidez al cuadrado.',
        truco: 'Doble rapidez, 4 veces la energía. Triple, 9 veces.',
        rel: ['trabajo-energia-cinetica', 'prop-cuadratica', 'momento-lineal']
      },
      'trabajo-energia-cinetica': {
        t: 'Teorema del trabajo y la energía cinética', tema: 'f32', exam: 'EPN',
        formula: T`W_{\text{neto}} = \tfrac12\,m\,v_f^2 - \tfrac12\,m\,v_i^2`,
        que: 'El trabajo de todas las fuerzas juntas es igual a lo que cambia la energía cinética.',
        cuando: 'Dan fuerza, distancia y rapidez, y no hablan de tiempo.',
        como: ['Suma los trabajos de todas las fuerzas, con signo.', 'Escribe la energía cinética final menos la inicial.', 'Iguala y despeja.'],
        porque: 'Es la segunda ley escrita sin el tiempo. Lo que te empujan en el camino se queda como rapidez.',
        ejemplo: T`$9\un{N}$ durante $4\un{m}$ sobre $2\un{kg}$ quieto: $36 = \dfrac{2\cdot v^2}{2}$, así que $v = 6\un{m/s}$.`,
        error: 'Usar el trabajo de una sola fuerza, o escribir (v − v₀)².',
        rel: ['trabajo', 'energia-cinetica', 'mruv-sin-tiempo', 'distancia-de-frenado']
      },
      'distancia-de-frenado': {
        t: 'Distancia de frenado', tema: 'f32', exam: 'EPN',
        formula: T`d = \dfrac{v^2}{2\,\mu_k\,g}`,
        que: 'Son los metros que resbala un cuerpo hasta detenerse.',
        cuando: 'El piso es horizontal, las ruedas van bloqueadas y no se cuenta el aire.',
        como: ['Pasa la rapidez a m/s.', 'Elévala al cuadrado.', 'Divide para 2 por el coeficiente por g.'],
        porque: 'El rozamiento tiene que quitar toda la energía cinética. Con 4 veces más energía, hacen falta 4 veces más metros.',
        ejemplo: T`$10\un{m/s}$ con $\mu_k = 0{,}5$: $\dfrac{10^2}{2\cdot 0{,}5\cdot 10} = 10$ metros. A $20\un{m/s}$: $40$ metros.`,
        error: 'Creer que con el doble de rapidez se frena en el doble de distancia.',
        truco: 'La masa se cancela: un camión y un auto que resbalan igual frenan en lo mismo.',
        rel: ['trabajo-energia-cinetica', 'rozamiento-cinetico', 'prop-cuadratica']
      },
      'energia-potencial-gravitatoria': {
        t: 'Energía potencial por altura', tema: 'f33', exam: 'EPN',
        formula: T`E_p = m\,g\,h`,
        que: 'Es la energía guardada por estar en alto.',
        cuando: 'Algo sube, baja o está a cierta altura, cerca del suelo.',
        como: ['Escoge el nivel cero. Casi siempre, el punto más bajo.', 'Mide la altura desde ahí, en metros.', 'Multiplica masa, g y altura.'],
        letras: [T`$E_p$: energía potencial, en J.`, T`$h$: altura sobre el nivel elegido, en m.`],
        porque: 'Es el trabajo que hizo quien lo subió. Al bajar, el peso lo devuelve.',
        ejemplo: T`$10\un{kg}$ a $3\un{m}$: $10\cdot 10\cdot 3 = 300$ joules.`,
        error: 'Cambiar de nivel cero a mitad del problema.',
        truco: 'El cero lo eliges tú. Lo que importa es la diferencia de alturas.',
        rel: ['trabajo-del-peso', 'conservacion-energia-mecanica', 'masa-y-peso']
      },
      'trabajo-del-peso': {
        t: 'Trabajo del peso', tema: 'f33', exam: 'EPN',
        formula: [T`W_{\text{peso}} = m\,g\,(h_i - h_f)`, T`\text{rampa: } h = L\sen\theta`],
        que: 'Depende solo de cuánto sube o baja. El camino no importa.',
        cuando: 'Algo baja o sube por una rampa, una escalera o en vertical.',
        como: ['Halla la altura que cambia, no el largo del camino.', 'Multiplica por el peso.', 'Si baja, positivo. Si sube, negativo.'],
        porque: 'El peso es vertical. Los movimientos de lado no cuentan para él.',
        ejemplo: T`Maleta de $100\un{N}$ a $3\un{m}$: en vertical, $100\cdot 3 = 300$; por rampa lisa de $6\un{m}$ empujando con $50\un{N}$, $50\cdot 6 = 300$.`,
        error: 'Usar el largo de la rampa como altura.',
        rel: ['energia-potencial-gravitatoria', 'fuerza-conservativa', 'peso-en-plano']
      },
      'ley-de-hooke': {
        t: 'Ley de Hooke: fuerza de un resorte', tema: 'f33', exam: 'EPN',
        formula: T`F = k\,x`,
        que: 'Un resorte jala o empuja más mientras más lo deformas. Al doble de estirón, el doble de fuerza.',
        cuando: 'Hay un resorte que no se ha dañado.',
        como: ['Mide cuánto se estiró o se comprimió, desde su largo natural.', 'Pásalo a metros.', 'Multiplica por la constante.'],
        letras: [T`$k$: constante del resorte, en N/m. Más grande, más duro.`, T`$x$: cuánto se deformó, en m.`],
        porque: T`$k$ dice cuántos newtons hacen falta por cada metro de estirón.`,
        ejemplo: T`$k = 200\un{N/m}$ estirado $0{,}1\un{m}$: $200\cdot 0{,}1 = 20$ newtons.`,
        error: 'Usar el largo total del resorte en vez de lo que se deformó.',
        rel: ['energia-elastica', 'prop-directa']
      },
      'energia-elastica': {
        t: 'Energía de un resorte', tema: 'f33', exam: 'EPN',
        formula: T`E_e = \tfrac12\,k\,x^2`,
        que: 'Es la energía guardada en un resorte estirado o comprimido.',
        cuando: 'Un resorte lanza algo o está deformado.',
        como: ['Pasa la deformación a metros.', 'Elévala al cuadrado.', 'Multiplica por la constante y divide para 2.'],
        porque: 'La fuerza empieza en cero y crece hasta kx. El trabajo es el área de ese triángulo: base por altura para 2.',
        ejemplo: T`$k = 200\un{N/m}$ y $0{,}1\un{m}$: $\dfrac{200\cdot 0{,}1^2}{2} = 1$ joule. Con $0{,}2\un{m}$: $4$ joules.`,
        error: 'Dejar los centímetros. Al elevar al cuadrado, el error se multiplica por 10 000.',
        rel: ['ley-de-hooke', 'conservacion-energia-mecanica', 'trabajo-area']
      },
      'fuerza-conservativa': {
        t: 'Fuerzas conservativas', tema: 'f33', exam: 'EPN',
        que: 'Son las que devuelven la energía. Su trabajo no depende del camino.',
        cuando: 'Preguntan si una fuerza es conservativa o si el camino importa.',
        como: ['Imagina un viaje de ida y vuelta.', 'Si recuperas toda la energía, es conservativa.', 'Si algo quedó caliente, no lo es.'],
        tabla: { cab: ['Conservativas', 'No conservativas'], filas: [['peso', 'rozamiento'], ['fuerza de un resorte', 'resistencia del aire'], ['fuerza eléctrica', 'empuje de una mano']] },
        porque: 'El peso quita al subir lo mismo que da al bajar. El rozamiento quita en los dos viajes.',
        ejemplo: 'Lanzas una pelota y vuelve a tu mano: el trabajo total del peso es cero.',
        error: 'Creer que por un camino más largo el peso trabaja más.',
        rel: ['trabajo-del-peso', 'conservacion-energia-mecanica', 'energia-con-rozamiento']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f31: [
        {
          t: 'Trabajo: empujar y que se mueva',
          para: 'Es la puerta a la energía. En Física, «trabajo» no significa cansarse.',
          palabras: [['Trabajo', 'la energía que una fuerza le da o le quita a un cuerpo al moverse.'], ['Joule (J)', 'el trabajo de un newton durante un metro.'], ['Desplazamiento', 'hacia dónde y cuánto se movió.']],
          concreto: {
            t: T`Una mochila pesa $80\un{N}$. La levantas $1{,}5\un{m}$ y después caminas $10\un{m}$ por un pasillo. ¿Cuánto trabajo hace tu mano sobre ella?`,
            pasos: [
              p(T`Al levantarla: $80\cdot 1{,}5 = 120$ joules.`, '¿Por qué se multiplica?', 'Más fuerza o más distancia es más energía entregada.'),
              p(T`Al caminar: $0$ joules.`, '¿Por qué cero, si me canso?', 'Tu mano empuja hacia arriba y la mochila va de lado. No le das energía. El cansancio está en tus músculos.')
            ],
            cierre: T`En total, $120\un{J}$: solo cuenta la subida.`
          },
          metodo: {
            t: T`$W = F\,d\cos\theta$, con $\theta$ entre la fuerza y el movimiento.`,
            pasos: [
              p('El coseno se queda con la parte de la fuerza que ayuda.', '¿Qué vale en los casos típicos?', T`A favor, $\cos 0^{\circ} = 1$. De lado, $\cos 90^{\circ} = 0$. En contra, $\cos 180^{\circ} = -1$.`),
              p('El signo dice si da o quita energía.', '¿Qué significa trabajo negativo?', 'Que esa fuerza le quita energía al cuerpo, como el rozamiento al frenar.')
            ],
            conecta: T`En el pasillo, el ángulo era $90^{\circ}$: por eso dio cero.`
          },
          ejemplo2: {
            cambia: 'la fuerza está inclinada',
            t: T`Jalas una maleta con $50\un{N}$ a $37^{\circ}$ del piso, durante $10\un{m}$. ¿Cuánto trabajo haces?`,
            pasos: [
              p(T`Parte que ayuda: $50\cdot 0{,}8 = 40$ newtons.`, '¿Y la otra parte?', 'Jala hacia arriba. La maleta no sube: esa parte no trabaja.'),
              p(T`$40\cdot 10 = 400$ joules.`, '¿Cómo reviso?', T`Tiene que ser menos que jalando horizontal: $50\cdot 10 = 500$.`)
            ],
            cierre: T`Haces $400\un{J}$ de trabajo.`
          },
          error: '«Sostener una pesa es hacer trabajo.» Sin desplazamiento, el trabajo sobre la pesa es cero.',
          fichas: ['trabajo', 'signo-del-trabajo', 'trabajo-area'],
          truco: 'Dibuja dos flechas: fuerza y movimiento. Si forman esquina recta, cero.',
          ahora: { q: T`El rozamiento, de $20\un{N}$, frena una caja durante $4\un{m}$. ¿Cuánto trabajo hace?`, sol: ['Va en contra: el signo es negativo.', T`$-20\cdot 4 = -80$ joules.`] }
        },
        {
          t: 'Potencia: el mismo trabajo, más rápido',
          para: 'Es lo que dicen los focos, los motores y las duchas eléctricas en su etiqueta.',
          palabras: [['Potencia', 'joules que se entregan en cada segundo.'], ['Watt (W)', 'un joule por segundo.'], ['Kilowatt (kW)', T`$1000$ watts.`]],
          concreto: {
            t: T`Subes a un segundo piso, $4\un{m}$ más arriba. Pesas $500\un{N}$. Una vez tardas $10\un{s}$ y otra $5\un{s}$. ¿Qué cambia?`,
            pasos: [
              p(T`Trabajo: $500\cdot 4 = 2000$ joules, las dos veces.`, '¿Corriendo no es más trabajo?', 'No. Subiste el mismo peso a la misma altura.'),
              p(T`Potencia lenta: $\dfrac{2000}{10} = 200$ watts.`, '¿Qué significa?', 'Que entregaste 200 joules en cada segundo.'),
              p(T`Potencia rápida: $\dfrac{2000}{5} = 400$ watts.`, '¿Por qué el doble?', 'El mismo trabajo en la mitad del tiempo.')
            ],
            cierre: 'El trabajo es igual. La potencia se duplica.'
          },
          metodo: {
            t: T`$P = \dfrac{W}{t}$, con el tiempo en segundos.`,
            pasos: [
              p(T`Si se mueve a rapidez constante: $P = F\,v$.`, '¿De dónde sale?', 'Trabajo es fuerza por distancia. Distancia para tiempo es rapidez.'),
              p(T`Pasa los km/h a m/s antes de usarla.`, '¿Por qué?', 'Un watt es un newton por un metro cada segundo.')
            ],
            conecta: T`En la escalera: $\dfrac{500\cdot 4}{10} = 200$.`
          },
          ejemplo2: {
            cambia: 'ahora es un auto a rapidez constante',
            t: T`Un auto va a $72\un{km/h}$ y las resistencias suman $600\un{N}$. ¿Qué potencia entrega el motor a las ruedas?`,
            pasos: [
              p(T`Rapidez: $\dfrac{72}{3{,}6} = 20$ metros por segundo.`, '¿Por qué dividir para 3,6?', 'Un kilómetro son 1000 metros y una hora son 3600 segundos.'),
              p(T`$600\cdot 20 = 12000$ watts.`, T`¿Por qué se usan los $600\un{N}$?`, 'Va a rapidez constante. El motor empuja justo lo que las resistencias frenan.')
            ],
            cierre: T`Entrega $12\un{kW}$.`
          },
          error: '«Más potente hace más trabajo.» Hace el mismo trabajo en menos tiempo.',
          fichas: ['potencia', 'trabajo'],
          truco: 'Pregunta «¿cuántos joules por segundo?». Eso es la potencia.',
          ahora: { q: T`Una grúa sube $1000\un{N}$ a $6\un{m}$ en $12\un{s}$. ¿Qué potencia entrega?`, sol: [T`Trabajo: $1000\cdot 6 = 6000$ joules.`, T`$\dfrac{6000}{12} = 500$ watts.`] }
        },
        {
          t: 'Eficiencia: cuánto se aprovecha',
          para: 'Ninguna máquina aprovecha todo. Con una fracción sabes cuánto se va en calor.',
          palabras: [['Energía útil', 'la que hace lo que querías.'], ['Energía perdida', 'la que se transforma en algo que no querías, casi siempre calor.'], ['Eficiencia', 'la parte útil del total.']],
          concreto: {
            t: T`A un motor le entran $500\un{J}$ y entrega $400\un{J}$ de movimiento. ¿Cuál es su eficiencia?`,
            pasos: [
              p(T`$\dfrac{400}{500} = 0{,}8$, es decir, 80 %.`, '¿Por qué lo útil va arriba?', 'Es una parte del total. La parte va arriba y el total, abajo.'),
              p(T`Lo que falta: $500 - 400 = 100$ joules.`, '¿Desaparecieron?', 'No. Tócalo: está caliente. Se volvieron calor y ruido.')
            ],
            cierre: 'Aprovecha el 80 % y el 20 % se va en calor.'
          },
          metodo: {
            t: T`$\eta = \dfrac{\text{útil}}{\text{entra}}$. Con porcentajes, pasa primero a decimal.`,
            pasos: [
              p('Si buscas lo útil, multiplica por la eficiencia.', '¿Por qué multiplicar?', 'Buscas una parte del total. Sale menor.'),
              p('Si buscas lo que entra, divide para la eficiencia.', '¿Por qué dividir?', 'Buscas el total a partir de la parte. Sale mayor.')
            ],
            conecta: T`En el motor: $0{,}8\cdot 500 = 400$.`
          },
          ejemplo2: {
            cambia: 'se conoce lo útil y se busca lo que entra',
            t: T`Una bomba con eficiencia de 60 % entrega $300\un{W}$ al agua. ¿Cuánta potencia consume?`,
            pasos: [
              p(T`60 % es $0{,}6$. Entonces $\dfrac{300}{0{,}6} = 500$ watts.`, '¿Por qué sale más grande?', 'Lo que entra siempre es más que lo que se aprovecha.'),
              p(T`Pierde $500 - 300 = 200$ watts.`, '¿Cómo reviso?', T`$\dfrac{300}{500} = 0{,}6$. Correcto.`)
            ],
            cierre: T`Consume $500\un{W}$.`
          },
          error: 'Dividir al revés. Una eficiencia de más de 100 % no existe.',
          fichas: ['eficiencia', 'potencia'],
          truco: '¿Tiene que salir menor? Multiplica. ¿Mayor? Divide.',
          ahora: { q: T`Un motor recibe $800\un{W}$ con eficiencia de 75 %. ¿Cuánto entrega y cuánto pierde?`, sol: [T`Útil: $0{,}75\cdot 800 = 600$ watts.`, T`Pierde: $800 - 600 = 200$ watts.`] }
        }
      ],
      f32: [
        {
          t: 'La energía de lo que se mueve',
          para: 'Explica por qué un poco más de rapidez es mucho más peligroso.',
          palabras: [['Energía cinética', 'la energía que tiene un cuerpo por moverse.'], [T`$E_c$`, 'su símbolo. Se mide en joules.']],
          concreto: {
            t: T`Un carrito de $2\un{kg}$ va a $3\un{m/s}$ y después a $6\un{m/s}$. ¿Cuánta energía cinética tiene en cada caso?`,
            pasos: [
              p(T`A $3\un{m/s}$: $\dfrac{2\cdot 3^2}{2} = 9$ joules.`, '¿Qué se eleva al cuadrado?', 'Solo la rapidez. La masa no.'),
              p(T`A $6\un{m/s}$: $\dfrac{2\cdot 6^2}{2} = 36$ joules.`, '¿No era el doble?', T`No: $\dfrac{36}{9} = 4$ veces. La rapidez está al cuadrado.`)
            ],
            cierre: 'Con el doble de rapidez, tiene cuatro veces la energía.'
          },
          metodo: {
            t: T`$E_c = \tfrac12\,m\,v^2$, con la rapidez en m/s.`,
            pasos: [
              p('Con el doble de masa, el doble de energía.', '¿Por qué la masa no cuadruplica?', 'No está al cuadrado en la fórmula.'),
              p('Nunca es negativa.', '¿Y si va hacia la izquierda?', 'La rapidez al cuadrado siempre sale positiva. La energía no tiene dirección.')
            ],
            conecta: T`En el carrito: $9$ y $36$ joules.`
          },
          ejemplo2: {
            cambia: 'la rapidez viene en km/h',
            t: T`Un auto de $1000\un{kg}$ va a $36\un{km/h}$. ¿Cuánta energía cinética tiene?`,
            pasos: [
              p(T`$\dfrac{36}{3{,}6} = 10$ metros por segundo.`, '¿Qué pasa si no convierto?', 'El error también se eleva al cuadrado: sale casi 13 veces más.'),
              p(T`$\dfrac{1000\cdot 10^2}{2} = 50000$ joules.`, '¿Cómo se dice eso?', 'Son 50 kilojoules.')
            ],
            cierre: T`Tiene $50\un{kJ}$.`
          },
          error: 'Creer que al doble de rapidez le toca el doble de energía. Le toca el cuádruple.',
          fichas: ['energia-cinetica', 'prop-cuadratica'],
          truco: 'Doble, cuádruple. Triple, nueve veces. La mitad, un cuarto.',
          ahora: { q: T`Una bola de $4\un{kg}$ va a $5\un{m/s}$. ¿Cuál es su energía cinética?`, sol: [T`$\dfrac{4\cdot 5^2}{2} = \dfrac{100}{2} = 50$.`, T`Tiene $50\un{J}$.`] }
        },
        {
          t: 'Trabajo neto: el atajo sin tiempo',
          para: 'Une fuerzas y rapidez en un solo paso, sin aceleración ni tiempo.',
          palabras: [['Trabajo neto', 'la suma de los trabajos de todas las fuerzas, con signo.'], ['Teorema', 'una afirmación que se puede demostrar y usar siempre.']],
          concreto: {
            t: T`Un carrito de $2\un{kg}$ está quieto. Una fuerza neta de $9\un{N}$ lo empuja durante $4\un{m}$. ¿A qué rapidez llega?`,
            pasos: [
              p(T`Trabajo: $9\cdot 4 = 36$ joules.`, '¿A dónde va esa energía?', 'Se queda en el carrito, como movimiento.'),
              p(T`Entonces $\dfrac{2\cdot v^2}{2} = 36$, o sea $v^2 = 36$.`, '¿Por qué se igualan?', 'Partió de cero. Toda su energía cinética es el trabajo recibido.'),
              p(T`$v = \sqrt{36} = 6$ metros por segundo.`, '¿Hacía falta la aceleración?', 'No. Tampoco el tiempo. Por eso es un atajo.')
            ],
            cierre: T`Llega a $6\un{m/s}$.`
          },
          metodo: {
            t: T`$W_{\text{neto}} = \tfrac12 m v_f^2 - \tfrac12 m v_i^2$.`,
            pasos: [
              p('Suma los trabajos: positivos los que ayudan, negativos los que frenan.', '¿Por qué todos?', 'La rapidez cambia por el efecto de todas las fuerzas juntas.'),
              p('Si ya se movía, resta la energía inicial.', '¿Puedo restar las rapideces y elevar?', 'No. Primero se eleva cada una y después se resta.')
            ],
            conecta: T`En el carrito, la energía inicial era cero: $36 = 36 - 0$.`
          },
          ejemplo2: {
            cambia: 'hay rozamiento y ya venía en movimiento',
            t: T`Una caja de $4\un{kg}$ va a $2\un{m/s}$. La empujan con $20\un{N}$ durante $4\un{m}$ y el rozamiento es $8\un{N}$. ¿A qué rapidez llega?`,
            pasos: [
              p(T`Trabajo neto: $20\cdot 4 - 8\cdot 4 = 48$ joules.`, '¿Por qué se resta?', 'El rozamiento va en contra: quita energía.'),
              p(T`Energía inicial: $\dfrac{4\cdot 2^2}{2} = 8$ joules.`, '¿Para qué hace falta?', 'Lo que gana se suma a lo que ya tenía.'),
              p(T`Final: $8 + 48 = 56 = 2v^2$, así que $v^2 = 28$ y $v \approx 5{,}3\un{m/s}$.`, T`¿De dónde sale el $2v^2$?`, T`Es $\dfrac{4\cdot v^2}{2}$: la mitad de la masa por la rapidez al cuadrado.`)
            ],
            cierre: T`Llega a unos $5{,}3\un{m/s}$.`
          },
          error: 'Usar solo el trabajo de tu fuerza y olvidar el del rozamiento.',
          fichas: ['trabajo-energia-cinetica', 'trabajo', 'energia-cinetica'],
          truco: 'Si no hay tiempo en el enunciado, piensa en energía.',
          ahora: { q: T`Una fuerza neta de $25\un{N}$ empuja un cuerpo de $4\un{kg}$, quieto, durante $2\un{m}$. ¿Qué rapidez alcanza?`, sol: [T`Trabajo: $25\cdot 2 = 50$ joules.`, T`$\dfrac{4\cdot v^2}{2} = 50$, así que $v^2 = 25$ y $v = 5\un{m/s}$.`] }
        },
        {
          t: 'Frenar: doble rapidez, cuatro veces la distancia',
          para: 'Es pregunta frecuente y te puede salvar la vida al manejar.',
          palabras: [['Distancia de frenado', 'los metros desde que se aplican los frenos hasta detenerse.']],
          concreto: {
            t: T`Un auto resbala con $\mu_k = 0{,}5$. ¿En cuánto se detiene si va a $10\un{m/s}$? ¿Y a $20\un{m/s}$?`,
            pasos: [
              p(T`A $10$: $\dfrac{10^2}{2\cdot 0{,}5\cdot 10} = 10$ metros.`, '¿De dónde sale la fórmula?', 'El rozamiento quita toda la energía cinética. Se igualan los dos y la masa se cancela.'),
              p(T`A $20$: $\dfrac{20^2}{2\cdot 0{,}5\cdot 10} = 40$ metros.`, '¿Por qué no 20?', 'Hay cuatro veces más energía y la misma fuerza para quitarla. Hacen falta cuatro veces más metros.')
            ],
            cierre: T`$10\un{m}$ y $40\un{m}$: doble rapidez, cuatro veces la distancia.`
          },
          metodo: {
            t: T`$F\,d = \tfrac12 m v^2$: la fuerza de freno por la distancia es la energía que hay que quitar.`,
            pasos: [
              p('Pregunta qué cambió: ¿rapidez, masa o fuerza?', '¿Cómo afecta cada una?', 'La rapidez, al cuadrado. La masa, igual. La fuerza, al revés.'),
              p('Si resbala, la fuerza es el rozamiento y la masa se cancela.', '¿Y si los frenos hacen la misma fuerza?', 'Entonces la masa sí importa: un camión cargado tarda más metros.')
            ],
            conecta: T`En el auto, solo cambió la rapidez: $2^2 = 4$.`
          },
          ejemplo2: {
            cambia: 'ahora cambia el piso, no la rapidez',
            t: T`Un auto que resbala en seco se detiene en $12\un{m}$. En mojado, el coeficiente es la mitad. ¿En cuánto se detiene con la misma rapidez?`,
            pasos: [
              p('La fuerza que frena es la mitad.', '¿Y la energía que hay que quitar?', 'Es la misma: ni la masa ni la rapidez cambiaron.'),
              p(T`Necesita el doble de metros: $12\cdot 2 = 24$.`, '¿Por qué el doble y no cuatro veces?', 'El coeficiente no está al cuadrado. Solo la rapidez.')
            ],
            cierre: T`Se detiene en $24\un{m}$.`
          },
          error: '«Doble rapidez, doble frenado.» Es cuatro veces.',
          fichas: ['distancia-de-frenado', 'trabajo-energia-cinetica', 'prop-cuadratica'],
          truco: 'Busca el factor de la rapidez y elévalo al cuadrado. Los demás factores van sin cuadrado.',
          ahora: { q: T`Un auto frena en $8\un{m}$. ¿En cuántos metros frena si va al triple de rapidez, con la misma fuerza?`, sol: [T`Triple rapidez: $3^2 = 9$ veces la distancia.`, T`$8\cdot 9 = 72$ metros.`] }
        }
      ],
      f33: [
        {
          t: 'Energía guardada por la altura',
          para: 'Es la mitad de todos los problemas de energía. Con ella resuelves toboganes, péndulos y represas.',
          palabras: [['Energía potencial', 'energía guardada por la posición. Lista para salir.'], ['Nivel de referencia', 'la altura que decides llamar cero.']],
          concreto: {
            t: T`Una repisa está a $1{,}8\un{m}$ del piso y una mesa a $0{,}8\un{m}$. Un libro de $2\un{kg}$ está en la repisa. ¿Cuánta energía potencial tiene?`,
            pasos: [
              p(T`Desde el piso: $2\cdot 10\cdot 1{,}8 = 36$ joules.`, '¿Qué significan esos joules?', 'Es lo que el peso le daría al caer hasta el piso.'),
              p(T`Desde la mesa: $2\cdot 10\cdot (1{,}8 - 0{,}8) = 20$ joules.`, '¿Cuál es la correcta?', 'Las dos. Depende de dónde pusiste el cero. Hay que decirlo.')
            ],
            cierre: T`$36\un{J}$ respecto al piso, $20\un{J}$ respecto a la mesa.`
          },
          metodo: {
            t: T`$E_p = m\,g\,h$, con $h$ desde el nivel que elegiste.`,
            pasos: [
              p('Pon el cero en el punto más bajo del problema.', '¿Por qué ahí?', 'Así ninguna altura es negativa y un término se vuelve cero.'),
              p('No cambies el cero a mitad del problema.', '¿Qué pasa si lo cambio?', 'Compararías alturas medidas desde sitios distintos. La resta saldría mal.')
            ],
            conecta: 'En el libro, el cero fue primero el piso y después la mesa.'
          },
          ejemplo2: {
            cambia: 'el objeto está por debajo del cero',
            t: T`El nivel cero es el suelo. Un balde de $3\un{kg}$ está en un pozo, $4\un{m}$ más abajo. ¿Cuál es su energía potencial?`,
            pasos: [
              p(T`Su altura es $-4\un{m}$.`, '¿Por qué negativa?', 'Está debajo del nivel que llamaste cero.'),
              p(T`$3\cdot 10\cdot (-4) = -120$ joules.`, '¿Puede haber energía negativa?', 'La potencial, sí. Significa que hay que darle 120 joules para llevarlo al suelo.')
            ],
            cierre: T`Es $-120\un{J}$ respecto al suelo.`
          },
          error: 'Dar la respuesta con la altura desde el piso cuando piden desde la mesa.',
          fichas: ['energia-potencial-gravitatoria'],
          truco: 'Subraya en el enunciado «respecto a…». Ahí está el cero.',
          ahora: { q: T`Una maceta de $5\un{kg}$ está a $6\un{m}$ del suelo. ¿Cuál es su energía potencial respecto a un balcón que está a $4\un{m}$?`, sol: [T`Altura sobre el balcón: $6 - 4 = 2$ metros.`, T`$5\cdot 10\cdot 2 = 100$ joules.`] }
        },
        {
          t: 'Al peso no le importa el camino',
          para: 'Te ahorra cuentas: en rampas y curvas, solo miras cuánto sube o baja.',
          palabras: [['Fuerza conservativa', 'la que devuelve toda la energía en un viaje de ida y vuelta.'], ['Camino', 'la ruta que sigue el cuerpo.']],
          concreto: {
            t: T`Subes una maleta de $100\un{N}$ a $3\un{m}$ de altura. Una vez en vertical y otra por una rampa lisa de $6\un{m}$. ¿En cuál trabajas más?`,
            pasos: [
              p(T`En vertical: $100\cdot 3 = 300$ joules.`, '¿Por qué toda la fuerza?', 'La cargas entera: 100 newtons hacia arriba.'),
              p(T`Por la rampa: empujas con $50\un{N}$ durante $6\un{m}$: $50\cdot 6 = 300$ joules.`, T`¿Por qué solo $50$?`, T`La rampa sostiene una parte. Su inclinación tiene seno $\dfrac{3}{6} = 0{,}5$.`)
            ],
            cierre: 'El trabajo es igual. La rampa pide menos fuerza, pero más metros.'
          },
          metodo: {
            t: T`$W_{\text{peso}} = m\,g\,(h_i - h_f)$. Solo importan las alturas.`,
            pasos: [
              p('Si baja, el peso ayuda: positivo. Si sube, frena: negativo.', '¿Por qué?', 'Compara flechas: el peso apunta hacia abajo. Al bajar, va a favor.'),
              p('El rozamiento es distinto: sí depende del camino.', '¿Cuál es la prueba?', 'Ida y vuelta: el peso devuelve todo; el rozamiento quita en los dos viajes y deja calor.')
            ],
            conecta: T`En la maleta, el trabajo del peso fue $-300\un{J}$ por los dos caminos.`
          },
          ejemplo2: {
            cambia: 'el cuerpo baja por una rampa y dan el largo',
            t: T`Una caja de $5\un{kg}$ baja una rampa de $10\un{m}$ de largo y $30^{\circ}$. ¿Cuánto trabaja el peso?`,
            pasos: [
              p(T`Altura: $10\cdot 0{,}5 = 5$ metros.`, T`¿Por qué no uso los $10\un{m}$?`, 'Ese es el largo. El peso solo cuenta lo que baja.'),
              p(T`$5\cdot 10\cdot 5 = 250$ joules.`, '¿Por qué positivo?', 'La caja baja y el peso apunta hacia abajo: ayuda.')
            ],
            cierre: T`El peso hace $250\un{J}$ de trabajo.`
          },
          error: 'Multiplicar el peso por el largo de la rampa.',
          fichas: ['trabajo-del-peso', 'fuerza-conservativa'],
          truco: 'Tapa el camino con la mano y mira solo la altura de salida y la de llegada.',
          ahora: { q: T`Subes $20\un{kg}$ por una escalera larga hasta $4\un{m}$ de altura. ¿Cuánto trabajo hace el peso?`, sol: ['Sube: el trabajo del peso es negativo.', T`$-20\cdot 10\cdot 4 = -800$ joules.`] }
        },
        {
          t: 'Resortes: otra vez un cuadrado',
          para: 'Los resortes lanzan cosas en casi todos los problemas de energía.',
          palabras: [['Constante del resorte', T`qué tan duro es. Se escribe $k$ y se mide en N/m.`], ['Deformación', T`cuánto se estiró o se comprimió desde su largo natural. Se escribe $x$.`]],
          concreto: {
            t: T`Un resorte tiene $k = 200\un{N/m}$. Lo comprimes $10\un{cm}$ y después $20\un{cm}$. ¿Qué fuerza hace y cuánta energía guarda?`,
            pasos: [
              p(T`A $0{,}1\un{m}$: fuerza $200\cdot 0{,}1 = 20$ newtons; energía $\dfrac{200\cdot 0{,}1^2}{2} = 1$ joule.`, '¿Por qué pasar a metros?', T`La constante está en newtons por METRO. $10\un{cm}$ son $0{,}1\un{m}$.`),
              p(T`A $0{,}2\un{m}$: fuerza $200\cdot 0{,}2 = 40$ newtons; energía $\dfrac{200\cdot 0{,}2^2}{2} = 4$ joules.`, '¿Por qué la energía no se duplica?', 'Comprimes el doble de distancia Y con más fuerza. Doble por doble es cuádruple.')
            ],
            cierre: 'Al doble de compresión: el doble de fuerza y cuatro veces la energía.'
          },
          metodo: {
            t: T`Fuerza: $F = k\,x$. Energía: $E_e = \tfrac12\,k\,x^2$.`,
            pasos: [
              p('Mira qué piden: ¿newtons o joules?', '¿Se pueden confundir?', 'Sí, y es el error más común. La fuerza no lleva cuadrado.'),
              p('Mide la deformación, no el largo del resorte.', '¿Desde dónde?', 'Desde su largo natural, cuando nadie lo toca.')
            ],
            conecta: T`En el resorte: $20\un{N}$ y $1\un{J}$; después $40\un{N}$ y $4\un{J}$.`
          },
          ejemplo2: {
            cambia: 'un bloque lo comprime con su peso',
            t: T`Pones con cuidado un bloque de $2\un{kg}$ sobre un resorte de $k = 100\un{N/m}$. ¿Cuánto se comprime y cuánta energía guarda?`,
            pasos: [
              p(T`Queda quieto: la fuerza del resorte iguala al peso, $20\un{N}$. Entonces $x = \dfrac{20}{100} = 0{,}2$ metros.`, '¿Por qué son iguales?', 'Está en reposo. La fuerza neta es cero.'),
              p(T`Energía: $\dfrac{100\cdot 0{,}2^2}{2} = 2$ joules.`, T`¿No debía ser $m\,g\,x = 4$?`, 'La mitad se la llevó tu mano al bajarlo despacio.')
            ],
            cierre: T`Se comprime $20\un{cm}$ y guarda $2\un{J}$.`
          },
          error: 'Dejar la deformación en centímetros. El error se eleva al cuadrado.',
          fichas: ['ley-de-hooke', 'energia-elastica'],
          truco: 'Primero metros, después el cuadrado, después k, al final la mitad.',
          ahora: { q: T`Un resorte de $k = 500\un{N/m}$ se estira $20\un{cm}$. ¿Cuánta energía guarda?`, sol: [T`$20\un{cm}$ son $0{,}2\un{m}$.`, T`$\dfrac{500\cdot 0{,}2^2}{2} = 10$ joules.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f31-1': {
        piden: 'El trabajo de una fuerza que va en la misma línea del movimiento.', f: 'signo-del-trabajo',
        pasos: [
          p('Escribe la fórmula y busca el ángulo.', '¿Ángulo entre qué cosas?', 'Entre la fuerza y el desplazamiento. No con el piso.'),
          p('A favor, el coseno es 1. En contra, −1.', '¿Qué significa el signo menos?', 'Que esa fuerza le quita energía al cuerpo.'),
          p('Multiplica fuerza, distancia y signo.', '¿Qué unidad sale?', 'Newton por metro: joule.')
        ],
        truco: 'Decide el signo antes de multiplicar.',
        si: { signo: 'El número está bien, pero el signo no. Mira si la fuerza va a favor o en contra.', despeje: 'Dividiste o usaste otra operación. Trabajo es fuerza POR distancia.', mitad: 'Dividiste para 2. Eso es para fuerzas que cambian desde cero.' }
      },
      'f31-2': {
        piden: 'El trabajo de una fuerza inclinada.', f: 'trabajo',
        pasos: [
          p('Escribe la fórmula con el coseno.', '¿Por qué coseno?', 'Se queda con la parte de la fuerza que va en la dirección del movimiento.'),
          p('Busca el coseno del ángulo.', '¿Cómo no confundirlo con el seno?', T`Con más inclinación ayuda menos: $\cos 37^{\circ} = 0{,}8$ y $\cos 53^{\circ} = 0{,}6$.`),
          p('Multiplica los tres.', '¿Cómo reviso?', 'Tiene que salir menos que fuerza por distancia.')
        ],
        truco: 'Multiplica primero fuerza por distancia, y al final por el coseno.',
        si: { 'cos-sen': 'Usaste el seno. Esa parte jala hacia arriba y no trabaja.', componentes: 'Usaste toda la fuerza. Está inclinada: solo una parte ayuda.', despeje: 'Faltó un factor, o dividiste. Es fuerza por distancia por coseno.', mitad: 'Dividiste para 2. La fuerza es constante: no hace falta.' }
      },
      'f31-3': {
        piden: 'El signo del trabajo de una fuerza.', f: 'signo-del-trabajo', metodo: 'Compara dos flechas: la fuerza y el desplazamiento.',
        pasos: [
          p('Dibuja hacia dónde se mueve y hacia dónde apunta la fuerza.', '¿Y si no se mueve?', 'El trabajo es cero, por grande que sea la fuerza.'),
          p('A favor: positivo. En contra: negativo. De lado: cero.', '¿Por qué de lado es cero?', 'No le cambia la rapidez al cuerpo. Solo podría cambiar su dirección.')
        ],
        truco: 'Cansarse no cuenta. Pregunta si la fuerza le cambia la rapidez al objeto.',
        si: { componentes: 'No comparaste las direcciones. Una fuerza perpendicular no trabaja.', 'fuerza-mov': 'Supusiste que la fuerza que actúa siempre ayuda. Mira hacia dónde apunta.', 'orbita-sin-g': 'Sí hay gravedad en la órbita. Pero apunta de lado al movimiento.', 'normal-mg': 'La normal es perpendicular a la superficie. No trabaja.', despeje: 'Multiplicaste sin mirar si hay desplazamiento en esa dirección.' }
      },
      'f31-4': q => (/escalera|sube|altura/.test(q.q) ? {
        piden: 'Los joules por segundo que hacen falta para subir.', f: 'potencia',
        pasos: [
          p('El trabajo es el peso por la altura.', '¿Por qué no importa el largo de la escalera?', 'Contra el peso solo cuenta lo que se sube en vertical.'),
          p('Divide para el tiempo.', '¿Qué cambia si va más rápido?', 'El trabajo es igual. La potencia aumenta.'),
          p('Pon los números.', '¿Qué es un watt?', 'Un joule en cada segundo.')
        ],
        truco: 'Una persona sostiene unos cientos de watts por poco tiempo. Si te sale un millón, revisa.',
        si: { 'masa-peso': 'Usaste la masa. Falta multiplicar por g.', despeje: 'Olvidaste dividir para el tiempo, o multiplicaste.', prefijo: 'Revisa el paso de watts a kilowatts.', kmh: 'Revisa las unidades antes de multiplicar.' }
      } : {
        piden: 'La potencia de un motor a rapidez constante.', f: 'potencia',
        pasos: [
          p('A rapidez constante, potencia es fuerza por rapidez.', '¿Qué fuerza?', 'La del motor. Es igual a las resistencias, porque la rapidez no cambia.'),
          p('Pasa los km/h a m/s.', '¿Por qué en metros por segundo?', 'Un watt es un newton por un metro cada segundo.'),
          p('Multiplica.', T`¿Cómo paso a kW?`, 'Divide para 1000.')
        ],
        truco: 'Un auto usa decenas de kilowatts. Compara tu respuesta con eso.',
        si: { kmh: 'Usaste los km/h sin convertir. Divide para 3,6 primero.', despeje: 'Dividiste fuerza para rapidez. Se multiplican.', prefijo: 'Revisa el paso de watts a kilowatts: divide para 1000.', 'masa-peso': 'Usaste la masa o el peso. Aquí la fuerza son las resistencias.' }
      }),
      'f31-5': q => {
        const i = inc(q), pe = /perdida/.test(i), ef = i === T`\eta`;
        return {
          piden: ef ? 'Qué parte de lo que entra se aprovecha.' : pe ? 'La potencia que se va en calor.' : 'La potencia que se aprovecha.', f: 'eficiencia',
          pasos: ef ? [
            p('Eficiencia es lo útil dividido para lo que entra.', '¿Por qué lo útil arriba?', 'Es una parte del total. La parte va arriba.'),
            p('Pon los números.', '¿Cómo reviso?', 'Tiene que salir menor que 1.'),
            p('Multiplica por 100 para tener el porcentaje.', '¿Puede pasar de 100 %?', 'No. Saldría más energía de la que entró.')
          ] : pe ? [
            p('Lo perdido es lo que entra menos lo útil.', '¿Desaparece?', 'No. Se vuelve calor y ruido.'),
            p('Halla lo útil con la eficiencia.', '¿Por qué se multiplica?', 'Buscas una parte del total.'),
            p('Resta.', '¿Hay un atajo?', 'Sí. Con 90 % de eficiencia se pierde el 10 %.')
          ] : [
            p('Escribe la definición.', '¿Qué es lo que entra?', 'Lo que la máquina consume. Siempre es más que lo útil.'),
            p('Deja sola la potencia útil.', '¿Por qué se multiplica?', 'Es una parte de lo que entra. Tiene que salir menor.'),
            p('Pasa el porcentaje a decimal y multiplica.', '¿Cómo se pasa?', 'Divide para 100: 50 % es 0,5.')
          ],
          truco: 'Útil más perdida tiene que dar lo que entra. Compruébalo siempre.',
          si: { despeje: 'Hiciste la operación al revés: dividiste donde se multiplica.', energia: 'Diste lo perdido en vez de lo útil, o al revés.', prefijo: 'Usaste el porcentaje sin dividir para 100.' }
        };
      },
      'f31-6': {
        piden: 'El trabajo de una fuerza que cambia, sacado de la gráfica.', f: 'trabajo-area',
        pasos: [
          p('El trabajo es el área: parte la figura en piezas.', '¿Por qué no la altura?', 'La altura es solo la fuerza en un instante. Falta la distancia.'),
          p('Triángulo: base por altura para 2. Rectángulo: base por altura.', '¿Por qué el triángulo lleva la mitad?', 'Es medio rectángulo.'),
          p('Calcula cada pieza y suma.', '¿Cómo reviso?', 'Tiene que ser menos que la fuerza máxima por toda la distancia.')
        ],
        truco: 'Un trapecio es un rectángulo más dos triángulos.',
        si: { 'area-pend': 'Usaste la altura, la inclinación o todo el rectángulo. Hace falta el área exacta.', mitad: 'Olvidaste dividir los triángulos para 2.' }
      },
      'f31-7': q => ({
        piden: /neto/.test(inc(q)) ? 'La suma de los trabajos de todas las fuerzas.' : 'El trabajo que hace el rozamiento, con su signo.', f: 'trabajo',
        pasos: [
          p('Escribe tres cosas: el equilibrio vertical, el rozamiento y los trabajos.', '¿Por qué empezar por lo vertical?', 'El rozamiento depende de la normal, y la normal sale de ahí.'),
          p('Halla la normal: el peso menos lo que jala la cuerda hacia arriba.', '¿Por qué no es igual al peso?', 'La cuerda levanta un poco la caja. El piso carga menos.'),
          p('Calcula los trabajos.', '¿Y el del peso y la normal?', 'Son cero: apuntan de lado al movimiento.')
        ],
        truco: 'Orden fijo: normal, rozamiento, trabajos.',
        si: { 'normal-mg': 'Usaste la normal igual al peso. Pero la cuerda jala hacia arriba y la reduce.', energia: 'Olvidaste el trabajo de una de las fuerzas.', componentes: 'Usaste toda la fuerza en vez de su parte horizontal o vertical.', signo: 'Revisa los signos: la cuerda le resta carga al piso y el rozamiento quita energía.' }
      }),
      'f32-1': {
        piden: 'La energía de un cuerpo por moverse.', f: 'energia-cinetica',
        pasos: [
          p('Escribe la fórmula.', '¿Hacen falta fuerzas?', 'No. Solo la masa y la rapidez.'),
          p('Pasa la rapidez a m/s y elévala al cuadrado.', '¿Por qué primero convertir?', 'Si conviertes después, el error ya quedó al cuadrado.'),
          p('Multiplica por la masa y divide para 2.', '¿Puede salir negativa?', 'No. La rapidez al cuadrado siempre es positiva.')
        ],
        truco: 'Haz la mitad de la masa primero: los números quedan más pequeños.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', mitad: 'Olvidaste dividir para 2.', kmh: 'Usaste los km/h sin convertir. Divide para 3,6 primero.' }
      },
      'f32-2': {
        piden: 'Cuántas veces cambia la energía cinética, o la rapidez.', f: 'prop-cuadratica', metodo: 'La masa entra igual. La rapidez entra al cuadrado.',
        pasos: [
          p('Mira qué cambió: ¿la masa o la rapidez?', '¿Por qué importa tanto?', 'Con el doble de masa hay el doble de energía. Con el doble de rapidez, cuatro veces.'),
          p('Aplica el factor: con cuadrado si es la rapidez.', '¿Y si me dan la energía y piden la rapidez?', 'Haz el camino al revés: saca la raíz.')
        ],
        truco: 'Prueba con números pequeños: masa 2 y rapidez 1; después rapidez 2.',
        si: { cuadrado: 'No usaste el cuadrado donde iba, o lo usaste en la masa. Solo la rapidez va al cuadrado.' }
      },
      'f32-3': {
        piden: 'La rapidez que gana un cuerpo que parte del reposo.', f: 'trabajo-energia-cinetica',
        pasos: [
          p('Iguala el trabajo a la energía cinética final.', '¿Por qué se resta cero?', 'Partió del reposo: no tenía energía cinética.'),
          p('Deja sola la rapidez.', '¿De dónde sale el 2?', 'De la mitad de la fórmula: pasa multiplicando.'),
          p('Pon los números y saca la raíz.', '¿Se puede por otro camino?', 'Sí: aceleración con F = ma y después la ecuación sin tiempo.')
        ],
        truco: 'Fuerza y distancia, sin tiempo: usa energía.',
        si: { mitad: 'Olvidaste el 2 al despejar.', cuadrado: 'Te faltó sacar la raíz.' }
      },
      'f32-4': {
        piden: 'Los metros que resbala el auto hasta detenerse.', f: 'distancia-de-frenado',
        pasos: [
          p('El trabajo del rozamiento quita toda la energía cinética.', '¿Por qué es negativo?', 'El rozamiento apunta contra el movimiento.'),
          p('Cancela la masa y deja sola la distancia.', '¿Un auto lleno no resbala más?', 'No. Tiene más energía, pero también más rozamiento.'),
          p('Pasa la rapidez a m/s y calcula.', '¿Cuánto da en palabras?', 'Rapidez al cuadrado, dividida para dos veces el coeficiente por g.')
        ],
        truco: 'Con g = 10, el denominador es 20 por el coeficiente.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', mitad: 'Olvidaste el 2 del denominador.', energia: 'Te sobró o faltó un factor. Revisa el despeje completo.', kmh: 'Usaste los km/h sin convertir.' }
      },
      'f32-5': {
        piden: 'La nueva distancia de frenado cuando cambia un solo dato.', f: 'distancia-de-frenado', metodo: 'Fuerza por distancia es igual a la energía cinética. Mira qué dato cambió.',
        pasos: [
          p('Identifica qué cambió: rapidez, masa o fuerza de freno.', '¿Y lo demás?', 'Se queda igual. No hace falta calcularlo.'),
          p('Rapidez: el factor al cuadrado. Masa: el mismo factor. Fuerza a la mitad: el doble de distancia.', '¿Por qué la fuerza va al revés?', 'Con menos fuerza, hace falta más camino para quitar la misma energía.')
        ],
        truco: 'Solo la rapidez lleva cuadrado.',
        si: { cuadrado: 'Usaste mal el cuadrado. Va solo cuando cambia la rapidez.' }
      },
      'f32-6': {
        piden: 'La rapidez al final, a partir de la gráfica F–x.', f: 'trabajo-area',
        pasos: [
          p('El área es el trabajo neto, y ese trabajo es la energía cinética.', '¿Por qué son iguales?', 'Partió del reposo: toda su energía viene de ese trabajo.'),
          p('Deja sola la rapidez.', '¿De dónde sale la raíz?', 'La rapidez estaba al cuadrado.'),
          p('Calcula el área y después la rapidez.', '¿En qué orden?', 'Primero el área completa. Después el 2, la masa y la raíz.')
        ],
        truco: 'Escribe el área en joules antes de seguir. Es un resultado intermedio.',
        si: { 'area-pend': 'Calculaste mal el área. Parte la figura en rectángulo y triángulo.', mitad: 'Olvidaste el 2 al despejar la rapidez.', cuadrado: 'Te faltó sacar la raíz.' }
      },
      'f32-7': {
        piden: 'La rapidez final con empuje, rozamiento y rapidez inicial.', f: 'trabajo-energia-cinetica',
        pasos: [
          p('Iguala el trabajo neto al cambio de energía cinética.', '¿Por qué neto?', 'El rozamiento también trabaja: quita energía.'),
          p('Halla el rozamiento y deja sola la rapidez final.', '¿Por qué aparece la rapidez inicial?', 'Ya se movía. Lo que gana se suma a lo que tenía.'),
          p('Pon los números.', '¿Puedo sumar la rapidez inicial al final?', 'No. Se suma su cuadrado, dentro de la raíz.')
        ],
        truco: 'Suma energías, nunca rapideces.',
        si: { energia: 'Olvidaste el rozamiento o la energía inicial.', 'masa-peso': 'Usaste la masa en vez del peso para el rozamiento.', cuadrado: 'Sumaste las rapideces, o faltó la raíz. Lo que se suma son los cuadrados.' }
      },
      'f33-1': {
        piden: 'La energía guardada por la altura.', f: 'energia-potencial-gravitatoria',
        pasos: [
          p('Escribe la fórmula.', '¿Hace falta saber cómo subió?', 'No. Solo importa a qué altura está.'),
          p('Escribe la altura en metros.', '¿Desde dónde se mide?', 'Desde el nivel que dice el enunciado.'),
          p('Multiplica masa, g y altura.', '¿Por qué va la g?', 'Masa por g es el peso. Energía es peso por altura.')
        ],
        truco: 'Masa por 10 da el peso. Después, por la altura.',
        si: { 'masa-peso': 'Olvidaste la g.', mitad: 'Dividiste para 2. Esa mitad es de la energía cinética.', energia: 'Olvidaste la altura.', unidad: 'Dejaste los centímetros. Pasa a metros.' }
      },
      'f33-2': {
        piden: 'La energía guardada en un resorte.', f: 'energia-elastica',
        pasos: [
          p('Escribe la fórmula.', '¿Por qué lleva la mitad?', 'La fuerza empieza en cero y va creciendo. En promedio es la mitad de la final.'),
          p('Pasa la deformación a metros y elévala al cuadrado.', '¿Por qué metros?', 'La constante está en newtons por metro.'),
          p('Multiplica por la constante y divide para 2.', '¿Cómo reviso?', 'Si la deformación se duplica, la energía tiene que ser cuatro veces mayor.')
        ],
        truco: 'Convierte, eleva, multiplica, divide para 2. Siempre en ese orden.',
        si: { unidad: 'Dejaste los centímetros. Al elevar al cuadrado, el error es enorme.', mitad: 'Olvidaste dividir para 2.', cuadrado: 'No elevaste la deformación. La energía crece con el cuadrado.' }
      },
      'f33-3': {
        piden: 'La energía potencial desde un nivel que no siempre es el piso.', f: 'energia-potencial-gravitatoria',
        pasos: [
          p('Escribe la fórmula y cómo se mide la altura.', '¿Quién decide el cero?', 'El enunciado. Busca la frase «nivel de referencia».'),
          p('Resta: altura del objeto menos altura del nivel.', '¿Y si sale negativa?', 'El objeto está por debajo del nivel. Está bien.'),
          p('Multiplica por la masa y por g.', '¿Se conserva el signo?', 'Sí. La energía potencial puede ser negativa.')
        ],
        truco: 'Haz un dibujo y marca el cero con una línea.',
        si: { signo: 'Restaste al revés. Es la altura del objeto menos la del nivel.' }
      },
      'f33-4': {
        piden: 'Si el trabajo depende del camino.', f: 'fuerza-conservativa', metodo: 'Identifica la fuerza. El peso solo mira alturas; el rozamiento cuenta cada metro.',
        pasos: [
          p('Pregunta qué fuerza es: ¿peso, resorte o rozamiento?', '¿Cuáles son conservativas?', 'El peso y el resorte. El rozamiento y el aire, no.'),
          p('Peso: compara altura inicial y final. Rozamiento: compara el largo del camino.', '¿Cuál es la prueba rápida?', 'Ida y vuelta. Si recuperas todo, es conservativa.')
        ],
        truco: 'Si algo queda caliente, no es conservativa.',
        si: { componentes: 'Miraste el largo o la inclinación del camino. Al peso solo le importa la altura.', 'a0-cima': 'Dijiste que arriba no hay gravedad. El peso actúa igual en todo el vuelo.', 'masa-peso': 'La masa no decide si el camino importa.' }
      },
      'f33-5': q => ({
        piden: /E/.test(inc(q)) ? 'La energía potencial a otra altura.' : 'La masa, sacada de la gráfica de energía y altura.', f: 'pendiente-fisica',
        pasos: [
          p('La pendiente de la recta es m·g, el peso.', '¿Qué mide esa pendiente?', 'Dice cuántos joules gana por cada metro que sube.'),
          p('Escoge un punto y divide energía para altura.', '¿Por qué puedo dividir directo?', 'La recta sale del origen.'),
          /E/.test(inc(q)) ? p('Multiplica el peso por la nueva altura.', '¿Hace falta la masa?', 'No. El peso ya la incluye.') : p('Divide el peso para g.', '¿Por qué un paso más?', 'La pendiente es el peso, en newtons. Piden la masa, en kilogramos.')
        ],
        truco: 'Mira la unidad de la pendiente: J para m es N. Es un peso.',
        si: { 'masa-peso': 'Diste el peso. Falta dividir para g.', 'graf-altura': 'Leíste un valor del eje, sin dividir para la altura.', despeje: 'Hiciste la división al revés.' }
      }),
      'f33-6': q => ({
        piden: /Delta/.test(inc(q)) ? 'Cuánto aumenta la energía potencial al subir la rampa.' : 'El trabajo del peso en una rampa, con su signo.', f: 'trabajo-del-peso',
        pasos: [
          p('Solo importa la altura: largo por seno.', '¿Por qué no el largo?', 'El peso es vertical. Solo cuenta lo que se mueve en vertical.'),
          p('Calcula la altura.', '¿Por qué seno?', 'La altura es el lado opuesto al ángulo de la rampa.'),
          p('Multiplica el peso por la altura.', '¿Cómo sé el signo?', 'Si baja, el peso ayuda: positivo. Si sube, frena: negativo.')
        ],
        truco: 'La altura siempre es menor que el largo de la rampa.',
        si: { componentes: 'Usaste el largo de la rampa. Hace falta la altura.', 'cos-sen': 'Usaste coseno. Ese es el avance horizontal.', signo: 'Revisa si sube o baja: eso decide el signo.', 'masa-peso': 'Olvidaste la g.' }
      }),
      'f33-7': {
        piden: 'La energía de un resorte que sostiene un bloque quieto.', f: 'energia-elastica',
        pasos: [
          p('Está quieto: la fuerza del resorte iguala al peso.', '¿Para qué sirve eso?', 'Da cuánto se comprimió, que es lo que falta para la energía.'),
          p('Halla la compresión: peso para la constante.', '¿En qué unidad sale?', 'En metros. No hay que convertir.'),
          p('Usa la fórmula de la energía.', T`¿Por qué no es $m\,g\,x$?`, 'Eso es el doble. Al bajarlo despacio, tu mano se llevó la otra mitad.')
        ],
        truco: 'Dos pasos: primero fuerzas, después energía.',
        si: { mitad: 'Diste el doble. Falta la mitad de la fórmula.', cuadrado: 'No elevaste la compresión al cuadrado.', unidad: 'Usaste centímetros. La constante está en newtons por metro.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
