/* Rumbo · Química, Unidad 1, primera parte (qu11–qu12): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u1.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'densidad': {
        t: 'Densidad', tema: 'qu11', exam: 'EPN',
        formula: T`d = \dfrac{m}{V}\qquad m = d\cdot V\qquad V = \dfrac{m}{d}`,
        letras: [[T`$d$ (o $\rho$)`, 'densidad'], [T`$m$`, 'masa'], [T`$V$`, 'volumen']],
        que: 'Dice cuántos gramos hay en cada mililitro de un material.',
        cuando: 'Relacionas la masa y el volumen de un mismo material, o preguntan si algo flota.',
        como: ['Escribe la masa en gramos y el volumen en mililitros.', 'Elige la forma que deja sola la letra que buscas.', 'Si el sólido se hundió en una probeta, su volumen es lo que SUBIÓ el agua.', 'Revisa la unidad del resultado.'],
        porque: 'Cada material junta sus átomos de una manera. Por eso su masa por mililitro es siempre la misma.',
        ejemplo: T`Un metal de $54\un{g}$ sube el agua de $50$ a $70\un{mL}$. $V = 70 - 50 = 20$ y $d = \dfrac{54}{20} = 2{,}7\un{g/mL}$: es aluminio.`,
        error: 'Usar el volumen final de la probeta. Ese incluye el agua que ya estaba.',
        truco: T`Un mililitro de agua pesa un gramo. Lo que tiene $d$ menor que $1$ flota en agua.`,
        rel: ['equivalencias-comunes', 'intensiva-extensiva', 'despejar-formula']
      },
      'celsius-kelvin': {
        t: 'De Celsius a kelvin', tema: 'qu11', exam: 'EPN',
        formula: T`T_K = T_C + 273\qquad T_C = T_K - 273`,
        letras: [[T`$T_K$`, 'temperatura en kelvin (K)'], [T`$T_C$`, 'temperatura en grados Celsius (°C)']],
        que: 'Pasa una temperatura de una escala a la otra.',
        cuando: 'Un dato está en °C y piden K. Y siempre que uses la ley de los gases.',
        como: ['Para ir a kelvin, suma 273.', 'Para volver a Celsius, resta 273.'],
        porque: T`Los dos tienen el mismo tamaño de grado. Solo cambia el cero: el kelvin empieza en el frío máximo, $-273\,^{\circ}\mathrm{C}$.`,
        ejemplo: T`Una mañana a $14\,^{\circ}\mathrm{C}$: $14 + 273 = 287\un{K}$.`,
        error: 'Restar en vez de sumar. En kelvin, el número siempre es mayor que en Celsius.',
        truco: 'Un resultado negativo en kelvin es imposible. Si te sale, revisa el signo.',
        rel: ['celsius-fahrenheit']
      },
      'celsius-fahrenheit': {
        t: 'De Celsius a Fahrenheit', tema: 'qu11', exam: 'EPN',
        formula: T`T_F = 1{,}8\cdot T_C + 32\qquad T_C = \dfrac{T_F - 32}{1{,}8}`,
        letras: [[T`$T_F$`, 'temperatura en grados Fahrenheit (°F)'], [T`$T_C$`, 'temperatura en grados Celsius (°C)']],
        que: 'Pasa una temperatura entre las dos escalas de grados.',
        cuando: 'Un termómetro o un dato viene en °F.',
        como: ['A Fahrenheit: multiplica por 1,8 y después suma 32.', 'A Celsius: resta 32 primero y después divide para 1,8.'],
        porque: 'El agua se congela a 32 °F y no a 0. Además, cada grado Celsius equivale a 1,8 grados Fahrenheit.',
        ejemplo: T`$25\,^{\circ}\mathrm{C}$: $1{,}8\cdot 25 + 32 = 77\,^{\circ}\mathrm{F}$. De vuelta: $\dfrac{77 - 32}{1{,}8} = 25$.`,
        error: 'Restar 32 después de dividir. Se deshace al revés: lo último que se sumó es lo primero que se resta.',
        truco: T`Referencias: $0\,^{\circ}\mathrm{C}$ son $32\,^{\circ}\mathrm{F}$ y $100\,^{\circ}\mathrm{C}$ son $212\,^{\circ}\mathrm{F}$.`,
        rel: ['celsius-kelvin', 'despejar-formula']
      },
      'equivalencias-comunes': {
        t: 'Equivalencias que más salen', tema: 'qu11', exam: 'EPN',
        que: 'Son pares de medidas que valen lo mismo. De cada una sale un factor de conversión.',
        cuando: 'Cambias de unidad en masa, volumen, longitud o tiempo.',
        como: ['Busca la fila de tus dos unidades.', 'Escribe la fracción con la unidad que quieres borrar abajo.', 'Multiplica.'],
        tabla: { cab: ['Magnitud', 'Equivalencia'], filas: [['Masa', T`$1\un{kg} = 1000\un{g}$`], ['Masa', T`$1\un{g} = 1000\un{mg}$`], ['Masa', T`$1\un{t} = 1000\un{kg}$`], ['Masa', T`$1\un{lb} \approx 454\un{g}$`], ['Volumen', T`$1\un{L} = 1000\un{mL}$`], ['Volumen', T`$1\un{mL} = 1\un{cm^3}$`], ['Volumen', T`$1\un{m^3} = 1000\un{L}$`], ['Longitud', T`$1\un{m} = 100\un{cm}$`], ['Longitud', T`$1\un{in} = 2{,}54\un{cm}$`], ['Átomos', T`$1\un{nm} = 1000\un{pm}$`], ['Tiempo', T`$1\un{h} = 3600\un{s}$`]] },
        porque: T`Los dos lados son la misma cantidad. Por eso la fracción $\dfrac{1000\un{g}}{1\un{kg}}$ vale $1$ y no cambia la medida.`,
        ejemplo: T`$2{,}5\un{kg}$ a gramos: $2{,}5\cdot 1000 = 2500\un{g}$.`,
        error: T`Creer que $1\un{m^3}$ son $100\un{L}$. Son $1000$.`,
        rel: ['factor-conversion', 'prefijos-si', 'conversion-area-volumen']
      },
      'clasificar-materia': {
        t: 'Clasificar la materia', tema: 'qu12', exam: 'EPN',
        que: 'Un camino de dos preguntas para saber qué tienes delante.',
        cuando: 'Dan una muestra, una lista de cosas o un dibujo de partículas.',
        como: ['¿Hay una sola clase de partícula? Es sustancia pura.', 'Si es pura: átomos iguales, elemento; átomos distintos unidos, compuesto.', 'Si hay varias clases, es mezcla.', 'Si la mezcla se ve igual en todas partes, es homogénea. Si se ven zonas, heterogénea.'],
        tabla: { cab: ['Tipo', 'Ejemplos'], filas: [['Elemento', T`cobre, azufre, $\ce{O2}$`], ['Compuesto', T`agua pura, $\ce{CO2}$, sal pura`], ['Mezcla homogénea', 'aire limpio, acero, agua con sal'], ['Mezcla heterogénea', 'arena y agua, ensalada, granito']] },
        porque: 'Una sustancia pura tiene composición fija. Una mezcla se puede hacer con más o con menos de cada cosa.',
        ejemplo: 'El aire es una mezcla homogénea: tiene nitrógeno, oxígeno y argón sueltos, repartidos por igual.',
        error: 'Llamar pura al agua de la llave. Tiene sales disueltas: es una mezcla.',
        truco: 'Pregunta: ¿podría hacerla «más cargada»? Si sí, como el café, es mezcla.',
        rel: ['elemento-compuesto-mezcla', 'metodos-separacion', 'cambio-fisico-quimico']
      },
      'cambio-fisico-quimico': {
        t: 'Cambio físico o químico', tema: 'qu12', exam: 'EPN',
        que: 'En un cambio físico, la sustancia sigue siendo la misma. En uno químico aparecen sustancias nuevas.',
        cuando: 'Describen un proceso y piden clasificarlo.',
        como: ['Escribe qué sustancias hay antes.', 'Escribe qué sustancias hay después.', '¿Son las mismas? Físico. ¿Hay alguna nueva? Químico.'],
        tabla: { cab: ['Físico', 'Químico'], filas: [['hervir, congelar, derretir', 'quemar, oxidar'], ['cortar, moler, doblar', 'cocinar un huevo'], ['disolver azúcar', 'fermentar, agriarse'], ['separar con un imán', 'digerir, hacer fotosíntesis']] },
        porque: 'En un cambio físico las moléculas quedan enteras. En uno químico se rompen y sus átomos forman otras.',
        ejemplo: T`Hervir agua: antes $\ce{H2O}$, después $\ce{H2O}$. Es físico. Oxidar hierro: antes $\ce{Fe}$, después $\ce{Fe2O3}$. Es químico.`,
        error: 'Decir que disolver azúcar es químico porque ya no se ve. Si evaporas el agua, el azúcar vuelve.',
        truco: 'Señales de cambio químico: gas nuevo, olor nuevo, luz o calor propios, un sólido que aparece.',
        rel: ['clasificar-materia', 'conservacion-masa']
      },
      'intensiva-extensiva': {
        t: 'Propiedades intensivas y extensivas', tema: 'qu12', exam: 'EPN',
        que: 'Una propiedad intensiva no depende de cuánto material hay. Una extensiva, sí.',
        cuando: 'Piden clasificar propiedades o saber cuál sirve para reconocer un material.',
        como: ['Imagina que partes la muestra por la mitad.', '¿El valor cambia? Es extensiva.', '¿El valor queda igual? Es intensiva.'],
        tabla: { cab: ['Intensivas', 'Extensivas'], filas: [['densidad', 'masa'], ['temperatura', 'volumen'], ['punto de ebullición', 'longitud'], ['color, dureza', 'calor que hace falta para derretirla']] },
        porque: 'Las intensivas dependen de qué es el material. Por eso sirven para identificarlo.',
        ejemplo: 'Media barra de oro tiene la mitad de masa y la misma densidad, 19,3 gramos por mililitro.',
        error: 'Llamar extensiva a la densidad porque lleva masa y volumen. Los dos bajan a la mitad y la división no cambia.',
        truco: 'EXTensiva: se EXTiende si pones más material.',
        rel: ['densidad', 'cambio-fisico-quimico']
      },
      'metodos-separacion': {
        t: 'Cómo separar una mezcla', tema: 'qu12', exam: 'EPN',
        que: 'Cada método aprovecha algo que un componente tiene y el otro no.',
        cuando: 'Preguntan qué método conviene, o en qué orden se aplican varios.',
        como: ['Escribe qué diferencia hay entre los componentes.', 'Elige el método que usa esa diferencia.', 'Si hay tres componentes, saca uno cada vez.'],
        tabla: { cab: ['Método', 'Diferencia que usa', 'Ejemplo'], filas: [['Filtrar', 'uno es sólido sin disolver', 'arena y agua'], ['Decantar', 'líquidos que no se mezclan', 'aceite y agua'], ['Evaporar', 'el sólido disuelto se queda', 'sal del agua de mar'], ['Destilar', 'hierven a distinta temperatura', 'alcohol y agua'], ['Imantar', 'solo uno es atraído', 'hierro y azufre'], ['Cromatografía', 'avanzan a distinto ritmo en un papel', 'tintas']] },
        porque: 'En una mezcla nada está unido. Por eso alcanza con un proceso físico.',
        ejemplo: 'Arena con sal: agrega agua, filtra la arena y evapora el agua. Queda la sal.',
        error: 'Filtrar agua con sal ya disuelta. Los iones pasan por el papel junto con el agua.',
        rel: ['clasificar-materia', 'cambio-fisico-quimico']
      },
      'conservacion-masa': {
        t: 'La masa se conserva', tema: 'qu12', exam: 'EPN',
        formula: T`m_{\text{antes}} = m_{\text{después}}`,
        letras: [[T`$m_{\text{antes}}$`, 'masa de todo lo que había'], [T`$m_{\text{después}}$`, 'masa de todo lo que queda, con los gases']],
        que: 'En un cambio físico o químico, la masa total no cambia.',
        cuando: 'Falta la masa de un reactivo, de un producto o de un gas que escapó.',
        como: ['Suma las masas de antes.', 'Suma las de después, con los gases incluidos.', 'Iguala y despeja la que falta.'],
        porque: 'Los átomos no se crean ni se destruyen. Solo cambian de compañía.',
        ejemplo: T`Arden $3\un{g}$ de carbono con $8\un{g}$ de oxígeno. Se forman $3 + 8 = 11\un{g}$ de $\ce{CO2}$.`,
        error: 'Creer que se perdió masa porque la balanza bajó. El gas salió del recipiente y también pesa.',
        rel: ['cambio-fisico-quimico', 'clasificar-materia']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu11: [
        {
          t: 'Cambiar de unidad sin equivocarse',
          para: 'Todos los problemas de Química mezclan unidades. Este método sirve para todas.',
          palabras: [['Factor de conversión', 'una fracción que vale 1, con dos medidas iguales arriba y abajo.'], ['Prefijo', 'las letras que agrandan o achican una unidad: kilo, mili, nano.']],
          concreto: {
            t: T`Compras $2{,}5\un{kg}$ de arroz. ¿Cuántos gramos son?`,
            pasos: [
              p(T`Un kilogramo son $1000\un{g}$. La fracción es $\dfrac{1000\un{g}}{1\un{kg}}$.`, '¿Por qué los gramos van arriba?', 'Los kilogramos deben ir abajo para borrarse con los del arroz.'),
              p(T`$2{,}5\cdot 1000 = 2500$ gramos.`, '¿Cambió la cantidad de arroz?', T`No. Multiplicaste por una fracción que vale $1$.`)
            ],
            cierre: T`Son $2500\un{g}$.`
          },
          metodo: {
            t: T`Dato $\times\dfrac{\text{unidad que quiero}}{\text{unidad que tengo}}$.`,
            pasos: [
              p('Escribe la equivalencia entre las dos unidades.', '¿Y si no la recuerdo?', 'Está en la ficha de equivalencias. Las de kilo y mili son siempre de 1000.'),
              p('Pon abajo la unidad que quieres borrar.', '¿Qué pasa si la pongo arriba?', 'Las unidades no se borran. Te avisan que la fracción está al revés.'),
              p('Multiplica y revisa el tamaño.', '¿Cómo se revisa?', 'Unidad más pequeña, número más grande. Unidad más grande, número más pequeño.')
            ],
            conecta: T`En el arroz: tengo kg, quiero g. El gramo es más pequeño y el número creció: $2500$.`
          },
          ejemplo2: {
            cambia: 'hacen falta dos factores seguidos',
            t: T`¿Cuántos segundos hay en $2{,}5\un{h}$?`,
            pasos: [
              p(T`De horas a minutos: $2{,}5\cdot 60 = 150$.`, '¿Por qué pasar por los minutos?', 'Son un escalón conocido entre horas y segundos.'),
              p(T`De minutos a segundos: $150\cdot 60 = 9000$.`, '¿Se puede hacer en una línea?', T`Sí: $2{,}5\cdot 60\cdot 60 = 9000$.`)
            ],
            cierre: T`Hay $9000\un{s}$.`
          },
          error: T`Dividir cuando toca multiplicar. Si $2{,}5\un{kg}$ te da $0{,}0025\un{g}$, el número achicó y debía crecer.`,
          fichas: ['equivalencias-comunes', 'factor-conversion', 'prefijos-si'],
          truco: 'Tacha las unidades con el lápiz. Si queda solo la que piden, la cuenta está bien planteada.',
          ahora: { q: T`¿Cuántos litros son $750\un{mL}$?`, sol: ['Un litro tiene mil mililitros. El litro es más grande: el número baja.', T`$\dfrac{750}{1000} = 0{,}75\un{L}$.`] }
        },
        {
          t: 'Densidad: cuánto pesa cada mililitro',
          para: 'Con la densidad reconoces un metal, sabes qué flota y pasas de gramos a mililitros.',
          palabras: [['Masa', 'cuánta materia hay. Se mide con la balanza.'], ['Volumen', 'cuánto espacio ocupa.'], ['Probeta', 'un vaso alto y delgado con marcas en mililitros.']],
          concreto: {
            t: T`Un metal pesa $54\un{g}$. Al hundirlo en una probeta, el agua sube de $50$ a $70\un{mL}$. ¿Qué densidad tiene?`,
            pasos: [
              p(T`Volumen del metal: $70 - 50 = 20\un{mL}$.`, T`¿Por qué se restan los $50$?`, T`Esos $50$ eran agua. El metal solo empujó los $20$ que subieron.`),
              p(T`Densidad: $\dfrac{54}{20} = 2{,}7\un{g/mL}$.`, '¿Qué significa ese número?', T`Cada mililitro de ese metal pesa $2{,}7\un{g}$. Es el valor del aluminio.`)
            ],
            cierre: T`Su densidad es $2{,}7\un{g/mL}$: es aluminio.`
          },
          metodo: {
            t: T`$d = \dfrac{m}{V}$. Si buscas la masa, $m = d\cdot V$. Si buscas el volumen, $V = \dfrac{m}{d}$.`,
            pasos: [
              p('Anota qué te dan y con qué unidad.', '¿Sirve cualquier unidad?', 'La masa y el volumen deben coincidir con las unidades de la densidad.'),
              p('Elige la forma que deja sola lo que buscas.', '¿Cómo sé si elegí bien?', T`Por las unidades: $\dfrac{\un{g}}{\un{g/mL}}$ da mL.`),
              p('Si preguntan si flota, compara densidades.', '¿Qué flota en qué?', 'El de menor densidad flota sobre el de mayor.')
            ],
            conecta: T`En el metal te dieron la masa ($54$) y el volumen salió de la subida del agua ($20$).`
          },
          ejemplo2: {
            cambia: 'cortas el metal por la mitad',
            t: T`Cortas ese aluminio en dos. ¿Qué densidad tiene cada mitad?`,
            pasos: [
              p(T`Cada mitad pesa $\dfrac{54}{2} = 27\un{g}$.`, '¿Y su volumen?', T`También es la mitad: $\dfrac{20}{2} = 10\un{mL}$.`),
              p(T`$\dfrac{27}{10} = 2{,}7\un{g/mL}$.`, '¿Por qué no cambió?', 'Bajaron los dos por igual. La densidad depende del material, no del tamaño.')
            ],
            cierre: T`La misma: $2{,}7\un{g/mL}$.`
          },
          error: T`Creer que «lo pesado se hunde y lo liviano flota». Un tronco de $50\un{kg}$ flota y una moneda de $5\un{g}$ se hunde. Decide la masa de cada mililitro.`,
          fichas: ['densidad', 'intensiva-extensiva', 'despejar-formula'],
          truco: T`Compara con el agua, que vale $1$. Menos de $1$, flota; más de $1$, se hunde.`,
          ahora: { q: T`Necesitas $46\un{g}$ de aceite de densidad $0{,}92\un{g/mL}$. ¿Qué volumen mides?`, sol: [T`Busco volumen: $V = \dfrac{m}{d}$.`, T`$\dfrac{46}{0{,}92} = 50\un{mL}$. Es más de $46$, y tiene sentido: el aceite es menos denso que el agua.`] }
        },
        {
          t: 'Temperatura y cifras que valen',
          para: 'Los gases solo funcionan en kelvin. Y hay preguntas que piden la respuesta con las cifras justas.',
          palabras: [['Kelvin', 'la escala que empieza en el frío más extremo posible. No tiene negativos.'], ['Cifra significativa', 'una cifra que de verdad se midió.']],
          concreto: {
            t: T`Amanece a $14\,^{\circ}\mathrm{C}$. ¿Cuánto es en kelvin?`,
            pasos: [
              p(T`Suma $273$: $14 + 273 = 287\un{K}$.`, T`¿Por qué $273$?`, T`El cero del kelvin está $273$ grados por debajo del cero Celsius.`)
            ],
            cierre: T`Son $287\un{K}$.`
          },
          metodo: {
            t: T`$T_K = T_C + 273$ y $T_F = 1{,}8\cdot T_C + 32$.`,
            pasos: [
              p('Pasa todo a Celsius si te dan escalas mezcladas.', '¿Por qué a Celsius?', 'Las dos fórmulas pasan por ahí. Comparar números de escalas distintas engaña.'),
              p('Al multiplicar o dividir medidas, deja tantas cifras como el dato que menos tiene.', '¿Por qué manda el peor dato?', 'El resultado no puede ser más preciso que la medida menos precisa.'),
              p('Al sumar o restar, deja tantos decimales como el dato que menos tiene.', '¿Por qué ahora son decimales?', 'Se suma columna por columna. Donde falta una columna, no se sabe qué cifra va.')
            ],
            conecta: T`$14\,^{\circ}\mathrm{C}$ ya estaba en Celsius. Solo faltó sumar $273$.`
          },
          ejemplo2: {
            cambia: 'la escala es Fahrenheit',
            t: T`Un termómetro marca $77\,^{\circ}\mathrm{F}$. ¿Cuánto es en Celsius?`,
            pasos: [
              p(T`Resta $32$: $77 - 32 = 45$.`, '¿Por qué se resta primero?', T`La fórmula suma $32$ al final. Para volver, se deshace en orden contrario.`),
              p(T`Divide para $1{,}8$: $\dfrac{45}{1{,}8} = 25$.`, '¿Tiene sentido?', 'Sí. Es un día agradable, no de hielo ni de horno.')
            ],
            cierre: T`Son $25\,^{\circ}\mathrm{C}$.`
          },
          error: T`Creer que $300\un{K}$ es un calor enorme. Son $300 - 273 = 27\,^{\circ}\mathrm{C}$: un día cálido.`,
          fichas: ['celsius-kelvin', 'celsius-fahrenheit', 'cifras-significativas'],
          truco: 'Los ceros de adelante nunca cuentan. Los que están entre otras cifras, siempre.',
          ahora: { q: T`Un rectángulo mide $3{,}2\un{cm}$ por $5{,}67\un{cm}$. La calculadora da $18{,}144$. ¿Cómo lo escribes?`, sol: [T`$3{,}2$ tiene dos cifras y $5{,}67$ tiene tres. Manda el de dos.`, T`$18{,}144$ con dos cifras es $18\un{cm^2}$.`] }
        }
      ],
      qu12: [
        {
          t: 'Sustancia pura o mezcla',
          para: 'Es la primera pregunta ante cualquier muestra. Sale con palabras y con dibujos.',
          palabras: [['Sustancia pura', 'una sola clase de partícula.'], ['Mezcla homogénea', 'varias sustancias tan bien repartidas que se ve una sola cosa.'], ['Mezcla heterogénea', 'varias sustancias y se distinguen zonas.']],
          concreto: {
            t: T`Pones $10\un{g}$ de azúcar en $100\un{g}$ de agua y revuelves hasta no verla. ¿Qué tienes y cuánto pesa?`,
            pasos: [
              p('Hay dos sustancias: agua y azúcar. Es una mezcla.', '¿Aunque se vea una sola cosa?', 'Sí. Por eso se llama homogénea. Pruébala: el sabor dice que el azúcar sigue ahí.'),
              p(T`Pesa $100 + 10 = 110\un{g}$.`, '¿No desapareció el azúcar?', 'No. Sus moléculas se repartieron entre las del agua.')
            ],
            cierre: T`Es una mezcla homogénea de $110\un{g}$.`
          },
          metodo: {
            t: 'Dos preguntas: ¿una sola clase de partícula? Y después: ¿átomos iguales, o una sola fase?',
            pasos: [
              p('Cuenta las clases de partícula.', '¿Qué cuento en un dibujo?', 'Grupos distintos. Una molécula, aunque tenga varios átomos, es una partícula.'),
              p('Si hay una sola clase, mira sus átomos.', '¿Qué me dicen?', 'Todos iguales, elemento. Distintos y unidos, compuesto.'),
              p('Si hay varias, mira si se distinguen zonas.', '¿Qué me dicen las zonas?', 'Con zonas, heterogénea. Sin zonas, homogénea.')
            ],
            conecta: 'Agua y azúcar: dos clases, sin zonas. Mezcla homogénea.'
          },
          ejemplo2: {
            cambia: 'ahora es un dibujo con moléculas',
            t: T`Un recuadro tiene moléculas de $\ce{N2}$ y átomos sueltos de $\ce{Ne}$. ¿Qué es?`,
            pasos: [
              p('Hay dos clases de partícula: es una mezcla.', T`¿$\ce{N2}$ no es un compuesto?`, 'No. Sus dos átomos son iguales. Es un elemento.'),
              p('Las dos clases son elementos.', '¿Cómo se llama?', 'Mezcla de elementos.')
            ],
            cierre: 'Es una mezcla de elementos.'
          },
          error: 'Creer que «natural» significa «puro». El aire y el agua de la llave son mezclas.',
          fichas: ['clasificar-materia', 'elemento-compuesto-mezcla'],
          truco: 'Si puedes cambiar la receta, como un jugo más dulce, es mezcla.',
          ahora: { q: 'Clasifica: a) cobre puro, b) acero, c) arena con agua.', sol: ['a) Un solo tipo de átomo: elemento.', 'b) Hierro con carbono, sin zonas visibles: mezcla homogénea.', 'c) Se ven dos partes: mezcla heterogénea.'] }
        },
        {
          t: '¿Sigue siendo lo mismo? Cambio físico y químico',
          para: 'Esta idea abre todo el tema de reacciones. Es una pregunta segura en la EPN.',
          palabras: [['Cambio físico', 'cambia la forma o el estado, pero no la sustancia.'], ['Cambio químico', 'aparece una sustancia nueva.']],
          concreto: {
            t: 'Hierves agua. ¿Es un cambio físico o químico?',
            pasos: [
              p(T`Antes hay $\ce{H2O}$ líquida.`, '¿Qué hay en las burbujas?', T`Vapor: las mismas moléculas de $\ce{H2O}$, separadas entre sí. No es aire.`),
              p('Acerca una tapa fría: se forman gotas de agua.', '¿Qué prueba eso?', 'Que el vapor era agua. Si se hubiera roto en hidrógeno y oxígeno, no volvería al enfriarse.')
            ],
            cierre: 'Es un cambio físico: antes y después hay agua.'
          },
          metodo: {
            t: 'Escribe las sustancias de antes y las de después. Si son las mismas, es físico.',
            pasos: [
              p('Nombra lo que hay antes.', '¿Con nombre o con fórmula?', 'Con fórmula si la sabes. Se compara mejor.'),
              p('Nombra lo que hay después.', '¿Y si no sé qué se formó?', 'Busca señales: gas, olor nuevo, luz, un sólido que aparece, un color que no viene de mezclar.'),
              p('Compara.', '¿Sirve preguntar si se puede deshacer?', 'Ayuda poco. Un papel cortado no vuelve a unirse y el cambio es físico.')
            ],
            conecta: T`Agua que hierve: antes $\ce{H2O}$, después $\ce{H2O}$. Físico.`
          },
          ejemplo2: {
            cambia: 'aparece un gas que no estaba',
            t: 'Echas una pastilla efervescente en un vaso abierto que está sobre una balanza. ¿Qué cambio es y qué marca la balanza?',
            pasos: [
              p('Salen burbujas aunque el agua está fría.', '¿De dónde salen?', T`Se formó $\ce{CO2}$, una sustancia nueva. Es un cambio químico.`),
              p('La balanza baja un poco.', '¿Se destruyó materia?', 'No. El gas se fue al aire. Con un frasco bien tapado, la balanza no se mueve.')
            ],
            cierre: 'Es un cambio químico, y la masa que falta es la del gas que escapó.'
          },
          error: 'Creer que las partículas crecen al calentarse. Su tamaño no cambia: se mueven más y se separan.',
          fichas: ['cambio-fisico-quimico', 'conservacion-masa'],
          truco: 'Cambios de estado, cortes y mezclas: físicos. Fuego, óxido, cocina y podrido: químicos.',
          ahora: { q: 'Clasifica: a) se derrite un helado, b) se oxida un clavo, c) se disuelve sal en agua.', sol: ['a) Físico: solo cambia de estado.', 'b) Químico: aparece óxido de hierro.', 'c) Físico: al evaporar el agua, la sal vuelve.'] }
        },
        {
          t: 'Propiedades, separación y masa',
          para: 'Reúne lo que más se pregunta después de clasificar: propiedades, métodos y la cuenta de la masa.',
          palabras: [['Intensiva', 'no depende de cuánto hay.'], ['Extensiva', 'depende de cuánto hay.'], ['Sistema cerrado', 'un recipiente del que no entra ni sale nada.']],
          concreto: {
            t: 'Tienes arena, sal y limaduras de hierro revueltas. ¿Cómo las separas?',
            pasos: [
              p('Pasa un imán: sale el hierro.', '¿Por qué empezar por ahí?', 'En seco es lo más rápido. Además, el hierro mojado se oxida.'),
              p('Agrega agua y filtra: la arena queda en el papel.', '¿Y la sal?', 'Se disolvió y pasó con el agua.'),
              p('Evapora el agua: queda la sal.', '¿Hubo alguna reacción?', 'Ninguna. Todo fue físico.')
            ],
            cierre: 'Imán, agua, filtro y evaporación.'
          },
          metodo: {
            t: 'Busca una diferencia entre los componentes y usa el método que la aprovecha.',
            pasos: [
              p('Pregunta qué tiene uno que no tenga el otro.', '¿Qué diferencias busco?', 'Que lo atraiga un imán, que se disuelva, que hierva antes o que flote.'),
              p('Saca un componente cada vez.', '¿Cómo sé si la propiedad ayuda a reconocer algo?', 'Parte la muestra en dos. Si el valor no cambia, es intensiva y sirve para identificar.'),
              p('Suma las masas al final.', '¿Cuánto tienen que dar?', 'Lo mismo que al principio. Si falta algo, escapó como gas.')
            ],
            conecta: 'El imán usó una propiedad del hierro que la arena y la sal no tienen.'
          },
          ejemplo2: {
            cambia: 'ahora es una reacción y se pide la masa del gas',
            t: T`Calientas $100\un{g}$ de caliza en un crisol abierto. Quedan $56\un{g}$ de cal. ¿Cuánto gas salió?`,
            pasos: [
              p(T`Antes: $100\un{g}$. Después: $56\un{g}$ más el gas.`, '¿Por qué cuento el gas?', 'También está hecho de átomos y tiene masa.'),
              p(T`Gas: $100 - 56 = 44\un{g}$.`, '¿Cómo reviso?', T`$56 + 44 = 100$: la masa se conserva.`)
            ],
            cierre: T`Salieron $44\un{g}$ de $\ce{CO2}$.`
          },
          error: 'Filtrar agua salada para quitarle la sal. La sal disuelta pasa por el papel: hay que evaporar.',
          fichas: ['metodos-separacion', 'intensiva-extensiva', 'conservacion-masa'],
          truco: 'Para la propiedad, corta la muestra por la mitad en tu cabeza.',
          ahora: { q: T`Arden $4\un{g}$ de hidrógeno con $32\un{g}$ de oxígeno, sin que sobre nada. ¿Cuánta agua se forma?`, sol: [T`La masa se conserva: $4 + 32 = 36$.`, T`Se forman $36\un{g}$ de agua.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu11-1': { piden: 'La misma medida, en otra unidad.', f: 'equivalencias-comunes', metodo: 'Multiplica por una fracción que vale 1, con la unidad que quieres borrar abajo.',
        pasos: [p('Escribe la fracción y tacha la unidad repetida.', '¿Cuál va abajo?', 'La que tienes. Así se borra y queda la que piden.')],
        truco: 'Unidad más pequeña, número más grande. Con eso descartas la mitad de las opciones.' },
      'qu11-2': { piden: 'La fracción que cambia una unidad por otra.', f: 'equivalencias-comunes', metodo: 'La unidad que tienes va abajo. Después revisa que arriba y abajo valgan lo mismo.',
        pasos: [p('Mira qué unidad debe desaparecer.', '¿Qué más reviso?', 'Que la equivalencia sea cierta. Una fracción puede estar bien orientada y tener el número equivocado.')],
        truco: 'Tapa los números y mira solo las unidades. Luego revisa los números.' },
      'qu11-3': { piden: 'El volumen que marca el líquido.', f: 'densidad', metodo: 'Averigua cuánto vale una rayita antes de leer.',
        pasos: [p('Divide la distancia entre dos números para las divisiones que hay entre ellos.', '¿Qué cuento, rayas o espacios?', 'Espacios. Después suma los que hay desde el número de abajo hasta el líquido.')],
        truco: 'No supongas que cada rayita vale 1. Compruébalo siempre.' },
      'qu11-4': { piden: 'La misma temperatura en la otra escala.', f: 'celsius-kelvin', metodo: 'Entre Celsius y kelvin solo se suma o se resta 273.',
        pasos: [p('Suma 273 para ir a kelvin. Réstalo para volver.', '¿Cómo recuerdo cuál?', 'En kelvin el número siempre es más grande.')],
        truco: 'Tacha primero las opciones con kelvin negativos: no existen.' },
      'qu11-5': { piden: 'Cuántas cifras de la medida cuentan.', f: 'cifras-significativas', metodo: 'Los ceros de adelante no cuentan. Los del medio, sí. Los del final cuentan si hay coma.',
        pasos: [p('Busca la primera cifra distinta de cero y cuenta desde ahí.', '¿Por qué no cuentan los ceros de adelante?', 'Solo ubican la coma. Al cambiar de unidad, desaparecen.')],
        truco: 'Escríbelo en notación científica: las cifras de delante son las que valen.' },
      'qu11-6': { piden: 'La densidad, la masa o el volumen: el que falta.', f: 'densidad', metodo: 'Usa densidad = masa ÷ volumen y despeja la letra que buscas.',
        pasos: [p('Deja sola la letra que buscas y reemplaza.', '¿Multiplico o divido?', 'Para la masa, multiplica. Para el volumen, divide la masa para la densidad.')],
        truco: 'Deja que las unidades elijan: gramos divididos para gramos por mililitro dan mililitros.' },
      'qu11-7': { piden: 'La medida en una unidad que está a dos pasos.', f: 'equivalencias-comunes', metodo: 'Pasa por una unidad intermedia que conozcas. Usa una fracción por cada cambio.',
        pasos: [p('Escribe las dos fracciones seguidas y tacha unidades en diagonal.', '¿Por qué en diagonal?', 'Cada unidad está arriba en una fracción y abajo en la siguiente.')],
        truco: 'Antes de operar, estima si el número debe crecer o bajar.' },
      'qu11-8': { piden: 'La temperatura en la otra escala de grados.', f: 'celsius-fahrenheit', metodo: 'A Fahrenheit: por 1,8 y más 32. A Celsius: menos 32 y entre 1,8.',
        pasos: [p('Aplica las dos operaciones en su orden.', '¿Por qué importa el orden?', 'Al volver, se deshace al revés: primero se resta 32 y después se divide.')],
        truco: 'Sin calculadora: el doble, menos la décima parte del doble, es multiplicar por 1,8.' },
      'qu11-9': { piden: 'El resultado con las cifras que se pueden asegurar.', f: 'cifras-significativas', metodo: 'Al multiplicar o dividir, manda el dato con menos cifras. Al sumar o restar, el que tiene menos decimales.',
        pasos: [p('Mira qué operación es y busca el dato menos preciso.', '¿Por qué son dos reglas?', 'Al sumar se trabaja por columnas y cuentan los decimales. Al multiplicar cuentan todas las cifras.')],
        truco: 'Primero pregunta: ¿sumé o multipliqué? Después redondea una sola vez, al final.' },
      'qu11-10': { piden: 'La densidad de un sólido hundido en agua.', f: 'densidad', metodo: 'El volumen del sólido es lo que subió el agua: lectura final menos inicial.',
        pasos: [p('Resta las lecturas y divide la masa para esa subida.', '¿Por qué no uso la lectura final?', 'Incluye el agua que ya estaba en la probeta.')],
        truco: 'Escribe la subida al lado del dibujo antes de dividir.' },
      'qu11-11': { piden: 'Qué pasa con la densidad, o qué objeto flota.', f: 'densidad', metodo: 'La densidad depende del material, no del tamaño. Flota el que tiene menos densidad que el líquido.',
        pasos: [p('Decide si cortan el material o lo ponen en un líquido.', '¿Qué pasa al cortarlo?', 'Masa y volumen bajan igual. La división da lo mismo.')],
        truco: 'Si cortan el bloque, la respuesta es el mismo número de siempre.' },
      'qu11-12': { piden: 'La masa o el volumen, con cambio de unidades incluido.', f: 'densidad', metodo: 'La densidad es otra fracción que cambia unidades: une gramos con mililitros.',
        pasos: [p('Encadena el cambio de unidad y la densidad.', '¿Cómo pongo la densidad?', 'Con la unidad que quieres borrar abajo. Si tienes gramos, van abajo.')],
        truco: 'Un gramo por mililitro es lo mismo que un kilogramo por litro. Así te saltas los miles.' },
      'qu11-13': { piden: 'De qué metal es la pieza.', f: 'densidad', metodo: 'Calcula la densidad y búscala entre las opciones.',
        pasos: [p('Resta las lecturas, divide y compara.', '¿Por qué la densidad identifica el metal?', 'Cada metal tiene la suya y no cambia con el tamaño de la pieza.')],
        truco: 'Estima: si la masa es casi 9 veces el volumen, es cobre.' },
      'qu11-14': { piden: 'La temperatura más alta (o la más baja) entre escalas distintas.', f: 'celsius-kelvin', metodo: 'Pasa todas a grados Celsius y recién ahí compara.',
        pasos: [p('Convierte una por una a Celsius.', '¿No puedo comparar los números?', 'No. Un número en kelvin parece grande aunque haga frío.')],
        truco: 'Resta 273 a las de kelvin primero. Suelen ser la trampa.' },
      'qu11-15': { piden: 'La densidad, redondeada como corresponde.', f: 'cifras-significativas', metodo: 'Divide la masa para el volumen. Después deja las cifras del dato que menos tiene.',
        pasos: [p('Divide y redondea al final.', '¿Vale un cero después de la coma?', 'Sí. Dice que esa cifra se midió. Por eso no es lo mismo 4 que 4,0.')],
        truco: 'Cuenta las cifras de los dos datos antes de dividir. Así ya sabes cómo termina la respuesta.' },
      'qu11-16': { piden: 'El radio o el diámetro de un átomo en otra unidad.', f: 'prefijos-si', metodo: 'Lee si piden radio o diámetro. El diámetro es el doble. Después cambia la unidad.',
        pasos: [p('Duplica si piden el diámetro y convierte.', '¿Cuántos picómetros hay en un nanómetro?', 'Mil. Por eso se divide para 1000.')],
        truco: 'Subraya la palabra «radio» o «diámetro». La trampa está ahí.' },
      'qu11-17': { piden: 'La unidad oficial de una magnitud.', f: 'unidades-derivadas', metodo: 'Las cinco que usa la Química: metro, kilogramo, segundo, kelvin y mol.',
        pasos: [p('Busca la magnitud en la lista. Si es derivada, combínala.', '¿El gramo no es la oficial?', 'No. La unidad de masa es el kilogramo, aunque lleve prefijo.')],
        truco: 'Las tres trampas: kilogramo y no gramo, kelvin y no Celsius, metro cúbico y no litro.' },

      'qu12-1': { piden: 'Qué clase de materia muestra el dibujo.', f: 'clasificar-materia', metodo: 'Cuenta cuántas clases de partícula hay. Después mira los átomos de cada una.',
        pasos: [p('¿Una clase? Es pura. ¿Varias? Es mezcla.', '¿Y si una molécula tiene dos colores?', 'Es un compuesto: átomos distintos unidos. Sigue siendo una sola clase de partícula.')],
        truco: 'Encierra con un círculo cada grupo distinto. Cuenta los círculos.' },
      'qu12-2': { piden: 'El ejemplo cotidiano que corresponde a la categoría.', f: 'clasificar-materia', metodo: 'Pregunta qué hay dentro: ¿una sustancia o varias? ¿Se ven zonas?',
        pasos: [p('Clasifica cada opción con las dos preguntas.', '¿Una aleación es un elemento?', 'No. El acero y el bronce son mezclas homogéneas de varios elementos.')],
        truco: 'Si el nombre está en la tabla periódica, es un elemento.' },
      'qu12-3': { piden: 'El proceso que es del tipo pedido.', f: 'cambio-fisico-quimico', metodo: 'Pregunta en cada uno: ¿aparece una sustancia nueva?',
        pasos: [p('Compara las sustancias de antes y de después.', '¿Hervir rompe las moléculas?', 'No. Solo las separa entre sí. El vapor de agua sigue siendo agua.')],
        truco: 'Tacha los cambios de estado, los cortes y las mezclas: son físicos.' },
      'qu12-4': { piden: 'El estado que muestra el dibujo.', f: 'cambio-fisico-quimico', metodo: 'Mira dos cosas: qué tan juntas están las partículas y si tienen orden.',
        pasos: [p('Juntas y en orden, sólido. Juntas sin orden, líquido. Lejos, gas.', '¿En el sólido están quietas?', 'No. Vibran en su lugar.')],
        truco: 'Descarta las opciones que cambian el tamaño o rompen moléculas.' },
      'qu12-5': { piden: 'Qué tipo de cambio muestran los dos dibujos.', f: 'cambio-fisico-quimico', metodo: 'Compara las partículas de antes con las de después, una por una.',
        pasos: [p('¿Siguen los mismos grupos? Físico. ¿Hay grupos nuevos? Químico.', '¿Qué no puede cambiar nunca?', 'El número de átomos de cada color. Los átomos se conservan.')],
        truco: 'Mira una sola molécula de antes y búscala en el segundo dibujo.' },
      'qu12-6': { piden: 'La propiedad que es del tipo pedido.', f: 'intensiva-extensiva', metodo: 'Intensiva: no cambia si partes la muestra. Química: para verla, la sustancia tiene que transformarse.',
        pasos: [p('Aplica la pregunta que corresponde a cada opción.', '¿Cómo distingo física de química?', 'La física se mide sin cambiar la sustancia. Arder u oxidarse son químicas.')],
        truco: 'Masa, volumen y longitud son las extensivas de siempre.' },
      'qu12-7': { piden: 'Un conteo: sustancias, partículas, átomos o elementos.', f: 'clasificar-materia', metodo: 'Sustancia: clase de grupo. Partícula: cada grupo. Átomo: cada bolita. Elemento: cada color.',
        pasos: [p('Haz la lista de grupos y cuenta solo lo que piden.', '¿Cómo cuento los átomos en total?', 'Multiplica los grupos de cada clase por las bolitas que tiene cada uno. Después suma.')],
        truco: 'Subraya la palabra que piden. Las otras tres cuentas son las opciones falsas.' },
      'qu12-8': { piden: 'El método que separa esa mezcla.', f: 'metodos-separacion', metodo: 'Busca en qué se diferencian los componentes. Cada método usa una diferencia.',
        pasos: [p('Nombra la diferencia y elige el método.', '¿Filtrar no sirve para todo?', 'No. Solo detiene sólidos sin disolver.')],
        truco: '¿Disuelto? Evapora o destila. ¿Sin disolver? Filtra. ¿Dos capas? Decanta.' },
      'qu12-9': { piden: 'La masa del agua con lo que se disolvió.', f: 'conservacion-masa', metodo: 'Lo disuelto sigue ahí. Suma las dos masas.',
        pasos: [p('Suma la masa de lo que disolviste y la del agua.', '¿No desaparece al disolverse?', 'No. Se reparte en partículas tan pequeñas que no se ven.')],
        truco: 'Es una suma. No te dejes llevar por el «ya no se ve».' },
      'qu12-10': { piden: 'La masa que falta en una reacción.', f: 'conservacion-masa', metodo: 'Todo lo que había antes pesa igual que todo lo que hay después, con los gases.',
        pasos: [p('Escribe qué entra y qué sale.', '¿Para qué sirve la ecuación aquí?', 'Para ver qué sustancias van a cada lado.'), p('Iguala las masas y despeja la que falta.', '¿El gas también pesa?', 'Sí. Si escapa, es justo la masa que la balanza deja de marcar.')],
        truco: 'Si piden el total, suma. Si piden una parte, resta.' },
      'qu12-11': { piden: 'Qué hay en cada uno de los dos recuadros.', f: 'clasificar-materia', metodo: 'Clasifica A sin mirar B. Después clasifica B.',
        pasos: [p('Cuenta las clases de partícula de cada recuadro.', T`¿$\ce{O3}$ es un compuesto?`, 'No. Tiene tres átomos iguales: es un elemento.')],
        truco: 'Con A clasificado, tacha las opciones que no coinciden. Suele quedar una o dos.' },
      'qu12-12': { piden: 'Qué demuestra que sus componentes se puedan separar.', f: 'clasificar-materia', metodo: 'Si un proceso físico separa los componentes, no estaban unidos: es una mezcla.',
        pasos: [p('Enfriar y destilar son procesos físicos.', '¿Qué pasaría con un compuesto?', 'Haría falta una reacción química para separar sus elementos.')],
        truco: 'Separación física, mezcla. Separación química, compuesto.' },
      'qu12-13': { piden: 'Qué hacen las partículas cuando algo se calienta y se dilata.', f: 'cambio-fisico-quimico', metodo: 'Con el calor se mueven más y se separan. No crecen, no se rompen y no aumentan.',
        pasos: [p('Descarta lo que cambie el tamaño o el número de partículas.', '¿Entonces por qué crece el objeto?', 'Crece el espacio entre las partículas, no cada una.')],
        truco: 'Piensa en gente que empieza a bailar: ocupan más sitio y nadie engorda.' },
      'qu12-14': { piden: 'El orden de los pasos, o qué queda en uno de ellos.', f: 'metodos-separacion', metodo: 'Saca un componente en cada paso, con la propiedad que solo él tiene.',
        pasos: [p('Sigue la mezcla paso a paso y anota qué queda.', '¿Qué deja pasar el papel de filtro?', 'El líquido y todo lo disuelto. Retiene lo que no se disolvió.')],
        truco: 'Prueba cada opción y tacha la primera que haga algo imposible.' },
      'qu12-15': { piden: 'Si disolver o reaccionar es un cambio físico o químico.', f: 'cambio-fisico-quimico', metodo: 'Compara las partículas de antes y de después. Si se recupera evaporando el agua, es físico.',
        pasos: [p('Mira si las partículas son las mismas, ahora sueltas.', '¿Y si burbujea?', 'Se formó un gas nuevo: es una reacción química. Al evaporar no vuelve lo de antes.')],
        truco: 'Una sal que se separa en sus iones: físico. Un metal que burbujea en agua: químico.' },
      'qu12-16': { piden: 'Qué porcentaje de la mezcla es un componente.', f: 'porcentaje', metodo: 'Divide la masa del componente para la masa total de la mezcla y multiplica por 100.',
        pasos: [p('Halla la masa del componente que piden y divídela para el total.', '¿El agua que agregué cuenta?', 'No. Solo se usó para separar. El total es la mezcla seca del principio.')],
        truco: 'Los dos porcentajes suman 100. Calcula el más cómodo y resta.' }
    }
  });
})(window);
