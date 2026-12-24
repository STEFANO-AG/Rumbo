/* Rumbo · Química, Unidad 2, segunda parte (qu23, nomenclatura): lecciones, fichas y explicaciones paso a paso. Formato:
 * guia.js y GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u2b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'clasificar-compuesto': {
        t: '¿De qué familia es el compuesto?', tema: 'qu23', exam: 'EPN',
        que: 'Es la primera pregunta antes de poner cualquier nombre. La familia decide las reglas.',
        cuando: 'Siempre que nombres un compuesto o escribas su fórmula.',
        como: ['¿Tiene OH con un metal? Hidróxido.', '¿Tiene solo dos elementos y uno es O? Óxido.', '¿Empieza con H y tiene un no metal? Ácido.', '¿Es metal con no metal, con O o sin O? Sal.'],
        tabla: { cab: ['Familia', 'Qué tiene', 'Ejemplo'], filas: [['Óxido básico', 'metal + O', T`$\ce{CaO}$`], ['Óxido ácido o anhídrido', 'no metal + O', T`$\ce{SO3}$`], ['Hidróxido', 'metal + OH', T`$\ce{NaOH}$`], ['Hidrácido', 'H + no metal, en agua', T`$\ce{HCl}$`], ['Oxácido', 'H + no metal + O', T`$\ce{H2SO4}$`], ['Sal binaria', 'metal + no metal', T`$\ce{NaCl}$`], ['Oxisal', 'metal + no metal + O', T`$\ce{Na2SO4}$`], ['Hidruro metálico', 'metal + H', T`$\ce{NaH}$`]] },
        porque: 'Cada familia tiene su terminación. Con la familia equivocada, el nombre sale mal aunque la cuenta esté bien.',
        ejemplo: T`$\ce{K2SO4}$: metal, no metal y oxígeno. Es una oxisal: su nombre termina en -ato o -ito.`,
        error: 'Nombrar antes de clasificar.',
        truco: 'Mira la primera letra: si es H, casi siempre es ácido. Si es metal, mira qué viene después.',
        rel: ['tres-nomenclaturas', 'metal-no-metal', 'metodo-del-cruce']
      },
      'reglas-numero-oxidacion': {
        t: 'Reglas del número de oxidación', tema: 'qu23', exam: 'EPN',
        que: 'Es la carga que tendría cada átomo si los electrones del enlace fueran del que más atrae.',
        cuando: 'Nombras compuestos, balanceas reacciones de óxido-reducción o buscas quién gana electrones.',
        como: ['Escribe los que ya sabes: O, H y los metales de los grupos 1 y 2.', 'Llama x al que falta.', 'Multiplica cada uno por su subíndice y suma.', 'Iguala a 0 si es un compuesto, o a la carga si es un ion.'],
        tabla: { cab: ['Átomo', 'Vale', 'Excepción'], filas: [['Elemento solo', '0', '—'], ['Ion de un átomo', 'su carga', '—'], ['F', '−1', 'ninguna'], ['Grupo 1 y Ag', '+1', '—'], ['Grupo 2 y Zn', '+2', '—'], ['Al', '+3', '—'], ['H', '+1', '−1 con metales'], ['O', '−2', '−1 en peróxidos; +2 en OF₂']] },
        porque: 'Un compuesto es neutro: lo positivo y lo negativo se anulan.',
        ejemplo: T`$\ce{H2SO4}$: $2(+1) + x + 4(-2) = 0$, entonces $x = +6$.`,
        error: 'Olvidar el subíndice. Cuatro oxígenos aportan −8, no −2.',
        truco: 'Se escribe el signo primero: +2. La carga de un ion se escribe al revés: 2+.',
        rel: ['estados-oxidacion-frecuentes', 'cargas-por-grupo', 'electronegatividad']
      },
      'estados-oxidacion-frecuentes': {
        t: 'Metales con dos estados', tema: 'qu23', exam: 'EPN',
        que: 'Hay metales que forman dos iones distintos. El nombre dice cuál de los dos es.',
        cuando: 'Ves -oso, -ico o un número romano en el nombre.',
        como: ['-oso es el estado menor.', '-ico es el estado mayor.', 'El número romano dice el estado directamente.'],
        tabla: { cab: ['Metal', 'Menor: -oso', 'Mayor: -ico'], filas: [['Hierro', '+2 ferroso', '+3 férrico'], ['Cobre', '+1 cuproso', '+2 cúprico'], ['Mercurio', '+1 mercurioso', '+2 mercúrico'], ['Estaño', '+2 estannoso', '+4 estánnico'], ['Plomo', '+2 plumboso', '+4 plúmbico'], ['Cobalto', '+2 cobaltoso', '+3 cobáltico'], ['Níquel', '+2 niqueloso', '+3 niquélico'], ['Oro', '+1 auroso', '+3 áurico'], ['Cromo', '+2 cromoso', '+3 crómico']] },
        porque: 'Estos metales pueden perder distinto número de electrones según con quién reaccionen.',
        ejemplo: T`Óxido férrico: hierro $+3$, $\ce{Fe2O3}$. Óxido ferroso: hierro $+2$, $\ce{FeO}$.`,
        error: 'Creer que -oso es siempre +2. En el cobre es +1.',
        truco: 'Los de un solo estado no llevan número: grupo 1 y Ag (+1), grupo 2 y Zn (+2), Al (+3).',
        rel: ['tres-nomenclaturas', 'reglas-numero-oxidacion']
      },
      'aniones-monoatomicos': {
        t: 'Iones negativos de un solo átomo', tema: 'qu23', exam: 'EPN',
        que: 'Son los no metales que ganaron electrones. Su nombre termina en -uro, menos el óxido.',
        cuando: 'Nombras sales de dos elementos, óxidos o hidruros.',
        como: ['Toma el nombre del elemento.', 'Cámbialo a -uro.', 'La carga sale del grupo: grupo menos 18.'],
        tabla: { cab: ['Ion', 'Nombre'], filas: [[T`$\ce{F-}$`, 'fluoruro'], [T`$\ce{Cl-}$`, 'cloruro'], [T`$\ce{Br-}$`, 'bromuro'], [T`$\ce{I-}$`, 'yoduro'], [T`$\ce{O^2-}$`, 'óxido'], [T`$\ce{S^2-}$`, 'sulfuro'], [T`$\ce{N^3-}$`, 'nitruro'], [T`$\ce{P^3-}$`, 'fosfuro'], [T`$\ce{H-}$`, 'hidruro']] },
        porque: 'La terminación -uro avisa que ahí no hay oxígeno.',
        ejemplo: T`$\ce{K2S}$: sulfuro de potasio.`,
        error: 'Decir «sulfato» por «sulfuro». El sulfato lleva cuatro oxígenos.',
        rel: ['cargas-por-grupo', 'iones-poliatomicos', 'metodo-del-cruce']
      },
      'iones-poliatomicos': {
        t: 'Iones de varios átomos', tema: 'qu23', exam: 'EPN',
        que: 'Son grupos de átomos que llevan carga y viajan juntos. Hay que saberlos de memoria.',
        cuando: 'Aparece un nombre en -ato, -ito, hidróxido o amonio.',
        como: ['Aprende primero los cinco de -ato: nitrato, sulfato, carbonato, fosfato y clorato.', 'Para el -ito, quita un oxígeno. La carga no cambia.', 'Con hidrógeno delante, la carga baja en uno.'],
        tabla: { cab: ['Con -ato', 'Con -ito', 'Otros'], filas: [[T`$\ce{NO3-}$ nitrato`, T`$\ce{NO2-}$ nitrito`, T`$\ce{NH4+}$ amonio`], [T`$\ce{SO4^2-}$ sulfato`, T`$\ce{SO3^2-}$ sulfito`, T`$\ce{OH-}$ hidróxido`], [T`$\ce{CO3^2-}$ carbonato`, '—', T`$\ce{HCO3-}$ bicarbonato`], [T`$\ce{PO4^3-}$ fosfato`, '—', T`$\ce{H2PO4-}$ dihidrogenofosfato`], [T`$\ce{ClO3-}$ clorato`, T`$\ce{ClO2-}$ clorito`, T`$\ce{ClO4-}$ perclorato`], [T`$\ce{CrO4^2-}$ cromato`, '—', T`$\ce{Cr2O7^2-}$ dicromato`], [T`$\ce{MnO4-}$ permanganato`, '—', T`$\ce{CN-}$ cianuro`]] },
        porque: 'Sus átomos están unidos con enlaces fuertes. Por eso el grupo entero pasa de un compuesto a otro sin romperse.',
        ejemplo: T`Nitrato de calcio: $\ce{Ca^2+}$ y $\ce{NO3-}$. Hacen falta dos: $\ce{Ca(NO3)2}$.`,
        error: T`Cambiar la carga al quitar el oxígeno. $\ce{SO4^2-}$ y $\ce{SO3^2-}$ tienen la misma.`,
        truco: 'Haz tarjetas en los dos sentidos: de fórmula a nombre y de nombre a fórmula.',
        rel: ['aniones-monoatomicos', 'acido-a-sal', 'metodo-del-cruce']
      },
      'oso-ico-no-metales': {
        t: 'Hipo, oso, ico y per', tema: 'qu23', exam: 'EPN',
        que: 'Dicen en qué estado está el no metal de un ácido o de un anhídrido.',
        cuando: 'Nombras oxácidos, anhídridos y sus sales.',
        como: ['Halla el número de oxidación del no metal.', 'Búscalo en la tabla.', 'Escribe el prefijo y la terminación.'],
        tabla: { cab: ['No metal', 'hipo…oso', '…oso', '…ico', 'per…ico'], filas: [['Cl, Br, I', '+1', '+3', '+5', '+7'], ['S', '—', '+4', '+6', '—'], ['N', '—', '+3', '+5', '—'], ['P', '—', '+3', '+5', '—'], ['C, Si', '—', '—', '+4', '—'], ['B', '—', '—', '+3', '—']] },
        porque: 'Con cuatro estados posibles, dos terminaciones no alcanzan. Los prefijos añaden uno por debajo y otro por encima.',
        ejemplo: T`Cloro: $\ce{HClO}$ hipocloroso, $\ce{HClO2}$ cloroso, $\ce{HClO3}$ clórico, $\ce{HClO4}$ perclórico.`,
        error: 'Llamar perclórico al que tiene tres oxígenos. Ese es el clórico.',
        truco: 'HIPO es por debajo, como en hipotermia. PER es por encima, como en supermercado: su-PER.',
        rel: ['oxacidos', 'acido-a-sal', 'reglas-numero-oxidacion']
      },
      'prefijos-griegos': {
        t: 'Prefijos para contar átomos', tema: 'qu23', exam: 'EPN',
        que: 'Son las palabras que dicen cuántos átomos hay en el nombre sistemático.',
        cuando: 'El nombre lleva mono, di, tri, o piden la nomenclatura sistemática.',
        como: ['Cada prefijo es un subíndice.', 'Léelo pegado al elemento que acompaña.', 'El primer elemento de la fórmula no lleva «mono».'],
        tabla: { cab: ['1', '2', '3', '4', '5', '6', '7'], filas: [['mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta']] },
        porque: 'El nombre describe la fórmula tal cual. No hace falta conocer cargas.',
        ejemplo: T`Trióxido de dihierro: $3$ de O y $2$ de Fe. Es $\ce{Fe2O3}$.`,
        error: 'Creer que el prefijo dice la carga. Dice cuántos átomos hay.',
        rel: ['tres-nomenclaturas', 'leer-formula-quimica']
      },
      'metodo-del-cruce': {
        t: 'El método del cruce', tema: 'qu23', exam: 'EPN',
        formula: T`\ce{A^{m+}}\ \text{y}\ \ce{B^{n-}}\ \Rightarrow\ \ce{A_{n}B_{m}}`,
        letras: [['m', 'valor de la carga del ion positivo'], ['n', 'valor de la carga del ion negativo']],
        que: 'Convierte dos iones en la fórmula de un compuesto neutro.',
        cuando: 'Te dan un nombre y piden la fórmula.',
        como: ['Escribe los dos iones con su carga, el positivo primero.', 'Pasa el número de cada carga al otro, como subíndice y sin signo.', 'Simplifica si se puede.', 'Pon paréntesis si un ion de varios átomos se repite.'],
        porque: 'Cruzar las cargas hace que lo positivo y lo negativo sumen cero.',
        ejemplo: T`$\ce{Al^3+}$ y $\ce{SO4^2-}$: $\ce{Al2(SO4)3}$. Revisa: $2\cdot 3 = 6$ y $3\cdot 2 = 6$.`,
        error: T`Olvidar el paréntesis. $\ce{Ca(OH)2}$ no es lo mismo que $\ce{CaOH2}$.`,
        truco: T`No simplifiques los peróxidos: $\ce{Na2O2}$ se queda así.`,
        rel: ['cargas-por-grupo', 'iones-poliatomicos', 'clasificar-compuesto']
      },
      'tres-nomenclaturas': {
        t: 'Los tres sistemas de nombres', tema: 'qu23', exam: 'EPN',
        que: 'Un mismo compuesto tiene tres nombres correctos. Cada sistema dice lo mismo de otra forma.',
        cuando: 'La pregunta nombra un sistema, o las opciones los mezclan.',
        como: ['Sistemática: cuenta átomos con prefijos.', 'Stock: pone el estado del metal en romanos.', 'Tradicional: usa -oso para el menor e -ico para el mayor.'],
        tabla: { cab: ['Fórmula', 'Sistemática', 'Stock', 'Tradicional'], filas: [[T`$\ce{FeO}$`, 'monóxido de hierro', 'óxido de hierro(II)', 'óxido ferroso'], [T`$\ce{Fe2O3}$`, 'trióxido de dihierro', 'óxido de hierro(III)', 'óxido férrico'], [T`$\ce{CaO}$`, 'monóxido de calcio', 'óxido de calcio', 'óxido de calcio']] },
        porque: 'Los sistemas nacieron en épocas distintas. El examen los usa los tres.',
        ejemplo: T`$\ce{CuCl2}$: dicloruro de cobre, cloruro de cobre(II) o cloruro cúprico.`,
        error: T`Leer el romano como subíndice. Óxido de hierro(III) no es $\ce{FeO3}$: el III es la carga del hierro.`,
        truco: 'Metal con un solo estado: ni romano ni terminación. Óxido de calcio y ya.',
        rel: ['prefijos-griegos', 'estados-oxidacion-frecuentes', 'clasificar-compuesto']
      },
      'hidracidos': {
        t: 'Ácidos sin oxígeno', tema: 'qu23', exam: 'EPN',
        que: 'Son H con un no metal. Tienen dos nombres: uno como gas y otro disueltos en agua.',
        cuando: 'La fórmula es H con F, Cl, Br, I o S, sin oxígeno.',
        como: ['Mira el estado escrito al lado.', '(g), gas: termina en -uro de hidrógeno.', '(ac), en agua: ácido …hídrico.'],
        tabla: { cab: ['Fórmula', 'Como gas', 'En agua'], filas: [[T`$\ce{HCl}$`, 'cloruro de hidrógeno', 'ácido clorhídrico'], [T`$\ce{HF}$`, 'fluoruro de hidrógeno', 'ácido fluorhídrico'], [T`$\ce{HBr}$`, 'bromuro de hidrógeno', 'ácido bromhídrico'], [T`$\ce{H2S}$`, 'sulfuro de dihidrógeno', 'ácido sulfhídrico']] },
        porque: 'Solo al disolverse en agua suelta iones hidrógeno y se comporta como ácido.',
        ejemplo: T`$\ce{HCl(ac)}$ es ácido clorhídrico, el del estómago.`,
        error: T`Llamarlo «ácido clórico». Ese lleva oxígeno: $\ce{HClO3}$.`,
        truco: '-HÍDRICO: solo hidrógeno, sin oxígeno.',
        rel: ['oxacidos', 'acido-a-sal']
      },
      'oxacidos': {
        t: 'Ácidos con oxígeno', tema: 'qu23', exam: 'EPN',
        formula: T`\text{anhídrido} + \ce{H2O} \rightarrow \text{oxácido}`,
        que: 'Son H, un no metal y O. El nombre dice el estado del no metal.',
        cuando: 'La fórmula empieza con H y termina con O.',
        como: ['Halla el número de oxidación del no metal.', 'Mira si es el -oso o el -ico de su tabla.', 'Escribe: ácido + raíz + terminación.'],
        tabla: { cab: ['Fórmula', 'Nombre'], filas: [[T`$\ce{HNO3}$`, 'ácido nítrico'], [T`$\ce{HNO2}$`, 'ácido nitroso'], [T`$\ce{H2SO4}$`, 'ácido sulfúrico'], [T`$\ce{H2SO3}$`, 'ácido sulfuroso'], [T`$\ce{H2CO3}$`, 'ácido carbónico'], [T`$\ce{H3PO4}$`, 'ácido fosfórico'], [T`$\ce{HClO4}$`, 'ácido perclórico']] },
        porque: 'Al juntar un anhídrido con agua, los átomos se suman y sale el ácido.',
        ejemplo: T`$\ce{SO3 + H2O -> H2SO4}$. El azufre vale $+6$ en los dos.`,
        error: T`No simplificar: $\ce{N2O5 + H2O}$ da $\ce{H2N2O6}$, que son dos de $\ce{HNO3}$.`,
        truco: 'Apréndete los de -ico. El de -oso tiene un oxígeno menos.',
        rel: ['oso-ico-no-metales', 'acido-a-sal', 'hidracidos']
      },
      'acido-a-sal': {
        t: 'Del ácido a la sal', tema: 'qu23', exam: 'EPN',
        que: 'Una sal es un ácido que cambió sus H por un metal. El nombre cambia de terminación.',
        cuando: 'Un ácido reacciona con una base, o el nombre termina en -uro, -ito o -ato.',
        como: ['Quita los H del ácido. Cada H que sale deja una carga negativa.', 'Cambia la terminación.', 'Cruza con el metal.'],
        tabla: { cab: ['Ácido', 'Sal', 'Ejemplo'], filas: [['-hídrico', '-uro', 'clorhídrico → cloruro'], ['-oso', '-ito', 'sulfuroso → sulfito'], ['-ico', '-ato', 'sulfúrico → sulfato']] },
        porque: 'El grupo que queda no se rompe: conserva todos sus oxígenos.',
        ejemplo: T`$\ce{H2SO4}$ sin sus dos H es $\ce{SO4^2-}$. Con sodio: $\ce{Na2SO4}$, sulfato de sodio.`,
        error: 'Cambiar el número de oxígenos al quitar el hidrógeno.',
        truco: '«OSO chiquITO, pICO de pATO».',
        rel: ['iones-poliatomicos', 'oxacidos', 'metodo-del-cruce']
      },
      'hidruros-peroxidos': {
        t: 'Hidruros y peróxidos', tema: 'qu23', exam: 'EPN',
        que: 'Son las dos familias donde el H o el O no valen lo de siempre.',
        cuando: 'Ves un metal con H, o un compuesto con un O de más.',
        como: ['Metal con H: el H vale −1. Es un hidruro.', 'Dos O juntos con un metal del grupo 1 o 2, o con H: cada O vale −1. Es un peróxido.'],
        tabla: { cab: ['Fórmula', 'Nombre', 'Dato'], filas: [[T`$\ce{NaH}$`, 'hidruro de sodio', 'H vale −1'], [T`$\ce{CaH2}$`, 'hidruro de calcio', 'H vale −1'], [T`$\ce{Na2O2}$`, 'peróxido de sodio', 'O vale −1'], [T`$\ce{H2O2}$`, 'peróxido de hidrógeno', 'agua oxigenada']] },
        porque: 'Los metales son menos electronegativos que el H: le ceden el electrón. En el peróxido, los dos O están unidos entre sí.',
        ejemplo: T`$\ce{BaO2}$: el bario solo puede ser $+2$. Entonces cada O vale $-1$: es un peróxido.`,
        error: T`Simplificar $\ce{Na2O2}$ a $\ce{NaO}$. El grupo $\ce{O2^2-}$ no se parte.`,
        rel: ['reglas-numero-oxidacion', 'clasificar-compuesto']
      },
      'sales-especiales': {
        t: 'Sales ácidas, básicas y dobles', tema: 'qu23', exam: 'EPN',
        que: 'Son sales con un H, un OH o un metal de más.',
        cuando: 'La fórmula de una sal tiene cuatro elementos.',
        como: ['¿Le queda un H del ácido? Ácida.', '¿Tiene un OH? Básica.', '¿Tiene dos metales? Doble.', '¿Ninguna de las tres? Neutra.'],
        tabla: { cab: ['Tipo', 'Ejemplo', 'Stock', 'Tradicional'], filas: [['Ácida', T`$\ce{NaHCO3}$`, 'hidrogenocarbonato de sodio', 'bicarbonato de sodio'], ['Básica', T`$\ce{Mg(OH)Cl}$`, 'hidroxicloruro de magnesio', 'cloruro básico de magnesio'], ['Doble', T`$\ce{KNaSO4}$`, 'sulfato de potasio y sodio', 'sulfato doble de potasio y sodio']] },
        porque: 'El ácido puede perder solo algunos de sus H. Los que quedan aparecen en el nombre.',
        ejemplo: T`$\ce{H2CO3}$ pierde un H y queda $\ce{HCO3-}$. Con sodio: $\ce{NaHCO3}$.`,
        error: T`Olvidar el H al contar cargas. $\ce{HCO3}$ lleva $1-$, no $2-$.`,
        rel: ['acido-a-sal', 'iones-poliatomicos', 'clasificar-compuesto']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu23: [
        {
          t: 'Número de oxidación: la cuenta que da cero',
          para: 'Sin este número no hay nombres ni balanceo. Es una sola ecuación y siempre es igual.',
          palabras: [['Número de oxidación', 'la carga que tendría un átomo si los electrones del enlace fueran del que más atrae.'], ['Neutro', 'con la carga total en cero.']],
          concreto: {
            t: T`¿Qué número de oxidación tiene el hierro en $\ce{Fe2O3}$?`,
            pasos: [
              p(T`El oxígeno vale $-2$. Hay tres: $3\cdot(-2) = -6$.`, '¿Por qué el oxígeno se pone primero?', 'Casi siempre vale lo mismo. Se empieza por lo que ya se sabe.'),
              p(T`Los dos hierros deben sumar $+6$.`, '¿Por qué tienen que compensar?', 'El compuesto es neutro: todo suma cero.'),
              p(T`Cada hierro: $\dfrac{6}{2} = 3$. Vale $+3$.`, '¿Por qué se divide?', T`Son dos hierros iguales y se reparten el $+6$.`)
            ],
            cierre: T`El hierro vale $+3$.`
          },
          metodo: {
            t: T`Suma de (número $\times$ subíndice) $= 0$ en un compuesto. En un ion, es igual a su carga.`,
            pasos: [
              p(T`Escribe los conocidos: O $-2$, H $+1$, grupo 1 $+1$, grupo 2 $+2$.`, '¿Cuáles son las excepciones?', 'El H vale −1 con metales. El O vale −1 en los peróxidos.'),
              p(T`Llama $x$ al que falta y plantea la suma.`, '¿Qué se olvida más?', 'Multiplicar por el subíndice.'),
              p(T`Despeja $x$.`, '¿Puede salir fracción?', 'En los compuestos comunes, no. Si sale, revisa los subíndices.')
            ],
            conecta: T`En $\ce{Fe2O3}$: $2x + 3(-2) = 0$, y $x = +3$.`
          },
          ejemplo2: {
            cambia: 'ahora es un ion con carga',
            t: T`¿Qué número tiene el azufre en $\ce{SO4^2-}$?`,
            pasos: [
              p(T`$x + 4(-2) = -2$.`, T`¿Por qué no se iguala a $0$?`, T`El ion no es neutro. La suma tiene que dar su carga, $-2$.`),
              p(T`$x = -2 + 8 = 6$. Vale $+6$.`, '¿La carga del ion es la del azufre?', T`No. La carga $2-$ es del grupo entero. El $+6$ es solo del azufre.`)
            ],
            cierre: T`El azufre vale $+6$.`
          },
          error: 'Confundir la carga del ion con el número de oxidación del átomo central.',
          fichas: ['reglas-numero-oxidacion', 'cargas-por-grupo'],
          truco: 'Primero lo que nunca cambia (F, grupo 1, grupo 2), después el H, después el O y al final la x.',
          ahora: { q: T`¿Qué número tiene el nitrógeno en $\ce{HNO3}$?`, sol: [T`$(+1) + x + 3(-2) = 0$.`, T`$x = 6 - 1 = 5$: vale $+5$.`] }
        },
        {
          t: 'Del nombre a la fórmula: el cruce',
          para: 'Con dos iones armas cualquier fórmula. Es la destreza que más se repite en Química.',
          palabras: [['Catión', 'ion positivo. Va primero en la fórmula.'], ['Anión', 'ion negativo. Va después.'], ['Simplificar', 'dividir los dos subíndices para el mismo número.']],
          concreto: {
            t: 'Escribe la fórmula del óxido de aluminio.',
            pasos: [
              p(T`Iones: $\ce{Al^3+}$ y $\ce{O^2-}$.`, '¿De dónde salen las cargas?', 'Del grupo. El aluminio pierde 3 y el oxígeno gana 2.'),
              p(T`Cruza: el $3$ pasa al O y el $2$ pasa al Al.`, '¿Y los signos?', 'No se escriben. En la fórmula van solo los números.')
            ],
            cierre: T`$\ce{Al2O3}$. Revisa: $2\cdot 3 = 6$ y $3\cdot 2 = 6$. Se anulan.`
          },
          metodo: {
            t: 'Escribe los iones, cruza los números, simplifica y revisa que sumen cero.',
            pasos: [
              p('Escribe los dos iones con su carga.', '¿Y si el metal tiene dos estados?', 'El nombre lo dice: un romano, o las terminaciones -oso e -ico.'),
              p('Cruza los números y simplifica.', T`¿Qué hago con un $1$?`, 'No se escribe.'),
              p('Si un grupo se repite, va entre paréntesis.', '¿Por qué?', 'El número de fuera debe multiplicar a todo el grupo.')
            ],
            conecta: T`En $\ce{Al2O3}$ no hay grupos: no lleva paréntesis.`
          },
          ejemplo2: {
            cambia: 'el ion negativo tiene varios átomos',
            t: 'Escribe la fórmula del hidróxido de calcio.',
            pasos: [
              p(T`Iones: $\ce{Ca^2+}$ y $\ce{OH-}$.`, '¿Cuántos OH hacen falta?', T`Dos, para juntar $2-$.`),
              p(T`$\ce{Ca(OH)2}$.`, T`¿Por qué no $\ce{CaOH2}$?`, 'Sin paréntesis, el 2 solo contaría al H. Son dos grupos completos.')
            ],
            cierre: T`$\ce{Ca(OH)2}$.`
          },
          error: T`No simplificar. $\ce{Pb^4+}$ con $\ce{O^2-}$ da $\ce{Pb2O4}$, que se reduce a $\ce{PbO2}$.`,
          fichas: ['metodo-del-cruce', 'aniones-monoatomicos', 'iones-poliatomicos'],
          truco: 'Si las dos cargas son iguales, va uno de cada uno y no se cruza nada.',
          ahora: { q: 'Escribe la fórmula del sulfato de aluminio.', sol: [T`Iones: $\ce{Al^3+}$ y $\ce{SO4^2-}$.`, T`Se cruza, con paréntesis: $\ce{Al2(SO4)3}$.`] }
        },
        {
          t: 'Tres nombres para un mismo compuesto',
          para: 'El examen mezcla los tres sistemas en las opciones. Si dominas uno, los otros se traducen.',
          palabras: [['Sistemática', 'nombre que cuenta átomos con prefijos.'], ['Stock', 'nombre con el estado del metal en números romanos.'], ['Tradicional', 'nombre con -oso e -ico.']],
          concreto: {
            t: T`¿Cómo se llama $\ce{Fe2O3}$ en los tres sistemas?`,
            pasos: [
              p('Familia: metal con oxígeno. Es un óxido.', '¿Para qué empiezo por la familia?', 'Decide la primera palabra del nombre.'),
              p('Sistemática: trióxido de dihierro.', '¿De dónde salen tri y di?', 'De los subíndices: 3 oxígenos y 2 hierros.'),
              p(T`El hierro vale $+3$. Stock: óxido de hierro(III).`, '¿El III son los tres oxígenos?', T`No. Es la carga del hierro. Sale de $2x + 3(-2) = 0$.`),
              p('Tradicional: óxido férrico.', '¿Por qué -ico?', T`El hierro puede ser $+2$ o $+3$. El mayor lleva -ico.`)
            ],
            cierre: 'Trióxido de dihierro, óxido de hierro(III) u óxido férrico.'
          },
          metodo: {
            t: 'Familia, número de oxidación del metal y, al final, el nombre del sistema que piden.',
            pasos: [
              p('Di la familia.', '¿Qué dice la terminación?', 'Óxido, si hay oxígeno solo. -uro, si es un no metal sin oxígeno.'),
              p('Saca el estado del metal.', '¿Siempre hace falta?', 'Solo si el metal tiene más de uno. El calcio siempre es +2: no lleva número.'),
              p('Escribe el nombre en el sistema pedido.', '¿Y si no dicen cuál?', 'Vale cualquiera de los tres. Busca el que esté bien escrito.')
            ],
            conecta: T`$\ce{Fe2O3}$: óxido, $+3$, y de ahí los tres nombres.`
          },
          ejemplo2: {
            cambia: 'cambia solo el estado del hierro',
            t: T`¿Y $\ce{FeO}$?`,
            pasos: [
              p(T`$x + (-2) = 0$: el hierro vale $+2$.`, '¿Qué cambia en el nombre?', 'El romano pasa a (II) y la terminación a -oso.')
            ],
            cierre: 'Monóxido de hierro, óxido de hierro(II) u óxido ferroso.'
          },
          error: T`Escribir óxido de hierro(III) como $\ce{FeO3}$. Las cargas no sumarían cero: $3$ contra $-6$.`,
          fichas: ['tres-nomenclaturas', 'estados-oxidacion-frecuentes', 'prefijos-griegos'],
          truco: 'Prefijo cuenta átomos. Romano dice carga. Oso, menor; ico, mayor.',
          ahora: { q: T`¿Cómo se llama $\ce{CuCl2}$ en Stock y en tradicional?`, sol: [T`$x + 2(-1) = 0$: el cobre vale $+2$, el mayor de sus dos estados.`, 'Cloruro de cobre(II) o cloruro cúprico.'] }
        },
        {
          t: 'Ácidos: con oxígeno y sin oxígeno',
          para: 'Los nombres de las sales salen de los ácidos. Aprende cinco y deduces los demás.',
          palabras: [['Hidrácido', 'ácido sin oxígeno.'], ['Oxácido', 'ácido con oxígeno.'], ['Anhídrido', 'óxido de un no metal.']],
          concreto: {
            t: T`¿Cómo se llama $\ce{H2SO4}$?`,
            pasos: [
              p('Empieza con H y tiene oxígeno: es un oxácido.', '¿Y si no tuviera oxígeno?', 'Terminaría en -hídrico.'),
              p(T`$2(+1) + x + 4(-2) = 0$: el azufre vale $+6$.`, '¿Para qué el número?', 'Para saber si es el estado mayor o el menor.'),
              p(T`$+6$ es el mayor del azufre: -ico.`, '¿Cuál es el menor?', T`El $+4$, que lleva -oso.`)
            ],
            cierre: 'Ácido sulfúrico.'
          },
          metodo: {
            t: 'Sin oxígeno: -hídrico. Con oxígeno: -oso el menor, -ico el mayor. El cloro usa además hipo- y per-.',
            pasos: [
              p('Mira si hay oxígeno.', '¿Qué más miro si no hay?', 'El estado: (g) se llama …uro de hidrógeno, y (ac) se llama ácido …hídrico.'),
              p('Halla el estado del no metal.', '¿Hay un atajo?', 'Sí. Compara con el -ico que ya sabes: un oxígeno menos es -oso.'),
              p('Escribe el nombre.', '¿Cuándo uso hipo y per?', 'Con Cl, Br e I, que tienen cuatro estados: +1, +3, +5 y +7.')
            ],
            conecta: T`$\ce{H2SO4}$ es el -ico de referencia. Los demás del azufre se comparan con él.`
          },
          ejemplo2: {
            cambia: 'tiene un oxígeno menos',
            t: T`¿Y $\ce{H2SO3}$?`,
            pasos: [
              p(T`$2(+1) + x + 3(-2) = 0$: el azufre vale $+4$.`, '¿Qué terminación le toca?', 'Es el menor: -oso.')
            ],
            cierre: 'Ácido sulfuroso.'
          },
          error: T`Decir «ácido clórico» para $\ce{HCl}$. Sin oxígeno es clorhídrico. El clórico es $\ce{HClO3}$.`,
          fichas: ['oxacidos', 'hidracidos', 'oso-ico-no-metales'],
          truco: T`Los cinco de -ico: $\ce{HNO3}$, $\ce{H2SO4}$, $\ce{H2CO3}$, $\ce{H3PO4}$ y $\ce{HClO3}$.`,
          ahora: { q: T`¿Cómo se llaman $\ce{HNO2}$ y $\ce{HClO4}$?`, sol: [T`$\ce{HNO3}$ es nítrico. Un O menos: ácido nitroso.`, T`$\ce{HClO3}$ es clórico. Un O más: ácido perclórico.`] }
        },
        {
          t: 'Del ácido a la sal',
          para: 'Si sabes el ácido, sabes su sal. Solo cambia la terminación.',
          palabras: [['Sal', 'compuesto de un ion positivo (casi siempre un metal) con lo que queda de un ácido.'], ['Oxisal', 'sal que lleva oxígeno.']],
          concreto: {
            t: 'El ácido sulfúrico se junta con sodio. ¿Qué sal se forma?',
            pasos: [
              p(T`Quita los dos H: queda $\ce{SO4^2-}$.`, T`¿Por qué $2-$?`, 'Cada H que sale se va como ion positivo y deja su electrón.'),
              p('-ico cambia a -ato: sulfato.', '¿Cambian los oxígenos?', 'No. El grupo se queda completo.'),
              p(T`Cruza con $\ce{Na+}$: $\ce{Na2SO4}$.`, '¿Por qué dos sodios?', T`Cada uno aporta $1+$ y hacen falta $2+$.`)
            ],
            cierre: T`$\ce{Na2SO4}$, sulfato de sodio.`
          },
          metodo: {
            t: '-hídrico → -uro. -oso → -ito. -ico → -ato.',
            pasos: [
              p('Escribe el ácido.', '¿Y si me dan la sal?', 'Ve al revés: -ato viene de -ico.'),
              p('Quita los H y pon la carga.', '¿Cuánta carga queda?', 'Una negativa por cada H que salió.'),
              p('Cambia la terminación y cruza con el metal.', '¿Se conservan hipo y per?', 'Sí. Perclórico da perclorato.')
            ],
            conecta: T`Sulfúrico, sulfato. Sulfuroso daría sulfito: $\ce{Na2SO3}$.`
          },
          ejemplo2: {
            cambia: 'el ácido no tiene oxígeno',
            t: '¿Qué sal da el ácido clorhídrico con calcio?',
            pasos: [
              p(T`Quita el H: queda $\ce{Cl-}$. -hídrico cambia a -uro: cloruro.`, '¿Por qué -uro?', 'Es la terminación de lo que no lleva oxígeno.'),
              p(T`Cruza con $\ce{Ca^2+}$: $\ce{CaCl2}$.`, '¿Cuántos ácidos se gastaron?', 'Dos: cada uno aporta un cloro.')
            ],
            cierre: T`$\ce{CaCl2}$, cloruro de calcio.`
          },
          error: 'Mezclar -uro con -ato. Sulfuro no lleva oxígeno; sulfato lleva cuatro.',
          fichas: ['acido-a-sal', 'iones-poliatomicos', 'aniones-monoatomicos'],
          truco: '«OSO chiquITO, pICO de pATO».',
          ahora: { q: 'Escribe la fórmula y el nombre de la sal del ácido nítrico con plata.', sol: [T`$\ce{HNO3}$ sin H: $\ce{NO3-}$, nitrato.`, T`Con $\ce{Ag+}$: $\ce{AgNO3}$, nitrato de plata.`] }
        },
        {
          t: 'Sales con algo de más, hidruros y peróxidos',
          para: 'Son las que completan la tabla de nombres. Con una mirada a la fórmula se reconocen.',
          palabras: [['Sal ácida', 'le queda algún H del ácido.'], ['Sal básica', 'tiene un OH.'], ['Sal doble', 'tiene dos metales.']],
          concreto: {
            t: T`¿Qué es $\ce{NaHCO3}$ y cómo se llama?`,
            pasos: [
              p('Tiene metal, no metal y oxígeno: es una oxisal.', '¿Y el H del medio?', 'Es un hidrógeno que el ácido no perdió. Es una sal ácida.'),
              p(T`El ion es $\ce{HCO3-}$.`, T`¿Por qué $1-$ y no $2-$?`, T`$\ce{H2CO3}$ perdió un solo H.`)
            ],
            cierre: 'Hidrogenocarbonato de sodio, o bicarbonato de sodio. El de la cocina.'
          },
          metodo: {
            t: 'Busca en la fórmula lo que sobra: H, OH u otro metal.',
            pasos: [
              p('Cuenta los elementos.', '¿Cuántos son normales en una oxisal?', 'Tres. Con cuatro, algo hay de más.'),
              p('Mira qué es lo de más.', '¿Cómo se nombra?', 'H: hidrogeno- o bi-. OH: hidroxi-. Dos metales: se nombran los dos.'),
              p('Si son solo dos elementos, revisa el H y el O.', '¿Qué busco?', 'Metal con H es hidruro. Metal del grupo 1 o 2 con un O de más es peróxido.')
            ],
            conecta: T`En $\ce{NaHCO3}$ sobra un H: sal ácida.`
          },
          ejemplo2: {
            cambia: 'son solo dos elementos, pero sobra un oxígeno',
            t: T`¿Qué es $\ce{Na2O2}$?`,
            pasos: [
              p(T`Dos sodios suman $+2$. Cada O vale $\dfrac{-2}{2} = -1$.`, T`¿Por qué no $-2$, como siempre?`, 'El sodio solo puede valer +1. El que cede es el oxígeno.'),
              p(T`Con O en $-1$ es un peróxido.`, T`¿Se simplifica a $\ce{NaO}$?`, 'No. Los dos O están unidos entre sí y viajan juntos.')
            ],
            cierre: 'Peróxido de sodio.'
          },
          error: T`Tratar a $\ce{PbO2}$ como peróxido. El plomo sí puede valer $+4$: es óxido de plomo(IV).`,
          fichas: ['sales-especiales', 'hidruros-peroxidos', 'clasificar-compuesto'],
          truco: 'Peróxido: solo con H, grupo 1 o grupo 2. Con los demás metales, casi siempre es un óxido normal.',
          ahora: { q: T`¿Qué tipo de sal es $\ce{Ca(OH)Cl}$ y cómo se llama?`, sol: ['Tiene un OH de más: es una sal básica.', 'Hidroxicloruro de calcio, o cloruro básico de calcio.'] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu23-1': { piden: 'El número de oxidación de un átomo dentro del compuesto.', f: 'reglas-numero-oxidacion', metodo: 'Escribe los que ya sabes, llama x al otro y haz que la suma dé cero.',
        pasos: [p('Multiplica cada número por su subíndice y despeja x.', '¿Por qué la suma da cero?', 'El compuesto es neutro: lo positivo y lo negativo se anulan.')],
        truco: 'El metal es positivo y el no metal, negativo. Eso ya descarta opciones.' },
      'qu23-2': { piden: 'Pasar de carga a número de oxidación, o al revés.', f: 'reglas-numero-oxidacion', metodo: 'En un ion de un solo átomo valen lo mismo. Solo cambia cómo se escriben.',
        pasos: [p('Copia el valor y cambia la escritura.', '¿Cómo se escribe cada uno?', 'La carga, número y signo: 3+. El número de oxidación, signo y número: +3.')],
        truco: 'Carga arriba a la derecha. Número de oxidación encima del símbolo.' },
      'qu23-3': { piden: 'El nombre de un compuesto de dos elementos.', f: 'tres-nomenclaturas', metodo: 'Primero la familia. Después el estado del metal. Al final, el sistema que piden.',
        pasos: [p('Clasifica, halla el estado y busca el nombre en la tabla.', '¿Cuándo va un número romano?', 'Solo si el metal tiene más de un estado posible.')],
        truco: 'Tacha primero las opciones de otra familia: óxido, -uro o hidruro.' },
      'qu23-4': { piden: 'La fórmula, a partir del nombre.', f: 'metodo-del-cruce', metodo: 'Saca los dos iones del nombre, cruza las cargas y simplifica.',
        pasos: [p('Escribe los iones, cruza y revisa que sumen cero.', '¿Y si el nombre lleva prefijos?', 'Entonces no se cruza: di y tri ya dicen los subíndices.')],
        truco: 'Revisa cada opción sumando cargas. La que no dé cero se tacha.' },
      'qu23-5': { piden: 'La familia del compuesto.', f: 'clasificar-compuesto', metodo: 'Mira qué clases de elementos hay: metal, no metal, H y O.',
        pasos: [p('Escribe la fórmula y clasifica cada elemento.', '¿Y si solo dan el nombre?', 'La primera palabra ayuda: óxido, hidróxido, ácido. Las terminaciones -uro, -ito y -ato son de sales.')],
        truco: 'Óxido no es lo mismo que hidróxido. El segundo lleva OH.' },
      'qu23-6': { piden: 'Si un óxido es básico o ácido.', f: 'clasificar-compuesto', metodo: 'Con metal, óxido básico. Con no metal, óxido ácido o anhídrido.',
        pasos: [p('Mira qué acompaña al oxígeno.', '¿Por qué se llaman así?', 'Con agua, los de metal forman hidróxidos, que son bases. Los de no metal forman ácidos.')],
        truco: 'Ubica el elemento en la tabla: izquierda, básico; derecha, ácido.' },
      'qu23-7': { piden: 'Qué significa un prefijo del nombre.', f: 'prefijos-griegos', metodo: 'El prefijo dice cuántos átomos hay del elemento al que va pegado.',
        pasos: [p('Lee el prefijo con la palabra que lo sigue.', '¿Dice algo de la carga?', 'No. Solo cuenta átomos en la fórmula.')],
        truco: 'Escribe la fórmula y compara los subíndices.' },
      'qu23-8': { piden: 'El nombre de un sólido, contando iones en el dibujo.', f: 'metodo-del-cruce', metodo: 'Cuenta cada clase de ion, simplifica la relación y escribe la fórmula.',
        pasos: [p('Cuenta, simplifica y halla la carga del metal.', '¿Por qué se simplifica?', 'El dibujo muestra un pedazo grande. La fórmula dice la relación más pequeña.'), p('Escribe el nombre en el sistema pedido.', '¿Qué dice el número romano?', 'La carga del metal que acabas de hallar.')],
        truco: 'Cuenta todos los de cada clase y divide las dos cantidades para la menor.' },
      'qu23-9': { piden: 'El número de oxidación dentro de un ion.', f: 'reglas-numero-oxidacion', metodo: 'Igual que en un compuesto, pero la suma da la carga del ion y no cero.',
        pasos: [p('Plantea la suma igual a la carga y despeja.', '¿Qué pasa si igualo a cero?', 'Te equivocas justo en el valor de la carga. Esa opción suele estar puesta.')],
        truco: 'Escribe primero «= carga» a la derecha. Después llena la izquierda.' },
      'qu23-10': { piden: 'El nombre o la fórmula de un compuesto de no metales.', f: 'prefijos-griegos', metodo: 'Cada prefijo es un subíndice. Se lee el segundo elemento primero.',
        pasos: [p('Traduce los prefijos a números, o al revés.', '¿En qué orden se escribe la fórmula?', 'Al revés que el nombre: «trióxido de difósforo» se escribe con el fósforo delante.')],
        truco: 'Nitrógeno con tres H es amoníaco. Fósforo con tres H, fosfina. Carbono con cuatro, metano.' },
      'qu23-11': { piden: 'El nombre de un hidróxido, un ácido o una sal con oxígeno.', f: 'iones-poliatomicos', metodo: 'Reconoce el grupo de átomos (OH, NO₃, SO₄…) y después el estado del metal.',
        pasos: [p('Separa la fórmula en dos iones y nómbralos.', '¿Qué dice la sistemática?', 'Cuenta los oxígenos y pone el estado del átomo central: tetraoxosulfato(VI).')],
        truco: 'El romano de la Stock es del metal. El de la sistemática, del átomo central.' },
      'qu23-12': { piden: 'La fórmula de un hidróxido, un ácido o una sal con oxígeno.', f: 'iones-poliatomicos', metodo: 'Traduce cada mitad del nombre a un ion y cruza las cargas.',
        pasos: [p('Escribe los dos iones y cruza.', '¿Cuándo va paréntesis?', 'Cuando el grupo de varios átomos se repite.')],
        truco: '-ito tiene un oxígeno menos que -ato y la misma carga.' },
      'qu23-13': { piden: 'La fórmula o el nombre de un ion de varios átomos.', f: 'iones-poliatomicos', metodo: 'Parte del -ato que ya sabes. Quita un O para -ito. Cada H que agregas baja la carga en uno.',
        pasos: [p('Compara con el ion de referencia.', '¿Por qué el H baja la carga?', 'Trae una carga positiva que anula una negativa.')],
        truco: 'Revisa fórmula y carga por separado. Muchas opciones aciertan solo una.' },
      'qu23-14': { piden: 'Pasar entre -oso o -ico y los números romanos.', f: 'estados-oxidacion-frecuentes', metodo: 'Recuerda los dos estados del metal. El menor es -oso y el mayor, -ico.',
        pasos: [p('Escribe los dos estados y elige.', '¿Es -oso siempre +2?', 'No. En el cobre y el mercurio, el menor es +1.')],
        truco: 'Aprende tres parejas: hierro 2 y 3, cobre 1 y 2, plomo y estaño 2 y 4.' },
      'qu23-15': { piden: 'El nombre o la fórmula de un ácido, según su estado.', f: 'hidracidos', metodo: 'Sin oxígeno, mira si es gas o está en agua. Con oxígeno, decide entre -oso e -ico.',
        pasos: [p('Mira si hay oxígeno y qué dice el paréntesis.', '¿Qué significan (g) y (ac)?', 'Gas y disuelto en agua. Solo el disuelto se llama ácido.')],
        truco: '-hídrico no lleva oxígeno. -oso e -ico, sí.' },
      'qu23-16': { piden: 'La fórmula de un pariente del cloro, con hipo, oso, ico o per.', f: 'oso-ico-no-metales', metodo: 'Ordena los cuatro por oxígenos: 1 hipo…oso, 2 …oso, 3 …ico, 4 per…ico.',
        pasos: [p('Ubica el que dan y muévete en la escalera.', '¿Cambia la carga?', 'No. Los cuatro iones llevan 1−. Solo cambia el número de O.')],
        truco: 'Escribe la fila: ClO, ClO₂, ClO₃, ClO₄. Hipoclorito, clorito, clorato, perclorato.' },
      'qu23-17': { piden: 'La fórmula del compuesto que forma el elemento marcado.', f: 'metodo-del-cruce', metodo: 'Del grupo sale la carga. Después se cruza.',
        pasos: [p('Lee el grupo, escribe el ion y cruza.', '¿Cómo saco la carga de un no metal?', 'Grupo menos 18. El grupo 16 da 2−.')],
        truco: 'Halla solo la carga: con eso ya sabes cuántos hacen falta de cada uno.' },
      'qu23-18': { piden: 'El nombre de una sal, a partir de su dibujo.', f: 'iones-poliatomicos', metodo: 'Reconoce cada grupo por sus átomos. Después cuenta cuántos hay de cada uno.',
        pasos: [p('Identifica los iones, cuenta y halla la carga del metal.', '¿Cómo reconozco el grupo?', 'Cuenta sus oxígenos: uno con H es hidróxido, tres con N es nitrato, cuatro con S es sulfato.'), p('Escribe el nombre pedido.', '¿Cómo reviso?', 'Suma las cargas de todos: tiene que dar cero.')],
        truco: 'Con el grupo reconocido, tacha las opciones que nombran otro.' },
      'qu23-19': { piden: 'La fórmula, con el método del cruce.', f: 'metodo-del-cruce', metodo: 'Iones con sus cargas, cruce, simplificación y paréntesis si hace falta.',
        pasos: [p('Haz los cuatro pasos en orden.', '¿Cuándo se simplifica?', 'Cuando los dos subíndices se dividen para el mismo número, como 2 y 2.')],
        truco: 'Cargas iguales, uno a uno. Es la trampa más común.' },
      'qu23-20': { piden: 'El nombre de una sal con cuatro elementos.', f: 'sales-especiales', metodo: 'Busca lo que hay de más: un H, un OH o un segundo metal.',
        pasos: [p('Reconoce el tipo y nombra lo que sobra.', '¿Cómo entra en el nombre?', 'H: hidrogeno- o bi-. OH: hidroxi- o «básico». Dos metales: «doble», o los dos nombres.')],
        truco: 'Marca en la fórmula el H, el OH o el segundo metal antes de leer las opciones.' },
      'qu23-21': { piden: 'La fórmula de una sal ácida, básica o doble.', f: 'sales-especiales', metodo: 'Escribe cada ion que menciona el nombre y ajusta hasta que sume cero.',
        pasos: [p('Traduce el nombre a iones y equilibra las cargas.', '¿Qué carga lleva el bicarbonato?', 'Una negativa. El carbonato tiene dos y el H anula una.')],
        truco: 'bi- significa «con un H», no «dos».' },
      'qu23-22': { piden: 'La afirmación cierta sobre dos compuestos del mismo metal.', f: 'estados-oxidacion-frecuentes', metodo: 'Halla el estado del metal en cada uno y compáralos.',
        pasos: [p('Plantea la suma en los dos.', '¿Qué me dice la comparación?', 'El de número menor lleva -oso. El de número mayor, -ico.'), p('Une cada estado con sus nombres.', '¿Qué reviso en las opciones?', 'Que el número, el romano y la terminación coincidan entre sí.')],
        truco: 'El compuesto con más átomos del no metal tiene el metal en el estado mayor.' },
      'qu23-23': { piden: 'El tipo de sal.', f: 'sales-especiales', metodo: 'Con H del ácido, ácida. Con OH, básica. Con dos metales, doble. Sin nada de eso, neutra.',
        pasos: [p('Escribe la fórmula y busca lo que sobra.', '¿Qué separa a la sal binaria de la oxisal?', 'El oxígeno. La binaria termina en -uro; la oxisal, en -ato o -ito.')],
        truco: 'Dos elementos: binaria. Tres con O: oxisal. Cuatro: mira qué sobra.' },
      'qu23-24': { piden: 'La casilla con el nombre equivocado.', f: 'tres-nomenclaturas', metodo: 'Revisa fila por fila: familia, estado y los tres nombres.',
        pasos: [p('Halla el estado en la fila sospechosa.', '¿Por dónde empiezo?', 'Por los números romanos y las terminaciones: ahí se esconde casi siempre el error.'), p('Compara con la tabla corregida.', '¿Y si dos casillas parecen mal?', 'Solo hay una. Quizá una de ellas es otro nombre también correcto.')],
        truco: 'Las casillas de una fila deben decir lo mismo. La que discrepa es la errónea.' },
      'qu23-25': { piden: 'El mismo compuesto, con el nombre de otro sistema.', f: 'tres-nomenclaturas', metodo: 'Saca el estado del metal del nombre que dan. Después escríbelo en el otro sistema.',
        pasos: [p('Pasa la terminación o el romano a un número.', '¿Para qué escribir la fórmula?', 'Sirve de puente y de comprobación.'), p('Escribe el nombre nuevo.', '¿Qué parte no cambia?', 'La primera palabra: cloruro sigue siendo cloruro.')],
        truco: 'Tacha las opciones que cambian la familia o el metal.' },
      'qu23-26': { piden: 'El número de oxidación del átomo del medio.', f: 'reglas-numero-oxidacion', metodo: 'Fija los de los extremos: metal o H, y O. La suma total da cero.',
        pasos: [p('Escribe la suma con los subíndices y despeja.', '¿Qué hago con los paréntesis?', 'Multiplica todo lo de adentro por el número de fuera.')],
        truco: 'Atajo: dos por cada O, menos lo que aportan los metales o los H.' },
      'qu23-27': { piden: 'La sal que sale de un ácido.', f: 'acido-a-sal', metodo: 'Quita los H, cambia la terminación y cruza con el metal.',
        pasos: [p('Escribe el ion que queda y crúzalo.', '¿Qué terminación le toca?', '-hídrico da -uro. -oso da -ito. -ico da -ato.')],
        truco: '«OSO chiquITO, pICO de pATO».' },
      'qu23-28': { piden: 'Otro compuesto con el metal en el mismo estado.', f: 'metodo-del-cruce', metodo: 'Saca la carga del metal en el primero. Crúzala con el nuevo ion.',
        pasos: [p('Halla la carga y haz el cruce.', '¿Puedo copiar los subíndices del primero?', 'No. El ion negativo cambió y quizá su carga también.'), p('Revisa los dos nombres.', '¿Qué debe coincidir?', 'El romano del metal: es el mismo en los dos.')],
        truco: 'Anota solo la carga del metal y olvida el primer compuesto.' }
    }
  });
})(window);
