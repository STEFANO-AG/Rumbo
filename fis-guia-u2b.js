/* Rumbo · Física, Unidad 2, segunda parte (f24–f26): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u2b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const pide = (q, x) => q.s && q.s.incog === x;

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'tercera-ley': {
        t: 'Tercera ley de Newton', tema: 'f24', exam: 'EPN',
        formula: T`F_{A\to B} = -\,F_{B\to A}`,
        que: 'Las fuerzas vienen de a dos. Si A empuja a B, B empuja a A con la misma fuerza y en sentido contrario.',
        cuando: 'Siempre: quietos, en movimiento, acelerando o en un choque.',
        como: ['Nombra los dos cuerpos que se empujan.', 'Las dos fuerzas miden lo mismo, aunque un cuerpo sea enorme.', 'Cada fuerza actúa sobre un cuerpo distinto.', 'Para saber cómo se mueve uno, usa solo la fuerza sobre ÉL.'],
        porque: 'Una fuerza es un contacto entre dos. No se puede empujar sin que te empujen.',
        ejemplo: T`Dos patinadores se empujan con $90\un{N}$. El de $30\un{kg}$ sale con $\dfrac{90}{30} = 3$; el de $60$, con $\dfrac{90}{60} = 1{,}5$ (en $\mathrm{m/s^2}$).`,
        error: 'Creer que el más grande o el más rápido empuja más.',
        truco: 'Misma fuerza, distinto efecto. El efecto lo decide la masa.',
        rel: ['par-accion-reaccion', 'segunda-ley', 'explosion-retroceso']
      },
      'par-accion-reaccion': {
        t: 'Cómo reconocer un par acción y reacción', tema: 'f24', exam: 'EPN',
        que: 'Son las dos fuerzas de una misma interacción. Nunca se anulan, porque están en cuerpos distintos.',
        cuando: 'Preguntan cuál es la reacción a una fuerza.',
        como: ['Di la fuerza completa: «A sobre B».', 'Voltea la frase: «B sobre A». Ese es el par.', 'Revisa: es el mismo tipo de fuerza y son los mismos dos cuerpos.'],
        tabla: { cab: ['Fuerza', 'Su pareja'], filas: [['Tierra sobre libro (peso)', 'libro sobre Tierra'], ['mesa sobre libro (normal)', 'libro sobre mesa'], ['pie sobre piso', 'piso sobre pie'], ['cohete sobre gases', 'gases sobre cohete']] },
        porque: 'Para que dos fuerzas se anulen, tienen que actuar sobre el mismo cuerpo. Las del par nunca lo hacen.',
        ejemplo: 'El peso y la normal de un libro no son par: las dos actúan sobre el libro.',
        error: 'Decir que la normal es la reacción al peso.',
        truco: 'Si al voltear la frase no salen los mismos dos cuerpos, no es el par.',
        rel: ['tercera-ley', 'fuerza-normal', 'dcl-metodo']
      },
      'fuerza-de-contacto': {
        t: 'Bloques que se empujan', tema: 'f24', exam: 'EPN',
        formula: [T`a = \dfrac{F}{m_1 + m_2}`, T`P = m_2\,a`],
        que: 'Un bloque empuja a otro. El de adelante recibe solo la fuerza que necesita para seguir el paso.',
        cuando: 'Los bloques van juntos sobre un piso sin rozamiento.',
        como: ['Halla la aceleración del conjunto: fuerza para masa total.', 'Mira solo el bloque de adelante.', 'La fuerza sobre él es su masa por la aceleración.'],
        porque: 'Parte de la fuerza se gasta en acelerar al primer bloque. Al segundo le llega el resto.',
        ejemplo: T`$10\un{N}$ sobre $3\un{kg}$ y $2\un{kg}$: $a = \dfrac{10}{5} = 2$. Al de $2\un{kg}$ le llegan $2\cdot 2 = 4$ newtons.`,
        error: 'Creer que toda la fuerza pasa al segundo bloque.',
        rel: ['sistemas-ligados', 'segunda-ley', 'tercera-ley']
      },
      'periodo-frecuencia': {
        t: 'Período y frecuencia', tema: 'f25', exam: 'EPN',
        formula: [T`T = \dfrac{\text{tiempo}}{\text{vueltas}}`, T`f = \dfrac{\text{vueltas}}{\text{tiempo}}`, T`T = \dfrac{1}{f}`],
        que: 'El período es cuánto tarda UNA vuelta. La frecuencia es cuántas vueltas da en un segundo.',
        cuando: 'Algo se repite igual: ruedas, péndulos, ondas.',
        como: ['Mira qué piden: segundos por vuelta o vueltas por segundo.', 'Pon arriba lo que nombra primero esa frase.', 'Si tienes uno, el otro es su inverso.'],
        letras: [T`$T$: período, en segundos.`, T`$f$: frecuencia, en hertz (vueltas por segundo).`],
        porque: 'Son la misma información vista al revés. Si da muchas vueltas por segundo, cada una tarda poco.',
        ejemplo: T`$10$ vueltas en $5\un{s}$: $f = \dfrac{10}{5} = 2\un{Hz}$ y $T = \dfrac{5}{10} = 0{,}5\un{s}$.`,
        error: 'Confundir uno con el otro. La unidad lo aclara: segundos o hertz.',
        rel: ['rapidez-circular', 'prop-inversa']
      },
      'rapidez-circular': {
        t: 'Rapidez al girar', tema: 'f25', exam: 'EPN',
        formula: [T`v = \dfrac{2\pi r}{T}`, T`\omega = \dfrac{2\pi}{T} = 2\pi f`, T`v = \omega\,r`],
        que: 'La rapidez dice cuántos metros recorre por segundo. La velocidad angular dice cuánto ángulo gira por segundo.',
        cuando: 'Gira a rapidez constante.',
        como: ['Una vuelta mide 2πr.', 'Divide esa vuelta para el período.', 'Con la velocidad angular, multiplica por el radio.'],
        letras: [T`$\omega$: velocidad angular, en rad/s. Se lee «omega».`, T`$r$: radio, en m.`],
        porque: 'Una vuelta completa son 2π radianes. En el borde se recorre más camino que cerca del centro, en el mismo tiempo.',
        ejemplo: T`Rueda de $0{,}5\un{m}$ que da $2$ vueltas por segundo: $\omega = 2\pi\cdot 2 = 4\pi$ y $v = 4\pi\cdot 0{,}5 = 2\pi$ metros por segundo.`,
        error: 'Usar el diámetro como radio.',
        truco: 'Todos los puntos de una rueda tienen la misma ω. Los del borde tienen más v.',
        rel: ['periodo-frecuencia', 'aceleracion-centripeta']
      },
      'aceleracion-centripeta': {
        t: 'Aceleración centrípeta', tema: 'f25', exam: 'EPN',
        formula: T`a_c = \dfrac{v^2}{r}`,
        que: 'Es la aceleración de todo lo que gira. Apunta al centro y cambia la dirección de la velocidad.',
        cuando: 'La trayectoria es un círculo o una parte de un círculo.',
        como: ['Pon la rapidez en m/s.', 'Elévala al cuadrado.', 'Divide para el radio.'],
        porque: 'La velocidad es una flecha. Al girar, la flecha apunta a otro lado: cambió, aunque mida igual. Cambiar la velocidad es acelerar.',
        ejemplo: T`$4\un{m/s}$ en un círculo de $2\un{m}$: $\dfrac{4^2}{2} = 8$, o sea $8\un{m/s^2}$.`,
        error: 'Decir que es cero porque la rapidez es constante.',
        truco: 'Doble rapidez, cuatro veces la aceleración.',
        rel: ['fuerza-centripeta', 'rapidez-velocidad', 'prop-cuadratica']
      },
      'fuerza-centripeta': {
        t: 'Fuerza centrípeta', tema: 'f25', exam: 'EPN',
        formula: T`\textstyle\sum F_{\text{hacia el centro}} = m\,\dfrac{v^2}{r}`,
        que: 'Es la suma de las fuerzas que apuntan al centro. No es una fuerza más: es el trabajo que hace una fuerza real.',
        cuando: 'Algo gira y buscas qué lo mantiene en la curva.',
        como: ['Dibuja las fuerzas reales.', 'Mira cuál apunta al centro.', 'Iguala esa fuerza a mv²/r.'],
        tabla: { cab: ['Situación', 'Quién apunta al centro'], filas: [['piedra con cuerda', 'la tensión'], ['auto en curva plana', 'el rozamiento estático'], ['satélite', 'la gravedad'], ['cilindro que gira', 'la normal de la pared']] },
        porque: 'Sin una fuerza hacia el centro, el cuerpo seguiría recto, por inercia.',
        ejemplo: T`$2\un{kg}$ a $4\un{m/s}$ con radio $2\un{m}$: $2\cdot \dfrac{4^2}{2} = 16$ newtons.`,
        error: 'Dibujar una fuerza «centrífuga» hacia afuera. Vista desde el suelo, nadie la hace.',
        truco: 'Centrípeta es un puesto, no una persona. Lo ocupa una fuerza real.',
        rel: ['aceleracion-centripeta', 'inercia', 'dcl-metodo', 'curva-plana']
      },
      'curva-plana': {
        t: 'Auto en una curva plana', tema: 'f25', exam: 'EPN',
        formula: [T`\mu_s\,m\,g = m\,\dfrac{v^2}{r}`, T`v_{máx} = \sqrt{\mu_s\,g\,r}`],
        que: 'Las llantas no resbalan gracias al rozamiento estático. Si vas muy rápido, no alcanza y el auto se sale.',
        cuando: 'La curva no está inclinada.',
        como: ['El rozamiento es la fuerza hacia el centro.', 'En el límite vale su máximo.', 'La masa se cancela.'],
        porque: 'Un auto más pesado necesita más fuerza, pero también aprieta más el piso y tiene más rozamiento.',
        ejemplo: T`Radio $20\un{m}$ y $\mu_s = 0{,}5$: $\sqrt{0{,}5\cdot 10\cdot 20} = 10$ metros por segundo.`,
        error: 'Creer que depende de la masa del auto.',
        rel: ['fuerza-centripeta', 'rozamiento-estatico']
      },
      'rizo-vertical': {
        t: 'Rapidez mínima arriba de un rizo', tema: 'f25', exam: 'EPN',
        formula: T`v_{mín} = \sqrt{g\,r}`,
        que: 'Es la menor rapidez para no despegarse del riel en el punto más alto.',
        cuando: 'El riel solo empuja, no sostiene. También sirve para un balde con agua que gira en vertical.',
        como: ['Arriba, el peso apunta al centro.', 'En el límite, el riel ya no toca: la normal es cero.', 'El peso solo hace de fuerza centrípeta.'],
        porque: 'Si va más lento, el peso es más de lo que hace falta para girar. El carrito cae hacia adentro.',
        ejemplo: T`Radio $2{,}5\un{m}$: $\sqrt{10\cdot 2{,}5} = 5$ metros por segundo.`,
        error: 'Creer que la rapidez mínima arriba es cero.',
        rel: ['fuerza-centripeta', 'peso-aparente']
      },
      'momento-lineal': {
        t: 'Momento lineal', tema: 'f26', exam: 'EPN',
        formula: T`p = m\,v`,
        que: 'Mide cuánto cuesta detener algo que se mueve. También se llama cantidad de movimiento.',
        cuando: 'Hay choques, empujones o explosiones.',
        como: ['Escoge qué lado es positivo.', 'Pasa la velocidad a m/s.', 'Multiplica masa por velocidad, con su signo.'],
        porque: 'Detener un camión lento puede costar igual que detener una moto rápida. Cuentan las dos cosas.',
        ejemplo: T`$60\un{kg}$ a $15\un{m/s}$: $60\cdot 15 = 900$, en $\mathrm{kg\cdot m/s}$.`,
        error: 'Olvidar el signo cuando dos cuerpos van en sentidos contrarios.',
        rel: ['impulso', 'conservacion-momento', 'vector-escalar']
      },
      'impulso': {
        t: 'Impulso', tema: 'f26', exam: 'EPN',
        formula: [T`J = F\,\Delta t`, T`J = m\,v_f - m\,v_0`],
        que: 'Es la fuerza por el tiempo que actúa. Es igual al cambio del momento.',
        cuando: 'Una fuerza actúa poco tiempo: golpes, rebotes, frenazos.',
        como: ['Escribe las dos velocidades con signo.', 'Resta: momento final menos inicial.', 'Para la fuerza, divide el cambio para el tiempo.', 'En una gráfica F–t, el impulso es el área.'],
        porque: 'Es la segunda ley escrita de otra forma: fuerza por tiempo es masa por cambio de velocidad.',
        ejemplo: T`Pelota de $0{,}5\un{kg}$ que llega a $10$ y rebota a $6$: $0{,}5\cdot (-6 - 10) = -8$, o sea $-8\un{N\cdot s}$.`,
        error: 'Restar las rapideces en un rebote. Una de las velocidades es negativa.',
        truco: 'Mismo cambio, más tiempo, menos fuerza. Así protege un airbag.',
        rel: ['momento-lineal', 'segunda-ley', 'area-bajo-curva']
      },
      'conservacion-momento': {
        t: 'El momento se conserva', tema: 'f26', exam: 'EPN',
        formula: T`m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'`,
        que: 'En un choque, el momento TOTAL de los cuerpos es igual antes y después.',
        cuando: 'La fuerza neta de afuera es cero, o el choque dura muy poco.',
        como: ['Escoge el lado positivo.', 'Suma los momentos antes, con signo.', 'Suma los momentos después.', 'Iguala y despeja.'],
        porque: 'Por la tercera ley, lo que uno gana lo pierde el otro. La suma no cambia.',
        ejemplo: T`$2\un{kg}$ a $6\un{m/s}$ se pega a $1\un{kg}$ quieto: $\dfrac{2\cdot 6}{3} = 4$, o sea $4\un{m/s}$.`,
        error: 'Conservar el momento de cada cuerpo por separado.',
        truco: 'El momento, siempre. La energía cinética, solo si el choque es elástico.',
        rel: ['momento-lineal', 'tercera-ley', 'choque-inelastico', 'choque-elastico', 'explosion-retroceso']
      },
      'choque-inelastico': {
        t: 'Choque en que quedan pegados', tema: 'f26', exam: 'EPN',
        formula: T`v' = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}`,
        que: 'Los dos cuerpos salen juntos, con una sola velocidad. Se llama totalmente inelástico.',
        cuando: 'El enunciado dice «quedan unidos», «se incrusta» o «siguen juntos».',
        como: ['Suma los momentos antes, con signo.', 'Divide para la masa total.'],
        porque: 'El momento es el mismo, pero ahora lo reparten entre más masa.',
        ejemplo: T`$3\un{kg}$ a $6\un{m/s}$ contra $2\un{kg}$ quieto: $\dfrac{3\cdot 6}{5} = 3{,}6$, o sea $3{,}6\un{m/s}$.`,
        error: 'Usar conservación de la energía cinética. Aquí una parte se vuelve calor y deformación.',
        truco: 'La velocidad final queda entre las dos iniciales.',
        rel: ['conservacion-momento', 'choque-elastico']
      },
      'choque-elastico': {
        t: 'Choque elástico', tema: 'f26', exam: 'EPN',
        formula: [T`\text{se conservan } p \text{ y } E_c`, T`\text{masas iguales: intercambian velocidades}`],
        que: 'Es un rebote ideal: además del momento, se conserva la energía cinética.',
        cuando: 'El enunciado dice «elástico». Bolas de billar, casi.',
        como: ['Si las masas son iguales, intercambia las velocidades.', 'Si no, usa las dos conservaciones.', 'Atajo: se alejan con la misma rapidez relativa con que se acercaron.'],
        porque: 'Nada se deforma ni se calienta. Toda la energía del movimiento sigue siendo movimiento.',
        ejemplo: T`Bola a $4\un{m/s}$ contra otra igual y quieta: la primera se detiene y la segunda sale a $4\un{m/s}$.`,
        error: 'Usarlo en cualquier rebote. Un rebote normal pierde energía.',
        rel: ['conservacion-momento', 'choque-inelastico']
      },
      'explosion-retroceso': {
        t: 'Explosiones y retroceso', tema: 'f26', exam: 'EPN',
        formula: T`m_1 v_1 = m_2 v_2\ \ (\text{en sentidos contrarios})`,
        que: 'Todo estaba quieto y se separa en dos. Los momentos son iguales y opuestos.',
        cuando: 'Disparos, patinadores que se empujan, explosiones en dos partes.',
        como: ['Momento antes: cero.', 'Iguala los tamaños de los dos momentos.', 'Despeja la rapidez que falta.'],
        porque: 'La suma tiene que seguir en cero. Lo que uno lleva a la derecha, el otro lo lleva a la izquierda.',
        ejemplo: T`$75\un{kg}$ a $2\un{m/s}$ y otro de $50\un{kg}$: $\dfrac{75\cdot 2}{50} = 3$, o sea $3\un{m/s}$ al otro lado.`,
        error: 'Darles la misma rapidez. Es igual el momento, no la rapidez.',
        truco: 'El más liviano sale más rápido.',
        rel: ['conservacion-momento', 'tercera-ley']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f24: [
        {
          t: 'Las fuerzas vienen de a dos',
          para: 'Es la ley más corta y la que más gente falla. La trampa es creer que gana el más grande.',
          palabras: [['Interacción', 'cuando dos cuerpos se empujan o se jalan entre sí.'], ['Acción y reacción', 'los nombres de las dos fuerzas. Ocurren a la vez: ninguna va primero.']],
          concreto: {
            t: T`Dos patinadores en hielo, de $30\un{kg}$ y $60\un{kg}$, se empujan. El grande siente $90\un{N}$. ¿Cuánto siente el pequeño?`,
            pasos: [
              p(T`También $90\un{N}$, hacia el otro lado.`, '¿El grande no empuja más?', 'No. Es un solo contacto entre las manos. Los dos lo sienten igual.'),
              p(T`Aceleraciones: $\dfrac{90}{30} = 3$ y $\dfrac{90}{60} = 1{,}5$ (en $\mathrm{m/s^2}$).`, '¿Por qué sale más rápido el pequeño?', 'Recibe la misma fuerza con menos masa. La fuerza es igual; el efecto, no.')
            ],
            cierre: 'Misma fuerza para los dos. El de la mitad de masa acelera el doble.'
          },
          metodo: {
            t: 'Si A empuja a B, B empuja a A: igual de fuerte y al revés.',
            pasos: [
              p('Fuerzas: siempre iguales.', '¿Y si uno está acelerando, o va más rápido?', 'Igual. La ley no tiene excepciones.'),
              p(T`Aceleraciones: $a = \dfrac{F}{m}$ para cada uno.`, '¿De dónde sale la diferencia?', 'De la masa. El que tiene menos masa cambia más su movimiento.')
            ],
            conecta: T`En los patinadores: $30\cdot 3 = 90$ y $60\cdot 1{,}5 = 90$.`
          },
          ejemplo2: {
            cambia: 'es un choque y las masas son muy distintas',
            t: T`Un mosquito de $0{,}002\un{kg}$ choca con un bus de $10\,000\un{kg}$. La fuerza sobre el mosquito es $2\un{N}$. ¿Y sobre el bus?`,
            pasos: [
              p(T`También $2\un{N}$.`, '¿Entonces por qué solo sufre el mosquito?', T`Acelera $\dfrac{2}{0{,}002} = 1000$. El bus, $\dfrac{2}{10000} = 0{,}0002$.`),
              p('El bus casi no cambia; el mosquito cambia muchísimo.', '¿Qué debo contestar en el examen?', 'Fuerzas iguales, aceleraciones distintas.')
            ],
            cierre: T`Sobre el bus actúan $2\un{N}$, igual que sobre el mosquito.`
          },
          error: '«El más grande empuja más.» Lo que cambia es el efecto, no la fuerza.',
          fichas: ['tercera-ley', 'segunda-ley'],
          truco: 'Junta dos dinamómetros por sus ganchos y jala: marcan lo mismo, tire quien tire.',
          ahora: { q: T`Dos astronautas, de $80\un{kg}$ y $40\un{kg}$, se empujan. El de $80$ acelera a $1\un{m/s^2}$. ¿Y el de $40$?`, sol: [T`Fuerza: $80\cdot 1 = 80$ newtons, igual para los dos.`, T`$\dfrac{80}{40} = 2$, o sea $2\un{m/s^2}$ al otro lado.`] }
        },
        {
          t: 'Por qué no se anulan',
          para: 'Con un truco de una frase reconoces cualquier par y evitas la confusión clásica del libro en la mesa.',
          palabras: [['Par', 'las dos fuerzas de una misma interacción.'], ['Anularse', 'dar cero al sumarse. Solo pasa entre fuerzas sobre el MISMO cuerpo.']],
          concreto: {
            t: 'Un libro descansa en una mesa. La Tierra lo jala hacia abajo. ¿Cuál es la reacción a esa fuerza?',
            pasos: [
              p('Di la fuerza completa: «la Tierra jala al libro».', '¿Por qué decirla completa?', 'Así aparecen los dos cuerpos de la interacción.'),
              p('Voltea la frase: «el libro jala a la Tierra».', '¿El libro jala a la Tierra?', 'Sí, con la misma fuerza. La Tierra tiene tanta masa que no se nota.'),
              p('La normal es otra interacción: «la mesa empuja al libro».', '¿Por qué no es la reacción al peso?', 'Aparece la mesa, que no estaba en la primera frase. Son otros dos cuerpos.')
            ],
            cierre: 'La reacción al peso del libro es la fuerza del libro sobre la Tierra.'
          },
          metodo: {
            t: 'Voltea la frase. «A sobre B» tiene como pareja «B sobre A».',
            pasos: [
              p('Las dos fuerzas del par están en cuerpos distintos.', '¿Por qué importa?', 'Para sumar fuerzas, tienen que actuar sobre el mismo cuerpo. Estas nunca se suman.'),
              p('Para saber si algo se mueve, mira solo las fuerzas sobre ese cuerpo.', '¿Y las que él hace a otros?', 'Esas mueven a los otros. No a él.')
            ],
            conecta: 'En el libro: peso y normal actúan las dos sobre el libro. Por eso sí se anulan, y por eso no son par.'
          },
          ejemplo2: {
            cambia: 'el sistema se mueve',
            t: 'Un caballo jala una carreta y la carreta jala al caballo con la misma fuerza. ¿Cómo avanzan?',
            pasos: [
              p('Mira la carreta: el caballo la jala hacia adelante y el rozamiento la frena.', '¿Y la fuerza de la carreta sobre el caballo?', 'Actúa sobre el caballo. No se resta aquí.'),
              p('Mira el caballo: empuja el suelo hacia atrás y el suelo lo empuja hacia adelante.', '¿Quién mueve a todo el conjunto?', 'El suelo. Es la única fuerza de afuera que apunta hacia adelante.')
            ],
            cierre: 'Avanzan si el suelo empuja al caballo más de lo que el rozamiento frena a la carreta.'
          },
          error: 'Decir que acción y reacción se anulan. Actúan sobre cuerpos distintos.',
          fichas: ['par-accion-reaccion', 'tercera-ley'],
          truco: 'Si al voltear la frase cambian los cuerpos, no es el par.',
          ahora: { q: 'Un nadador empuja el agua hacia atrás. ¿Cuál es la reacción y qué hace?', sol: ['Volteo la frase: «el agua empuja al nadador hacia adelante».', 'Esa fuerza actúa sobre él: lo hace avanzar.'] }
        },
        {
          t: 'Bloques en contacto',
          para: 'Es el problema con números de este tema. Junta la segunda y la tercera ley.',
          palabras: [['Conjunto', 'los bloques tomados como si fueran uno solo.'], ['Fuerza de contacto', 'la que un bloque le hace al otro donde se tocan.']],
          concreto: {
            t: T`Empujas con $10\un{N}$ un bloque de $3\un{kg}$, que empuja a otro de $2\un{kg}$. No hay rozamiento. ¿Con qué fuerza empuja el primero al segundo?`,
            pasos: [
              p(T`Conjunto: $\dfrac{10}{3 + 2} = 2$. Los dos aceleran a $2\un{m/s^2}$.`, '¿Por qué juntarlos primero?', 'Van pegados: tienen la misma aceleración. Tus 10 newtons mueven a los dos.'),
              p(T`Segundo bloque solo: $2\cdot 2 = 4$ newtons.`, T`¿Por qué no recibe los $10$?`, 'El primero se queda con una parte: la que necesita para acelerar él.')
            ],
            cierre: T`El primero empuja al segundo con $4\un{N}$.`
          },
          metodo: {
            t: 'Primero el conjunto, para la aceleración. Después un solo bloque, para la fuerza entre ellos.',
            pasos: [
              p('Escoge el bloque que tenga menos fuerzas.', '¿Por qué ese?', 'La cuenta es más corta. Al de adelante solo lo empuja su vecino.'),
              p('Comprueba con el otro bloque.', '¿Cómo?', T`Sobre el primero: $10 - 4 = 6$, y $3\cdot 2 = 6$. Coincide.`)
            ],
            conecta: T`En el ejemplo: conjunto $5\un{kg}$, aceleración $2$, contacto $4\un{N}$.`
          },
          ejemplo2: {
            cambia: 'ahora empujas desde el otro lado',
            t: T`Los mismos bloques, pero empujas con $10\un{N}$ al de $2\un{kg}$. ¿Con qué fuerza empuja al de $3\un{kg}$?`,
            pasos: [
              p(T`La aceleración es la misma: $\dfrac{10}{5} = 2$.`, '¿No cambió?', 'La masa total y la fuerza son iguales.'),
              p(T`Ahora el de adelante es el de $3\un{kg}$: $3\cdot 2 = 6$ newtons.`, '¿Por qué cambió el contacto?', 'El de adelante tiene más masa: hace falta más fuerza para que siga el paso.')
            ],
            cierre: T`Lo empuja con $6\un{N}$.`
          },
          error: 'Suponer que toda la fuerza atraviesa los bloques sin gastarse.',
          fichas: ['fuerza-de-contacto', 'sistemas-ligados', 'tercera-ley'],
          truco: 'Al bloque de adelante le toca su parte de la masa: 2 de 5 kilos, 2 de cada 5 newtons.',
          ahora: { q: T`$12\un{N}$ empujan un bloque de $4\un{kg}$ que empuja a otro de $2\un{kg}$, sin rozamiento. ¿Cuánta fuerza recibe el segundo?`, sol: [T`Aceleración: $\dfrac{12}{6} = 2$.`, T`Segundo bloque: $2\cdot 2 = 4$ newtons.`] }
        }
      ],
      f25: [
        {
          t: 'Vueltas, período y rapidez',
          para: 'Es el idioma de todo lo que gira. Vuelve a salir en ondas y en satélites.',
          palabras: [['Período', 'los segundos que tarda una vuelta.'], ['Frecuencia', 'las vueltas que da en un segundo. Se mide en hertz (Hz).'], ['Radián', T`una forma de medir ángulos. Una vuelta completa son $2\pi$ radianes.`]],
          concreto: {
            t: T`Una rueda de $0{,}5\un{m}$ de radio da $10$ vueltas en $5\un{s}$. ¿Qué tan rápido va un punto del borde?`,
            pasos: [
              p(T`Período: $\dfrac{5}{10} = 0{,}5$ segundos por vuelta.`, '¿Por qué el tiempo va arriba?', 'Quiero segundos por cada vuelta. Los segundos van arriba.'),
              p(T`Frecuencia: $\dfrac{10}{5} = 2$ vueltas por segundo.`, '¿Son datos distintos?', 'No. Son el mismo dato al revés: medio segundo por vuelta, dos vueltas por segundo.'),
              p(T`Una vuelta mide $2\pi\cdot 0{,}5 = \pi$ metros. Rapidez: $\dfrac{\pi}{0{,}5} = 2\pi$.`, '¿Por qué se divide?', 'Rapidez es distancia para tiempo. La distancia es una vuelta y el tiempo es un período.')
            ],
            cierre: T`Va a $2\pi\un{m/s}$, unos $6{,}3\un{m/s}$.`
          },
          metodo: {
            t: T`$v = \dfrac{2\pi r}{T}$. Con velocidad angular: $\omega = 2\pi f$ y $v = \omega\,r$.`,
            pasos: [
              p(T`$\omega$ dice cuánto ángulo gira por segundo.`, '¿Para qué sirve?', 'Es la misma en toda la rueda, cerca o lejos del centro.'),
              p(T`$v$ crece con el radio.`, '¿Por qué?', 'El borde recorre un círculo más grande en el mismo tiempo.')
            ],
            conecta: T`En la rueda: $\omega = 2\pi\cdot 2 = 4\pi$ y $v = 4\pi\cdot 0{,}5 = 2\pi$.`
          },
          ejemplo2: {
            cambia: 'se conoce el tiempo de una vuelta',
            t: T`Un carrusel de $3\un{m}$ de radio tarda $6\un{s}$ en cada vuelta. ¿Con qué rapidez vas en el borde?`,
            pasos: [
              p(T`Una vuelta: $2\pi\cdot 3 = 6\pi$ metros.`, '¿Por qué 2πr?', 'Es lo que mide el borde de un círculo.'),
              p(T`$\dfrac{6\pi}{6} = \pi$ metros por segundo.`, '¿Y a mitad del radio?', 'Irías a la mitad de rapidez: el círculo mide la mitad y el tiempo es el mismo.')
            ],
            cierre: T`Vas a $\pi\un{m/s}$, unos $3{,}1\un{m/s}$.`
          },
          error: 'Confundir período con frecuencia. Si la respuesta está en segundos, es el período.',
          fichas: ['periodo-frecuencia', 'rapidez-circular'],
          truco: 'Di la unidad en voz alta: «vueltas por segundo» o «segundos por vuelta». La primera palabra va arriba.',
          ahora: { q: T`Un ventilador da $20$ vueltas en $4\un{s}$. ¿Cuáles son su frecuencia y su período?`, sol: [T`Frecuencia: $\dfrac{20}{4} = 5\un{Hz}$.`, T`Período: $\dfrac{1}{5} = 0{,}2\un{s}$.`] }
        },
        {
          t: 'Rapidez constante, y aun así acelera',
          para: 'Es la idea que más sorprende del tema. Si la entiendes, las fórmulas caen solas.',
          palabras: [['Centrípeta', 'que apunta al centro.'], ['Tangente', 'la línea recta que sale rozando el círculo. Por ahí apunta la velocidad.']],
          concreto: {
            t: T`Un disco gira sobre hielo, atado a una cuerda de $2\un{m}$, a $4\un{m/s}$ siempre. ¿Acelera?`,
            pasos: [
              p('Arriba del círculo va hacia la derecha. Un cuarto de vuelta después, va hacia abajo.', '¿Qué cambió?', 'La dirección. La velocidad es una flecha: si apunta a otro lado, cambió.'),
              p('Si la velocidad cambió, hay aceleración.', '¿Aunque el velocímetro marque igual?', 'Sí. El velocímetro solo ve la rapidez, no la dirección.'),
              p(T`Su tamaño: $\dfrac{4^2}{2} = 8$. La aceleración es $8\un{m/s^2}$, hacia el centro.`, '¿Por qué hacia el centro?', 'La flecha de la velocidad siempre se dobla hacia adentro de la curva.')
            ],
            cierre: T`Sí: acelera a $8\un{m/s^2}$ hacia el centro.`
          },
          metodo: {
            t: T`$a_c = \dfrac{v^2}{r}$, siempre hacia el centro.`,
            pasos: [
              p('Más rapidez: mucha más aceleración.', '¿Cuánta más?', 'Con el doble de rapidez, cuatro veces. Está al cuadrado.'),
              p('Curva más cerrada: más aceleración.', '¿Por qué el radio divide?', 'Con un radio pequeño, la dirección cambia en menos tiempo.')
            ],
            conecta: T`En el disco: $\dfrac{16}{2} = 8$.`
          },
          ejemplo2: {
            cambia: 'el mismo disco va al doble de rapidez',
            t: T`Ahora el disco gira a $8\un{m/s}$ con la misma cuerda. ¿Cuál es su aceleración?`,
            pasos: [
              p(T`$\dfrac{8^2}{2} = 32$, o sea $32\un{m/s^2}$.`, '¿No debía ser el doble?', 'No. La rapidez está al cuadrado.'),
              p(T`Compara: $\dfrac{32}{8} = 4$ veces más.`, '¿Qué enseña esto al manejar?', 'Tomar una curva al doble de rapidez exige cuatro veces más agarre.')
            ],
            cierre: T`Acelera a $32\un{m/s^2}$: cuatro veces más.`
          },
          error: '«Rapidez constante, aceleración cero.» Eso solo vale en línea recta.',
          fichas: ['aceleracion-centripeta', 'rapidez-velocidad'],
          truco: 'Velocidad: rozando el círculo. Aceleración: hacia el centro. Forman 90°.',
          ahora: { q: T`Una moto toma una curva de $20\un{m}$ de radio a $10\un{m/s}$. ¿Cuál es su aceleración?`, sol: [T`$\dfrac{10^2}{20} = 5$, o sea $5\un{m/s^2}$.`, 'Apunta hacia el centro de la curva.'] }
        },
        {
          t: '¿Qué fuerza apunta al centro?',
          para: 'El examen pregunta quién mantiene algo girando. La respuesta nunca es una fuerza inventada.',
          palabras: [['Fuerza centrípeta', 'la suma de las fuerzas reales que apuntan al centro.'], ['Centrífuga', 'el nombre que se da a la sensación de irse hacia afuera. No es una fuerza sobre el cuerpo, vista desde el suelo.']],
          concreto: {
            t: T`El disco tiene $2\un{kg}$, gira a $4\un{m/s}$ con una cuerda de $2\un{m}$. ¿Cuánto jala la cuerda? ¿Qué pasa si se rompe?`,
            pasos: [
              p('Fuerzas reales: el peso, la normal y la cuerda. Solo la cuerda apunta al centro.', '¿Y la fuerza que lo empuja hacia afuera?', 'Nadie la hace. Pregunta «¿quién?» y no hay respuesta.'),
              p(T`La cuerda jala con $2\cdot \dfrac{4^2}{2} = 16$ newtons.`, '¿De dónde sale?', 'De la segunda ley: fuerza hacia el centro es masa por aceleración centrípeta.'),
              p('Si se rompe, el disco sale recto, por la tangente.', '¿No sale hacia afuera?', 'No. Sin fuerza, sigue en línea recta con la velocidad que tenía. Es la inercia.')
            ],
            cierre: T`La cuerda jala con $16\un{N}$. Sin ella, el disco sigue recto.`
          },
          metodo: {
            t: T`Dibuja las fuerzas reales, elige las que apuntan al centro e iguala a $m\,\dfrac{v^2}{r}$.`,
            pasos: [
              p('«Centrípeta» es un puesto. Lo ocupa la tensión, el rozamiento, la gravedad o la normal.', '¿Por qué no se dibuja como una fuerza más?', 'La contarías dos veces: como cuerda y como centrípeta.'),
              p('Si no alcanza la fuerza, el cuerpo se sale de la curva.', '¿Hacia dónde?', 'Sigue más recto de lo que debería. Desde adentro parece que se va hacia afuera.')
            ],
            conecta: 'En el disco, el puesto lo ocupa la cuerda.'
          },
          ejemplo2: {
            cambia: 'el que apunta al centro es el rozamiento',
            t: T`Un auto toma una curva plana de $20\un{m}$ con $\mu_s = 0{,}5$. ¿Cuál es la rapidez máxima sin resbalar?`,
            pasos: [
              p(T`En el límite: $\mu_s\,m\,g = m\,\dfrac{v^2}{r}$. La masa se cancela.`, '¿Un camión no es más peligroso?', 'Necesita más fuerza, pero también aprieta más el piso. En este modelo, el límite es el mismo.'),
              p(T`$v = \sqrt{0{,}5\cdot 10\cdot 20} = 10$, o sea $10\un{m/s}$.`, '¿Qué cambia si llueve?', 'Baja el coeficiente y con él la rapidez máxima.')
            ],
            cierre: T`Hasta $10\un{m/s}$, unos $36\un{km/h}$.`
          },
          error: 'Dibujar una fuerza centrífuga hacia afuera en el diagrama.',
          fichas: ['fuerza-centripeta', 'curva-plana', 'rizo-vertical', 'inercia'],
          truco: 'Pregunta «¿qué fuerza real desaparece si se sale de la curva?». Esa era la centrípeta.',
          ahora: { q: T`Una bola de $0{,}5\un{kg}$ gira a $6\un{m/s}$ en un círculo de $3\un{m}$ sobre una mesa lisa. ¿Cuánto jala la cuerda?`, sol: [T`$0{,}5\cdot \dfrac{6^2}{3} = 0{,}5\cdot 12$.`, T`Son $6\un{N}$, hacia el centro.`] }
        }
      ],
      f26: [
        {
          t: 'Momento e impulso, con signo',
          para: 'Sirve para golpes y frenazos, donde la fuerza dura un instante.',
          palabras: [['Momento lineal', 'masa por velocidad. Tiene signo.'], ['Impulso', 'fuerza por el tiempo que actúa. Es lo que cambia el momento.'], [T`$\Delta p$`, 'se lee «cambio de momento»: el final menos el inicial.']],
          concreto: {
            t: T`Una pelota de $0{,}5\un{kg}$ llega a una pared a $10\un{m/s}$ y rebota a $6\un{m/s}$. ¿Cuánto cambió su momento?`,
            pasos: [
              p(T`Hacia la pared es positivo. Antes: $0{,}5\cdot 10 = 5$.`, '¿Por qué escoger un sentido?', 'La pelota va y vuelve. Sin signos, los dos viajes parecerían iguales.'),
              p(T`Después: $0{,}5\cdot (-6) = -3$.`, '¿Por qué negativo?', 'Ahora se aleja de la pared.'),
              p(T`Cambio: $-3 - 5 = -8$, en $\mathrm{kg\cdot m/s}$.`, T`¿No era $5 - 3 = 2$?`, 'No. La pared primero la detuvo (5) y después la devolvió (3). Son dos trabajos que se suman.')
            ],
            cierre: T`Cambió en $8\un{kg\cdot m/s}$, alejándose de la pared.`
          },
          metodo: {
            t: T`$F\,\Delta t = m\,v_f - m\,v_0$, con las velocidades y su signo.`,
            pasos: [
              p('Escribe el signo de cada velocidad antes de restar.', '¿Dónde se falla más?', 'En los rebotes. Menos por menos es más: por eso las rapideces se suman.'),
              p('Para la fuerza, divide el cambio para el tiempo.', T`¿Cuánta fuerza fue aquí?`, T`Si el contacto dura $0{,}02\un{s}$: $\dfrac{8}{0{,}02} = 400$ newtons.`)
            ],
            conecta: T`En la pelota: $0{,}5\cdot (-6 - 10) = -8$.`
          },
          ejemplo2: {
            cambia: 'la pelota es de plastilina y se queda pegada',
            t: T`Una bola de plastilina de $0{,}5\un{kg}$ llega a $10\un{m/s}$ y se pega. ¿Cuánto cambia su momento?`,
            pasos: [
              p(T`Después está quieta: momento $0$.`, '¿Y el signo?', 'Cero no tiene signo.'),
              p(T`Cambio: $0 - 5 = -5$.`, '¿Por qué es menor que en el rebote?', 'Aquí la pared solo la detuvo. En el rebote, además, la devolvió.')
            ],
            cierre: T`Cambia en $5\un{kg\cdot m/s}$: menos que al rebotar.`
          },
          error: 'Creer que golpea igual si rebota o si se pega. Al rebotar, el impulso es mayor.',
          fichas: ['momento-lineal', 'impulso'],
          truco: 'Rebote: suma las rapideces. Se pega: usa solo la de llegada.',
          ahora: { q: T`Una pelota de $0{,}2\un{kg}$ llega a $5\un{m/s}$ y rebota a $5\un{m/s}$. ¿Qué tamaño tiene el impulso?`, sol: [T`$0{,}2\cdot (-5 - 5) = -2$.`, T`El tamaño es $2\un{N\cdot s}$.`] }
        },
        {
          t: 'Más tiempo, menos fuerza',
          para: 'Explica airbags, colchonetas y por qué doblas las rodillas. Es pregunta segura de concepto.',
          palabras: [['Fuerza promedio', 'una fuerza constante que produciría el mismo cambio en el mismo tiempo.'], ['Gráfica F–t', 'una gráfica de la fuerza contra el tiempo. Su área es el impulso.']],
          concreto: {
            t: T`Una persona de $60\un{kg}$ va a $10\un{m/s}$ y se detiene. ¿Qué fuerza siente en $0{,}1\un{s}$? ¿Y en $0{,}5\un{s}$?`,
            pasos: [
              p(T`Cambio de momento: $60\cdot 10 = 600$. Es el mismo en los dos casos.`, '¿No cambia con el airbag?', 'No. Pasas de moverte a estar quieto igual, con airbag o sin él.'),
              p(T`En $0{,}1\un{s}$: $\dfrac{600}{0{,}1} = 6000$ newtons.`, '¿Qué representa?', 'Es como cargar unos 600 kilos sobre el cuerpo.'),
              p(T`En $0{,}5\un{s}$: $\dfrac{600}{0{,}5} = 1200$ newtons.`, '¿Por qué baja tanto?', 'El mismo cambio se reparte en cinco veces más tiempo. La fuerza es cinco veces menor.')
            ],
            cierre: T`$6000\un{N}$ sin airbag y $1200\un{N}$ con él.`
          },
          metodo: {
            t: T`$F = \dfrac{\Delta p}{\Delta t}$: el cambio está fijo; el tiempo decide la fuerza.`,
            pasos: [
              p('Pregunta qué es igual y qué cambia.', '¿Qué suele ser igual?', 'La masa y las dos velocidades. Por eso el impulso no cambia.'),
              p('En una gráfica F–t, calcula el área.', '¿Por qué el área?', 'Es fuerza por tiempo: justo el impulso. En un triángulo, base por altura para 2.')
            ],
            conecta: T`En el frenazo: $6000\cdot 0{,}1 = 600$ y $1200\cdot 0{,}5 = 600$.`
          },
          ejemplo2: {
            cambia: 'el impulso sale de una gráfica',
            t: T`Un bate golpea una pelota de $0{,}5\un{kg}$ que estaba quieta. La gráfica F–t es un triángulo de $0{,}04\un{s}$ de base y $400\un{N}$ de altura. ¿Con qué rapidez sale?`,
            pasos: [
              p(T`Área: $\dfrac{0{,}04\cdot 400}{2} = 8$, o sea $8\un{N\cdot s}$.`, '¿Por qué para 2?', 'La fuerza sube y baja. Solo llega a 400 un instante.'),
              p(T`$\dfrac{8}{0{,}5} = 16$, o sea $16\un{m/s}$.`, '¿Por qué se divide para la masa?', 'El impulso es masa por cambio de velocidad. La pelota partió de cero.')
            ],
            cierre: T`Sale a $16\un{m/s}$.`
          },
          error: '«El airbag reduce el impulso.» El impulso es el mismo. Lo que baja es la fuerza.',
          fichas: ['impulso', 'area-bajo-curva'],
          truco: 'Impulso fijo: tiempo y fuerza son un sube y baja. Si uno sube, el otro baja.',
          ahora: { q: T`Un cambio de momento de $30\un{kg\cdot m/s}$ ocurre en $0{,}2\un{s}$. ¿Qué fuerza promedio actuó?`, sol: [T`$\dfrac{30}{0{,}2} = 150$.`, T`Actuaron $150\un{N}$.`] }
        },
        {
          t: 'En los choques, el momento total no cambia',
          para: 'Con una sola idea resuelves choques, disparos y explosiones, sin conocer las fuerzas.',
          palabras: [['Sistema', 'los cuerpos que decides estudiar juntos.'], ['Se conserva', 'vale lo mismo antes y después.'], ['Totalmente inelástico', 'choque en que quedan pegados.'], ['Elástico', 'choque en que también se conserva la energía cinética.']],
          concreto: {
            t: T`Un carrito de $2\un{kg}$ a $6\un{m/s}$ choca con otro de $1\un{kg}$ quieto. Quedan pegados. ¿A qué rapidez siguen?`,
            pasos: [
              p(T`Momento antes: $2\cdot 6 + 1\cdot 0 = 12$.`, '¿Por qué sumar los dos?', 'Lo que se conserva es el total, no el de cada uno.'),
              p(T`Después van juntos: masa $3\un{kg}$. Momento: $3\,v'$.`, '¿Por qué una sola velocidad?', 'Están pegados. Se mueven como un solo cuerpo.'),
              p(T`Iguala: $v' = \dfrac{12}{3} = 4$, o sea $4\un{m/s}$.`, '¿Tiene sentido?', 'Sí. Queda entre 0 y 6: uno se frenó y el otro arrancó.')
            ],
            cierre: T`Siguen juntos a $4\un{m/s}$.`
          },
          metodo: {
            t: T`$m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'$, con signos.`,
            pasos: [
              p('Escribe «antes» y «después» y suma cada lado.', '¿Por qué se conserva?', 'Los dos se empujan con fuerzas iguales y opuestas. Lo que gana uno lo pierde el otro.'),
              p('No supongas que se conserva la energía cinética.', '¿Cuándo sí?', T`Solo si el choque es elástico. En el ejemplo pasó de $\dfrac{2\cdot 6^2}{2} = 36$ a $\dfrac{3\cdot 4^2}{2} = 24$ joules.`)
            ],
            conecta: T`En los carritos: $12$ antes y $3\cdot 4 = 12$ después.`
          },
          ejemplo2: {
            cambia: 'al inicio todo está quieto y se separan',
            t: T`Dos patinadores quietos, de $50\un{kg}$ y $75\un{kg}$, se empujan. El de $75$ sale a $2\un{m/s}$. ¿Y el otro?`,
            pasos: [
              p('Momento antes: cero. Después también.', '¿Cómo puede ser cero si los dos se mueven?', 'Van en sentidos contrarios. Uno es positivo y el otro negativo.'),
              p(T`Los tamaños son iguales: $75\cdot 2 = 150$.`, '¿No salen a la misma rapidez?', 'No. Es igual el momento. El de menos masa necesita más rapidez.'),
              p(T`$\dfrac{150}{50} = 3$, o sea $3\un{m/s}$ al otro lado.`, '¿Cómo reviso?', T`$50\cdot 3 - 75\cdot 2 = 0$.`)
            ],
            cierre: T`Sale a $3\un{m/s}$ en sentido contrario.`
          },
          error: 'Olvidar el signo del que va hacia la izquierda. En choques de frente, uno siempre es negativo.',
          fichas: ['conservacion-momento', 'choque-inelastico', 'explosion-retroceso', 'choque-elastico'],
          truco: 'Dibuja antes y después, con flechas y signos. Recién ahí escribe la ecuación.',
          ahora: { q: T`Un carrito de $3\un{kg}$ a $4\un{m/s}$ choca con otro de $1\un{kg}$ quieto y quedan pegados. ¿A qué rapidez siguen?`, sol: [T`Antes: $3\cdot 4 = 12$.`, T`$\dfrac{12}{4} = 3$, o sea $3\un{m/s}$.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f24-1': q => (/puño/.test(q.q) ? {
        piden: 'La causa del dolor al golpear.', f: 'tercera-ley', metodo: 'Busca la fuerza que actúa sobre la MANO, no la que hace la mano.',
        pasos: [
          p('Di la fuerza completa y voltéala: «la mano empuja a la pared», «la pared empuja a la mano».', '¿Una pared quieta puede empujar?', 'Sí. Empuja con la misma fuerza que recibe. No necesita moverse.'),
          p('Esa segunda fuerza actúa sobre la mano: es la que duele.', '¿Y si golpeo más fuerte?', 'La pared devuelve más fuerte, siempre igual a tu golpe.')
        ],
        truco: 'No puedes tocar algo sin que te toque a ti.',
        si: { 'fuerza-mov': 'Supusiste que solo empuja lo que se mueve. Una pared quieta también empuja.', 'choque-grande': 'Supusiste que una fuerza es mayor que la otra. Son iguales.' }
      } : {
        piden: 'Comparar las dos fuerzas de un choque.', f: 'tercera-ley', metodo: 'Son las dos fuerzas de una misma interacción: siempre iguales.',
        pasos: [
          p('Es un solo contacto entre dos cuerpos.', '¿Importa cuál va más rápido o pesa más?', 'No. La tercera ley no tiene excepciones.'),
          p('Fuerzas iguales, efectos distintos.', '¿Por qué uno sufre más?', 'Tiene menos masa. La misma fuerza le da mucha más aceleración.')
        ],
        truco: 'Si comparan las dos fuerzas de un choque, son iguales. No busques más.',
        si: { 'choque-grande': 'Supusiste que el más grande o más rápido empuja más. Confundiste la fuerza con su efecto.', 'fuerza-mov': 'Supusiste que solo empuja lo que se mueve. Los dos empujan.' }
      }),
      'f24-2': {
        piden: 'Reconocer qué fuerza es la pareja, o cuál hace avanzar.', f: 'par-accion-reaccion',
        metodo: 'Di la fuerza completa, «A sobre B», y voltéala: «B sobre A».',
        pasos: [
          p('Nombra los dos cuerpos.', '¿Por qué los dos?', 'Una fuerza siempre tiene quien la hace y quien la recibe.'),
          p('Para el movimiento, cuenta solo las fuerzas sobre ese cuerpo.', '¿Por qué el par no se anula?', 'Cada fuerza actúa sobre un cuerpo distinto. Solo se suman las que actúan sobre el mismo.')
        ],
        truco: 'Si al voltear la frase aparece otro cuerpo, no es el par.',
        si: { 'accion-mismo-cuerpo': 'Pusiste las dos fuerzas sobre el mismo cuerpo. El par actúa sobre cuerpos distintos.', 'choque-grande': 'Supusiste que una fuerza del par es mayor. Son iguales siempre.', 'normal-mg': 'Elegiste la normal. Pero es de otra interacción: mesa y libro.', impetu: 'Supusiste que el movimiento lo empuja. Busca quién lo empuja.', 'fuerza-mov': 'Buscaste una fuerza propia. Para avanzar hace falta que otro cuerpo te empuje.' }
      },
      'f24-3': {
        piden: 'Qué empuja, o cómo se comparan las fuerzas, cuando algo se expulsa.', f: 'par-accion-reaccion',
        metodo: 'Lo que sale es empujado hacia un lado. A cambio, empuja al que lo lanza hacia el otro.',
        pasos: [
          p('Nombra los dos cuerpos: el que lanza y lo lanzado.', '¿Y el aire de afuera?', 'No hace falta. Un cohete funciona en el vacío.'),
          p('Voltea la frase: lo lanzado empuja al que lanza, con la misma fuerza.', '¿Por qué se nota tan distinto?', 'Cada uno tiene otra masa. El más pesado se mueve menos.')
        ],
        truco: 'Busca qué sale despedido. Eso es lo que empuja.',
        si: { 'accion-mismo-cuerpo': 'Pusiste el apoyo en otro cuerpo. Lo que empuja es lo que sale despedido.', 'fuerza-mov': 'Buscaste una fuerza de afuera. El empuje lo da lo que se expulsa.', 'choque-grande': 'Supusiste que una fuerza es mayor. Son iguales; cambia la masa.', impetu: 'Supusiste que tenía una fuerza guardada. La fuerza aparece mientras expulsa algo.', 'orbita-sin-g': 'La gravedad no explica el empuje. Lo empujan los gases.', 'masa-peso': 'El peso no explica el empujón. Busca qué sale despedido.' }
      },
      'f24-4': {
        piden: 'La aceleración del otro patinador.', f: 'tercera-ley',
        pasos: [
          p('La fuerza es la misma para los dos.', '¿El de más masa no empuja más?', 'No. Es un solo empujón, visto desde cada lado.'),
          p('Despeja la aceleración que falta.', '¿Qué pasa con la masa?', 'Divide: con más masa, menos aceleración.'),
          p('Pon los números: primero la fuerza, después la división.', '¿Cómo reviso?', 'El de más masa tiene que acelerar menos.')
        ],
        truco: 'Doble de masa, mitad de aceleración.',
        si: { 'choque-grande': 'Les diste la misma aceleración. Es igual la fuerza, no la aceleración.', despeje: 'Pusiste las masas al revés. El de más masa acelera menos.', dcl: 'Diste la fuerza. Falta dividir para la masa.' }
      },
      'f24-5': q => (pide(q, 'a') ? {
        piden: 'La aceleración de los dos bloques.', f: 'fuerza-de-contacto',
        pasos: [
          p('Toma los dos bloques como uno solo.', '¿Y la fuerza entre ellos?', 'Está dentro del conjunto: uno empuja y el otro devuelve. Se cancela.'),
          p('Divide la fuerza para la masa total.', '¿Por qué la total?', 'Esa fuerza tiene que mover a los dos.')
        ],
        truco: 'Misma aceleración para los dos, porque van juntos.',
        si: { 'masa-total': 'Dividiste para un solo bloque. La fuerza mueve a los dos.', 'accion-mismo-cuerpo': 'Usaste mal la fuerza entre los bloques. En el conjunto no cuenta.' }
      } : {
        piden: 'La fuerza que el primer bloque le hace al segundo.', f: 'fuerza-de-contacto',
        pasos: [
          p('Primero el conjunto; después el segundo bloque solo.', '¿Por qué el segundo?', 'Solo lo empuja una fuerza horizontal: justo la que buscas.'),
          p('Halla la aceleración y multiplícala por la masa del segundo.', '¿Por qué no le llega toda la fuerza?', 'Una parte se queda acelerando al primero.')
        ],
        truco: 'Le toca su parte de la masa total: si es la tercera parte, recibe la tercera parte.',
        si: { 'accion-mismo-cuerpo': 'Le diste al segundo toda la fuerza, o la parte del primero. Usa la masa del segundo.', 'masa-total': 'Usaste la masa equivocada. La aceleración va con la total; la fuerza de contacto, con el segundo bloque.' }
      }),
      'f25-1': q => (pide(q, 'T') ? {
        piden: 'Cuántos segundos tarda una vuelta.', f: 'periodo-frecuencia',
        pasos: [
          p('Período es tiempo para número de vueltas.', '¿Por qué el tiempo arriba?', 'Quieres segundos por vuelta. Lo primero que nombras va arriba.'),
          p('Divide.', '¿Cómo reviso?', 'Multiplica por las vueltas: tiene que dar el tiempo total.')
        ],
        truco: 'La unidad manda: el período sale en segundos.',
        si: { despeje: 'Dividiste al revés: hallaste la frecuencia, o multiplicaste.' }
      } : {
        piden: 'Cuántas vueltas da en un segundo.', f: 'periodo-frecuencia',
        pasos: [
          p('Frecuencia es número de vueltas para tiempo.', '¿Por qué las vueltas arriba?', 'Quieres vueltas por segundo. Lo primero que nombras va arriba.'),
          p('Divide.', '¿Cómo reviso?', 'Multiplica por los segundos: tiene que dar todas las vueltas.')
        ],
        truco: 'La unidad manda: hertz es «por segundo».',
        si: { despeje: 'Dividiste al revés: hallaste el período, o multiplicaste.' }
      }),
      'f25-2': {
        piden: 'La aceleración de algo que gira a rapidez constante.', f: 'aceleracion-centripeta',
        pasos: [
          p('Escribe la fórmula.', '¿Hay aceleración si la rapidez no cambia?', 'Sí. Cambia la dirección de la velocidad, y eso también es acelerar.'),
          p('Eleva la rapidez al cuadrado y divide para el radio.', '¿Hacia dónde apunta?', 'Siempre hacia el centro de la curva.')
        ],
        truco: 'Haz primero el cuadrado y después divide.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', despeje: 'Multiplicaste por el radio. El radio divide.', 'rapidez-cte-sin-a': 'Dijiste cero porque la rapidez no cambia. Pero cambia la dirección.' }
      },
      'f25-3': q => (/mu/.test((q.s && q.s.incog) || '') ? {
        piden: 'El coeficiente mínimo para no resbalar en la curva.', f: 'curva-plana',
        pasos: [
          p('En el límite, el rozamiento máximo es la fuerza hacia el centro.', '¿Por qué estático?', 'La llanta rueda, no resbala de lado.'),
          p('La masa se cancela. Deja solo el coeficiente.', '¿No importa el peso del auto?', 'Con más masa hace falta más fuerza, pero también hay más rozamiento.'),
          p('Pon los números.', '¿Qué unidad tiene?', 'Ninguna: se cancelan todas.')
        ],
        truco: 'Rapidez al cuadrado, dividida para g por r.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', 'masa-peso': 'Te faltó la g. El rozamiento depende del peso.', despeje: 'Pusiste la división al revés.' }
      } : {
        piden: 'El rozamiento que mantiene al auto en la curva.', f: 'fuerza-centripeta',
        pasos: [
          p('El rozamiento es la fuerza que apunta al centro.', '¿No hay una fuerza hacia afuera?', 'No. Nadie la hace. El auto tiende a seguir recto y el rozamiento lo dobla.'),
          p('Pon los números: primero el cuadrado.', '¿Y si fuera al doble de rapidez?', 'Haría falta cuatro veces más rozamiento.')
        ],
        truco: 'Compáralo con el peso: si sale mayor, ninguna llanta normal aguanta.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', 'normal-mg': 'Diste el peso. Es vertical: no puede doblar al auto.', despeje: 'Olvidaste dividir para el radio.', 'masa-peso': 'Usaste mal la masa. La fuerza es masa por aceleración centrípeta.' }
      }),
      'f25-4': {
        piden: 'Qué fuerza real apunta hacia el centro.', f: 'fuerza-centripeta',
        metodo: 'Dibuja solo fuerzas que alguien hace. La que apunta al centro es la respuesta.',
        pasos: [
          p('Haz la lista de lo que toca al cuerpo, más el peso.', '¿Por qué así?', 'Toda fuerza tiene quien la hace. Así no aparece ninguna inventada.'),
          p('Escoge la que apunta al centro.', '¿Y lo que se siente hacia afuera?', 'Es la inercia: el cuerpo quiere seguir recto y la curva se lo impide.')
        ],
        truco: 'Descarta de entrada cualquier opción con «centrífuga».',
        si: { centrifuga: 'Pusiste una fuerza hacia afuera. Pregunta quién la hace: nadie.', 'normal-mg': 'Elegiste una fuerza vertical. Hace falta una que apunte al centro.', 'fuerza-mov': 'Pusiste una fuerza en el sentido del movimiento. La que hace girar apunta al centro.', 'rapidez-cte-sin-a': 'Supusiste que sin cambio de rapidez no hay aceleración. Pero cambia la dirección.' }
      },
      'f25-5': q => {
        const v = pide(q, 'v'), t = pide(q, 'T');
        return {
          piden: t ? 'El tiempo de una vuelta.' : v ? 'La rapidez de un punto del borde.' : 'Cuánto ángulo gira por segundo.', f: t ? 'periodo-frecuencia' : 'rapidez-circular',
          pasos: [
            p('Pasa de vueltas a radianes: multiplica la frecuencia por 2π.', '¿Por qué 2π?', 'Es el ángulo de una vuelta completa, en radianes.'),
            t ? p('El período es uno para la frecuencia.', '¿Hacía falta la velocidad angular?', 'No. Con la frecuencia basta.')
              : v ? p('Multiplica por el radio.', '¿Por qué crece con el radio?', 'Más lejos del centro se recorre un círculo más grande en el mismo tiempo.')
                : p('Deja π escrito.', '¿Por qué no usar 3,14?', 'Así el resultado es exacto y coincide con las opciones.')
          ],
          truco: t ? 'Si pide segundos por vuelta, el radio sobra.' : 'Trata a π como una letra: multiplica solo los números.',
          si: { despeje: 'Cambiaste una operación o te faltó el 2π. Una vuelta son 2π radianes.' }
        };
      },
      'f25-6': {
        piden: 'La menor rapidez para no despegarse arriba del rizo.', f: 'rizo-vertical',
        pasos: [
          p('Arriba, el peso y la normal apuntan al centro. En el límite, la normal es cero.', '¿Por qué cero?', 'Está a punto de despegarse: el riel ya no lo empuja.'),
          p('La masa se cancela. Deja sola la rapidez.', '¿Queda una raíz?', 'Sí. La rapidez estaba al cuadrado.'),
          p('Pon los números y saca la raíz.', '¿Por qué no es cero?', 'Quieto y arriba, el carrito caería. Necesita moverse para que el peso lo haga girar.')
        ],
        truco: 'Solo hacen falta g y el radio.',
        si: { cuadrado: 'Te faltó sacar la raíz.', 'v0-a0': 'Supusiste que arriba puede detenerse. Si se detiene, cae.', energia: 'Usaste energía. Aquí la condición es de fuerzas: el peso hace girar.', despeje: 'Pusiste mal una operación al despejar.' }
      },
      'f26-1': {
        piden: 'La magnitud del momento lineal.', f: 'momento-lineal',
        pasos: [
          p('Momento es masa por velocidad.', '¿Qué unidad saldrá?', T`$\mathrm{kg\cdot m/s}$. Se lee «kilogramo metro por segundo».`),
          p('Pasa la rapidez a m/s si hace falta y multiplica.', '¿Por qué convertir?', 'La unidad del momento usa metros y segundos.')
        ],
        truco: 'Mira la unidad de la rapidez antes de multiplicar.',
        si: { kmh: 'Usaste los km/h sin convertir. Divide para 3,6 primero.', despeje: 'Dividiste. El momento es masa POR velocidad.', cuadrado: 'Elevaste la rapidez al cuadrado. Eso es para la energía cinética.' }
      },
      'f26-2': q => ({
        piden: pide(q, 'F') || /fuerza promedio/.test(q.q) ? 'La fuerza promedio en un rebote.' : 'El tamaño del impulso en un rebote.', f: 'impulso',
        pasos: [
          p('Impulso es el cambio de momento: velocidad final menos inicial.', '¿Por qué final menos inicial?', 'Así se mide cualquier cambio.'),
          p('Pon la velocidad de vuelta con signo menos.', '¿Por qué se terminan sumando?', 'La pared primero la frena y después la devuelve. Son dos cambios en el mismo sentido.'),
          p('Para la fuerza, divide el impulso para el tiempo.', '¿Por qué sale tan grande?', 'El contacto dura muy poco.')
        ],
        truco: 'En un rebote, suma las rapideces y multiplica por la masa.',
        si: { 'signo-v': 'Restaste las rapideces, o usaste solo una. Al rebotar, la velocidad cambia de signo.', despeje: 'Multiplicaste por el tiempo, o te faltó dividir.' }
      }),
      'f26-3': {
        piden: 'La rapidez con que sale, a partir de la gráfica F–t.', f: 'impulso',
        pasos: [
          p('El impulso es el área: un triángulo.', '¿Por qué el área?', 'Impulso es fuerza por tiempo: altura por base.'),
          p('Calcula el área y divide para la masa.', '¿Por qué da la rapidez directo?', 'Partió del reposo. Todo el momento es ganado.')
        ],
        truco: 'Pasa los milisegundos a segundos antes de calcular.',
        si: { mitad: 'Olvidaste dividir para 2. El área es de un triángulo.', 'graf-altura': 'Usaste la fuerza máxima, sin el tiempo.', 'area-pend': 'Usaste la inclinación. Aquí importa el área.', despeje: 'Multiplicaste por la masa. Se divide.' }
      },
      'f26-4': {
        piden: 'La rapidez de los dos juntos después del choque.', f: 'choque-inelastico',
        pasos: [
          p('El momento total es igual antes y después.', '¿Por qué una sola velocidad al final?', 'Quedan pegados: se mueven como un solo cuerpo.'),
          p('Divide el momento de antes para la masa total.', '¿Dónde quedó el segundo carrito?', 'Estaba quieto: su momento era cero. Pero su masa sí cuenta al final.'),
          p('Pon los números.', '¿Cómo reviso?', 'La rapidez final tiene que quedar entre las dos de antes.')
        ],
        truco: 'Calcula qué parte de la masa total se movía. Esa parte de la rapidez queda.',
        si: { 'masa-total': 'Usaste mal la masa. Después del choque se mueven las dos juntas: divide para la suma.' }
      },
      'f26-5': {
        piden: 'La rapidez con que sale el otro cuerpo.', f: 'explosion-retroceso',
        pasos: [
          p('Todo estaba quieto: el momento total es cero, antes y después.', '¿Se conserva aunque haya una explosión?', 'Sí. Las fuerzas son de uno sobre el otro. No viene nada de afuera.'),
          p('Deja sola la velocidad que falta.', '¿Qué dice el signo menos?', 'Que sale en sentido contrario.'),
          p('Pon los números.', '¿Cómo reviso?', 'El de menos masa tiene que salir más rápido.')
        ],
        truco: 'Iguala los tamaños: masa por rapidez de uno es masa por rapidez del otro.',
        si: { 'choque-grande': 'Les diste la misma rapidez. Es igual el momento, no la rapidez.', despeje: 'Pusiste las masas al revés. El más liviano sale más rápido.', 'signo-v': 'Supusiste que el otro queda quieto. Entonces el momento total no sería cero.' }
      },
      'f26-6': q => (/plastilina/.test(q.q) ? {
        piden: 'En cuál de los dos golpes el impulso es mayor.', f: 'impulso', metodo: 'Compara el cambio de velocidad en cada caso, con signos.',
        pasos: [
          p('La que se pega pasa de v a cero.', '¿Cuánto cambió?', 'Una vez v.'),
          p('La que rebota pasa de v a menos v, o cerca.', '¿Por qué cambia más?', 'La pared la detiene y además la devuelve. El cambio es casi el doble.')
        ],
        truco: 'Rebotar es frenar y volver a salir. Dos trabajos.',
        si: { impulso: 'Supusiste que el impulso es igual. Compara las velocidades de salida: una es cero y la otra es negativa.', 'signo-v': 'No tomaste en cuenta el signo. Al rebotar, la velocidad cambia de sentido.' }
      } : {
        piden: 'Por qué alargar el tiempo protege.', f: 'impulso', metodo: 'El cambio de momento es fijo. Más tiempo, menos fuerza.',
        pasos: [
          p('Pregunta qué no cambia: la masa y las dos velocidades.', '¿El impulso tampoco?', 'Tampoco. Pasas de moverte a estar quieto, igual en los dos casos.'),
          p('El tiempo crece, así que la fuerza baja.', '¿Por qué van al revés?', 'Fuerza por tiempo da siempre lo mismo. Si uno sube, el otro baja.')
        ],
        truco: 'Busca la opción que hable de TIEMPO y de FUERZA. El impulso no cambia.',
        si: { impulso: 'Dijiste que el impulso cambia. Pero el cambio de momento es el mismo.', 'pesado-cae': 'La rapidez al llegar es la misma. Lo que cambia es el tiempo de frenado.', 'masa-peso': 'El peso no cambia. Lo que cambia es el tiempo de frenado.', 'accion-mismo-cuerpo': 'Las fuerzas del par no se anulan: actúan sobre cuerpos distintos.' }
      }),
      'f26-7': {
        piden: 'La velocidad de B después del choque, con su signo.', f: 'conservacion-momento',
        pasos: [
          p('Escribe el momento total antes y después.', '¿Por qué no usar solo el de B?', 'El de cada uno cambia. Solo la suma se conserva.'),
          p('Deja sola la velocidad que falta.', '¿Qué hago con el de A después?', 'Pásalo al otro lado, restando.'),
          p('Pon los números con sus signos.', '¿Cuáles son negativos?', 'Los que van hacia la izquierda.')
        ],
        truco: 'Escribe los signos en el dibujo, antes de la ecuación.',
        si: { 'signo-v': 'Pusiste positiva una velocidad que va hacia la izquierda.', signo: 'El número está bien, pero el signo no. Revisa hacia dónde va.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
