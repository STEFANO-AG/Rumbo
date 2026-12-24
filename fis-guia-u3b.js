/* Rumbo · Física, Unidad 3, segunda parte (f34, f35) y problemas combinados (f40): lecciones, fichas y explicaciones.
 * Formato: guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: fis-guia-u3b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });
  const inc = q => (q.s && q.s.incog) || '';

  G.add('fis', {
    // ---------- Fichas ----------
    fichas: {
      'barras-de-energia': {
        t: 'Barras de energía', tema: 'f34', exam: 'EPN',
        que: 'Es un dibujo con una barra por cada tipo de energía, al inicio y al final. El total es igual en los dos lados.',
        cuando: 'Siempre, antes de escribir la ecuación. También cuando dan el dibujo.',
        como: ['Inicio: ¿se mueve?, ¿está en alto?, ¿hay un resorte deformado?', 'Final: las mismas tres preguntas.', 'Con rozamiento, agrega al final la barra del calor.', 'Escribe un término por cada barra que no sea cero.'],
        porque: 'La energía no aparece ni desaparece. Solo cambia de barra.',
        ejemplo: T`Inicio: $20$ de movimiento y $60$ de altura. Final: $10$ de calor y nada de altura. Movimiento: $20 + 60 - 10 = 70$ joules.`,
        error: 'Olvidar la barra del calor cuando hay rozamiento.',
        rel: ['conservacion-energia-mecanica', 'energia-con-rozamiento']
      },
      'conservacion-energia-mecanica': {
        t: 'Conservación de la energía mecánica', tema: 'f34', exam: 'EPN',
        formula: T`\tfrac12 m v_i^2 + m g h_i = \tfrac12 m v_f^2 + m g h_f`,
        que: 'Sin rozamiento, la suma de la energía de movimiento y la de altura es siempre la misma.',
        cuando: 'Solo trabajan el peso y los resortes. No hay rozamiento, ni aire, ni motor.',
        como: ['Elige dos momentos: inicio y final.', 'Pon el nivel cero en el punto más bajo.', 'Escribe las energías de cada momento.', 'Iguala. Si la masa está en todos los términos, cancélala.'],
        letras: ['Si hay un resorte, agrega su energía: la mitad de k por x al cuadrado.'],
        porque: 'Lo que el peso quita al subir, lo devuelve al bajar.',
        ejemplo: T`Desde $5\un{m}$: $v = \sqrt{2\cdot 10\cdot 5} = 10$ metros por segundo abajo.`,
        error: 'Usarla cuando hay rozamiento o cuando dos cuerpos quedan pegados.',
        truco: 'La forma del camino no aparece en la fórmula. Solo las alturas.',
        rel: ['barras-de-energia', 'rapidez-por-altura', 'energia-potencial-gravitatoria', 'energia-cinetica', 'energia-elastica']
      },
      'rapidez-por-altura': {
        t: 'Rapidez al bajar una altura', tema: 'f34', exam: 'EPN',
        formula: [T`v = \sqrt{2\,g\,h}`, T`h = \dfrac{v^2}{2\,g}`],
        que: 'Es la rapidez que se gana al bajar una altura, o la altura que se alcanza con una rapidez.',
        cuando: 'Parte del reposo (o llega al reposo arriba) y no hay rozamiento. Caídas, toboganes y péndulos.',
        como: ['Halla la altura que cambia, en vertical.', 'Multiplica por 2 y por g.', 'Saca la raíz.'],
        porque: 'Toda la energía de altura se vuelve movimiento. La masa está en las dos y se cancela.',
        ejemplo: T`$3{,}2\un{m}$: $\sqrt{2\cdot 10\cdot 3{,}2} = \sqrt{64} = 8$ metros por segundo.`,
        error: 'Multiplicar por la masa, u olvidar la raíz.',
        truco: 'Alturas que dan exacto con g = 10: 0,2 da 2; 0,45 da 3; 0,8 da 4; 1,25 da 5; 5 da 10.',
        rel: ['conservacion-energia-mecanica', 'caida-libre', 'pendulo-energia']
      },
      'pendulo-energia': {
        t: 'Altura que baja un péndulo', tema: 'f34', exam: 'EPN',
        formula: T`h = L\,(1 - \cos\theta)`,
        que: 'Es cuánto baja la bola desde que la sueltas hasta el punto más bajo.',
        cuando: 'Dan el largo de la cuerda y el ángulo con la vertical.',
        como: ['Halla la parte vertical de la cuerda: largo por coseno.', 'Resta: largo menos esa parte.', 'Usa esa altura para la rapidez.'],
        porque: 'Abajo, la bola cuelga a un largo L del techo. Inclinada, está a L por coseno. La diferencia es lo que sube.',
        ejemplo: T`$L = 2{,}25\un{m}$ y $37^{\circ}$: $2{,}25\cdot (1 - 0{,}8) = 0{,}45$ metros. Rapidez: $\sqrt{2\cdot 10\cdot 0{,}45} = 3$.`,
        error: 'Usar el largo de la cuerda como altura.',
        rel: ['rapidez-por-altura', 'componentes-con-angulo']
      },
      'energia-con-rozamiento': {
        t: 'Energía con rozamiento', tema: 'f34', exam: 'EPN',
        formula: [T`E_f = E_i - f\,d`, T`W_f = E_f - E_i`],
        que: 'El rozamiento quita energía mecánica y la vuelve calor.',
        cuando: 'Hay rozamiento y conoces la distancia recorrida.',
        como: ['Suma la energía del inicio.', 'Resta fuerza de rozamiento por distancia.', 'Lo que queda es la energía del final.'],
        letras: [T`$f$: fuerza de rozamiento, en N.`, T`$d$: distancia RECORRIDA por la superficie, en m.`],
        porque: 'El rozamiento va siempre contra el movimiento. Cada metro resta.',
        ejemplo: T`Empieza con $100\un{J}$ y el rozamiento quita $36\un{J}$: queda con $64\un{J}$. Con $2\un{kg}$, $v = \sqrt{64} = 8\un{m/s}$.`,
        error: 'Sumar f·d, o usar la altura en vez de la distancia recorrida.',
        rel: ['conservacion-energia-mecanica', 'rozamiento-cinetico', 'barras-de-energia']
      },
      'rizo-energia': {
        t: 'Rizo: desde qué altura soltar', tema: 'f34', exam: 'EPN',
        formula: [T`v_{\text{arriba}}^2 = 2\,g\,(h - 2r)`, T`h_{mín} = 2{,}5\,r`],
        que: 'La primera da la rapidez en lo alto del rizo. La segunda, la menor altura de salida para dar la vuelta.',
        cuando: 'La pista no tiene rozamiento y el carrito parte del reposo.',
        como: ['Lo alto del rizo está a dos radios del suelo.', 'Usa energía entre la salida y ese punto.', 'Para no caer, la rapidez al cuadrado debe ser al menos g por r.'],
        porque: 'Salir a la altura del rizo no alcanza. Arriba todavía hace falta rapidez para no despegarse.',
        ejemplo: T`Radio $2\un{m}$: hay que salir desde $2{,}5\cdot 2 = 5$ metros.`,
        error: 'Usar r en vez de 2r, o creer que basta salir desde 2r.',
        rel: ['rizo-vertical', 'conservacion-energia-mecanica']
      },
      'fuentes-de-energia': {
        t: 'Fuentes renovables y no renovables', tema: 'f35', exam: 'EPN',
        que: 'Renovable es la que se repone de forma natural al ritmo en que la usamos.',
        cuando: 'Piden clasificar una fuente.',
        como: ['Pregunta: ¿se repone en días, meses o pocos años?', 'Si tarda millones de años, no es renovable.'],
        tabla: { cab: ['Renovables', 'No renovables'], filas: [['agua de los ríos', 'petróleo y sus derivados'], ['Sol', 'gas natural'], ['viento', 'carbón'], ['biomasa', 'uranio (nuclear)'], ['calor de la Tierra', '']] },
        porque: 'El petróleo se formó en millones de años. Lo que gastamos no vuelve a tiempo.',
        ejemplo: 'En el Ecuador, la mayor parte de la electricidad viene de los ríos. Es renovable, pero baja cuando no llueve.',
        error: 'Creer que renovable significa sin impacto, o poner la nuclear como renovable.',
        rel: ['cadena-de-energia', 'potencia-hidroelectrica']
      },
      'cadena-de-energia': {
        t: 'La energía se transforma', tema: 'f35', exam: 'EPN',
        que: 'La energía no se crea ni se destruye. Pasa de una forma a otra, y en cada paso una parte se vuelve calor.',
        cuando: 'Piden la cadena de transformaciones, o a dónde fue la energía que «se perdió».',
        como: ['Empieza por la fuente.', 'Pregunta en cada aparato: ¿qué recibe y qué entrega?', 'Agrega el calor.'],
        tabla: { cab: ['Aparato', 'Recibe', 'Entrega'], filas: [['panel solar', 'luz', 'eléctrica'], ['batería al cargar', 'eléctrica', 'química'], ['turbina y generador', 'movimiento', 'eléctrica'], ['motor a gasolina', 'química', 'movimiento y calor'], ['foco', 'eléctrica', 'luz y calor']] },
        porque: 'El total siempre es igual. Lo que se pierde es la utilidad: el calor regado ya casi no sirve.',
        ejemplo: 'Hidroeléctrica: altura del agua, movimiento, giro de la turbina, eléctrica.',
        error: 'Decir que la energía se gasta y desaparece.',
        rel: ['eficiencia', 'fuentes-de-energia', 'energia-con-rozamiento']
      },
      'kwh': {
        t: 'Kilowatt hora', tema: 'f35', exam: 'EPN',
        formula: [T`1\un{kW\cdot h} = 3{,}6\times 10^{6}\un{J}`, T`E = P\,t`],
        que: 'Es la energía que gasta un aparato de 1000 watts en una hora. Es lo que cobra la planilla de luz.',
        cuando: 'Hablan de consumo eléctrico.',
        como: ['Pasa la potencia a kilowatts.', 'Escribe el tiempo en horas.', 'Multiplica.'],
        porque: T`$1000$ watts durante $3600$ segundos son $3{,}6$ millones de joules.`,
        ejemplo: T`Foco de $10\un{W}$ durante $100$ horas: $0{,}01\cdot 100 = 1\un{kW\cdot h}$.`,
        error: 'Leerlo como kilowatts por cada hora. Es energía, no potencia.',
        rel: ['potencia', 'eficiencia']
      },
      'potencia-hidroelectrica': {
        t: 'Potencia de una caída de agua', tema: 'f35', exam: 'EPN',
        formula: T`P = \eta\,\dfrac{m}{t}\,g\,h`,
        que: 'Son los joules por segundo que entrega el agua al caer, contando la eficiencia.',
        cuando: 'Hay una central o una bomba, con metros cúbicos por segundo y una altura.',
        como: ['Pasa los metros cúbicos a kilogramos: multiplica por 1000.', 'Multiplica por g y por la altura.', 'Multiplica por la eficiencia en decimal.', 'Para pasar a megawatts, divide para un millón.'],
        porque: 'Cada segundo cae cierta masa de agua. Su energía de altura es masa por g por altura.',
        ejemplo: T`$2\un{m^3}$ por segundo desde $80\un{m}$ con 75 %: $0{,}75\cdot 2000\cdot 10\cdot 80 = 1200000$ watts, o sea $1{,}2\un{MW}$.`,
        error: 'Olvidar que un metro cúbico de agua tiene 1000 kilogramos.',
        rel: ['potencia', 'eficiencia', 'energia-potencial-gravitatoria']
      },
      'problema-por-etapas': {
        t: 'Partir un problema en etapas', tema: 'f40', exam: 'EPN',
        que: 'Un problema largo son dos cortos unidos. El final del primero es el inicio del segundo.',
        cuando: 'Cambia la situación: hay un choque, termina la rampa o el cuerpo deja la mesa.',
        como: ['Lee y marca dónde cambia algo.', 'Escribe qué principio sirve en cada etapa.', 'Resuelve la primera hasta hallar lo que pasa a la segunda. Casi siempre es la rapidez.', 'Resuelve la segunda.'],
        porque: 'Cada etapa tiene sus propias fuerzas. Una sola fórmula no sirve para todo.',
        ejemplo: T`Baja $5\un{m}$ por una rampa lisa: llega a $10\un{m/s}$. Frena en piso con $\mu_k = 0{,}5$: $\dfrac{10^2}{2\cdot 0{,}5\cdot 10} = 10$ metros.`,
        error: 'Usar energía de principio a fin cuando en medio hay un choque.',
        rel: ['elegir-principio', 'pendulo-balistico']
      },
      'elegir-principio': {
        t: '¿Qué ley uso? El mapa', tema: 'f40', exam: 'EPN',
        que: 'Cinco preguntas que dicen con qué ley empezar.',
        cuando: 'Leíste el problema y no sabes por dónde ir.',
        como: ['¿Choque, explosión o quedan pegados? Momento.', '¿Alturas, resortes o rapideces, sin tiempo? Energía.', '¿Rozamiento y distancia? Energía menos f·d.', '¿Tiempo, aceleración o una fuerza? Diagrama y segunda ley; después, movimiento.', '¿La velocidad no cambia? Suma de fuerzas igual a cero.'],
        tabla: { cab: ['Piden o dan', 'Usa'], filas: [['choque', 'momento'], ['altura y rapidez', 'energía'], ['tiempo o aceleración', 'segunda ley y MRUV'], ['curva o rizo', 'fuerza hacia el centro'], ['velocidad constante', 'fuerza neta cero']] },
        porque: 'Cada ley conecta ciertas cantidades. Escoge la que tenga lo que te dan y lo que te piden.',
        ejemplo: '¿Cuánto TIEMPO tarda en bajar la rampa? La energía no tiene tiempo: segunda ley y después MRUV.',
        error: 'Empezar por la fórmula y no por la pregunta.',
        rel: ['problema-por-etapas', 'mruv-sin-tiempo', 'conservacion-momento', 'conservacion-energia-mecanica']
      },
      'pendulo-balistico': {
        t: 'Péndulo balístico', tema: 'f40', exam: 'EPN',
        formula: [T`m_1 v_1 = (m_1 + m_2)\,V`, T`h = \dfrac{V^2}{2\,g}`],
        que: 'Una bala se incrusta en un bloque que cuelga, y los dos suben juntos. Son dos etapas.',
        cuando: 'Algo se pega a un cuerpo y después suben o resbalan.',
        como: ['Etapa 1, el choque: momento. Halla la rapidez de los dos juntos.', 'Etapa 2, la subida: energía. Con esa rapidez, halla la altura.'],
        porque: 'En el choque casi toda la energía se va en deformar y calentar. Por eso ahí no se conserva.',
        ejemplo: T`$1\un{kg}$ a $8\un{m/s}$ se pega a $3\un{kg}$: $V = \dfrac{8}{4} = 2$. Sube $\dfrac{2^2}{2\cdot 10} = 0{,}2$ metros.`,
        error: 'Igualar la energía de la bala con la altura final. Da una altura enorme.',
        rel: ['choque-inelastico', 'rapidez-por-altura', 'problema-por-etapas']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      f34: [
        {
          t: 'El total no cambia: barras de energía',
          para: 'Es la herramienta más potente de la Física del examen. Resuelve en dos líneas lo que por fuerzas toma diez.',
          palabras: [['Energía mecánica', 'la suma de la energía de movimiento y la guardada (por altura o en un resorte).'], ['Se conserva', 'el total es igual antes y después.']],
          concreto: {
            t: T`Un niño de $20\un{kg}$ se lanza, desde el reposo, por un tobogán liso de $5\un{m}$ de alto. ¿A qué rapidez llega abajo?`,
            pasos: [
              p(T`Arriba: altura $20\cdot 10\cdot 5 = 1000$ joules; movimiento $0$.`, '¿Por qué cero movimiento?', 'Parte del reposo.'),
              p(T`A la mitad: $500$ y $500$.`, '¿Qué pasó con los otros 500?', 'Pasaron de la barra de altura a la de movimiento. El total sigue en 1000.'),
              p(T`Abajo: altura $0$; movimiento $1000$. Entonces $\dfrac{20\cdot v^2}{2} = 1000$ y $v = 10\un{m/s}$.`, '¿Cómo sale el 10?', T`$v^2 = \dfrac{2\cdot 1000}{20} = 100$. La raíz es 10.`)
            ],
            cierre: T`Llega a $10\un{m/s}$. El total fue $1000\un{J}$ en todo momento.`
          },
          metodo: {
            t: T`Energía al inicio = energía al final. Un término por cada barra.`,
            pasos: [
              p('Dibuja las barras del inicio y del final antes de escribir.', '¿Qué gano?', 'Ves qué términos valen cero y no te olvidas de ninguno.'),
              p('Si la masa está en todos los términos, se cancela.', '¿Qué significa?', 'Un niño y un adulto llegan igual de rápido, si no hay rozamiento.')
            ],
            conecta: T`En el tobogán: $v = \sqrt{2\cdot 10\cdot 5} = 10$, sin usar la masa.`
          },
          ejemplo2: {
            cambia: 'ya venía en movimiento y sube',
            t: T`Una patinadora pasa a $8\un{m/s}$ por un punto a $3\un{m}$ de altura. ¿Qué rapidez tiene a $6\un{m}$, sin rozamiento?`,
            pasos: [
              p(T`Por cada kilogramo, al inicio: $\dfrac{8^2}{2} + 10\cdot 3 = 62$ joules.`, '¿Por qué por cada kilogramo?', 'La masa se cancela. Puedes hacer la cuenta como si fuera 1.'),
              p(T`Al final: $\dfrac{v^2}{2} + 10\cdot 6 = 62$, así que $\dfrac{v^2}{2} = 2$.`, '¿Por qué queda tan poco?', 'Casi toda la energía se fue a la altura: subió 3 metros más.'),
              p(T`$v^2 = 4$ y $v = 2\un{m/s}$.`, '¿Tiene sentido?', 'Sí. Subió, así que va más lento.')
            ],
            cierre: T`Pasa a $2\un{m/s}$.`
          },
          error: '«El tobogán más empinado da más rapidez.» Si la altura es igual, la rapidez final es igual. Cambia el tiempo.',
          fichas: ['conservacion-energia-mecanica', 'barras-de-energia', 'rapidez-por-altura'],
          truco: 'Si algo que nadie empuja termina más alto de donde salió, hay un error.',
          ahora: { q: T`Un carrito parte del reposo a $1{,}25\un{m}$ de altura en una pista lisa. ¿A qué rapidez llega abajo?`, sol: [T`$v = \sqrt{2\cdot 10\cdot 1{,}25} = \sqrt{25}$.`, T`Llega a $5\un{m/s}$.`] }
        },
        {
          t: 'Resortes y péndulos',
          para: 'Son los mismos pasos con otra barra o con otra forma de hallar la altura.',
          palabras: [['Péndulo', 'una bola que cuelga de una cuerda y se balancea.'], ['Punto más bajo', 'donde la bola va más rápido: toda la energía es movimiento.']],
          concreto: {
            t: T`Un resorte de $k = 200\un{N/m}$, comprimido $0{,}1\un{m}$, lanza un bloque de $0{,}5\un{kg}$ en un piso liso. ¿A qué rapidez sale?`,
            pasos: [
              p(T`Al inicio, energía del resorte: $\dfrac{200\cdot 0{,}1^2}{2} = 1$ joule.`, '¿Y la de altura?', 'El piso es horizontal. La altura no cambia: no cuenta.'),
              p(T`Al final, movimiento: $\dfrac{0{,}5\cdot v^2}{2} = 1$, así que $v^2 = 4$.`, '¿A dónde fue la energía del resorte?', 'Toda pasó al bloque. El resorte quedó en su largo natural.'),
              p(T`$v = 2\un{m/s}$.`, '¿Y si lo comprimo el doble?', 'Cuatro veces la energía, el doble de rapidez.')
            ],
            cierre: T`Sale a $2\un{m/s}$.`
          },
          metodo: {
            t: T`Resorte: $\tfrac12 k x^2 = \tfrac12 m v^2$. Péndulo: primero $h = L(1 - \cos\theta)$ y después $v = \sqrt{2gh}$.`,
            pasos: [
              p('En el péndulo, la altura no es el largo de la cuerda.', '¿Cómo se halla?', 'Largo de la cuerda menos su parte vertical. Es lo que la bola subió.'),
              p('La cuerda no quita ni da energía.', '¿Por qué?', 'Jala siempre de lado al movimiento. Su trabajo es cero.')
            ],
            conecta: T`En el resorte: $1\un{J}$ guardado, $1\un{J}$ de movimiento.`
          },
          ejemplo2: {
            cambia: 'ahora es un péndulo',
            t: T`Un péndulo de $1\un{m}$ se suelta desde $53^{\circ}$ con la vertical. ¿Qué rapidez tiene abajo?`,
            pasos: [
              p(T`Parte vertical: $1\cdot 0{,}6 = 0{,}6$ metros. Altura: $1 - 0{,}6 = 0{,}4$.`, '¿Por qué coseno?', 'La vertical es el lado que toca el ángulo.'),
              p(T`$v = \sqrt{2\cdot 10\cdot 0{,}4} = \sqrt{8} \approx 2{,}8\un{m/s}$.`, '¿Importa la masa de la bola?', 'No. Se cancela, como en el tobogán.')
            ],
            cierre: T`Pasa a unos $2{,}8\un{m/s}$.`
          },
          error: 'Usar el largo de la cuerda como altura.',
          fichas: ['energia-elastica', 'pendulo-energia', 'conservacion-energia-mecanica'],
          truco: 'Suelta un péndulo desde tu nariz: vuelve, pero nunca te golpea. No puede subir más de donde salió.',
          ahora: { q: T`Un resorte de $k = 800\un{N/m}$ comprimido $0{,}1\un{m}$ lanza un bloque de $2\un{kg}$. ¿A qué rapidez sale?`, sol: [T`Energía: $\dfrac{800\cdot 0{,}1^2}{2} = 4$ joules.`, T`$\dfrac{2\cdot v^2}{2} = 4$, así que $v = 2\un{m/s}$.`] }
        },
        {
          t: 'Con rozamiento: la barra del calor',
          para: 'En el mundo real la energía mecánica baja. Aquí aprendes a contar cuánto y a dónde fue.',
          palabras: [['Energía disipada', 'la que el rozamiento convirtió en calor.'], ['Trabajo del rozamiento', 'fuerza por distancia recorrida, con signo menos.']],
          concreto: {
            t: T`Un trineo de $5\un{kg}$ baja desde el reposo una altura de $12\un{m}$ y llega a $8\un{m/s}$. ¿Cuánta energía se volvió calor?`,
            pasos: [
              p(T`Inicio: $5\cdot 10\cdot 12 = 600$ joules.`, '¿Todo es de altura?', 'Sí. Parte del reposo.'),
              p(T`Final: $\dfrac{5\cdot 8^2}{2} = 160$ joules.`, '¿Por qué hay menos?', 'El rozamiento quitó una parte en el camino.'),
              p(T`Calor: $600 - 160 = 440$ joules.`, '¿Dónde está ese calor?', 'En la nieve y en los patines: están un poco más calientes.')
            ],
            cierre: T`Se volvieron calor $440\un{J}$.`
          },
          metodo: {
            t: T`$E_f = E_i - f\,d$, con $d$ medida por la superficie.`,
            pasos: [
              p('Resta el calor de la energía inicial.', '¿Por qué nunca se suma?', 'El rozamiento va contra el movimiento. No puede dar energía a algo que resbala.'),
              p('Usa la distancia recorrida, no la altura.', '¿Por qué aquí sí importa el camino?', 'El rozamiento actúa en cada metro. Más camino, más calor.')
            ],
            conecta: T`Si el trineo recorrió $20\un{m}$, el rozamiento fue $\dfrac{440}{20} = 22$ newtons.`
          },
          ejemplo2: {
            cambia: 'conoces el rozamiento y buscas la rapidez',
            t: T`Una caja de $2\un{kg}$ baja desde el reposo una rampa de $10\un{m}$ de largo y $6\un{m}$ de alto. El rozamiento es $5{,}6\un{N}$. ¿A qué rapidez llega?`,
            pasos: [
              p(T`Inicio: $2\cdot 10\cdot 6 = 120$ joules.`, '¿Por qué uso 6 y no 10?', 'La energía de altura solo mira la vertical.'),
              p(T`Calor: $5{,}6\cdot 10 = 56$ joules.`, '¿Y aquí por qué uso 10?', 'El rozamiento actúa a lo largo de toda la rampa.'),
              p(T`Final: $120 - 56 = 64 = \dfrac{2\cdot v^2}{2}$, así que $v = 8\un{m/s}$.`, '¿Cómo reviso?', T`Sin rozamiento serían $\sqrt{2\cdot 10\cdot 6} \approx 11\un{m/s}$. Con rozamiento, menos.`)
            ],
            cierre: T`Llega a $8\un{m/s}$.`
          },
          error: 'Decir que la energía desapareció. La mecánica bajó, pero el total con el calor es igual.',
          fichas: ['energia-con-rozamiento', 'barras-de-energia', 'rizo-energia'],
          truco: 'Altura para el peso, largo para el rozamiento.',
          ahora: { q: T`Un cuerpo empieza con $90\un{J}$ y resbala $5\un{m}$ con un rozamiento de $8\un{N}$. ¿Con cuánta energía mecánica queda?`, sol: [T`Calor: $8\cdot 5 = 40$ joules.`, T`$90 - 40 = 50$ joules.`] }
        }
      ],
      f35: [
        {
          t: 'De dónde sale la energía',
          para: 'Es un tema corto y de memoria con sentido. Son puntos rápidos en el examen.',
          palabras: [['Fuente de energía', 'de dónde la sacamos: un río, el Sol, el petróleo.'], ['Renovable', 'se repone al ritmo en que la usamos.'], ['Biomasa', 'restos de plantas y animales que se usan como combustible.']],
          concreto: {
            t: 'Clasifica: el agua de un río, el diésel, el viento y el uranio.',
            pasos: [
              p('Agua y viento: renovables.', '¿Por qué se reponen?', 'El Sol evapora el agua y calienta el aire todos los días.'),
              p('Diésel: no renovable.', '¿No viene de plantas y animales antiguos?', 'Sí, pero tardó millones de años en formarse. Lo gastamos mucho más rápido.'),
              p('Uranio: no renovable.', '¿No es limpia la nuclear?', 'Casi no emite dióxido de carbono al funcionar. Pero el mineral se acaba. Limpia y renovable son cosas distintas.')
            ],
            cierre: 'Renovables: agua y viento. No renovables: diésel y uranio.'
          },
          metodo: {
            t: 'Una sola pregunta: ¿se repone al ritmo en que la usamos?',
            pasos: [
              p('Sí: agua, Sol, viento, biomasa, calor de la Tierra.', '¿Son perfectas?', 'No. Una represa cambia el río y, si no llueve, produce menos.'),
              p('No: petróleo, gas, carbón, uranio.', '¿Y la gasolina y el diésel?', 'Salen del petróleo: tampoco.')
            ],
            conecta: 'Con esa pregunta clasificaste las cuatro.'
          },
          ejemplo2: {
            cambia: 'preguntan por el Ecuador',
            t: '¿Con qué se produce la mayor parte de la electricidad del Ecuador? ¿Es renovable?',
            pasos: [
              p('Con centrales hidroeléctricas: el agua de los ríos.', '¿Por qué ahí?', 'Los ríos que bajan de los Andes tienen mucha agua y mucha altura.'),
              p('Es renovable, pero depende de la lluvia.', '¿Qué pasa en una sequía?', 'Llega menos agua a las turbinas y se genera menos. Puede haber apagones.')
            ],
            cierre: 'Con agua. Es renovable y varía con la lluvia.'
          },
          error: '«Renovable significa que no contamina.» Significa que se repone.',
          fichas: ['fuentes-de-energia'],
          truco: 'Casi todo viene del Sol: ríos, viento, plantas y hasta el petróleo. La nuclear y el calor de la Tierra, no.',
          ahora: { q: '¿El gas natural con que se cocina es renovable? ¿Por qué?', sol: ['No es renovable.', 'Se formó en millones de años y lo usamos mucho más rápido.'] }
        },
        {
          t: 'Cadenas: qué se transforma en qué',
          para: 'Con ellas explicas cualquier aparato y ves a dónde va lo que «se gasta».',
          palabras: [['Transformación', 'cuando la energía pasa de una forma a otra.'], ['Energía química', 'la guardada en alimentos, combustibles y baterías.'], ['Generador', 'el aparato que convierte giro en electricidad.']],
          concreto: {
            t: 'Una represa enciende un foco. ¿Por qué formas pasa la energía?',
            pasos: [
              p('El agua está en alto: energía potencial.', '¿Quién la puso ahí?', 'El Sol evaporó el agua y la lluvia la dejó en la montaña.'),
              p('Cae: energía de movimiento. Gira la turbina.', '¿Por qué importa la altura?', 'Mientras más alto, más joules por cada kilogramo de agua.'),
              p('El generador da electricidad y el foco da luz y calor.', '¿Es una pérdida el calor?', 'Es energía que no querías. Pero sigue ahí: toca el foco.')
            ],
            cierre: 'Potencial, movimiento, eléctrica, luz y calor.'
          },
          metodo: {
            t: 'En cada aparato pregunta: ¿qué recibe y qué entrega?',
            pasos: [
              p('Une los pasos con flechas, desde la fuente.', '¿Dónde se falla?', 'En saltarse un paso. Una batería guarda energía química, no eléctrica.'),
              p('Al final, casi todo termina en calor.', '¿Entonces se gasta?', 'No desaparece. Queda regada y ya casi no sirve. Por eso hay que ahorrar.')
            ],
            conecta: 'En la represa, la turbina recibe movimiento y el generador entrega electricidad.'
          },
          ejemplo2: {
            cambia: 'hay una batería en medio',
            t: 'Un panel solar carga una batería de día y un foco se enciende de noche. ¿Cuál es la cadena?',
            pasos: [
              p('Panel: recibe luz y entrega electricidad.', '¿No recibe calor?', 'El panel de electricidad usa la luz. El que calienta agua es otro aparato.'),
              p('Batería: de día guarda energía química; de noche la devuelve como electricidad.', '¿Por qué química?', 'Adentro ocurre una reacción que se puede hacer en los dos sentidos.'),
              p('Foco: recibe electricidad y entrega luz y calor.', '¿Cómo queda completa?', 'Luz, eléctrica, química, eléctrica, luz y calor.')
            ],
            cierre: 'Luz del Sol, eléctrica, química, eléctrica, luz y calor.'
          },
          error: '«La energía se gastó.» Se transformó. El total es el mismo.',
          fichas: ['cadena-de-energia', 'fuentes-de-energia'],
          truco: 'Si hay fuego o comida, empieza con química. Si hay altura, empieza con potencial.',
          ahora: { q: '¿Qué cadena ocurre en un auto a gasolina que acelera?', sol: ['Química (gasolina), calor (combustión), movimiento.', 'Una gran parte se va como calor por el motor y el escape.'] }
        },
        {
          t: 'Cuánta energía: centrales, bombas y la planilla',
          para: 'Une potencia, eficiencia y altura en problemas de la vida real.',
          palabras: [['Kilowatt hora', T`la energía de $1000$ watts durante una hora. Se escribe $\mathrm{kW\cdot h}$.`], ['Caudal', 'cuánta agua pasa cada segundo.'], ['Megawatt (MW)', 'un millón de watts.']],
          concreto: {
            t: T`Por una central pasan $2\un{m^3}$ de agua por segundo, que caen $80\un{m}$. Aprovecha el 75 %. ¿Qué potencia genera?`,
            pasos: [
              p(T`Masa por segundo: $2\cdot 1000 = 2000$ kilogramos.`, '¿Por qué 1000?', 'Un metro cúbico de agua tiene 1000 litros, y cada litro tiene 1 kilogramo.'),
              p(T`Energía por segundo: $2000\cdot 10\cdot 80 = 1600000$ watts.`, '¿Por qué ya son watts?', 'La masa es la que cae en UN segundo. Son joules por segundo.'),
              p(T`Lo útil: $0{,}75\cdot 1600000 = 1200000$ watts.`, '¿Cómo lo escribo corto?', T`Divide para un millón: $1{,}2\un{MW}$.`)
            ],
            cierre: T`Genera $1{,}2\un{MW}$.`
          },
          metodo: {
            t: T`$P = \eta\,\dfrac{m}{t}\,g\,h$. Para una bomba, el camino es al revés.`,
            pasos: [
              p('Central: el agua da energía. Lo útil es menor: multiplica por la eficiencia.', '¿Y en una bomba?', 'La bomba consume más de lo que el agua gana. Divide para la eficiencia.'),
              p('Tiempo es energía dividida para potencia.', '¿De dónde sale?', 'Potencia es energía para tiempo. Se despeja.')
            ],
            conecta: T`En la central: $0{,}75\cdot 2000\cdot 10\cdot 80 = 1200000$.`
          },
          ejemplo2: {
            cambia: 'ahora una bomba sube el agua',
            t: T`Una bomba de $500\un{W}$ con 80 % de eficiencia sube $1000\un{kg}$ de agua a $12\un{m}$. ¿Cuánto tarda?`,
            pasos: [
              p(T`Energía que gana el agua: $1000\cdot 10\cdot 12 = 120000$ joules.`, '¿Es la que consume la bomba?', 'No. Es la útil. La bomba consume más.'),
              p(T`Potencia útil: $0{,}8\cdot 500 = 400$ watts.`, '¿Y los otros 100?', 'Se van en calor y ruido.'),
              p(T`Tiempo: $\dfrac{120000}{400} = 300$ segundos.`, '¿Cuánto es eso?', '5 minutos.')
            ],
            cierre: T`Tarda $300\un{s}$, o sea $5$ minutos.`
          },
          error: 'Leer kW·h como «kilowatts por cada hora». Es energía: potencia multiplicada por tiempo.',
          fichas: ['potencia-hidroelectrica', 'kwh', 'eficiencia'],
          truco: 'Agua: 1 litro, 1 kilogramo. 1 metro cúbico, 1000 kilogramos.',
          ahora: { q: T`Un foco LED de $10\un{W}$ y uno antiguo de $60\un{W}$ están encendidos $100$ horas. ¿Cuántos kW·h gasta cada uno?`, sol: [T`LED: $0{,}01\cdot 100 = 1\un{kW\cdot h}$.`, T`Antiguo: $0{,}06\cdot 100 = 6\un{kW\cdot h}$.`] }
        }
      ],
      f40: [
        {
          t: 'Elegir la ley antes que la fórmula',
          para: 'En los problemas largos, lo difícil no es la cuenta: es saber por dónde empezar.',
          palabras: [['Principio', 'una ley general: segunda ley, momento o energía.'], ['Dato escondido', 'el que no dan con número: «se suelta», «se detiene», «quedan unidos».']],
          concreto: {
            t: 'Lee tres preguntas y di qué ley usarías: a) dos carritos quedan pegados, ¿a qué rapidez siguen? b) una pelota cae 5 m, ¿a qué rapidez llega? c) una caja baja una rampa, ¿cuánto tarda?',
            pasos: [
              p('a) Quedan pegados: momento.', '¿Por qué no energía?', 'Al pegarse, una parte de la energía se vuelve calor. El momento sí se conserva.'),
              p('b) Altura y rapidez, sin tiempo: energía.', '¿Se puede con caída libre?', 'Sí, da lo mismo. La energía además sirve si el camino es curvo.'),
              p('c) Piden tiempo: segunda ley y después movimiento.', '¿Por qué no energía?', 'En las fórmulas de energía no aparece el tiempo.')
            ],
            cierre: 'Momento, energía y segunda ley. Todavía no hiciste ninguna cuenta.'
          },
          metodo: {
            t: 'Cinco preguntas, en este orden.',
            pasos: [
              p('¿Choque o se separan? Momento. ¿Alturas, resortes o rapideces? Energía.', '¿Por qué primero el choque?', 'Es la trampa más común: en un choque la energía mecánica casi nunca se conserva.'),
              p('¿Rozamiento con distancia? Energía menos f·d. ¿Tiempo, aceleración o fuerza? Segunda ley. ¿Velocidad constante? Suma cero.', '¿Y si caben dos?', 'Escoge la más corta y revisa con la otra.')
            ],
            conecta: 'En los tres ejemplos bastó con mirar qué daban y qué pedían.'
          },
          ejemplo2: {
            cambia: 'ahora hay que hacer la cuenta y revisar por otro camino',
            t: T`Un bloque se suelta en una rampa de $37^{\circ}$ y $4{,}5\un{m}$ de largo, con $\mu_k = 0{,}25$. ¿A qué rapidez llega abajo?`,
            pasos: [
              p(T`Aceleración: $10\cdot (0{,}6 - 0{,}25\cdot 0{,}8) = 4$.`, '¿Por qué por aceleración, si también sirve la energía?', 'Los dos caminos sirven. Este da la aceleración, por si después piden el tiempo.'),
              p(T`$v = \sqrt{2\cdot 4\cdot 4{,}5} = \sqrt{36} = 6\un{m/s}$.`, '¿Cómo lo reviso con energía?', T`Por kilogramo: altura $10\cdot 2{,}7 = 27$; calor $0{,}25\cdot 8\cdot 4{,}5 = 9$; queda $18 = \dfrac{6^2}{2}$.`)
            ],
            cierre: T`Llega a $6\un{m/s}$, por los dos caminos.`
          },
          error: 'Buscar una fórmula que tenga las letras del enunciado. Primero decide la ley.',
          fichas: ['elegir-principio', 'mruv-sin-tiempo'],
          truco: 'Subraya el verbo de la pregunta y escribe al lado: momento, energía o fuerzas.',
          ahora: { q: 'Quieres la rapidez máxima de un auto en una curva plana sin resbalar. ¿Qué ley usas?', sol: ['Piden una condición sobre una fuerza: el rozamiento.', 'Segunda ley hacia el centro: el rozamiento máximo es la fuerza centrípeta.'] }
        },
        {
          t: 'Dos etapas: el puente es la rapidez',
          para: 'La mitad de los problemas combinados tiene esta forma. Con un puente claro, se resuelven solos.',
          palabras: [['Etapa', 'una parte del problema en que nada importante cambia.'], ['Puente', 'el dato que sale de una etapa y entra en la otra.']],
          concreto: {
            t: T`Un bloque baja $5\un{m}$ de altura por una rampa lisa y sigue por un piso con $\mu_k = 0{,}5$. ¿Cuánto resbala en el piso?`,
            pasos: [
              p(T`Etapa 1, la rampa, con energía: $v = \sqrt{2\cdot 10\cdot 5} = 10\un{m/s}$.`, '¿Por qué parar aquí?', 'Al llegar al piso aparece el rozamiento. Cambió la situación.'),
              p(T`Etapa 2, el piso: $\dfrac{10^2}{2\cdot 0{,}5\cdot 10} = 10$ metros.`, '¿Qué usé de la etapa 1?', 'Solo la rapidez. Ese es el puente.')
            ],
            cierre: T`Resbala $10\un{m}$.`
          },
          metodo: {
            t: 'Marca dónde cambia algo, elige una ley para cada etapa y pasa la rapidez.',
            pasos: [
              p('Dibuja una raya entre las etapas.', '¿Dónde suele ir?', 'Al final de la rampa, en el borde de la mesa o justo después del choque.'),
              p('Llama con otra letra a la rapidez del puente.', '¿Para qué?', 'Así no la confundes con la inicial ni con la final.')
            ],
            conecta: T`En el bloque, el puente fue $10\un{m/s}$.`
          },
          ejemplo2: {
            cambia: 'la segunda etapa es un vuelo',
            t: T`Una canica baja $0{,}8\un{m}$ por una rampa lisa y sale horizontal de una mesa de $0{,}8\un{m}$ de alto. ¿A qué distancia cae?`,
            pasos: [
              p(T`Rampa: $\sqrt{2\cdot 10\cdot 0{,}8} = 4\un{m/s}$. Ese es el puente.`, '¿Es la rapidez con que llega al suelo?', 'No. Es la horizontal, al salir de la mesa.'),
              p(T`Tiempo de caída: $\sqrt{\dfrac{2\cdot 0{,}8}{10}} = 0{,}4\un{s}$.`, '¿No depende de la rapidez de salida?', 'No. El tiempo solo depende de la altura de la mesa.'),
              p(T`Distancia: $4\cdot 0{,}4 = 1{,}6$ metros.`, '¿Por qué solo multiplicar?', 'En horizontal no hay aceleración: va a rapidez constante.')
            ],
            cierre: T`Cae a $1{,}6\un{m}$ de la mesa.`
          },
          error: 'Mezclar datos de las dos etapas en una sola fórmula.',
          fichas: ['problema-por-etapas', 'rapidez-por-altura', 'tiro-horizontal'],
          truco: 'Escribe «puente = …» y enciérralo en un círculo antes de seguir.',
          ahora: { q: T`Un bloque baja $1{,}8\un{m}$ de altura por una rampa lisa y frena en un piso con $\mu_k = 0{,}3$. ¿Cuánto resbala?`, sol: [T`Puente: $\sqrt{2\cdot 10\cdot 1{,}8} = 6\un{m/s}$.`, T`$\dfrac{6^2}{2\cdot 0{,}3\cdot 10} = 6$ metros.`] }
        },
        {
          t: 'Choque y después: la trampa de la energía',
          para: 'Es el problema combinado más famoso. Casi todos fallan por usar energía en el choque.',
          palabras: [['Péndulo balístico', 'un bloque que cuelga y recibe una bala que se queda adentro.'], ['Incrustarse', 'quedarse clavado: es un choque en que quedan pegados.']],
          concreto: {
            t: T`Una bola de plastilina de $1\un{kg}$ a $8\un{m/s}$ se pega a un bloque de $3\un{kg}$ que cuelga. ¿Cuánto suben juntos?`,
            pasos: [
              p(T`Etapa 1, choque, con momento: $1\cdot 8 = 4\,V$, así que $V = 2\un{m/s}$.`, '¿Por qué momento?', 'Quedan pegados. La energía cinética no se conserva; el momento, sí.'),
              p(T`Etapa 2, subida, con energía: $h = \dfrac{2^2}{2\cdot 10} = 0{,}2$ metros.`, '¿Aquí sí vale la energía?', 'Sí. Ya no hay choque: solo suben, sin rozamiento.')
            ],
            cierre: T`Suben $0{,}2\un{m}$.`
          },
          metodo: {
            t: 'Durante el choque, momento. Después del choque, energía.',
            pasos: [
              p('Escribe la rapidez justo después del choque: ese es el puente.', '¿Qué masa llevan?', 'La de los dos juntos.'),
              p('Mira cuánta energía se perdió.', '¿A dónde fue?', T`Antes: $\dfrac{1\cdot 8^2}{2} = 32$ joules. Después: $\dfrac{4\cdot 2^2}{2} = 8$. Los otros $24$ deformaron y calentaron.`)
            ],
            conecta: T`Con energía de punta a punta saldría $0{,}8\un{m}$: cuatro veces más. Ese es el error.`
          },
          ejemplo2: {
            cambia: 'después del choque resbalan en vez de subir',
            t: T`Un auto de $1000\un{kg}$ a $20\un{m/s}$ choca con uno de $1500\un{kg}$ detenido. Quedan enganchados y resbalan con $\mu_k = 0{,}4$. ¿Cuántos metros?`,
            pasos: [
              p(T`Choque: $V = \dfrac{1000\cdot 20}{2500} = 8\un{m/s}$.`, T`¿Por qué $2500$?`, 'Se mueven los dos autos juntos.'),
              p(T`Resbalón: $\dfrac{8^2}{2\cdot 0{,}4\cdot 10} = 8$ metros.`, '¿Qué rapidez se usa?', 'La de después del choque. Con la de antes saldrían 50 metros.')
            ],
            cierre: T`Resbalan $8\un{m}$.`
          },
          error: 'Igualar la energía de la bala con la altura final.',
          fichas: ['pendulo-balistico', 'choque-inelastico', 'distancia-de-frenado'],
          truco: '¿Se pegan? Escribe «momento» antes de pensar en nada más.',
          ahora: { q: T`Una bola de $2\un{kg}$ a $6\un{m/s}$ se pega a un bloque de $1\un{kg}$ que cuelga. ¿Cuánto suben?`, sol: [T`Choque: $V = \dfrac{2\cdot 6}{3} = 4\un{m/s}$.`, T`Subida: $\dfrac{4^2}{2\cdot 10} = 0{,}8$ metros.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'f34-1': q => (inc(q) === 'h' ? {
        piden: 'La altura máxima de algo lanzado hacia arriba.', f: 'rapidez-por-altura',
        pasos: [
          p('Iguala el movimiento de abajo con la altura de arriba.', '¿Por qué arriba no hay energía cinética?', 'En el punto más alto se detiene un instante.'),
          p('Cancela la masa y deja sola la altura.', '¿Por qué se cancela?', 'Está en los dos lados.'),
          p('Pon los números.', '¿Y si lo lanzo al doble de rapidez?', 'Sube cuatro veces más.')
        ],
        truco: 'Con g = 10: rapidez al cuadrado, dividida para 20.',
        si: { cuadrado: 'No elevaste la rapidez al cuadrado.', mitad: 'Olvidaste el 2.', despeje: 'Pusiste una operación al revés.', energia: 'Te faltó un término de la energía.' }
      } : {
        piden: 'La rapidez al llegar abajo.', f: 'rapidez-por-altura',
        pasos: [
          p('Iguala la energía de altura con la de movimiento.', '¿Por qué son iguales?', 'Arriba no se movía y abajo no hay altura. Toda la energía cambió de forma.'),
          p('Cancela la masa y deja sola la rapidez.', '¿Un objeto más pesado no llega más rápido?', 'Sin aire, no. La masa se va de la ecuación.'),
          p('Pon los números y saca la raíz.', '¿Se puede con caída libre?', 'Sí, da lo mismo.')
        ],
        truco: 'Con g = 10: raíz de 20 por la altura.',
        si: { cuadrado: 'Te faltó sacar la raíz.', mitad: 'Olvidaste el 2.', despeje: 'Pusiste una operación al revés.', energia: 'Te faltó un término de la energía.' }
      }),
      'f34-2': {
        piden: 'La rapidez en otro punto de la pista.', f: 'conservacion-energia-mecanica',
        pasos: [
          p('Iguala la energía total en A y en B.', '¿Por qué cuatro términos?', 'En los dos puntos se mueve y está en alto.'),
          p('Cancela la masa y deja sola la rapidez.', '¿Importa la forma de la pista?', 'No. Solo las alturas de A y de B.'),
          p('Pon los números.', '¿Cómo reviso?', 'Si B está más arriba, va más lento. Si está más abajo, más rápido.')
        ],
        truco: 'Antes de calcular, decide si tiene que ir más rápido o más lento.',
        si: { energia: 'Olvidaste la rapidez inicial o una de las alturas.', cuadrado: 'Restaste rapideces, o faltó la raíz. Se suman los cuadrados.', mitad: 'Olvidaste el 2 al cancelar la mitad.', signo: 'Restaste las alturas al revés.' }
      },
      'f34-3': {
        piden: 'La rapidez con que el resorte lanza el bloque.', f: 'energia-elastica',
        pasos: [
          p('La energía del resorte pasa al bloque.', '¿Por qué no hay energía de altura?', 'El piso es horizontal. La altura no cambia.'),
          p('Las mitades se cancelan. Deja sola la rapidez.', '¿De dónde sale la raíz?', 'La rapidez estaba al cuadrado. La compresión también, y sale de la raíz.'),
          p('Pon los números, con la compresión en metros.', '¿Y si se comprime el doble?', 'Sale al doble de rapidez.')
        ],
        truco: 'Divide k para la masa, saca la raíz y multiplica por la compresión.',
        si: { unidad: 'Dejaste los centímetros.', cuadrado: 'Te faltó sacar la raíz o elevar la compresión.', mitad: 'Pusiste un 2 de más o de menos. Las dos mitades se cancelan.' }
      },
      'f34-4': {
        piden: 'La rapidez del péndulo en el punto más bajo.', f: 'pendulo-energia',
        pasos: [
          p('Halla primero cuánto baja; después usa energía.', '¿La cuerda no trabaja?', 'No. Jala siempre de lado al movimiento.'),
          p('Altura: largo menos largo por coseno.', '¿Por qué no es el largo?', 'La bola no cae desde el techo. Solo baja la diferencia.'),
          p('Raíz de 2 por g por esa altura.', '¿Hace falta la masa?', 'No. Se cancela.')
        ],
        truco: 'Con 37° baja un 20 % del largo. Con 53°, un 40 %. Con 60°, la mitad.',
        si: { 'h-r': 'Usaste el largo de la cuerda como altura.', 'trig-angulo': 'Usaste solo el coseno o el seno. Falta restar: 1 menos coseno.', cuadrado: 'Te faltó sacar la raíz.', mitad: 'Olvidaste el 2.' }
      },
      'f34-5': {
        piden: 'Qué cambia y qué no cambia cuando se conserva la energía.', f: 'conservacion-energia-mecanica', metodo: 'Sin rozamiento, el total es fijo. La rapidez depende solo de la altura que baja.',
        pasos: [
          p('Compara alturas y rapidez al inicio.', '¿Qué cosas sobran?', 'La masa, la forma del camino y la dirección del lanzamiento.'),
          p('Si son iguales, llegan con la misma rapidez.', '¿Y el tiempo?', 'Ese sí puede ser distinto. No confundas rapidez con tiempo.')
        ],
        truco: 'Mitad de la altura es mitad de la energía, no mitad de la rapidez.',
        si: { 'pesado-cae': 'Supusiste que la masa cambia la rapidez. Se cancela en la ecuación.', impetu: 'Supusiste que la dirección o el camino cambia la rapidez final. Solo cuentan las alturas.', cuadrado: 'Supusiste que la rapidez cambia igual que la energía. La energía va con el cuadrado.' }
      },
      'f34-6': q => (/W_f/.test(JSON.stringify(q.q)) ? {
        piden: 'La barra que falta en el diagrama, con rozamiento.', f: 'barras-de-energia',
        pasos: [
          p('Las barras del inicio suman lo mismo que las del final.', '¿Incluyo el calor?', 'Sí, al final. Es energía que salió de las otras barras.'),
          p('Deja sola la barra que falta.', '¿Por qué el calor resta?', 'Esa parte ya no está como movimiento.'),
          p('Lee las barras y calcula.', '¿Cómo reviso?', 'Suma todas las del final: tiene que dar el total del inicio.')
        ],
        truco: 'Escribe el total del inicio y ve restando.',
        si: { energia: 'Olvidaste una barra. Cuenta todas, también la del calor.', signo: 'Sumaste el calor. Es energía que se fue: resta.' }
      } : {
        piden: 'La barra que falta en el diagrama, sin rozamiento.', f: 'barras-de-energia',
        pasos: [
          p('Las barras del inicio suman lo mismo que las del final.', '¿Por qué suman igual?', 'Sin rozamiento no hay calor: el total se conserva.'),
          p('Deja sola la barra que falta.', '¿Qué hago con las demás?', 'Las del final se restan del total.'),
          p('Lee las barras y calcula.', '¿Cómo reviso?', 'Suma las del final: tiene que dar el total del inicio.')
        ],
        truco: 'Escribe el total del inicio y ve restando.',
        si: { energia: 'Olvidaste una barra del inicio o del final.', signo: 'Sumaste donde había que restar.' }
      }),
      'f34-7': q => ({
        piden: /W/.test(inc(q)) ? 'El trabajo del rozamiento, con su signo.' : 'La fuerza de rozamiento promedio.', f: 'energia-con-rozamiento',
        pasos: [
          p('Halla la altura y escribe el cambio de energía.', '¿Por qué final menos inicial?', 'Así se mide un cambio. Sale negativo: la energía bajó.'),
          p('Calcula la altura: largo por seno.', '¿Por qué seno?', 'La altura es el lado opuesto al ángulo.'),
          p(/W/.test(inc(q)) ? 'Resta las dos energías.' : 'Resta las energías y divide para el largo.', '¿Cómo reviso?', 'La energía que se perdió no puede ser mayor que la inicial.')
        ],
        truco: 'Altura para el peso, largo para el rozamiento.',
        si: { signo: 'Revisa el signo: el rozamiento quita energía.', energia: 'Olvidaste la energía cinética final o la de altura.', 'h-r': 'Usaste la altura donde iba el largo de la rampa.', despeje: 'Falta dividir la energía para la distancia recorrida.' }
      }),
      'f34-8': q => (/mín/.test(inc(q)) ? {
        piden: 'La menor altura para dar la vuelta sin caerse.', f: 'rizo-energia',
        pasos: [
          p('En el límite, arriba solo actúa el peso.', '¿Por qué la normal es cero?', 'Está a punto de despegarse de la pista.'),
          p('De ahí sale la rapidez. Ponla en la ecuación de energía.', '¿Qué altura tiene lo alto del rizo?', 'Dos radios: el diámetro.'),
          p('Junta los términos: dos radios y medio.', '¿Por qué no alcanza con dos radios?', 'Llegaría arriba sin rapidez, y caería.')
        ],
        truco: 'Dos radios y medio, siempre. La masa y g se cancelan.',
        si: { energia: 'Olvidaste que arriba todavía tiene que moverse.', 'h-r': 'Usaste un radio en vez del diámetro.', mitad: 'Revisa la mitad de la energía cinética.' }
      } : {
        piden: 'La rapidez en lo alto del rizo.', f: 'rizo-energia',
        pasos: [
          p('Iguala la energía de la salida con la de lo alto del rizo.', '¿Por qué 2r?', 'Lo alto del círculo está a un diámetro del suelo.'),
          p('Cancela la masa y deja sola la rapidez.', '¿Qué significa h − 2r?', 'Lo que bajó en total, de la salida a ese punto.'),
          p('Pon los números.', '¿Cómo sé si no se cae?', 'La rapidez al cuadrado debe ser al menos g por r.')
        ],
        truco: 'Es una caída desde h hasta 2r.',
        si: { energia: 'Olvidaste la altura del rizo, o usaste la condición mínima.', 'h-r': 'Usaste un radio en vez del diámetro.', mitad: 'Olvidaste el 2 al despejar.' }
      }),
      'f35-1': {
        piden: 'Reconocer una fuente renovable o no renovable.', f: 'fuentes-de-energia', metodo: 'Una pregunta: ¿se repone al ritmo en que la usamos?',
        pasos: [
          p('Busca de dónde viene la energía.', '¿Y si es gasolina o diésel?', 'Salen del petróleo.'),
          p('Agua, Sol, viento, biomasa y calor de la Tierra: sí. Petróleo, gas, carbón y uranio: no.', '¿Renovable es lo mismo que limpia?', 'No. Renovable habla de si se repone, no de si contamina.')
        ],
        truco: 'Si se saca del subsuelo y se quema, no es renovable.'
      },
      'f35-2': {
        piden: 'El orden en que se transforma la energía.', f: 'cadena-de-energia', metodo: 'Sigue la energía, aparato por aparato: ¿qué recibe?, ¿qué entrega?',
        pasos: [
          p('Empieza por la fuente.', '¿Cómo la reconozco?', 'Es lo que entra primero: agua en alto, combustible, luz del Sol o comida.'),
          p('Pasa por cada aparato, sin saltarte ninguno.', '¿Qué guarda una batería?', 'Energía química. Al usarla, la devuelve como eléctrica.')
        ],
        truco: 'Mira solo el primer eslabón de cada opción: suele descartar dos.'
      },
      'f35-3': q => ({
        piden: /perdida/.test(inc(q)) ? 'La energía que se fue en calor.' : 'La energía que recibió el aparato.', f: 'eficiencia',
        pasos: [
          p('Escribe la definición de eficiencia.', '¿Qué me dan aquí?', 'Lo útil. Falta hallar lo que entró.'),
          p('Divide lo útil para la eficiencia en decimal.', '¿Por qué sale más grande?', 'Lo que entra siempre es más que lo que se aprovecha.'),
          /perdida/.test(inc(q)) ? p('Resta lo útil.', '¿A dónde fue el resto?', 'Se volvió calor. No desapareció.') : p('Ese es el resultado.', '¿Cómo reviso?', 'Multiplica por la eficiencia: tiene que volver a dar lo útil.')
        ],
        truco: 'Con 25 % de eficiencia, entra 4 veces lo útil.',
        si: { despeje: 'Multiplicaste donde hay que dividir. Lo que entra tiene que ser mayor.', energia: 'Diste lo útil o lo que entra, en vez de lo que piden.' }
      }),
      'f35-4': {
        piden: 'La potencia eléctrica de una caída de agua.', f: 'potencia-hidroelectrica',
        pasos: [
          p('Potencia: eficiencia por energía de altura en cada segundo.', '¿Por qué no aparece el tiempo?', 'Está dentro del dato: es el agua que cae en UN segundo.'),
          p('Pasa los metros cúbicos a kilogramos y multiplica.', '¿Por qué por 1000?', 'Un metro cúbico de agua tiene 1000 kilogramos.'),
          p('Pasa los watts a megawatts.', '¿Cómo?', 'Divide para un millón.')
        ],
        truco: 'Cuenta los ceros aparte, con potencias de 10.',
        si: { energia: 'Olvidaste la eficiencia, o la aplicaste mal.', prefijo: 'Diste los kilowatts. Para megawatts, divide otra vez para 1000.', 'masa-peso': 'Olvidaste la g.', unidad: 'Revisa el paso de metros cúbicos a kilogramos.' }
      },
      'f35-5': {
        piden: 'A dónde fue la energía que parece perdida.', f: 'cadena-de-energia', metodo: 'La energía no desaparece. Busca qué se calentó, sonó o se movió.',
        pasos: [
          p('Descarta toda opción que diga que se destruye o se crea.', '¿Entonces por qué hay que ahorrarla?', 'Porque se vuelve calor regado, que ya casi no podemos usar.'),
          p('Elige la que nombra calor o sonido.', '¿Siempre es calor?', 'Casi siempre: por rozamiento, golpes o corriente eléctrica.')
        ],
        truco: 'Toca el aparato: si está caliente, ahí está la energía.',
        si: { impetu: 'Supusiste que la energía del movimiento se acaba sola. Se transforma en calor.' }
      },
      'f35-6': q => (/%/.test(inc(q)) ? {
        piden: 'Qué porcentaje de energía pierde en cada rebote.', f: 'energia-potencial-gravitatoria',
        pasos: [
          p('En lo más alto, toda la energía es de altura.', '¿Por qué sirve comparar alturas?', 'La masa y g son iguales. La energía cambia igual que la altura.'),
          p('Divide la altura nueva para la anterior.', '¿Qué significa ese número?', 'La parte de la energía que conserva.'),
          p('Réstalo de 1.', '¿Por qué restar?', 'Piden lo que PIERDE, no lo que conserva.')
        ],
        truco: 'Revisa con el siguiente rebote: tiene que dar el mismo porcentaje.',
        si: { energia: 'Diste lo que conserva. Piden lo que pierde.', 'masa-peso': 'La masa no hace falta: se cancela.' }
      } : {
        piden: 'Los joules que se perdieron en el primer rebote.', f: 'energia-potencial-gravitatoria',
        pasos: [
          p('En lo más alto, toda la energía es de altura.', '¿Por qué no hay de movimiento?', 'Ahí se detiene un instante.'),
          p('Resta las dos energías: el peso por la diferencia de alturas.', '¿A dónde fue esa energía?', 'Al calor y al sonido del golpe.'),
          p('Pon los números.', '¿Qué alturas se usan?', 'La inicial, rebote 0, y la del rebote 1.')
        ],
        truco: 'Resta primero las alturas y multiplica una sola vez.',
        si: { energia: 'Diste la energía que queda o la inicial. Piden la diferencia.', 'masa-peso': 'Olvidaste la g.' }
      }),
      'f35-7': {
        piden: 'Cuánto tarda la bomba en subir el agua.', f: 'potencia-hidroelectrica',
        pasos: [
          p('Tres ideas: energía del agua, potencia útil y tiempo.', '¿Por qué potencia útil?', 'Solo una parte de lo que consume la bomba llega al agua.'),
          p('Calcula la energía y la potencia útil.', '¿Cuántos kilogramos son?', 'Un metro cúbico de agua tiene 1000 kilogramos.'),
          p('Divide energía para potencia.', '¿Por qué se divide así?', 'Potencia son joules por segundo. Joules entre joules por segundo da segundos.')
        ],
        truco: 'Con menos eficiencia tarda más. Úsalo para revisar.',
        si: { energia: 'Olvidaste la eficiencia: usaste toda la potencia.', despeje: 'Aplicaste la eficiencia al revés. Con pérdidas tarda más, no menos.', 'masa-peso': 'Olvidaste la g.' }
      },
      'f40-1': {
        piden: 'La rapidez al final de una rampa con rozamiento.', f: 'plano-con-rozamiento',
        pasos: [
          p('Escribe tres ecuaciones: perpendicular, a lo largo y movimiento.', '¿Se puede con energía?', 'Sí. Altura menos calor da la energía cinética final. Úsalo para revisar.'),
          p('Halla la aceleración y despeja la rapidez.', '¿Dónde quedó la masa?', 'Está en todas las fuerzas. Se cancela.'),
          p('Pon los números.', '¿Qué distancia se usa?', 'El largo de la rampa, no la altura.')
        ],
        truco: 'Resbala g·sen θ, frena μ·g·cos θ. La resta es la aceleración.',
        si: { 'normal-mg': 'Usaste la normal igual al peso. En la rampa es el peso por coseno.', energia: 'Olvidaste el rozamiento.', 'h-r': 'Usaste el largo como si fuera la altura.', cuadrado: 'Te faltó sacar la raíz.' }
      },
      'f40-2': {
        piden: 'A qué distancia de la mesa cae la canica.', f: 'problema-por-etapas',
        pasos: [
          p('Dos etapas: rampa con energía y vuelo con lanzamiento horizontal.', '¿Cuál es el puente?', 'La rapidez al salir de la mesa.'),
          p('Halla la rapidez de salida y el tiempo de caída.', '¿Qué altura va en cada una?', 'La de la rampa para la rapidez. La de la mesa para el tiempo.'),
          p('Multiplica rapidez por tiempo.', '¿Por qué no hay aceleración aquí?', 'En horizontal no actúa ninguna fuerza.')
        ],
        truco: 'Con letras, la distancia es dos veces la raíz de las dos alturas multiplicadas.',
        si: { cuadrado: 'Te faltó sacar una raíz.', mitad: 'Olvidaste un 2 en la rapidez o en el tiempo.', 'indep-mov': 'Mezclaste las alturas. El tiempo depende solo de la mesa.' }
      },
      'f40-3': q => (inc(q) === 'V' ? {
        piden: 'La rapidez justo después de que la bala se clava.', f: 'choque-inelastico',
        pasos: [
          p('Quedan unidos: el momento se conserva.', '¿Por qué no la energía?', 'Casi toda se va en romper la madera y calentar.'),
          p('Deja sola la rapidez.', '¿Qué masa se usa después?', 'La de la bala más la del bloque.'),
          p('Pon los números, con la bala en kilogramos.', '¿Cómo paso los gramos?', 'Divide para 1000.')
        ],
        truco: 'La rapidez final es mucho menor que la de la bala. Compruébalo.',
        si: { energia: 'Usaste energía en el choque. Ahí solo se conserva el momento.', 'masa-total': 'Usaste una sola masa. Se mueven las dos juntas.', despeje: 'Pusiste las masas al revés.', cuadrado: 'Elevaste al cuadrado donde no iba.', mitad: 'Te sobró una mitad.' }
      } : {
        piden: 'La altura que suben el bloque y la bala.', f: 'pendulo-balistico',
        pasos: [
          p('Etapa 1, choque: momento. Etapa 2, subida: energía.', '¿Por qué no energía en todo?', 'En el choque, casi toda la energía de la bala se vuelve calor.'),
          p('Deja sola la rapidez del puente y después la altura.', '¿Cuál es el puente?', 'La rapidez de los dos juntos, justo después del choque.'),
          p('Calcula la rapidez y con ella la altura.', '¿Cómo reviso?', 'Con energía de punta a punta sale una altura enorme. Si te dio eso, revisa.')
        ],
        truco: 'Pasa los gramos a kilogramos antes de empezar.',
        si: { energia: 'Conservaste la energía en el choque. Ahí solo se conserva el momento.', cuadrado: 'No elevaste la rapidez al cuadrado en la subida.', mitad: 'Olvidaste el 2 de la subida.', 'masa-total': 'Usaste una sola masa. Se mueven las dos juntas.', despeje: 'Pusiste las masas al revés.' }
      }),
      'f40-4': {
        piden: 'La fuerza de la pista en lo alto del rizo.', f: 'rizo-energia',
        pasos: [
          p('Dos leyes: energía para la rapidez y segunda ley hacia el centro.', '¿Por qué se suman la normal y el peso?', 'Arriba, los dos apuntan hacia abajo: hacia el centro.'),
          p('Halla la rapidez al cuadrado y deja sola la normal.', '¿Hace falta sacar la raíz?', 'No. La fórmula de la fuerza usa la rapidez al cuadrado.'),
          p('Pon los números.', '¿Y si sale negativa?', 'El carrito no llegaría: se despega antes.')
        ],
        truco: 'Guarda la rapidez al cuadrado, sin raíz.',
        si: { dcl: 'Olvidaste el peso. También apunta al centro.', signo: 'Sumaste el peso en vez de restarlo al despejar.', 'normal-mg': 'Diste el peso. La normal en el rizo no es igual al peso.' }
      },
      'f40-5': {
        piden: 'Cuánto resbalan los dos autos juntos.', f: 'problema-por-etapas',
        pasos: [
          p('Etapa 1, choque: momento. Etapa 2, resbalón: el rozamiento quita la energía.', '¿Por qué separar?', 'El choque dura un instante. El rozamiento actúa después, durante varios metros.'),
          p('Halla la rapidez del puente y deja sola la distancia.', '¿Qué masa frena?', 'La de los dos. Pero se cancela.'),
          p('Pon los números.', '¿Qué rapidez va aquí?', 'La de después del choque, no la del auto que llegó.')
        ],
        truco: 'Pasa los km/h a m/s antes de todo.',
        si: { energia: 'Usaste la rapidez de antes del choque. En el choque se perdió energía.', cuadrado: 'No elevaste la rapidez al cuadrado.', mitad: 'Olvidaste el 2 del denominador.', kmh: 'Usaste los km/h sin convertir.' }
      },
      'f40-6': q => ({
        piden: inc(q) === 'x' ? 'Cuánto hay que comprimir el resorte.' : 'La altura que alcanza el bloque.', f: 'conservacion-energia-mecanica',
        pasos: [
          p('Iguala la energía del resorte con la de altura.', '¿No hace falta la rapidez de en medio?', 'No. Sin rozamiento, puedes saltar del inicio al final.'),
          p('Deja sola la letra que piden.', inc(q) === 'x' ? '¿De dónde sale la raíz?' : '¿De dónde sale el 2 de abajo?', inc(q) === 'x' ? 'La compresión estaba al cuadrado.' : 'De la mitad de la energía del resorte.'),
          p('Pon los números, en metros y kilogramos.', '¿Cómo reviso?', 'Calcula las dos energías: tienen que dar lo mismo.')
        ],
        truco: 'Compara solo el inicio y el final. En los dos está quieto.',
        si: { unidad: 'Dejaste los centímetros.', cuadrado: 'No elevaste la compresión, o faltó la raíz.', mitad: 'Olvidaste la mitad de la energía del resorte.', energia: 'Te faltó un término de la energía.', prefijo: 'Revisa los gramos y los kilogramos.' }
      }),
      'f40-7': {
        piden: 'Cuánto sube por la rampa antes de detenerse.', f: 'plano-con-rozamiento',
        pasos: [
          p('Al subir, el peso y el rozamiento frenan los dos.', '¿Por qué aquí se suman?', 'Sube. El rozamiento apunta hacia abajo de la rampa, igual que la parte del peso.'),
          p('Halla la frenada y deja sola la distancia.', '¿Por qué la rapidez final es cero?', 'Buscamos el punto donde se detiene.'),
          p('Pon los números.', '¿Cómo reviso?', 'Tiene que subir menos que sin rozamiento.')
        ],
        truco: 'Al bajar se restan; al subir se suman.',
        si: { energia: 'Olvidaste el rozamiento.', signo: 'Restaste el rozamiento. Al subir, frena junto con el peso.', 'normal-mg': 'Usaste la normal igual al peso. Es el peso por coseno.', cuadrado: 'No elevaste la rapidez al cuadrado.' }
      },
      'f40-8': q => ({
        piden: /P/.test(inc(q)) ? 'La potencia media, a partir de la gráfica v–t.' : 'El trabajo neto, a partir de la gráfica v–t.', f: 'trabajo-energia-cinetica',
        pasos: [
          p('El trabajo neto es el cambio de energía cinética.', '¿Por qué no el área?', 'El área de v–t es el desplazamiento. El trabajo es el área de F–x.'),
          p('Lee las dos velocidades y calcula.', '¿Qué hago con lo que pasa en medio?', 'Nada. Solo importan la velocidad inicial y la final.'),
          /P/.test(inc(q)) ? p('Divide para el tiempo.', '¿Por qué se divide?', 'Potencia son joules por cada segundo.') : p('Ese es el trabajo neto.', '¿Y si la velocidad fuera constante?', 'Sería cero: no cambia la energía cinética.')
        ],
        truco: 'Mira los nombres de los ejes antes de usar el área.',
        si: { 'area-pend': 'Usaste el área de v–t. Eso da metros, no joules.', impulso: 'Calculaste el momento. Falta el cuadrado y la mitad.', cuadrado: 'No elevaste la velocidad al cuadrado.', energia: 'Olvidaste un término o un paso.', despeje: 'Multiplicaste por el tiempo. Se divide.' }
      }),
      'f40-9': {
        piden: 'Con qué ley conviene empezar.', f: 'elegir-principio', metodo: 'Mira qué dan y qué piden, y sigue el mapa.',
        pasos: [
          p('¿Hay choque o se separan? Momento.', '¿Aunque después pidan energía?', 'Sí. Primero la rapidez, con momento. Después calculas la energía.'),
          p('¿Altura y rapidez? Energía. ¿Tiempo, aceleración o una fuerza? Segunda ley.', '¿Y en una curva?', 'Segunda ley hacia el centro.')
        ],
        truco: 'La palabra TIEMPO descarta la energía sola.',
        si: { centrifuga: 'Elegiste una fuerza hacia afuera. En la curva, el rozamiento apunta al centro.' }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
