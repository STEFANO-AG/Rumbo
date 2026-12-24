/* Rumbo · Física, Unidad 1, segunda parte (f14–f16): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u1b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const pide = (q, x) => q.s && q.s.incog === x;

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'distancia-desplazamiento': {
        t: 'Distancia y desplazamiento', tema: 'f14', exam: 'EPN',
        formula: T`\Delta x = x_{final} - x_{inicial}`,
        que: 'Distancia es todo el camino recorrido. Desplazamiento es la flecha del inicio al final.',
        cuando: 'El objeto regresa, da vueltas o cambia de dirección. Ahí los dos valores son distintos.',
        como: ['Distancia: suma todos los tramos, sin signo.', 'Desplazamiento: resta posición final menos inicial.', 'El signo dice hacia dónde.'],
        porque: 'El cuentakilómetros solo suma. El desplazamiento solo mira dónde empezaste y dónde terminaste.',
        ejemplo: T`Caminas $30\un{m}$ al este y vuelves $10\un{m}$: distancia $40\un{m}$, desplazamiento $20\un{m}$ al este.`,
        error: 'Sumar los tramos y llamarlo desplazamiento.',
        rel: ['rapidez-velocidad', 'vector-escalar']
      },
      'rapidez-velocidad': {
        t: 'Rapidez media y velocidad media', tema: 'f14', exam: 'EPN',
        formula: [T`\text{rapidez media} = \dfrac{\text{distancia}}{t}`, T`\text{velocidad media} = \dfrac{\Delta x}{t}`],
        que: 'La rapidez usa todo el camino. La velocidad usa solo el cambio de posición y tiene dirección.',
        cuando: 'Piden un valor promedio de todo el recorrido.',
        como: ['Suma los tiempos de todos los tramos.', 'Para la rapidez, divide la distancia total para ese tiempo.', 'Para la velocidad, divide el desplazamiento.'],
        porque: 'El promedio reparte todo el camino en partes iguales entre todos los segundos.',
        ejemplo: 'Una vuelta completa a la pista: la velocidad media es cero y la rapidez media no.',
        error: 'Promediar dos rapideces sin mirar cuánto tiempo duró cada una.',
        rel: ['distancia-desplazamiento', 'velocidad-constante']
      },
      'velocidad-constante': {
        t: 'Movimiento con velocidad constante (MRU)', tema: 'f14', exam: 'EPN',
        formula: [T`d = v\,t`, T`x = x_0 + v\,t`],
        que: 'El objeto avanza lo mismo en cada segundo.',
        cuando: 'La velocidad no cambia. Si acelera o frena, esta fórmula no sirve.',
        como: ['Pasa los datos a m/s y segundos.', 'Escribe d = v·t.', 'Despeja lo que falta y reemplaza.'],
        letras: [T`$d$: distancia, en m.`, T`$v$: velocidad, en m/s.`, T`$t$: tiempo, en s.`, T`$x_0$: posición al empezar, en m.`],
        porque: 'Se repite el mismo avance tantas veces como segundos pasan.',
        ejemplo: T`A $20\un{m/s}$ durante $30\un{s}$ avanza $20\cdot 30 = 600$ metros.`,
        error: 'Multiplicar km/h por segundos.',
        rel: ['kmh-a-ms', 'mruv-velocidad', 'graficas-movimiento']
      },
      'mruv-velocidad': {
        t: 'Velocidad con aceleración constante', tema: 'f14', exam: 'EPN', formula: T`v = v_0 + a\,t`,
        que: 'La velocidad final es la que ya tenía más lo que ganó.',
        cuando: 'La aceleración es constante y no te dan ni te piden la distancia.',
        como: ['Anota la velocidad inicial. «Parte del reposo» es cero.', 'Multiplica aceleración por tiempo: eso es lo que gana.', 'Suma. Si frena, resta.'],
        letras: [T`$v_0$: velocidad inicial, en m/s.`, T`$a$: aceleración, en $\mathrm{m/s^2}$.`, T`$t$: tiempo, en s.`],
        porque: T`$2\un{m/s^2}$ significa ganar $2\un{m/s}$ en cada segundo.`,
        ejemplo: T`Va a $4\un{m/s}$ y acelera $2\un{m/s^2}$ por $3\un{s}$: $4 + 2\cdot 3 = 10$, o sea $10\un{m/s}$.`,
        error: 'Olvidar la velocidad inicial.',
        rel: ['mruv-posicion', 'mruv-sin-tiempo', 'despejar-fisica']
      },
      'mruv-posicion': {
        t: 'Distancia con aceleración constante', tema: 'f14', exam: 'EPN', formula: T`d = v_0\,t + \tfrac12\,a\,t^2`,
        que: 'La distancia tiene dos partes: la que haría sin acelerar y la que gana por acelerar.',
        cuando: 'La aceleración es constante y no te dan ni te piden la velocidad final.',
        como: ['Primera parte: velocidad inicial por tiempo.', 'Segunda parte: eleva el tiempo al cuadrado, multiplica por a y divide para dos.', 'Suma las dos.'],
        porque: 'Es el área bajo la gráfica v–t: un rectángulo más un triángulo.',
        ejemplo: T`$v_0 = 4$, $a = 2$, $t = 3$: $4\cdot 3 + \tfrac12\cdot 2\cdot 3^2 = 21$ metros.`,
        error: 'Olvidar el ½ o el cuadrado del tiempo.',
        rel: ['mruv-velocidad', 'mruv-promedio', 'area-bajo-curva']
      },
      'mruv-sin-tiempo': {
        t: 'Ecuación sin tiempo', tema: 'f14', exam: 'EPN', formula: T`v^2 = v_0^2 + 2\,a\,d`,
        que: 'Une velocidades, aceleración y distancia sin usar el tiempo.',
        cuando: 'La aceleración es constante y el problema no menciona el tiempo. Es típica de los frenados.',
        como: ['Escribe cada velocidad y elévala por separado.', 'Si frena, la aceleración es negativa.', 'Despeja lo que piden.'],
        porque: 'Sale de juntar las otras dos ecuaciones y eliminar t.',
        ejemplo: T`Frena de $20\un{m/s}$ a $0$ con $5\un{m/s^2}$: $\dfrac{20^2}{2\cdot 5} = 40$ metros.`,
        error: 'Restar las velocidades antes de elevar.',
        truco: '¿Qué letra no aparece en el problema? Si es t, usa esta.',
        rel: ['mruv-velocidad', 'mruv-posicion', 'despejar-cuadrado']
      },
      'mruv-promedio': {
        t: 'Distancia con la velocidad promedio', tema: 'f14', exam: 'EPN', formula: T`d = \dfrac{v_0 + v}{2}\cdot t`,
        que: 'Si la velocidad cambia de forma pareja, su promedio es la mitad entre la inicial y la final.',
        cuando: 'La aceleración es constante en todo el tramo y no te dan la aceleración.',
        como: ['Suma la velocidad inicial y la final.', 'Divide para dos.', 'Multiplica por el tiempo.'],
        porque: 'En la gráfica v–t es el área de un trapecio.',
        ejemplo: T`De $4$ a $10\un{m/s}$ en $3\un{s}$: $\dfrac{4 + 10}{2}\cdot 3 = 21$ metros.`,
        error: 'Usarla con dos tramos distintos juntos.',
        rel: ['mruv-posicion', 'area-bajo-curva']
      },
      'graficas-movimiento': {
        t: 'Las tres gráficas del movimiento', tema: 'f14', exam: 'EPN',
        que: 'El mismo viaje se dibuja de tres formas: posición, velocidad o aceleración según el tiempo.',
        cuando: 'El problema trae una gráfica o pide cuál corresponde a un movimiento.',
        tabla: { cab: ['Gráfica', 'Pendiente', 'Área'], filas: [['x–t', 'velocidad', 'no se usa'], ['v–t', 'aceleración', 'desplazamiento'], ['a–t', 'no se usa', 'cambio de velocidad']] },
        como: ['Lee el nombre del eje vertical.', 'Decide si necesitas la pendiente o el área.', 'Curva en x–t significa que la velocidad cambia.'],
        porque: 'La pendiente divide los ejes y el área los multiplica. Las unidades dicen qué sale.',
        ejemplo: 'Velocidad constante: x–t es una recta inclinada, v–t una recta horizontal y a–t está en cero.',
        error: 'Creer que las tres se ven iguales, o que la gráfica es un dibujo del camino.',
        rel: ['pendiente-fisica', 'area-bajo-curva']
      },
      'acelera-o-frena': {
        t: '¿Acelera o frena? Mira los dos signos', tema: 'f14', exam: 'EPN',
        que: 'Un objeto gana rapidez si la velocidad y la aceleración apuntan igual. La pierde si apuntan al contrario.',
        cuando: 'Hay signos negativos en la velocidad o en la aceleración.',
        tabla: { cab: ['v', 'a', 'Qué hace'], filas: [['+', '+', 'gana rapidez'], ['+', '−', 'frena'], ['−', '−', 'gana rapidez, en sentido contrario'], ['−', '+', 'frena']] },
        como: ['Mira el signo de v: dice hacia dónde va.', 'Mira el signo de a: dice hacia dónde lo empujan.', 'Iguales: gana rapidez. Distintos: frena.'],
        porque: 'Si te empujan hacia donde ya vas, vas más rápido. Si te empujan al contrario, te frenan.',
        ejemplo: T`$v = -10\un{m/s}$ y $a = -2\un{m/s^2}$: un segundo después, $v = -12\un{m/s}$. Va más rápido.`,
        error: 'Creer que aceleración negativa siempre es frenar.',
        rel: ['mruv-velocidad']
      },
      'caida-libre': {
        t: 'Caída libre desde el reposo', tema: 'f15', exam: 'EPN',
        formula: [T`v = g\,t`, T`h = \tfrac12\,g\,t^2`, T`v^2 = 2\,g\,h`],
        que: 'Es caer solo por el peso. La rapidez aumenta lo mismo cada segundo.',
        cuando: 'El objeto se suelta, sin lanzarlo, y no se toma en cuenta el aire.',
        como: ['¿Te dan el tiempo? Usa v = gt o h = ½gt².', '¿No hay tiempo? Usa v² = 2gh.', 'Toma hacia abajo como positivo.'],
        letras: [T`$g$: aceleración de la gravedad, unos $9{,}8\un{m/s^2}$. A menudo se usa $10$.`, T`$h$: altura que cae, en m.`],
        porque: 'La fuerza que jala es el peso y no cambia. Por eso la aceleración tampoco cambia.',
        ejemplo: T`En $3\un{s}$ llega a $10\cdot 3 = 30$ metros por segundo y baja $\tfrac12\cdot 10\cdot 3^2 = 45$ metros.`,
        error: 'Olvidar el cuadrado del tiempo en la altura.',
        truco: 'Alturas para 1, 2, 3 y 4 segundos: 5, 20, 45 y 80 metros.',
        rel: ['mruv-posicion', 'lanzamiento-vertical', 'peso-no-importa-al-caer']
      },
      'peso-no-importa-al-caer': {
        t: 'Pesados y livianos caen igual', tema: 'f15', exam: 'EPN',
        formula: T`a = \dfrac{m\,g}{m} = g`,
        que: 'Sin aire, todos los cuerpos caen con la misma aceleración, sin importar su masa.',
        cuando: 'No hay aire, o casi no afecta: objetos compactos y caídas cortas.',
        como: ['Pregunta si hay aire.', 'Sin aire: llegan juntos.', 'Con aire: gana el que tiene más peso para su tamaño, o mejor forma.'],
        porque: 'Al de más masa lo jalan más, pero también cuesta más acelerarlo. Los dos efectos se compensan.',
        ejemplo: 'Un astronauta soltó un martillo y una pluma en la Luna en 1971. Llegaron juntos.',
        error: 'Decir que lo pesado cae antes. En el aire, la hoja cae lento por su forma, no por su peso.',
        rel: ['caida-libre', 'segunda-ley']
      },
      'lanzamiento-vertical': {
        t: 'Lanzamiento vertical', tema: 'f15', exam: 'EPN',
        formula: [T`v = v_0 - g\,t`, T`y = y_0 + v_0\,t - \tfrac12\,g\,t^2`],
        que: 'El objeto sale hacia arriba y la gravedad le resta 10 m/s de velocidad cada segundo.',
        cuando: 'Se toma hacia arriba como positivo y no se cuenta el aire.',
        como: ['Escribe la velocidad inicial con signo más si va hacia arriba.', 'Pon −g, tanto al subir como al bajar.', 'Una velocidad negativa significa que ya baja.'],
        porque: 'El peso apunta siempre hacia abajo. No cambia cuando el objeto da la vuelta.',
        ejemplo: T`A $20\un{m/s}$ hacia arriba, después de $3\un{s}$: $20 - 10\cdot 3 = -10$. Ya baja, a $10\un{m/s}$.`,
        error: 'Poner aceleración cero en el punto más alto.',
        rel: ['altura-maxima', 'simetria-vertical', 'caida-libre']
      },
      'altura-maxima': {
        t: 'Altura máxima y tiempo de subida', tema: 'f15', exam: 'EPN',
        formula: [T`t_s = \dfrac{v_0}{g}`, T`h_{\text{máx}} = \dfrac{v_0^2}{2\,g}`],
        que: 'En el punto más alto la velocidad vertical es cero por un instante. De ahí salen el tiempo y la altura.',
        cuando: 'Se lanza hacia arriba, sin aire. La altura se cuenta desde el punto de salida.',
        como: ['Pon velocidad final cero.', 'Tiempo: divide la velocidad inicial para g.', 'Altura: eleva la velocidad inicial y divide para 2g.'],
        porque: T`Pierde $10\un{m/s}$ cada segundo. Con $20\un{m/s}$, los pierde todos en dos segundos.`,
        ejemplo: T`Con $20\un{m/s}$: sube durante $\dfrac{20}{10} = 2$ segundos y llega a $\dfrac{20^2}{2\cdot 10} = 20$ metros.`,
        error: 'Usar el tiempo de ida y vuelta como tiempo de subida.',
        rel: ['lanzamiento-vertical', 'simetria-vertical', 'mruv-sin-tiempo']
      },
      'simetria-vertical': {
        t: 'Subir y bajar son iguales', tema: 'f15', exam: 'EPN',
        formula: T`t_{\text{total}} = \dfrac{2\,v_0}{g}`,
        que: 'Tarda lo mismo en subir que en bajar, y vuelve con la misma rapidez con que salió.',
        cuando: 'Sale y llega a la misma altura, sin aire.',
        como: ['Halla el tiempo de subida.', 'Multiplica por dos.', 'La rapidez al volver es igual a la inicial, hacia abajo.'],
        porque: T`Al subir pierde $10\un{m/s}$ cada segundo y al bajar los recupera al mismo ritmo.`,
        ejemplo: T`Lanzada a $20\un{m/s}$, vuelve a tu mano a los $4\un{s}$ y a $20\un{m/s}$.`,
        error: 'Usarla cuando cae más abajo de donde salió, por ejemplo, desde una azotea.',
        rel: ['altura-maxima', 'lanzamiento-vertical']
      },
      'independencia-movimientos': {
        t: 'Dos movimientos que no se estorban', tema: 'f16', exam: 'EPN',
        formula: [T`x = v_x\,t`, T`y = y_0 + v_{0y}\,t - \tfrac12\,g\,t^2`],
        que: 'Un proyectil avanza a velocidad constante y, a la vez, cae como cualquier objeto.',
        cuando: 'Algo se lanza de lado o inclinado, y no se cuenta el aire.',
        como: ['Separa la velocidad en horizontal y vertical.', 'Horizontal: velocidad constante.', 'Vertical: caída libre.', 'El tiempo es el mismo en las dos.'],
        porque: 'El peso solo jala hacia abajo. No hay nada que cambie la velocidad horizontal.',
        ejemplo: 'Dos monedas salen a la vez de una mesa: una cae recta y otra sale de lado. Suena un solo golpe.',
        error: 'Poner la rapidez total en una ecuación de un solo eje.',
        rel: ['tiro-horizontal', 'tiro-oblicuo', 'componentes-vector']
      },
      'tiro-horizontal': {
        t: 'Lanzamiento horizontal', tema: 'f16', exam: 'EPN',
        formula: [T`t = \sqrt{\dfrac{2\,h}{g}}`, T`x = v\,t`],
        que: 'Sale de lado, sin velocidad vertical. Cae como si la hubieran soltado.',
        cuando: 'La velocidad inicial es horizontal y no se cuenta el aire.',
        como: ['Con la altura, halla el tiempo de caída.', 'Con ese tiempo y la rapidez, halla cuánto avanza.'],
        porque: 'La velocidad de lado no ayuda ni estorba a la caída.',
        ejemplo: T`$h = 5\un{m}$ y $v = 20\un{m/s}$: tarda $\sqrt{\dfrac{2\cdot 5}{10}} = 1$ segundo y avanza $20\cdot 1 = 20$ metros.`,
        error: 'Creer que si sale más rápido tarda más en caer. Llega más lejos, pero en el mismo tiempo.',
        rel: ['independencia-movimientos', 'caida-libre', 'despejar-cuadrado']
      },
      'tiro-oblicuo': {
        t: 'Lanzamiento oblicuo', tema: 'f16', exam: 'EPN',
        formula: [T`t_v = \dfrac{2\,v_{0y}}{g}`, T`h_{\text{máx}} = \dfrac{v_{0y}^2}{2\,g}`, T`R = v_{0x}\,t_v`],
        que: 'Sale inclinado. La parte vertical da el tiempo y la altura; la horizontal da el alcance.',
        cuando: 'Cae a la misma altura de donde salió, sin aire. No sirve desde un edificio.',
        como: ['Separa la velocidad: horizontal con coseno, vertical con seno.', 'Con la vertical, halla el tiempo de vuelo o la altura.', 'Con la horizontal y el tiempo, halla el alcance.'],
        letras: [T`$v_{0x} = v_0\cos\theta$ y $v_{0y} = v_0\sen\theta$.`, T`$t_v$: tiempo de vuelo. $R$: alcance.`],
        porque: 'En vertical sube y baja como una pelota lanzada recta. El reloj es ese movimiento.',
        ejemplo: T`$25\un{m/s}$ a $53^{\circ}$: $v_{0x} = 15$, $v_{0y} = 20$. Vuela $4\un{s}$, sube $20\un{m}$ y avanza $60\un{m}$.`,
        error: 'Usar la velocidad completa en vez de una de sus partes.',
        truco: 'Dos ángulos que suman 90° dan el mismo alcance. El de 45° da el mayor.',
        rel: ['independencia-movimientos', 'altura-maxima', 'componentes-con-angulo', 'cima-proyectil']
      },
      'cima-proyectil': {
        t: 'Qué pasa en la cima del vuelo', tema: 'f16', exam: 'EPN',
        formula: T`v = v_{0x} \qquad a = g \text{ hacia abajo}`,
        que: 'En el punto más alto solo se anula la velocidad vertical. La horizontal sigue igual.',
        cuando: 'El lanzamiento es inclinado y no se cuenta el aire.',
        como: ['Halla la parte horizontal de la velocidad inicial.', 'Esa es toda la velocidad en la cima.', 'La aceleración es g, como en todo el vuelo.'],
        porque: 'Si toda la velocidad fuera cero, desde la cima caería recto hacia abajo. La trayectoria muestra que sigue avanzando.',
        ejemplo: T`$20\un{m/s}$ a $37^{\circ}$: en la cima va a $20\cdot 0{,}8 = 16$ metros por segundo, horizontal.`,
        error: 'Decir que en la cima la velocidad o la aceleración es cero.',
        rel: ['tiro-oblicuo', 'lanzamiento-vertical']
      },
      'orbita-circular': {
        t: 'Órbita circular de un satélite', tema: 'f16', exam: 'EPN',
        formula: [T`r = R_T + h`, T`T = \dfrac{2\,\pi\,r}{v}`],
        que: 'Un satélite cae todo el tiempo, pero avanza tan rápido que la Tierra se curva debajo de él.',
        cuando: 'La órbita es una circunferencia. La distancia se mide desde el centro de la Tierra.',
        como: ['Suma el radio de la Tierra y la altura: ese es r.', 'Una vuelta mide 2πr.', 'Divide la vuelta para la rapidez y sale el período.'],
        letras: [T`$R_T$: radio de la Tierra, unos $6400\un{km}$.`, T`$h$: altura sobre el suelo.`, T`$T$: período, el tiempo de una vuelta.`],
        porque: 'La gravedad no lo frena: solo dobla su camino hacia el centro.',
        ejemplo: T`A $1600\un{km}$ de altura, el radio es $6400 + 1600 = 8000$ kilómetros.`,
        error: 'Usar la altura h como si fuera el radio.',
        rel: ['independencia-movimientos', 'gravitacion-universal', 'fuerza-centripeta']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f14: [
        {
          t: 'Dónde está, cuánto caminó y qué tan rápido',
          para: 'Distancia y desplazamiento parecen lo mismo, pero no lo son. Aquí empieza todo el movimiento.',
          palabras: [['Posición', 'dónde está el objeto. Se mide desde un punto que eliges, el origen.'], ['Distancia', 'todo el camino recorrido.'], ['Desplazamiento', 'el cambio de posición: del inicio al final, con dirección.'], ['Rapidez y velocidad', 'la rapidez es solo un número; la velocidad también dice hacia dónde.']],
          concreto: {
            t: T`Caminas $30\un{m}$ al este y regresas $10\un{m}$. Tardas $20\un{s}$. ¿Qué tan rápido fuiste?`,
            pasos: [
              p(T`Distancia: $30 + 10 = 40$ metros. Desplazamiento: $30 - 10 = 20$ metros al este.`, '¿Por qué uno suma y el otro resta?', 'La distancia cuenta todos tus pasos. El desplazamiento solo compara el final con el inicio.'),
              p(T`Rapidez media: $\dfrac{40}{20} = 2$, o sea $2\un{m/s}$.`, '¿Qué significa «media»?', 'Que es un promedio. En algún momento pudiste ir más rápido o más lento.'),
              p(T`Velocidad media: $\dfrac{20}{20} = 1$, o sea $1\un{m/s}$ al este.`, '¿Por qué salió menor?', 'Usa solo lo que te alejaste. El regreso le quitó una parte.')
            ],
            cierre: T`Tu rapidez media fue $2\un{m/s}$ y tu velocidad media, $1\un{m/s}$ al este.`
          },
          metodo: {
            t: T`Rapidez $= \dfrac{\text{distancia}}{\text{tiempo}}$. Velocidad $= \dfrac{\text{desplazamiento}}{\text{tiempo}}$.`,
            pasos: [
              p(T`Si la velocidad es constante: $d = v\,t$.`, '¿De dónde sale?', 'Avanza lo mismo cada segundo. Multiplicas ese avance por los segundos.'),
              p('Si no regresa, distancia y desplazamiento miden lo mismo.', '¿Cuándo hay que tener cuidado?', 'Cuando hay ida y vuelta, o una vuelta completa a una pista.')
            ],
            conecta: T`En tu caminata había regreso. Por eso salieron $2$ y $1$.`
          },
          ejemplo2: {
            cambia: 'el recorrido termina donde empezó',
            t: T`Una atleta da una vuelta a una pista de $400\un{m}$ en $80\un{s}$. ¿Cuáles son su rapidez y su velocidad medias?`,
            pasos: [
              p(T`Rapidez media: $\dfrac{400}{80} = 5$, o sea $5\un{m/s}$.`, '¿Por qué se usa toda la pista?', 'La rapidez cuenta todo el camino recorrido.'),
              p(T`Desplazamiento: $0$. Velocidad media: $\dfrac{0}{80} = 0$.`, '¿Cómo puede ser cero si corrió?', 'Terminó donde empezó. Su posición no cambió.')
            ],
            cierre: T`Rapidez media $5\un{m/s}$; velocidad media cero.`
          },
          error: 'Promediar dos rapideces sin mirar los tiempos. Hay que dividir la distancia total para el tiempo total.',
          fichas: ['distancia-desplazamiento', 'rapidez-velocidad', 'velocidad-constante'],
          truco: 'Distancia es lo que marca el cuentakilómetros. Desplazamiento es una flecha en el mapa.',
          ahora: { q: T`Un bus avanza $600\un{m}$ y retrocede $200\un{m}$ en $100\un{s}$. Halla la rapidez media y la velocidad media.`, sol: [T`Distancia: $600 + 200 = 800$. Rapidez media: $\dfrac{800}{100} = 8$, o sea $8\un{m/s}$.`, T`Desplazamiento: $600 - 200 = 400$. Velocidad media: $\dfrac{400}{100} = 4$, o sea $4\un{m/s}$ hacia adelante.`] }
        },
        {
          t: 'Acelerar: de una tabla a las ecuaciones',
          para: 'Las tres ecuaciones no se memorizan en frío. Salen de una tabla que puedes hacer con los dedos.',
          palabras: [['Aceleración', T`cuánto cambia la velocidad cada segundo. $2\un{m/s^2}$ es ganar $2\un{m/s}$ por segundo.`], ['MRUV', 'movimiento en línea recta con aceleración constante.'], [T`$v_0$`, 'la velocidad al empezar.']],
          concreto: {
            t: T`Una moto va a $4\un{m/s}$ y acelera a $2\un{m/s^2}$. ¿A qué rapidez va a los $3\un{s}$ y cuánto avanzó?`,
            pasos: [
              p(T`Tabla de rapidez: $4, 6, 8, 10$.`, '¿Cómo se hizo?', T`Empieza en $4$ y suma $2$ por cada segundo que pasa.`),
              p(T`Rapidez promedio: $\dfrac{4 + 10}{2} = 7$.`, '¿Por qué la mitad entre las dos?', 'La rapidez sube pareja. El promedio queda justo en el medio.'),
              p(T`Avanza $7\cdot 3 = 21$ metros.`, '¿Por qué se usa el promedio?', 'Ir de forma pareja a esa rapidez cubre el mismo camino en el mismo tiempo.')
            ],
            cierre: T`A los $3\un{s}$ va a $10\un{m/s}$ y avanzó $21\un{m}$.`
          },
          metodo: {
            t: 'Elige la ecuación por la letra que NO aparece en el problema.',
            pasos: [
              p(T`Sin distancia: $v = v_0 + a\,t$. Da $4 + 2\cdot 3 = 10$.`, '¿Qué dice esa ecuación?', 'La rapidez que tenías más la que ganaste. Es la tabla en una línea.'),
              p(T`Sin velocidad final: $d = v_0\,t + \tfrac12 a\,t^2$. Da $4\cdot 3 + \tfrac12\cdot 2\cdot 3^2 = 21$.`, '¿De dónde salen las dos partes?', 'Lo que avanzarías sin acelerar, más lo extra por acelerar.'),
              p(T`Sin tiempo: $v^2 = v_0^2 + 2a\,d$. Da $4^2 + 2\cdot 2\cdot 21 = 100$, y $10^2 = 100$.`, '¿Cuándo conviene?', 'Cuando el problema no nombra el tiempo: frenados y caídas.')
            ],
            conecta: T`Las tres coinciden con la tabla: $10\un{m/s}$ y $21\un{m}$.`
          },
          ejemplo2: {
            cambia: 'el auto frena y no se conoce el tiempo',
            t: T`Un auto va a $20\un{m/s}$ y frena a $4\un{m/s^2}$ hasta parar. ¿Cuántos metros necesita?`,
            pasos: [
              p(T`No hay tiempo: $v^2 = v_0^2 + 2a\,d$, con $v = 0$ y $a = -4$.`, '¿Por qué la aceleración es negativa?', 'Va hacia adelante y la velocidad baja. La aceleración apunta hacia atrás.'),
              p(T`$0 = 400 - 8d$, así que $d = \dfrac{400}{8} = 50$.`, '¿Cómo reviso?', T`Tarda $\dfrac{20}{4} = 5$ segundos, con promedio de $10\un{m/s}$: $10\cdot 5 = 50$.`)
            ],
            cierre: T`Necesita $50\un{m}$.`
          },
          error: T`Olvidar el $\tfrac12$: saldría $4\cdot 3 + 2\cdot 9 = 30$ metros. Compara con la tabla: no pudo avanzar tanto.`,
          fichas: ['mruv-velocidad', 'mruv-posicion', 'mruv-sin-tiempo', 'mruv-promedio'],
          truco: 'Haz una lista: v₀, v, a, t, d. Tacha los datos y marca lo que piden. La letra que sobra elige la ecuación.',
          ahora: { q: T`Un bus parte del reposo y acelera a $2\un{m/s^2}$ durante $5\un{s}$. ¿Cuánto avanza?`, sol: [T`$v_0 = 0$ y no piden la rapidez final: $d = \tfrac12 a\,t^2$.`, T`$\tfrac12\cdot 2\cdot 5^2 = 25$ metros.`] }
        },
        {
          t: 'El mismo viaje en tres gráficas',
          para: 'En el examen aparece un movimiento y cuatro gráficas. Hay que saber traducir.',
          palabras: [['Parábola', 'una curva que se va empinando. En x–t sale cuando hay aceleración constante.'], ['Pendiente', 'la inclinación: cuánto cambia el eje vertical por cada segundo.']],
          concreto: {
            t: T`La moto anterior: parte a $4\un{m/s}$ y acelera a $2\un{m/s^2}$. ¿Cómo se ven sus gráficas?`,
            pasos: [
              p(T`a–t: una recta horizontal en $2$.`, '¿Por qué horizontal?', 'La aceleración no cambia. Vale lo mismo en todos los segundos.'),
              p(T`v–t: una recta que sube de $4$ a $10$.`, '¿Qué es su inclinación?', T`La aceleración: $\dfrac{10 - 4}{3} = 2$.`),
              p('x–t: una curva que se empina.', '¿Por qué no es una recta?', 'Cada segundo avanza más que el anterior. La inclinación, que es la velocidad, crece.')
            ],
            cierre: 'Horizontal, recta inclinada y curva: son el mismo viaje.'
          },
          metodo: {
            t: 'Lee el eje vertical. Para pasar de x a v y de v a a, usa la pendiente. Para volver, usa el área.',
            pasos: [
              p('En v–t: la pendiente es la aceleración y el área es el desplazamiento.', '¿Por qué el área?', 'Altura por base es velocidad por tiempo. Eso es metros.'),
              p('Mira los signos: si v y a tienen signos contrarios, frena.', '¿Aceleración negativa no es siempre frenar?', T`No. Con $v = -10$ y $a = -2$, un segundo después $v = -12$: va más rápido, hacia el otro lado.`)
            ],
            conecta: T`Área de la moto: $\dfrac{4 + 10}{2}\cdot 3 = 21$ metros, igual que antes.`
          },
          ejemplo2: {
            cambia: 'el objeto sube, se detiene y baja',
            t: T`Una pelota sale hacia arriba a $20\un{m/s}$. ¿Cómo es su gráfica v–t?`,
            pasos: [
              p(T`Empieza en $20$, cruza el eje a los $2\un{s}$ y a los $3\un{s}$ va en $-10$.`, '¿Qué significa cruzar el eje?', 'La velocidad vale cero un instante. Es el punto más alto.'),
              p(T`Es una sola recta con pendiente $-10$.`, '¿No cambia la aceleración arriba?', 'No. La recta no se dobla: la pendiente es la misma antes, durante y después de la cima.')
            ],
            cierre: T`Una recta que baja, con aceleración $-10\un{m/s^2}$ todo el tiempo.`
          },
          error: 'Creer que más alto en la gráfica es más rápido. En x–t, más alto solo es más lejos.',
          fichas: ['graficas-movimiento', 'acelera-o-frena', 'pendiente-fisica', 'area-bajo-curva'],
          truco: 'De x a v a a: pendientes. De a a v a x: áreas.',
          ahora: { q: T`En una v–t, la recta va de $12\un{m/s}$ a $0$ en $4\un{s}$. Halla la aceleración y la distancia.`, sol: [T`Pendiente: $\dfrac{0 - 12}{4} = -3$, o sea $-3\un{m/s^2}$.`, T`Área del triángulo: $\tfrac12\cdot 4\cdot 12 = 24$ metros.`] }
        }
      ],
      f15: [
        {
          t: 'Caer: 10 m/s más cada segundo',
          para: 'La caída libre es el MRUV más conocido. Con una tabla corta respondes muchas preguntas.',
          palabras: [['Caída libre', 'moverse solo por el peso, sin que el aire cuente.'], [T`$g$`, T`la aceleración de la gravedad: unos $9{,}8\un{m/s^2}$. Para calcular rápido se usa $10$.`]],
          concreto: {
            t: 'Sueltas una piedra desde un puente alto. ¿Cómo va cada segundo?',
            pasos: [
              p(T`Rapidez a los $0, 1, 2, 3\un{s}$: $0, 10, 20, 30\un{m/s}$.`, T`¿Por qué sube de $10$ en $10$?`, T`Eso significa $g = 10\un{m/s^2}$: ganar $10\un{m/s}$ en cada segundo.`),
              p(T`En el primer segundo baja $5\un{m}$, no $10$.`, T`¿Por qué $5$?`, T`Empezó en $0$ y terminó en $10$. Su promedio fue $5\un{m/s}$ durante un segundo.`),
              p(T`Total bajado a los $1, 2, 3\un{s}$: $5, 20, 45\un{m}$.`, '¿Cómo salen los otros?', T`Con el promedio: en dos segundos, $10\cdot 2 = 20$; en tres, $15\cdot 3 = 45$.`)
            ],
            cierre: T`A los $3\un{s}$ va a $30\un{m/s}$ y bajó $45\un{m}$.`
          },
          metodo: {
            t: T`$v = g\,t$ y $h = \tfrac12 g\,t^2$. Si no hay tiempo, $v^2 = 2g\,h$.`,
            pasos: [
              p(T`Son las ecuaciones del MRUV con $v_0 = 0$ y $a = g$.`, '¿Qué cambió?', 'Nada nuevo. La gravedad es una aceleración constante como cualquier otra.'),
              p('La masa no aparece en ninguna.', '¿Lo pesado no cae más rápido?', 'Sin aire, no. A más masa, más peso, pero también cuesta más acelerarla. Se compensa justo.')
            ],
            conecta: T`Con $t = 3$: $10\cdot 3 = 30$ y $\tfrac12\cdot 10\cdot 9 = 45$, como en la tabla.`
          },
          ejemplo2: {
            cambia: 'dan la altura y piden la rapidez, sin tiempo',
            t: T`Una maceta cae desde $20\un{m}$. ¿Con qué rapidez llega al suelo?`,
            pasos: [
              p(T`$v^2 = 2\cdot 10\cdot 20 = 400$.`, '¿Por qué esta ecuación?', 'El problema no nombra el tiempo. Es la que no lo usa.'),
              p(T`$v = \sqrt{400} = 20$.`, '¿Coincide con la tabla?', T`Sí. $20\un{m}$ se bajan en $2\un{s}$, y a los $2\un{s}$ va a $20\un{m/s}$.`)
            ],
            cierre: T`Llega a $20\un{m/s}$.`
          },
          error: T`Decir que en el primer segundo baja $10\un{m}$. Ese número es la rapidez al final del segundo, no la distancia.`,
          fichas: ['caida-libre', 'peso-no-importa-al-caer'],
          truco: T`Alturas de memoria: $5, 20, 45, 80$. Son $5$ por $1, 4, 9, 16$.`,
          ahora: { q: T`Una piedra tarda $4\un{s}$ en caer. ¿Desde qué altura cayó? ($g = 10\un{m/s^2}$)`, sol: [T`$h = \tfrac12\cdot 10\cdot 4^2 = 5\cdot 16$.`, T`$5\cdot 16 = 80$ metros.`] }
        },
        {
          t: 'Lanzar hacia arriba: la película al revés',
          para: 'Subir es caer al revés. Con esa idea hallas altura máxima y tiempo de vuelo.',
          palabras: [['Altura máxima', 'lo más alto que llega. Ahí la velocidad es cero por un instante.'], ['Tiempo de subida', 'lo que tarda en llegar a la altura máxima.']],
          concreto: {
            t: T`Lanzas una pelota hacia arriba a $20\un{m/s}$. ¿Hasta dónde llega y cuándo vuelve?`,
            pasos: [
              p(T`Rapidez cada segundo: $20, 10, 0$. Tarda $2\un{s}$ en subir.`, T`¿Por qué baja de $10$ en $10$?`, T`El peso la jala hacia abajo. Le quita $10\un{m/s}$ en cada segundo.`),
              p(T`Promedio al subir: $10\un{m/s}$. Altura: $10\cdot 2 = 20$ metros.`, '¿Coincide con la caída?', T`Sí. Caer $2\un{s}$ también son $20\un{m}$. Es el mismo camino al revés.`),
              p(T`Baja en otros $2\un{s}$ y llega a tu mano a $20\un{m/s}$.`, '¿Por qué con la misma rapidez?', 'Al bajar recupera lo que perdió al subir, al mismo ritmo.')
            ],
            cierre: T`Sube $20\un{m}$ y vuelve a los $4\un{s}$.`
          },
          metodo: {
            t: T`En lo más alto, $v = 0$. Tiempo de subida: $\dfrac{v_0}{g}$. Altura: $\dfrac{v_0^2}{2g}$.`,
            pasos: [
              p(T`Tiempo: $\dfrac{20}{10} = 2$. Altura: $\dfrac{20^2}{2\cdot 10} = 20$.`, '¿De dónde salen esas fórmulas?', T`De $v = v_0 - g\,t$ y $v^2 = v_0^2 - 2g\,h$, poniendo $v = 0$.`),
              p('Para ida y vuelta, duplica el tiempo de subida.', '¿Siempre se puede?', 'Solo si vuelve a la misma altura de salida. Desde una azotea, no.')
            ],
            conecta: T`Da lo mismo que contar segundo a segundo: $2\un{s}$ y $20\un{m}$.`
          },
          ejemplo2: {
            cambia: 'se lanza desde una azotea y cae más abajo',
            t: T`Desde $15\un{m}$ de altura lanzas una piedra hacia arriba a $10\un{m/s}$. ¿Cuándo llega al suelo?`,
            pasos: [
              p(T`$0 = 15 + 10t - 5t^2$.`, '¿Por qué una sola ecuación?', 'La aceleración es la misma al subir y al bajar. No hace falta partir el viaje.'),
              p(T`Divide para $5$ y ordena: $t^2 - 2t - 3 = 0$, es decir, $(t - 3)(t + 1) = 0$.`, '¿Cómo se factoriza?', T`Busca dos números que multiplicados den $-3$ y sumados den $-2$: son $-3$ y $1$.`),
              p(T`$t = 3\un{s}$.`, T`¿Por qué no $-1$?`, 'Un tiempo negativo sería antes del lanzamiento.')
            ],
            cierre: T`Llega al suelo a los $3\un{s}$.`
          },
          error: 'Cambiar el signo de g al subir o al bajar. El peso siempre apunta hacia abajo.',
          fichas: ['lanzamiento-vertical', 'altura-maxima', 'simetria-vertical'],
          truco: T`Divide la rapidez inicial para $10$: esos son los segundos que sube.`,
          ahora: { q: T`Lanzas una pelota hacia arriba a $30\un{m/s}$. ¿Qué altura alcanza? ($g = 10\un{m/s^2}$)`, sol: [T`$\dfrac{30^2}{2\cdot 10} = \dfrac{900}{20} = 45$.`, T`Sube $45\un{m}$. Es la caída de $3\un{s}$ al revés.`] }
        },
        {
          t: 'En la cima: velocidad cero, aceleración no',
          para: 'Es una pregunta trampa clásica. Casi todos dicen que arriba «todo es cero».',
          palabras: [['Cima', 'el punto más alto del recorrido.'], ['Instante', 'un momento sin duración, como una foto.']],
          concreto: {
            t: 'Una pelota está en su punto más alto. ¿Cuánto vale su aceleración?',
            pasos: [
              p(T`Un segundo antes subía a $10\un{m/s}$. Un segundo después baja a $10\un{m/s}$.`, '¿Cómo se escribe eso con signos?', T`Hacia arriba es positivo: $+10$ antes y $-10$ después.`),
              p(T`Cambio: $-10 - 10 = -20$ en $2\un{s}$. Aceleración: $\dfrac{-20}{2} = -10$.`, '¿Y justo en la cima?', T`También $-10\un{m/s^2}$. El peso no se apaga en ese punto.`)
            ],
            cierre: T`La velocidad es cero, pero la aceleración es $10\un{m/s^2}$ hacia abajo.`
          },
          metodo: {
            t: 'Para saber la aceleración, mira las fuerzas, no la velocidad.',
            pasos: [
              p('En el aire solo actúa el peso, durante todo el vuelo.', '¿Y la fuerza de la mano?', 'Terminó al soltar la pelota. Ya no hay quién la haga.'),
              p('Misma fuerza, misma aceleración: siempre g hacia abajo.', '¿Qué pasaría si fuera cero arriba?', 'La velocidad se quedaría en cero. La pelota flotaría para siempre.')
            ],
            conecta: 'Como la pelota sí vuelve a bajar, la aceleración no puede ser cero.'
          },
          ejemplo2: {
            cambia: 'se comparan dos cuerpos de distinta masa',
            t: 'Sueltas a la vez un ladrillo y dos ladrillos atados. Sin aire, ¿cuál llega primero?',
            pasos: [
              p('Imagina los dos ladrillos separados por un milímetro: cada uno cae como uno solo.', '¿Atarlos cambia algo?', 'No. Un hilo flojo no los empuja ni los frena.'),
              p('Llegan los tres a la vez.', '¿Y el peso doble?', T`También hay el doble de masa que mover: $\dfrac{2mg}{2m} = g$.`)
            ],
            cierre: 'Llegan juntos.'
          },
          error: '«Arriba no hay fuerza.» El peso actúa subiendo, en la cima y bajando.',
          fichas: ['lanzamiento-vertical', 'peso-no-importa-al-caer'],
          truco: 'Velocidad cero es una foto. Aceleración cero sería quedarse ahí.',
          ahora: { q: 'Una pelota lanzada hacia arriba va subiendo, sin aire. ¿Qué fuerzas actúan sobre ella?', sol: ['La mano ya no la toca.', 'Solo el peso, hacia abajo. Por eso se va frenando.'] }
        }
      ],
      f16: [
        {
          t: 'Avanzar y caer a la vez',
          para: 'Un balón, un chorro de agua, una moneda: todos hacen dos movimientos que no se estorban.',
          palabras: [['Proyectil', 'un objeto lanzado que solo siente su peso.'], ['Lanzamiento horizontal', 'cuando sale de lado, sin subir ni bajar al inicio.'], ['Alcance', 'cuánto avanza en horizontal hasta caer.']],
          concreto: {
            t: T`Una mesa mide $1{,}25\un{m}$. Una moneda sale de lado a $4\un{m/s}$ y otra se deja caer a la vez. ¿Cuál llega primero?`,
            pasos: [
              p(T`Las dos bajan la misma altura: $1{,}25 = 5\,t^2$.`, '¿No influye que una vaya de lado?', 'No. El peso solo jala hacia abajo y hace lo mismo con las dos.'),
              p(T`$t^2 = \dfrac{1{,}25}{5} = 0{,}25$, así que $t = 0{,}5\un{s}$ para ambas.`, '¿Cómo se comprueba en casa?', 'Haz la prueba con dos monedas al filo de la mesa. Se oye un solo golpe.'),
              p(T`La lanzada avanza $4\cdot 0{,}5 = 2$ metros.`, '¿Por qué ahí se multiplica?', 'En horizontal nada la frena: va a velocidad constante.')
            ],
            cierre: T`Llegan juntas, a los $0{,}5\un{s}$. La lanzada cae $2\un{m}$ más allá.`
          },
          metodo: {
            t: 'Haz dos columnas. En x: velocidad constante. En y: caída libre. Las une el tiempo.',
            pasos: [
              p(T`Con la altura, halla el tiempo: $t = \sqrt{\dfrac{2h}{g}}$.`, '¿Por qué empezar por la altura?', 'El objeto deja de volar cuando toca el suelo. Eso lo decide la vertical.'),
              p(T`Con el tiempo, halla el avance: $x = v\,t$.`, '¿Y si sale más rápido?', 'Tarda lo mismo en caer, pero llega más lejos.')
            ],
            conecta: T`En la mesa: primero $0{,}5\un{s}$, después $2\un{m}$.`
          },
          ejemplo2: {
            cambia: 'se pide la rapidez al llegar al suelo',
            t: T`Una pelota sale de lado a $15\un{m/s}$ desde $20\un{m}$ de altura. ¿Con qué rapidez llega al suelo?`,
            pasos: [
              p(T`Vertical: $v_y^2 = 2\cdot 10\cdot 20 = 400$, así que $v_y = 20\un{m/s}$.`, T`¿Por qué no se suman los $15$ aquí?`, 'Son de otra dirección. Al inicio, la velocidad vertical era cero.'),
              p(T`Horizontal: sigue en $15\un{m/s}$.`, '¿Por qué no cambió?', 'Sin aire, no hay fuerza horizontal.'),
              p(T`Juntas: $\sqrt{15^2 + 20^2} = 25$.`, '¿Por qué Pitágoras?', 'Las dos velocidades son perpendiculares. Es un 3-4-5 multiplicado por cinco.')
            ],
            cierre: T`Llega a $25\un{m/s}$.`
          },
          error: 'Creer que lo que sale más rápido tarda más en caer. El tiempo depende solo de la altura.',
          fichas: ['independencia-movimientos', 'tiro-horizontal'],
          truco: 'El reloj es vertical: el tiempo siempre sale de la columna y.',
          ahora: { q: T`Un chorro sale de lado a $6\un{m/s}$ desde $5\un{m}$ de altura. ¿A qué distancia cae? ($g = 10\un{m/s^2}$)`, sol: [T`$5 = 5t^2$, así que $t = 1\un{s}$.`, T`$6\cdot 1 = 6$ metros.`] }
        },
        {
          t: 'Patear en ángulo: altura, tiempo y alcance',
          para: 'Es el problema más largo de la unidad. En realidad son dos problemas cortos que ya conoces.',
          palabras: [['Lanzamiento oblicuo', 'cuando sale inclinado.'], ['Tiempo de vuelo', 'lo que pasa en el aire, de la salida a la caída.']],
          concreto: {
            t: T`Pateas un balón a $25\un{m/s}$ con $53^{\circ}$ sobre el suelo. ¿Cuánto sube, cuánto vuela y cuán lejos cae?`,
            pasos: [
              p(T`Parte la velocidad: $v_x = 25\cdot 0{,}6 = 15$ y $v_y = 25\cdot 0{,}8 = 20$.`, '¿Por qué partirla?', 'La vertical decide cuánto sube. La horizontal decide cuánto avanza.'),
              p(T`Vertical: es una pelota lanzada a $20\un{m/s}$. Sube $20\un{m}$ y vuela $4\un{s}$.`, '¿De dónde salen?', T`$\dfrac{20^2}{2\cdot 10} = 20$ y $\dfrac{2\cdot 20}{10} = 4$. Es lo del subtema anterior.`),
              p(T`Horizontal: $15\cdot 4 = 60$ metros.`, '¿Por qué se usa el tiempo total?', 'Avanza mientras sube y también mientras baja.')
            ],
            cierre: T`Sube $20\un{m}$, vuela $4\un{s}$ y cae a $60\un{m}$.`
          },
          metodo: {
            t: 'Parte, usa la vertical para el tiempo y la altura, y la horizontal para el alcance.',
            pasos: [
              p(T`$h = \dfrac{v_y^2}{2g}$, $t = \dfrac{2v_y}{g}$ y $R = v_x\,t$.`, '¿Son fórmulas nuevas?', 'No. Son las del lanzamiento vertical y las de velocidad constante.'),
              p('Solo valen si cae a la misma altura de donde salió.', '¿Y si no?', 'Se escribe la ecuación vertical completa, como con la azotea.')
            ],
            conecta: T`Con $v_y = 20$ y $v_x = 15$ salen los mismos $20\un{m}$, $4\un{s}$ y $60\un{m}$.`
          },
          ejemplo2: {
            cambia: 'el ángulo es 37° en vez de 53°',
            t: T`Mismo balón, $25\un{m/s}$, pero a $37^{\circ}$. ¿Llega más lejos?`,
            pasos: [
              p(T`$v_x = 25\cdot 0{,}8 = 20$ y $v_y = 25\cdot 0{,}6 = 15$.`, '¿Qué cambió?', 'Las partes se intercambiaron. Va más de lado y menos hacia arriba.'),
              p(T`Vuela $\dfrac{2\cdot 15}{10} = 3$ segundos y avanza $20\cdot 3 = 60$ metros.`, '¿Por qué da el mismo alcance?', T`Avanza más rápido pero vuela menos tiempo. $37^{\circ}$ y $53^{\circ}$ suman $90^{\circ}$, y esos pares siempre empatan.`)
            ],
            cierre: T`Cae a los mismos $60\un{m}$, pero sube menos.`
          },
          error: T`Usar $25\un{m/s}$ en la fórmula de la altura. Solo la parte vertical, $20\un{m/s}$, hace subir.`,
          fichas: ['tiro-oblicuo', 'componentes-con-angulo', 'cima-proyectil'],
          truco: 'En la cima, el balón no se detiene: sigue de lado. Solo se acabó lo vertical.',
          ahora: { q: T`Un balón sale a $10\un{m/s}$ con $30^{\circ}$. ¿Cuánto tiempo vuela? ($g = 10\un{m/s^2}$)`, sol: [T`Vertical: $10\cdot 0{,}5 = 5$, o sea $5\un{m/s}$.`, T`$\dfrac{2\cdot 5}{10} = 1$ segundo.`] }
        },
        {
          t: 'Un satélite es un proyectil que no llega al suelo',
          para: 'Explica por qué los astronautas flotan. Es una pregunta conceptual muy repetida.',
          palabras: [['Órbita', 'el camino cerrado de un satélite alrededor de un planeta.'], ['Período', 'el tiempo de una vuelta completa.'], [T`$R_T$`, T`el radio de la Tierra: unos $6400\un{km}$.`]],
          concreto: {
            t: 'Lanzas una bala de lado desde una montaña altísima, cada vez más rápido. ¿Qué pasa?',
            pasos: [
              p(T`En el primer segundo cae $5\un{m}$, vaya a la rapidez que vaya.`, T`¿Por qué siempre $5\un{m}$?`, 'La caída no depende de la velocidad horizontal. Lo viste con las monedas.'),
              p(T`La Tierra se curva unos $5\un{m}$ cada $8\un{km}$. A $8\un{km/s}$, el suelo baja lo mismo que la bala.`, '¿Entonces nunca llega?', 'Exacto. Cae todo el tiempo y el suelo se aleja al mismo ritmo.')
            ],
            cierre: 'Eso es una órbita: caer sin llegar nunca.'
          },
          metodo: {
            t: T`Mide desde el centro de la Tierra: $r = R_T + h$. Una vuelta es $2\pi r$.`,
            pasos: [
              p(T`Período: $T = \dfrac{2\pi r}{v}$.`, '¿De dónde sale?', 'Es tiempo igual a distancia para rapidez. La distancia es la circunferencia.'),
              p('Los astronautas flotan porque caen junto con su nave.', '¿No es porque no hay gravedad?', T`No. A $400\un{km}$ de altura, $g$ es casi el $90\,\%$ de la del suelo. Sin ella, la nave se iría recta.`)
            ],
            conecta: 'La nave, los astronautas y la bala de la montaña hacen lo mismo: caer.'
          },
          ejemplo2: {
            cambia: 'se calcula el período de un satélite',
            t: T`Un satélite está a $1600\un{km}$ de altura y va a $7\un{km/s}$. ¿Cuánto tarda en dar una vuelta?`,
            pasos: [
              p(T`Radio: $6400 + 1600 = 8000$ kilómetros.`, T`¿Por qué se suman los $6400$?`, 'El círculo tiene su centro en el centro de la Tierra, no en el suelo.'),
              p(T`$T = \dfrac{2\pi\cdot 8000}{7} \approx 7200\un{s}$.`, '¿Cuánto es eso?', T`Unas dos horas: $\dfrac{7200}{3600} = 2$.`)
            ],
            cierre: T`Da una vuelta en unas $2$ horas.`
          },
          error: T`Usar la altura como radio. Con $1600\un{km}$, el satélite pasaría por dentro de la Tierra.`,
          fichas: ['orbita-circular', 'independencia-movimientos'],
          truco: 'Si ves «altura sobre la superficie», escribe enseguida «+ 6400 km».',
          ahora: { q: T`Un satélite está a $600\un{km}$ de altura. ¿Cuál es el radio de su órbita?`, sol: [T`Suma el radio de la Tierra y la altura.`, T`$6400 + 600 = 7000$ kilómetros.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f14-1': q => ({
        piden: pide(q, 't') ? 'Cuánto tarda, a velocidad constante.' : 'Cuánto avanza, a velocidad constante.', f: 'velocidad-constante',
        pasos: [
          p('Escribe la relación entre distancia, velocidad y tiempo.', '¿Por qué esta fórmula?', 'La velocidad no cambia. Avanza lo mismo cada segundo.'),
          ...(pide(q, 't') ? [
            p('Deja solo el tiempo.', '¿Qué cuenta esa división?', 'Cuántas veces cabe en la distancia lo que avanza en un segundo.'),
            p('Pon la velocidad en m/s y divide.', '¿Por qué en m/s?', 'La distancia está en metros. Así el tiempo sale en segundos.')
          ] : [
            p('Pon la velocidad en m/s y multiplica.', '¿Por qué hay que convertir?', 'El tiempo está en segundos. Con km/h las unidades no se simplifican.')
          ])
        ],
        truco: 'Convierte apenas leas «km/h»: divide para 3,6 y anótalo al lado.',
        si: { kmh: 'Usaste los km/h sin convertir, o convertiste al revés. Divide para 3,6 antes de operar.', despeje: 'Dividiste o multiplicaste al revés. Revisa las unidades del resultado.' }
      }),
      'f14-2': q => {
        const v = pide(q, 'v');
        return {
          piden: v ? 'La rapidez al final, después de acelerar.' : 'Cuánto avanza mientras acelera.', f: v ? 'mruv-velocidad' : 'mruv-posicion',
          pasos: [
            p('Elige la ecuación por la letra que no aparece en el problema.', '¿Cuál no aparece?', v ? 'La distancia. Por eso se usa la ecuación de la velocidad.' : 'La rapidez final. Por eso se usa la ecuación de la distancia con el tiempo.'),
            p('Pasa la rapidez inicial a m/s y reemplaza.', v ? '¿Qué representa cada parte?' : '¿Por qué hay dos partes?', v ? 'La primera es la que ya tenía. La segunda es la que ganó al acelerar.' : 'La primera es lo que avanzaría sin acelerar. La segunda es lo extra que gana.')
          ],
          truco: v ? 'Cuenta segundo a segundo: suma la aceleración una vez por cada segundo.' : 'Comprueba con el promedio: (inicial + final) para dos, por el tiempo.',
          si: { kmh: 'Usaste los km/h sin pasarlos a m/s.', mitad: 'Olvidaste el ½ de la fórmula. Contaste como si hubiera acelerado de golpe.', cuadrado: 'Olvidaste elevar el tiempo al cuadrado.' }
        };
      },
      'f14-3': {
        piden: 'Cuántos metros necesita para detenerse.', f: 'mruv-sin-tiempo',
        pasos: [
          p('Escribe la ecuación sin tiempo, con velocidad final cero.', '¿Por qué esa ecuación?', 'El enunciado no da ni pide el tiempo. Es la única que no lo usa.'),
          p('Deja sola la distancia.', '¿Qué pasó con el signo menos?', 'La aceleración es negativa porque frena. Los dos menos se compensan y la distancia sale positiva.'),
          p('Pon la rapidez en m/s, elévala y divide.', '¿Por qué va al cuadrado?', 'Con el doble de rapidez, tarda el doble en parar y además avanza el doble de rápido. El efecto entra dos veces.')
        ],
        truco: 'Duplicar la rapidez cuadruplica la distancia de frenado.',
        si: { mitad: 'Olvidaste el 2 del denominador.', cuadrado: 'No elevaste la rapidez al cuadrado.', kmh: 'Usaste los km/h sin convertir. Divide para 3,6 primero.' }
      },
      'f14-4': q => {
        const a = /aceleraci/.test(q.q);
        return {
          piden: a ? 'La aceleración en un tramo de la gráfica.' : 'La distancia total, sacada de la gráfica.', f: a ? 'pendiente-fisica' : 'area-bajo-curva',
          pasos: a ? [
            p('En una gráfica v–t, la aceleración es la pendiente.', '¿Por qué la pendiente?', 'Dice cuánto cambia la velocidad por cada segundo. Esa es la definición de aceleración.'),
            p('Resta velocidades y divide para el tiempo del tramo.', '¿Qué significa un resultado negativo?', 'La línea baja: el ascensor va frenando mientras sube.')
          ] : [
            p('Corta la figura en triángulo, rectángulo y triángulo.', '¿Por qué el área da la distancia?', 'Altura por base es velocidad por tiempo: metros por segundo, por segundos.'),
            p('Calcula cada área y súmalas.', '¿Qué parte del viaje es cada una?', 'El primer triángulo es al arrancar. El rectángulo, a velocidad constante. El último, al frenar.')
          ],
          truco: 'Unidades: dividir los ejes da m/s² (pendiente); multiplicarlos da m (área).',
          si: { 'graf-altura': 'Leíste un número de la gráfica sin usar el tiempo.', 'area-pend': 'Confundiste área con pendiente, o tomaste solo una parte de la figura.', mitad: 'Olvidaste el ½ de los triángulos.', signo: 'El tamaño está bien, pero la velocidad baja: la aceleración es negativa.' }
        };
      },
      'f14-5': q => (/pelota/.test(q.q) ? {
        piden: 'La aceleración en el instante en que la velocidad es cero.', f: 'graficas-movimiento', metodo: 'En v–t, la aceleración es la pendiente de la recta, no su altura.',
        pasos: [
          p('Mira la recta: es una sola, con la misma inclinación siempre.', '¿Qué dice que no se doble?', 'Que la aceleración es la misma antes, durante y después de la cima.'),
          p(T`Esa pendiente es $-10\un{m/s^2}$.`, '¿Por qué no es cero, si la velocidad es cero?', 'La velocidad es la altura de la línea. La aceleración es su inclinación. Son dos cosas distintas.')
        ],
        truco: 'Si la aceleración fuera cero en la cima, la pelota se quedaría flotando.'
      } : {
        piden: 'Qué movimiento describe la gráfica posición–tiempo.', f: 'graficas-movimiento', metodo: 'En x–t, la inclinación es la velocidad. Más empinada significa más rápido.',
        pasos: [
          p('Lee el eje vertical: es la posición.', '¿Por qué importa tanto?', 'La misma línea en v–t significaría otra cosa.'),
          p('Compara inclinaciones: ¿cambian o son iguales?', '¿Qué dice cada caso?', 'Si la línea se empina, va cada vez más rápido. Si es recta, su velocidad es constante.')
        ],
        truco: 'La gráfica no es una foto del camino: abajo está el tiempo.',
        si: { 'graf-trayect': 'Leíste la línea como una cuesta. Pero el eje horizontal es el tiempo.', 'graf-altura': 'Miraste la altura de la línea. La velocidad es la inclinación.' }
      }),
      'f14-6': q => {
        const t = pide(q, 't');
        return {
          piden: t ? 'Cuánto tardan en encontrarse.' : 'Cuánto recorre A hasta alcanzar a B.', f: 'velocidad-constante',
          pasos: [
            p('Escribe la posición de cada uno, desde el mismo origen.', '¿Por qué el mismo origen?', 'Solo así se pueden comparar. B empieza más adelante y eso se anota en su ecuación.'),
            p('Se encuentran cuando sus posiciones son iguales. Despeja el tiempo.', t ? '¿Por qué se suman las velocidades?' : '¿Por qué se restan las velocidades?', t ? 'Van uno hacia el otro. La separación se achica con lo que avanzan los dos.' : 'B también avanza. A solo le gana la diferencia en cada segundo.'),
            p(t ? 'Pon los números.' : 'Pon los números y, con el tiempo, halla la distancia de A.', '¿Cómo compruebo?', 'Calcula dónde está cada uno a ese tiempo. Tiene que dar el mismo lugar.')
          ],
          truco: 'Persecución: resta velocidades. Frente a frente: súmalas.',
          si: { signo: 'Sumaste donde se resta, o al revés. Mira si van al mismo lado o uno hacia el otro.', despeje: 'Usaste solo una de las dos velocidades. Los dos se mueven.' }
        };
      },
      'f14-7': {
        piden: 'La distancia a un tiempo que ya no sale en la gráfica.', f: 'mruv-posicion',
        pasos: [
          p('De la gráfica saca la velocidad inicial y la aceleración.', '¿Dónde está cada una?', 'La inicial es donde la recta corta el eje vertical. La aceleración es la pendiente.'),
          p('Escribe la ecuación de la posición.', '¿Se puede seguir usando después de la gráfica?', 'Sí. El enunciado dice que mantiene la misma aceleración.'),
          p('Pon el tiempo nuevo y calcula.', '¿Por qué no se multiplica la velocidad final por el tiempo?', 'No fue a esa velocidad todo el camino. Empezó más lento.')
        ],
        truco: 'Comprueba con el promedio de velocidades por el tiempo.',
        si: { 'graf-altura': 'Usaste solo un valor de la gráfica por el tiempo. Pero la velocidad va cambiando.', mitad: 'Olvidaste el ½ de la fórmula.' }
      },
      'f14-8': {
        piden: 'La distancia y el desplazamiento de un viaje con regreso.', f: 'distancia-desplazamiento',
        metodo: 'La distancia suma todos los tramos. El desplazamiento compara el final con el inicio.',
        pasos: [
          p('Distancia: suma los dos tramos.', '¿El regreso también cuenta?', 'Sí. También lo recorrió. El cuentakilómetros no descuenta.'),
          p('Desplazamiento: resta el regreso.', '¿Por qué se resta?', 'Al volver se acercó otra vez al inicio. Solo importa cuánto cambió su posición.')
        ],
        truco: 'El desplazamiento nunca es mayor que la distancia.',
        si: { 'dist-despl': 'Cambiaste una por la otra, o diste la misma para las dos. La distancia suma los tramos; el desplazamiento resta el regreso.' }
      },
      'f14-9': {
        piden: 'La rapidez media y la velocidad media de una vuelta completa.', f: 'rapidez-velocidad',
        metodo: 'La rapidez usa todo el camino. La velocidad usa solo el cambio de posición.',
        pasos: [
          p('Rapidez media: distancia total dividida para el tiempo.', '¿Qué distancia se usa?', 'Toda la pista. Es lo que corrió.'),
          p('Velocidad media: desplazamiento dividido para el tiempo. Aquí el desplazamiento es cero.', '¿Cómo puede ser cero si corrió?', 'Terminó donde empezó. Su posición final es igual a la inicial.')
        ],
        truco: 'Si termina en el punto de salida, la velocidad media es cero, sin hacer cuentas.',
        si: { 'dist-despl': 'Usaste la distancia donde va el desplazamiento, o al revés. Solo la velocidad usa el desplazamiento.', despeje: 'Dividiste al revés: tiempo para distancia. La rapidez es metros para segundos.' }
      },
      'f14-10': {
        piden: 'Si el objeto gana o pierde rapidez, según los signos.', f: 'acelera-o-frena',
        metodo: 'Compara los signos de la velocidad y de la aceleración: iguales, gana rapidez; distintos, frena.',
        pasos: [
          p('El signo de la velocidad dice hacia dónde va.', '¿Qué significa una velocidad negativa?', 'Que va hacia el lado contrario al que se eligió como positivo. No es ir lento.'),
          p('Compara con el signo de la aceleración.', '¿Cómo lo compruebo?', 'Suma la aceleración a la velocidad: es la de un segundo después. Mira si su tamaño creció.')
        ],
        truco: 'Si te empujan hacia donde vas, vas más rápido. Si te empujan al contrario, frenas.',
        si: { signo: 'Miraste un solo signo. Hay que comparar los dos: el de la velocidad y el de la aceleración.' }
      },
      'f15-1': q => {
        const v = pide(q, 'v');
        return {
          piden: v ? 'La rapidez con que llega abajo.' : 'La altura desde la que cayó.', f: 'caida-libre',
          pasos: [
            p('Usa la ecuación con el tiempo.', '¿Qué valor tiene la velocidad inicial?', 'Cero. Se cayó: nadie la lanzó.'),
            p(v ? 'Multiplica g por el tiempo.' : 'Eleva el tiempo al cuadrado y multiplica por la mitad de g.', v ? '¿Qué significa ese producto?' : '¿Por qué el tiempo va al cuadrado?', v ? T`Gana $10\un{m/s}$ en cada segundo de caída.` : 'Cae más tiempo y, además, cada vez más rápido. El tiempo cuenta dos veces.')
          ],
          truco: 'Tabla de memoria: 1 s, 5 m; 2 s, 20 m; 3 s, 45 m; 4 s, 80 m.',
          si: { mitad: 'El ½ está de más o de menos. La altura lleva ½; la rapidez no.', cuadrado: 'El cuadrado del tiempo va en la altura, no en la rapidez.' }
        };
      },
      'f15-2': q => {
        const h = /h_/.test(q.s.incog || ''), tot = /total/.test(q.s.incog || '');
        return {
          piden: h ? 'Lo más alto que llega.' : tot ? 'El tiempo de ida y vuelta.' : 'Lo que tarda en llegar arriba.', f: tot ? 'simetria-vertical' : 'altura-maxima',
          pasos: [
            p(h ? 'Escribe la ecuación sin tiempo.' : 'Escribe la ecuación de la velocidad.', '¿Por qué lleva signo menos?', 'Hacia arriba es positivo y la gravedad apunta hacia abajo. Le quita velocidad.'),
            p('En lo más alto, la velocidad es cero. Despeja.', '¿Por qué es cero ahí?', 'Es el instante en que deja de subir y empieza a bajar.'),
            p(tot ? 'Calcula el tiempo de subida y duplícalo.' : 'Pon los números.', tot ? '¿Por qué se duplica?' : '¿Cómo reviso?', tot ? 'Baja en el mismo tiempo que subió, porque vuelve a la misma altura.' : T`Cuenta de diez en diez: la velocidad pierde $10\un{m/s}$ cada segundo hasta llegar a cero.`)
          ],
          truco: T`Divide la rapidez inicial para $10$: son los segundos de subida.`,
          si: { mitad: 'Confundiste el tiempo de subida con el de ida y vuelta, o el 2 de la fórmula.', cuadrado: 'Falta o sobra el cuadrado de la rapidez. La altura lo lleva; el tiempo no.', despeje: 'Multiplicaste por g en vez de dividir.' }
        };
      },
      'f15-3': {
        piden: 'Qué fuerza, velocidad o aceleración tiene la pelota en el aire.', f: 'lanzamiento-vertical',
        metodo: 'Busca qué toca a la pelota. En el aire, nada: solo actúa el peso.',
        pasos: [
          p('Dibuja las fuerzas: la mano ya no la toca.', '¿Entonces qué la hace subir?', 'La velocidad que ya tenía. Subir no necesita una fuerza hacia arriba.'),
          p('Solo queda el peso: la aceleración es g hacia abajo, siempre.', '¿También en la cima?', 'También. Si fuera cero, la pelota se quedaría quieta en el aire.')
        ],
        truco: 'Velocidad cero no es aceleración cero.',
        si: { impetu: 'Pusiste una fuerza de la mano que sigue empujando. Pero la mano ya no la toca.', 'fuerza-mov': 'Buscaste una fuerza en el sentido del movimiento, o quitaste el peso. El peso actúa siempre.', 'a0-cima': 'Pusiste aceleración cero en la cima. Pero el peso sigue ahí y la hace bajar.' }
      },
      'f15-4': q => (/papel/.test(q.q) ? {
        piden: 'Por qué la hoja extendida cae más despacio.', f: 'peso-no-importa-al-caer', metodo: 'La masa es la misma. Lo que cambia es la forma, y con ella el efecto del aire.',
        pasos: [
          p('Compara las dos hojas: igual masa, distinta forma.', '¿Qué se descarta con eso?', 'El peso. Es la misma hoja: no puede ser la causa.'),
          p('Extendida choca con más aire.', '¿Y sin aire?', 'Caerían juntas. El aire es lo único que las diferencia.')
        ],
        truco: 'Busca qué cambió entre los dos casos. Esa es la causa.'
      } : {
        piden: 'Cuál llega primero cuando no hay aire.', f: 'peso-no-importa-al-caer', metodo: 'Sin aire, todos los cuerpos caen con la misma aceleración.',
        pasos: [
          p('Busca si hay aire: aquí no hay.', '¿Por qué es la clave?', 'El aire es lo que hace que una pluma caiga lento. Sin él, la forma no importa.'),
          p('La masa se cancela: llegan juntos.', '¿Lo pesado no cae más rápido?', 'Lo jalan más, pero también cuesta más acelerarlo. Los dos efectos se compensan.')
        ],
        truco: 'Imagina dos ladrillos atados: no caen el doble de rápido que uno.',
        si: { 'pesado-cae': 'Supusiste que la masa o la forma cambia la caída. Pero sin aire no influyen.', 'orbita-sin-g': 'Supusiste que en la Luna no hay gravedad. Sí hay: es más débil, cerca de la sexta parte.' }
      }),
      'f15-5': q => {
        const t = pide(q, 't');
        return {
          piden: t ? 'Cuánto tarda en llegar al suelo, que está más abajo.' : 'Con qué rapidez llega al suelo, que está más abajo.', f: 'lanzamiento-vertical',
          pasos: [
            p('Escribe la posición con el origen en el suelo.', '¿Hace falta partir la subida y la bajada?', 'No. La aceleración es la misma todo el tiempo: una sola ecuación sirve.'),
            p('En el suelo la altura es cero. Resuelve la ecuación y toma el tiempo positivo.', '¿Cómo la resuelvo sin calculadora?', T`Divide todo para $5$ y factoriza. Busca dos números que multiplicados y sumados den lo que hace falta.`),
            t ? p('Comprueba el tiempo en la ecuación.', '¿Por qué se descarta el negativo?', 'Sería antes de lanzarla. Ese tiempo no existe en el problema.') : p('Con ese tiempo, halla la velocidad.', '¿Qué significa el signo menos?', 'Que va hacia abajo. La rapidez es el número sin signo.')
          ],
          truco: t ? 'Prueba las opciones: reemplaza cada tiempo y mira cuál da altura cero.' : 'Atajo: la rapidez final sale de v² = v₀² + 2gh, sin hallar el tiempo.',
          si: { 'a0-cima': 'Diste solo el tiempo de subida. Falta bajar hasta el suelo.', 'signo-g': 'Cambiaste un signo. Arriba es positivo: la velocidad inicial va con más y la gravedad con menos.', signo: 'Diste el tiempo de volver a la azotea, o cambiaste un signo. Falta la caída hasta el suelo.' }
        };
      },
      'f15-6': q => {
        const h = pide(q, 'h');
        return {
          piden: h ? 'La altura desde la que se lanzó hacia abajo.' : 'La rapidez al llegar, si ya salió con velocidad hacia abajo.', f: 'mruv-sin-tiempo',
          pasos: [
            p('No hay tiempo: usa la ecuación con velocidades al cuadrado.', T`¿Por qué aquí $g$ es positiva?`, 'Se tomó hacia abajo como positivo. La velocidad y la gravedad apuntan igual.'),
            p(h ? 'Deja sola la altura.' : 'Saca la raíz.', h ? '¿Qué se quita primero?' : '¿Por qué la raíz cubre toda la suma?', h ? 'La velocidad inicial al cuadrado, que está sumando. Después se divide para 2g.' : 'La raíz se saca al lado completo. No se puede repartir en una suma.'),
            p(h ? 'Eleva cada velocidad antes de restar.' : 'Eleva la velocidad antes de sumar.', h ? '¿No puedo restar primero las velocidades?' : '¿No puedo sumar primero?', h ? T`No. $20^2 - 10^2 = 300$, pero $(20 - 10)^2 = 100$.` : T`No. Las potencias van antes que las sumas. $3^2 + 4^2 = 25$, pero $(3 + 4)^2 = 49$.`)
          ],
          truco: 'Ya venía bajando: tiene que llegar más rápido que si la soltaran.',
          si: { 'signo-g': 'Restaste el efecto de la gravedad. Pero la lanzaron hacia abajo: la gravedad la acelera.', cuadrado: 'Falta la raíz, o elevaste después de restar.' }
        };
      },
      'f16-1': q => {
        const x = pide(q, 'x');
        return {
          piden: x ? 'A qué distancia del borde cae.' : 'Cuánto tarda en caer.', f: 'tiro-horizontal',
          pasos: [
            p('La altura decide el tiempo. Escribe la caída libre.', '¿Por qué no aparece la velocidad con que sale?', 'Sale de lado. En vertical empieza en cero, como si la soltaran.'),
            p('Despeja el tiempo y calcúlalo.', '¿Y si saliera más rápido?', 'Tardaría lo mismo en caer. Solo llegaría más lejos.'),
            ...(x ? [p('Multiplica la velocidad horizontal por el tiempo.', '¿Por qué no lleva aceleración?', 'En horizontal no hay ninguna fuerza. La velocidad se mantiene.')] : [])
          ],
          truco: 'El reloj es vertical: el tiempo siempre sale de la altura.',
          si: { mitad: 'Olvidaste el ½ de la caída libre.', cuadrado: 'Faltó sacar la raíz.', 'indep-mov': 'Usaste la velocidad horizontal para hallar el tiempo. Pero no influye en la caída.' }
        };
      },
      'f16-2': q => {
        const i = q.s.incog || '', R = i === 'R', t = /t_/.test(i);
        return {
          piden: R ? 'Cuán lejos cae.' : t ? 'Cuánto tiempo está en el aire.' : 'Lo más alto que llega.', f: 'tiro-oblicuo',
          pasos: [
            p('Parte la velocidad en horizontal y vertical.', '¿Para qué partirla?', 'La vertical decide la altura y el tiempo. La horizontal decide cuánto avanza.'),
            p(R || t ? 'Con la vertical, halla el tiempo de vuelo.' : 'Con la vertical, halla la altura.', R || t ? '¿Por qué hay un 2?' : '¿Por qué no se usa la velocidad completa?', R || t ? 'Tarda lo mismo en subir que en bajar. Se cuentan las dos partes.' : 'La parte horizontal no ayuda a subir.'),
            ...(R ? [p('Multiplica la velocidad horizontal por el tiempo de vuelo.', '¿Por qué todo el tiempo de vuelo?', 'Avanza mientras sube y mientras baja.')] : [])
          ],
          truco: 'Estas fórmulas valen si cae a la misma altura de donde salió.',
          si: { 'cos-sen': 'Cambiaste las dos partes de la velocidad. Desde el suelo, la vertical lleva seno.', componentes: 'Usaste la velocidad completa. Pero solo una parte actúa en cada dirección.', mitad: 'El 2 está de más o de menos. Revisa si es el tiempo de subida o el de todo el vuelo.' }
        };
      },
      'f16-3': {
        piden: 'La velocidad y la aceleración en el punto más alto.', f: 'cima-proyectil',
        metodo: 'Revisa cada dirección por separado: en vertical se anula la velocidad; en horizontal no.',
        pasos: [
          p('Velocidad: la vertical es cero y la horizontal sigue igual.', '¿Por qué la horizontal no se anula?', 'No hay fuerza de lado. Si fuera cero, desde la cima caería recto hacia abajo.'),
          p('Aceleración: g hacia abajo.', '¿Por qué no es cero?', 'El peso actúa todo el vuelo. Es lo que dobla el camino hacia abajo.')
        ],
        truco: 'Mira el dibujo: en la cima, la curva es horizontal. Ahí sigue avanzando.',
        si: { 'a0-cima': 'Pusiste aceleración cero. Pero el peso no desaparece en la cima.', 'cima-v0': 'Pusiste velocidad cero. Pero la parte horizontal sigue.' }
      },
      'f16-4': q => (/avión/.test(q.q) ? {
        piden: 'Dónde está la caja, vista desde el avión, mientras cae.', f: 'independencia-movimientos', metodo: 'La caja sale con la velocidad horizontal del avión y nada se la quita.',
        pasos: [
          p('En horizontal: la caja y el avión avanzan igual.', '¿Por qué no se queda atrás?', 'Antes de soltarla ya iba a la velocidad del avión. Sin aire, la conserva.'),
          p('En vertical: solo la caja cae.', '¿Cómo la ve alguien en el suelo?', 'Ve una curva. Desde el avión se la ve bajar siempre justo debajo.')
        ],
        truco: 'Lanza una moneda hacia arriba dentro de un bus que va parejo: vuelve a tu mano.',
        si: { impetu: 'Supusiste que la caja se retrasa o se adelanta. Pero conserva la velocidad del avión.', 'fuerza-mov': 'Supusiste que sin el avión deja de avanzar. Pero nada la frena en horizontal.' }
      } : {
        piden: 'Cuál llega primero al suelo: la lanzada de lado o la que se suelta.', f: 'independencia-movimientos', metodo: 'Compara solo lo vertical: misma altura y misma velocidad vertical inicial, cero.',
        pasos: [
          p('En vertical, las dos empiezan igual: velocidad cero y la misma altura.', '¿La velocidad de lado no ayuda a sostenerla?', 'No. El peso la jala hacia abajo igual que a la otra.'),
          p('Caen en el mismo tiempo.', '¿En qué se diferencian?', 'En dónde caen. La lanzada llega más lejos.')
        ],
        truco: 'Dos monedas en el filo de la mesa: se oye un solo golpe.',
        si: { 'indep-mov': 'Supusiste que ir de lado cambia el tiempo de caída. Pero depende solo de la altura.', 'pesado-cae': 'Usaste la masa. Pero sin aire no influye.' }
      }),
      'f16-5': q => (pide(q, 'r') ? {
        piden: 'La distancia del satélite al centro de la Tierra.', f: 'orbita-circular',
        pasos: [
          p('El radio de la órbita se mide desde el centro de la Tierra.', '¿Por qué desde el centro?', 'El satélite gira alrededor del centro. La altura se cuenta solo desde el suelo.'),
          p('Suma el radio de la Tierra y la altura.', '¿Puedo dejarlo en kilómetros?', 'Para esta pregunta, sí. En la ley de gravitación se pasa a metros.')
        ],
        truco: 'Si lees «sobre la superficie», suma 6400 km.',
        si: { 'h-r': 'Usaste solo la altura, o solo el radio de la Tierra. Se suman los dos.' }
      } : {
        piden: 'Cuánto tarda en dar una vuelta.', f: 'orbita-circular',
        pasos: [
          p('Halla el radio: radio de la Tierra más altura.', '¿Por qué se suman?', 'El centro de la órbita es el centro de la Tierra, no el suelo.'),
          p('Tiempo es distancia para rapidez. La distancia es la circunferencia.', T`¿De dónde sale $2\pi r$?`, 'Es el largo de la circunferencia: lo que recorre en una vuelta.'),
          p(T`Reemplaza y simplifica, dejando $\pi$.`, '¿Las unidades van bien?', 'Kilómetros divididos para kilómetros por segundo dan segundos. No hace falta convertir.')
        ],
        truco: 'Mira en qué forma están las opciones. Si tienen π, no lo reemplaces por 3,14.',
        si: { 'h-r': 'Usaste la altura, o solo el radio de la Tierra. El radio de la órbita es la suma.', mitad: 'Olvidaste el 2 de la circunferencia.' }
      }),
      'f16-6': {
        piden: 'Qué hace que algo gire alrededor de la Tierra sin caer al suelo.', f: 'orbita-circular',
        metodo: 'Estar en órbita es caer todo el tiempo mientras se avanza muy rápido.',
        pasos: [
          p('Busca las fuerzas: en el espacio solo queda la gravedad.', '¿Hay gravedad allá arriba?', T`Sí. A $400\un{km}$ es casi el $90\,\%$ de la que hay en el suelo.`),
          p('Esa fuerza apunta al centro y dobla el camino.', '¿Por qué no se cae?', 'Sí cae, pero avanza tanto que el suelo se curva debajo. Nunca lo alcanza.')
        ],
        truco: 'Flotar dentro de la nave es caer junto con ella. No es falta de gravedad.',
        si: { 'orbita-sin-g': 'Supusiste que no hay gravedad. Pero sin ella el satélite se iría en línea recta.', centrifuga: 'Pusiste una fuerza hacia afuera que equilibra. Pero si las fuerzas se anularan, iría recto.', impetu: 'Supusiste que un empuje antiguo lo sostiene. Pero lo que dobla su camino es la gravedad.' }
      },
      'f16-7': {
        piden: 'La rapidez total justo antes de tocar el suelo.', f: 'tiro-horizontal',
        pasos: [
          p('Halla la velocidad vertical con la altura.', '¿Por qué empieza en cero?', 'Salió de lado: al inicio no tenía velocidad hacia abajo.'),
          p('Escribe la unión de las dos velocidades.', '¿Por qué Pitágoras?', 'Una es horizontal y otra vertical: forman 90°.'),
          p('Pon los números. La horizontal es la de salida.', '¿Por qué la horizontal no cambió?', 'Sin aire no hay fuerza de lado que la cambie.')
        ],
        truco: 'Comprueba el rango: más que cada parte, menos que su suma.',
        si: { 'indep-mov': 'Diste solo una de las dos velocidades. Falta juntarla con la otra.', 'vec-suma': 'Las sumaste como números. Pero son perpendiculares.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
