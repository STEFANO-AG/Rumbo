/* Rumbo · Química, Unidad 3, segunda parte (qu34–qu35): lecciones, fichas y explicaciones paso a paso. Formato: guia.js y
 * GUIA-EXPLICACIONES.md. Va después de guia.js. T es String.raw: en estos textos, el TeX se escribe con una sola barra. */
(function (W) {
  'use strict';
  const T = String.raw, G = W.RUMBO_GUIA;
  if (!G) { console.error('Rumbo: qui-guia-u3b.js necesita guia.js antes en index.html.'); return; }
  const p = (t, q, r) => ({ t, por: [q, r] });

  G.add('qui', {
    // ---------- Fichas ----------
    fichas: {
      'contar-regiones': {
        t: 'Contar regiones de electrones', tema: 'qu34', exam: 'EPN',
        formula: T`\text{regiones} = \text{átomos unidos al centro} + \text{pares libres del centro}`,
        que: 'Es el primer paso para saber la forma de una molécula.',
        cuando: 'Piden geometría, ángulo o polaridad.',
        como: ['Dibuja la estructura de Lewis.', 'Cuenta los átomos unidos al centro. Un doble o un triple cuenta como uno.', 'Suma los pares libres del centro.'],
        porque: 'Cada grupo de electrones empuja a los demás. Un doble empuja en una sola dirección, igual que un simple.',
        ejemplo: T`$\ce{CO2}$: dos átomos y ningún par libre, $2$ regiones. $\ce{H2O}$: dos átomos y dos pares, $2 + 2 = 4$.`,
        error: 'Contar un doble como dos regiones, o sumar los pares libres de los átomos de afuera.',
        rel: ['geometria-rpecv', 'metodo-lewis', 'angulos-pares-libres']
      },
      'geometria-rpecv': {
        t: 'Tabla de formas de las moléculas', tema: 'qu34', exam: 'EPN',
        que: 'Une las regiones del centro con la forma y el ángulo. A es el centro, X un átomo unido y E un par libre.',
        cuando: 'Ya contaste las regiones y necesitas la forma.',
        como: ['Busca el número de regiones.', 'Busca cuántas son pares libres.', 'Lee la forma: solo describe los átomos.'],
        tabla: { cab: ['Tipo', 'Regiones', 'Forma', 'Ángulo', 'Ejemplo'], filas: [['AX₂', '2', 'lineal', '180°', T`$\ce{CO2}$`], ['AX₃', '3', 'trigonal plana', '120°', T`$\ce{BF3}$`], ['AX₂E', '3', 'angular', 'casi 120°', T`$\ce{SO2}$`], ['AX₄', '4', 'tetraédrica', '109,5°', T`$\ce{CH4}$`], ['AX₃E', '4', 'piramidal trigonal', '107°', T`$\ce{NH3}$`], ['AX₂E₂', '4', 'angular', '104,5°', T`$\ce{H2O}$`], ['AX₅', '5', 'bipiramidal trigonal', '90° y 120°', T`$\ce{PCl5}$`], ['AX₄E', '5', 'balancín', 'casi 90° y 120°', T`$\ce{SF4}$`], ['AX₃E₂', '5', 'forma de T', 'casi 90°', T`$\ce{ClF3}$`], ['AX₂E₃', '5', 'lineal', '180°', T`$\ce{XeF2}$`], ['AX₆', '6', 'octaédrica', '90°', T`$\ce{SF6}$`], ['AX₅E', '6', 'piramidal cuadrada', 'casi 90°', T`$\ce{BrF5}$`], ['AX₄E₂', '6', 'plana cuadrada', '90°', T`$\ce{XeF4}$`]] },
        porque: 'Los pares de electrones se repelen y se colocan lo más lejos posible unos de otros.',
        ejemplo: T`$\ce{NH3}$: tres átomos y un par libre, $\text{AX}_3\text{E}$. Es piramidal trigonal.`,
        error: 'Dar la forma de las regiones en vez de la forma de los átomos. El agua tiene 4 regiones y es angular.',
        truco: 'Aprende primero las seis de arriba. Las otras siete son las de centro grande.',
        rel: ['contar-regiones', 'angulos-pares-libres', 'molecula-polar']
      },
      'angulos-pares-libres': {
        t: 'Los pares libres cierran el ángulo', tema: 'qu34', exam: 'EPN',
        que: 'Con las mismas regiones, más pares libres dan un ángulo más pequeño.',
        cuando: 'Comparas ángulos o explicas por qué uno es menor que el ideal.',
        como: ['Cuenta las regiones. Más regiones, menor ángulo ideal.', '¿Tienen las mismas? El que tiene más pares libres es más cerrado.'],
        tabla: { cab: ['Molécula', 'Regiones', 'Pares libres', 'Ángulo'], filas: [[T`$\ce{CH4}$`, '4', '0', '109,5°'], [T`$\ce{NH3}$`, '4', '1', '107°'], [T`$\ce{H2O}$`, '4', '2', '104,5°']] },
        porque: 'Un par libre lo sujeta un solo núcleo: ocupa más espacio y empuja a los enlaces.',
        ejemplo: T`$\ce{SO3}$ mide $120^\circ$ y $\ce{SO2}$, $119^\circ$. El $\ce{SO2}$ tiene un par libre.`,
        error: 'Compararlos cuando el número de regiones es distinto. Primero mandan las regiones.',
        truco: 'El par libre es el pasajero que abre las piernas en el bus: a los demás les queda menos sitio.',
        rel: ['contar-regiones', 'geometria-rpecv']
      },
      'molecula-polar': {
        t: '¿La molécula es polar?', tema: 'qu34', exam: 'EPN',
        que: 'Una molécula es polar si los tirones de sus enlaces no se cancelan.',
        cuando: 'Piden polaridad, o la necesitas para fuerzas, solubilidad o ebullición.',
        como: ['¿Tiene enlaces polares? Si no, es no polar.', '¿Los átomos de afuera son todos iguales y el centro no tiene pares libres? No polar.', '¿Hay átomos distintos? Polar.', '¿Hay pares libres en el centro? Casi siempre polar.'],
        porque: 'Cada enlace polar jala hacia un lado. Si jalan parejo en sentidos opuestos, el resultado es cero.',
        ejemplo: T`$\ce{CO2}$ es lineal: los dos tirones se anulan y es no polar. $\ce{H2O}$ es angular: es polar.`,
        error: 'Creer que con enlaces polares la molécula siempre es polar.',
        truco: 'Excepciones con pares libres y no polares: las lineales de 5 regiones y las planas cuadradas, como el XeF₂ y el XeF₄.',
        rel: ['enlace-polar', 'geometria-rpecv', 'fuerzas-intermoleculares', 'semejante-disuelve']
      },
      'fuerzas-intermoleculares': {
        t: 'Fuerzas entre moléculas', tema: 'qu35', exam: 'EPN',
        que: 'Son las atracciones entre una molécula y sus vecinas. Son mucho más débiles que un enlace.',
        cuando: 'Piden qué fuerzas hay, o comparan ebullición, volatilidad o solubilidad.',
        como: ['Pon London siempre: la tienen todas.', '¿La molécula es polar? Agrega dipolo-dipolo.', '¿Tiene un H unido a F, O o N? Agrega puente de hidrógeno.'],
        tabla: { cab: ['Fuerza', 'Quién la tiene', 'Ejemplo'], filas: [['London', 'todas; crece con el número de electrones', T`$\ce{CH4}$, $\ce{I2}$`], ['Dipolo-dipolo', 'moléculas polares', T`$\ce{HCl}$, $\ce{SO2}$`], ['Puente de hidrógeno', 'H unido a F, O o N', T`$\ce{H2O}$, $\ce{NH3}$`], ['Ion-dipolo', 'un ion con una molécula polar', T`$\ce{Na+}$ en agua`]] },
        porque: 'Todas son atracciones entre cargas opuestas, aunque sean cargas pequeñas o de un instante.',
        ejemplo: T`$\ce{HCl}$: London y dipolo-dipolo. No tiene puentes: su H está unido a Cl.`,
        error: 'Creer que London es solo de las no polares. La tienen todas.',
        rel: ['puente-hidrogeno', 'molecula-polar', 'comparar-ebullicion']
      },
      'puente-hidrogeno': {
        t: 'Puente de hidrógeno', tema: 'qu35', exam: 'EPN',
        que: 'Es la atracción entre dos moléculas: una pone un H unido a F, O o N; la otra, un par libre de F, O o N.',
        cuando: 'La molécula tiene grupos O–H, N–H o F–H.',
        como: ['Dibuja la molécula.', 'Busca un H pegado directamente a F, O o N.', 'Entre dos sustancias: una pone ese H y la otra el par libre.'],
        porque: 'Esos tres átomos jalan tanto que dejan al H casi sin electrones. Por eso atrae al vecino.',
        ejemplo: T`El etanol, $\ce{C2H5OH}$, tiene un O–H: forma puentes. El metano no: su H está unido a C.`,
        error: T`Verlo en $\ce{HCHO}$ porque tiene H y O. Ahí los H están unidos al carbono.`,
        truco: 'El puente va por FON-o: F, O, N. Y va ENTRE moléculas, no dentro.',
        rel: ['fuerzas-intermoleculares', 'comparar-ebullicion']
      },
      'comparar-ebullicion': {
        t: 'Quién hierve a más temperatura', tema: 'qu35', exam: 'EPN',
        que: 'Una secuencia de preguntas para ordenar puntos de ebullición.',
        cuando: 'Comparas ebullición, volatilidad o estado físico.',
        como: ['¿Hay alguna iónica? Es la más alta, por mucho.', '¿Alguna tiene puentes de H y las demás son de tamaño parecido? Gana esa.', '¿Una tiene muchos más electrones? Suele ganar esa.', '¿Tamaños parecidos? Gana la polar.'],
        tabla: { cab: ['Comparación', 'Quién gana', 'Por qué'], filas: [[T`$\ce{I2}$ y $\ce{F2}$`, T`$\ce{I2}$`, 'más electrones'], [T`$\ce{H2O}$ y $\ce{H2S}$`, T`$\ce{H2O}$`, 'puentes de H'], [T`$\ce{CCl4}$ y $\ce{CHCl3}$`, T`$\ce{CCl4}$`, 'más electrones, aunque no es polar']] },
        porque: 'Hervir es separar moléculas. Cuanto más se atraen, más calor hace falta.',
        ejemplo: T`$\ce{H2O}$ hierve a $100\,^{\circ}\mathrm{C}$ y $\ce{H2S}$ a $-60$, aunque el $\ce{H2S}$ pesa casi el doble.`,
        error: 'Aplicar «polar gana» sin mirar el tamaño.',
        truco: 'Volátil es lo contrario: hierve bajo y se evapora rápido.',
        rel: ['fuerzas-intermoleculares', 'puente-hidrogeno', 'molecula-polar']
      },
      'semejante-disuelve': {
        t: 'Semejante disuelve a semejante', tema: 'qu35', exam: 'EPN',
        que: 'Lo polar se disuelve en lo polar. Lo no polar, en lo no polar.',
        cuando: 'Preguntan qué se disuelve en agua o en un disolvente como el CCl₄.',
        como: ['Decide si el disolvente es polar. El agua lo es.', 'Decide si la sustancia es polar o iónica.', '¿Coinciden? Se disuelve.'],
        porque: 'Para mezclarse, las moléculas deben atraerse entre sí tanto como se atraían antes.',
        ejemplo: 'El aceite no se mezcla con el agua: uno es no polar y la otra, polar.',
        error: T`Creer que toda sal se disuelve en agua. El $\ce{AgCl}$ casi no se disuelve.`,
        truco: 'El agua orienta su oxígeno hacia los iones positivos y sus hidrógenos hacia los negativos.',
        rel: ['molecula-polar', 'fuerzas-intermoleculares', 'propiedades-ionicos']
      }
    },

    // ---------- Lecciones ----------
    lecciones: {
      qu34: [
        {
          t: 'De los pares de electrones a la forma',
          para: 'La forma decide casi todo: el olor, si se disuelve, a qué temperatura hierve. Y se deduce contando.',
          palabras: [['Región', 'un átomo unido al centro o un par libre del centro.'], ['RPECV', 'la idea de que los pares de electrones se repelen y se alejan.'], ['Geometría molecular', 'la forma que dibujan los átomos.']],
          concreto: {
            t: 'Ata globos por el nudo. ¿Cómo se acomodan 2, 3 y 4?',
            pasos: [
              p('Dos globos quedan en línea recta.', '¿Por qué?', 'Es lo más lejos que pueden estar: 180°.'),
              p('Tres forman un triángulo plano. Cuatro, un trípode con uno arriba.', '¿Por qué cuatro no quedan planos?', T`En un plano quedarían a $90^\circ$. En el espacio llegan a $109{,}5^\circ$.`)
            ],
            cierre: 'Los pares de electrones hacen lo mismo alrededor del átomo central.'
          },
          metodo: {
            t: 'Lewis → regiones → forma. Un doble cuenta como una región.',
            pasos: [
              p('Dibuja la estructura de Lewis.', '¿Para qué?', 'Para ver los pares libres del centro. En la fórmula no se ven.'),
              p('Cuenta átomos unidos más pares libres del centro.', '¿Y los pares de los átomos de afuera?', 'No cuentan para la forma.'),
              p('Busca la forma en la tabla.', '¿Los pares libres se ven en la forma?', 'No. Empujan, pero la forma se nombra solo con los átomos.')
            ],
            conecta: '2 regiones, recta. 3, triángulo. 4, tetraedro.'
          },
          ejemplo2: {
            cambia: 'el centro tiene pares libres',
            t: T`¿Qué forma tiene el agua?`,
            pasos: [
              p(T`El O tiene $2$ átomos unidos y $2$ pares libres: $4$ regiones.`, '¿Es tetraédrica?', 'Las regiones sí. La molécula no: solo se ven dos H.'),
              p('Los dos H quedan en ángulo.', T`¿Por qué no en línea, como en $\ce{CO2}$?`, 'Los pares libres empujan a los enlaces hacia un lado.')
            ],
            cierre: T`Es angular, con $104{,}5^\circ$.`
          },
          error: T`Olvidar los pares libres. Sin ellos, el $\ce{NH3}$ sería plano, y no lo es.`,
          fichas: ['contar-regiones', 'geometria-rpecv', 'metodo-lewis'],
          truco: T`Hazlo con el cuerpo: brazos abiertos, $\ce{CO2}$. Brazos caídos, $\ce{H2O}$. Trípode, $\ce{NH3}$.`,
          ahora: { q: T`¿Qué forma tiene el $\ce{PCl3}$?`, sol: [T`P: $3$ átomos unidos y $1$ par libre. Son $4$ regiones.`, 'Piramidal trigonal, como el amoníaco.'] }
        },
        {
          t: 'Ángulos: quién aprieta más',
          para: 'Comparar ángulos es una pregunta corta con una regla de dos pasos.',
          palabras: [['Ángulo de enlace', 'la abertura entre dos enlaces del mismo átomo.'], ['Ángulo ideal', 'el que habría sin pares libres.']],
          concreto: {
            t: T`$\ce{CH4}$, $\ce{NH3}$ y $\ce{H2O}$ tienen $4$ regiones. ¿Por qué sus ángulos son distintos?`,
            pasos: [
              p(T`Pares libres: $0$, $1$ y $2$.`, '¿Qué hace un par libre?', 'Ocupa más espacio que un enlace y empuja a los demás.'),
              p(T`Ángulos: $109{,}5^\circ$, $107^\circ$ y $104{,}5^\circ$.`, '¿Cuál es el patrón?', 'Cada par libre cierra el ángulo un poco más.')
            ],
            cierre: 'Más pares libres, ángulo más cerrado.'
          },
          metodo: {
            t: 'Primero, regiones: más regiones, menor ángulo. Si empatan, pares libres.',
            pasos: [
              p('Cuenta las regiones de cada una.', '¿Qué ángulo da cada número?', T`$2$: $180^\circ$. $3$: $120^\circ$. $4$: $109{,}5^\circ$. $6$: $90^\circ$.`),
              p('Si empatan, compara pares libres.', '¿Siempre cierran?', 'Casi siempre. En XeF₂ y XeF₄ los pares libres se compensan y el ángulo no cambia.')
            ],
            conecta: 'Las tres empatan en regiones: deciden los pares libres.'
          },
          ejemplo2: {
            cambia: 'las regiones son distintas',
            t: T`¿Cuál tiene mayor ángulo, $\ce{BF3}$ o $\ce{NH4+}$?`,
            pasos: [
              p(T`$\ce{BF3}$ tiene $3$ regiones y $\ce{NH4+}$, $4$.`, '¿Miro los pares libres?', 'No hace falta. Ya hay diferencia en las regiones.')
            ],
            cierre: T`$\ce{BF3}$: $120^\circ$ contra $109{,}5^\circ$.`
          },
          error: 'Contar un doble enlace como dos regiones. Empuja en una sola dirección.',
          fichas: ['angulos-pares-libres', 'geometria-rpecv'],
          truco: '180, 120, 109,5, 90: a más vecinos, menos sitio.',
          ahora: { q: T`Ordena de menor a mayor ángulo: $\ce{H2O}$, $\ce{CO2}$, $\ce{CH4}$.`, sol: [T`$\ce{CO2}$ tiene $2$ regiones: $180^\circ$, el mayor.`, T`Las otras tienen $4$ y el agua lleva pares libres: $\ce{H2O} < \ce{CH4} < \ce{CO2}$.`] }
        },
        {
          t: '¿Se cancelan los tirones?',
          para: 'La polaridad de la molécula se usa en todo el tema siguiente. Es la bisagra de la unidad.',
          palabras: [['Dipolo de enlace', 'el tirón de un enlace polar. Se dibuja como una flecha hacia el que más jala.'], ['Simétrica', 'igual por todos los lados.']],
          concreto: {
            t: T`$\ce{CO2}$ y $\ce{H2O}$ tienen dos enlaces polares cada una. ¿Las dos son polares?`,
            pasos: [
              p(T`$\ce{CO2}$ es recta: los oxígenos jalan en sentidos opuestos.`, '¿Qué queda?', 'Nada. Es un juego de la cuerda empatado.'),
              p(T`$\ce{H2O}$ es angular: los dos tirones van hacia el oxígeno.`, '¿Se cancelan?', 'No. Los dos apuntan al mismo lado y se suman.')
            ],
            cierre: T`$\ce{CO2}$ es no polar y $\ce{H2O}$ es polar.`
          },
          metodo: {
            t: 'Dos preguntas: ¿hay enlaces polares? ¿Se cancelan?',
            pasos: [
              p('Si no hay enlaces polares, no es polar.', '¿Un ejemplo?', T`$\ce{Cl2}$ y $\ce{N2}$: átomos iguales.`),
              p('Si todos los vecinos son iguales y no hay pares libres en el centro, se cancelan.', '¿Por qué?', 'La forma es pareja en todas las direcciones.'),
              p('Si hay vecinos distintos o pares libres, casi siempre es polar.', '¿Cuál es la excepción?', 'Cuando los pares libres quedan uno frente a otro, como en XeF₄.')
            ],
            conecta: T`$\ce{CO2}$: vecinos iguales y sin pares libres. $\ce{H2O}$: con pares libres.`
          },
          ejemplo2: {
            cambia: 'la forma es la misma, pero un vecino es distinto',
            t: T`$\ce{CCl4}$ es no polar. ¿Y $\ce{CHCl3}$?`,
            pasos: [
              p('Las dos son tetraédricas.', '¿No alcanza la forma para decidir?', 'No. También importa que los vecinos sean iguales.'),
              p('Un H jala distinto que un Cl.', '¿Qué pasa con la suma?', 'Ya no da cero: queda un tirón hacia los cloros.')
            ],
            cierre: T`$\ce{CHCl3}$ es polar.`
          },
          error: 'Creer que tener enlaces polares hace polar a la molécula.',
          fichas: ['molecula-polar', 'enlace-polar', 'geometria-rpecv'],
          truco: 'Imagina a los vecinos jalando cuerdas atadas al centro. ¿El centro se mueve? Polar.',
          ahora: { q: T`¿Es polar $\ce{BF3}$? ¿Y $\ce{NH3}$?`, sol: [T`$\ce{BF3}$: tres vecinos iguales, sin pares libres. No polar.`, T`$\ce{NH3}$: tiene un par libre en el N. Polar.`] }
        }
      ],
      qu35: [
        {
          t: 'Dentro de la molécula y entre moléculas',
          para: 'Es la confusión más común de toda la Química. Si la aclaras, el tema entero se vuelve corto.',
          palabras: [['Enlace', 'une átomos DENTRO de una molécula. Es fuerte.'], ['Fuerza intermolecular', 'atrae a una molécula con otra. Es débil.']],
          concreto: {
            t: 'Hierves agua. ¿Qué se separa?',
            pasos: [
              p('El vapor sigue siendo agua.', '¿Cómo lo sé?', 'Si acercas una tapa fría, vuelven a salir gotas de agua.'),
              p('Se separaron las moléculas unas de otras.', '¿Se rompió algún enlace O–H?', 'Ninguno. Romperlos cuesta más de veinte veces más energía.')
            ],
            cierre: 'Se vencen las fuerzas entre moléculas. Cada molécula queda entera.'
          },
          metodo: {
            t: 'Pregunta siempre: ¿esto pasa dentro de una molécula o entre dos?',
            pasos: [
              p('Dibuja dos moléculas, no una.', '¿Por qué dos?', 'Con una sola no puedes marcar lo que hay entre ellas.'),
              p('Marca los enlaces con rayas y las fuerzas con puntos.', '¿Dónde va el puente de hidrógeno?', 'Entre las dos moléculas, con puntos.'),
              p('Cambio de estado: se tocan los puntos. Reacción: se rompen las rayas.', '¿Derretir es igual que hervir?', 'Sí: tampoco rompe enlaces.')
            ],
            conecta: 'Agua que hierve: se borran los puntos y quedan las rayas.'
          },
          ejemplo2: {
            cambia: 'ahora se rompen las rayas',
            t: T`Pasas corriente por el agua y salen $\ce{H2}$ y $\ce{O2}$. ¿Qué se rompió?`,
            pasos: [
              p('Aparecen sustancias nuevas.', '¿Qué tuvo que pasar?', 'Se rompieron los enlaces O–H y se formaron otros.')
            ],
            cierre: 'Los enlaces. Es un cambio químico, no de estado.'
          },
          error: 'Marcar como puente de hidrógeno el enlace O–H de la misma molécula.',
          fichas: ['fuerzas-intermoleculares', 'enlace-covalente', 'cambio-fisico-quimico'],
          truco: 'Hervir separa moléculas, no las rompe.',
          ahora: { q: T`Al hervir $\ce{CH4}$ líquido, ¿qué hay en el gas: $\ce{CH4}$, o C y H sueltos?`, sol: [T`$\ce{CH4}$, con sus cuatro enlaces enteros.`] }
        },
        {
          t: 'Las tres fuerzas, en orden',
          para: 'Con tres preguntas sabes qué fuerzas tiene cualquier sustancia.',
          palabras: [['London', 'atracción de un instante. La tienen todas las moléculas.'], ['Dipolo-dipolo', 'atracción entre moléculas polares.'], ['Puente de hidrógeno', 'la más fuerte de las tres. Necesita un H unido a F, O o N.']],
          concreto: {
            t: T`¿Qué fuerzas hay entre moléculas de $\ce{HCl}$?`,
            pasos: [
              p('London: sí, como siempre.', '¿Por qué todas la tienen?', 'Los electrones se mueven y por un instante se cargan más de un lado.'),
              p('Dipolo-dipolo: sí, es polar.', '¿Cómo lo supe?', 'Son dos átomos distintos: el Cl jala más.'),
              p('Puente de hidrógeno: no.', '¿No tiene H?', 'Tiene, pero unido a Cl. Tiene que estar unido a F, O o N.')
            ],
            cierre: 'London y dipolo-dipolo.'
          },
          metodo: {
            t: 'London siempre. ¿Polar? Dipolo-dipolo. ¿H con F, O o N? Puente.',
            pasos: [
              p('Escribe London sin pensar.', '¿Cuándo es fuerte?', 'Cuando la molécula tiene muchos electrones.'),
              p('Decide si es polar.', '¿Cómo?', 'Con la forma: ¿se cancelan los tirones?'),
              p('Busca un O–H, N–H o F–H.', '¿Alcanza con que haya H y O en la fórmula?', 'No. Tienen que estar unidos entre sí.')
            ],
            conecta: T`$\ce{HCl}$: sí, sí, no.`
          },
          ejemplo2: {
            cambia: 'tiene H y O, pero no unidos',
            t: T`¿Forma puentes el $\ce{HCHO}$ consigo mismo?`,
            pasos: [
              p('Los dos H están unidos al carbono.', '¿Y el oxígeno?', 'Está unido al carbono con un doble. No tiene ningún H.')
            ],
            cierre: 'No forma puentes entre sus moléculas. Sí con el agua: ella pone el H.'
          },
          error: 'Ver puentes de hidrógeno en cualquier molécula que tenga H.',
          fichas: ['fuerzas-intermoleculares', 'puente-hidrogeno', 'molecula-polar'],
          truco: 'Llama por FON-o: F, O, N.',
          ahora: { q: T`¿Cuáles forman puentes entre sus moléculas: $\ce{NH3}$, $\ce{CH4}$, $\ce{CH3OH}$?`, sol: [T`$\ce{NH3}$: H unido a N. Sí.`, T`$\ce{CH4}$: H unido a C. No. $\ce{CH3OH}$: tiene O–H. Sí.`] }
        },
        {
          t: 'Quién hierve más alto y qué se disuelve',
          para: 'Aquí se junta toda la unidad. Son las preguntas de mayor nivel y tienen un orden fijo.',
          palabras: [['Punto de ebullición', 'la temperatura a la que hierve.'], ['Volátil', 'que se evapora con facilidad.'], ['Disolvente', 'el líquido que disuelve a otra sustancia.']],
          concreto: {
            t: T`$\ce{H2O}$ y $\ce{H2S}$ se parecen. ¿Cuál hierve más alto?`,
            pasos: [
              p(T`$\ce{H2S}$ pesa más: $34$ contra $18$.`, '¿Entonces gana?', 'Ganaría si las dos tuvieran las mismas fuerzas.'),
              p('El agua tiene puentes de hidrógeno.', T`¿El $\ce{H2S}$ no?`, 'No: el azufre no está entre F, O y N.')
            ],
            cierre: T`El agua: $100\,^{\circ}\mathrm{C}$ contra $-60$.`
          },
          metodo: {
            t: 'Iónico, primero. Después puentes. Después número de electrones. La polaridad desempata.',
            pasos: [
              p('¿Hay un compuesto iónico? Es el más alto.', '¿Por qué tanto?', 'Hay que separar iones, no moléculas.'),
              p('¿Alguna tiene puentes y las demás son de tamaño parecido? Gana.', '¿Y si otra es mucho más grande?', 'Puede ganar la grande. Compara electrones.'),
              p('¿Ninguna tiene puentes? Más electrones, más alto.', '¿Cuándo decide la polaridad?', 'Solo cuando los tamaños son parecidos.')
            ],
            conecta: T`Agua y $\ce{H2S}$: decide el puente de hidrógeno.`
          },
          ejemplo2: {
            cambia: 'una es polar y la otra es más grande',
            t: T`¿Cuál hierve más alto: $\ce{CCl4}$ (no polar) o $\ce{CHCl3}$ (polar)?`,
            pasos: [
              p('Ninguna tiene puentes.', '¿Gana la polar?', T`No siempre. El $\ce{CCl4}$ tiene un cloro más en lugar de un H: muchos más electrones.`),
              p(T`$77\,^{\circ}\mathrm{C}$ contra $61$.`, '¿Qué fuerza le dio la ventaja?', 'London, que crece con los electrones.')
            ],
            cierre: T`$\ce{CCl4}$.`
          },
          error: 'Creer que la polar siempre hierve más alto.',
          fichas: ['comparar-ebullicion', 'semejante-disuelve'],
          truco: 'Para disolver: polar con polar, no polar con no polar. El agua es polar.',
          ahora: { q: T`Ordena de menor a mayor ebullición: $\ce{I2}$, $\ce{F2}$, $\ce{Br2}$.`, sol: ['Las tres son no polares: solo London. Deciden los electrones.', T`$\ce{F2} < \ce{Br2} < \ce{I2}$.`] }
        }
      ]
    },

    // ---------- Explicaciones ----------
    expl: {
      'qu34-1': { piden: 'La forma de la molécula.', f: 'geometria-rpecv', metodo: 'Dibuja Lewis, cuenta las regiones del centro y nombra la forma mirando solo los átomos.',
        pasos: [p('Cuenta átomos unidos y pares libres del centro.', '¿Por qué el nombre no incluye los pares libres?', 'No se ven al medir la molécula. Pero sí empujan, y por eso cambian la forma.')],
        truco: 'Dos vecinos: lineal o angular. Tres vecinos: plana o piramidal. Decide el par libre.' },
      'qu34-2': { piden: 'Cuántas regiones rodean al centro.', f: 'contar-regiones', metodo: 'Suma átomos unidos y pares libres del centro. Cada átomo vale uno, aunque el enlace sea doble.',
        pasos: [p('Dibuja Lewis y cuenta.', '¿Por qué un doble cuenta como uno?', 'Sus dos pares están en la misma dirección y empujan juntos.')],
        truco: 'El número de vecinos se lee en la fórmula. Solo faltan los pares libres.' },
      'qu34-3': { piden: 'El nombre de la forma que muestra el modelo.', f: 'geometria-rpecv', metodo: 'Mira cómo quedan los átomos alrededor del centro.',
        pasos: [p('Cuenta los vecinos y mira si están en un plano.', '¿Qué significan las cuñas?', 'La cuña llena sale hacia ti. La rayada se va hacia atrás.')],
        truco: 'Con cuñas, no es plana.' },
      'qu34-4': { piden: 'La forma de las regiones y la forma de los átomos.', f: 'geometria-rpecv', metodo: 'Regiones totales: geometría electrónica. Sin contar los pares libres: geometría molecular.',
        pasos: [p('Cuenta las regiones y después tapa los pares libres.', '¿Cuándo coinciden las dos?', 'Cuando el centro no tiene pares libres.')],
        truco: 'La primera sale del número: 2 lineal, 3 trigonal, 4 tetraédrica, 5 bipiramidal, 6 octaédrica.' },
      'qu34-5': { piden: 'La especie con el ángulo mayor (o menor).', f: 'angulos-pares-libres', metodo: 'Menos regiones, mayor ángulo. Si empatan, menos pares libres, mayor ángulo.',
        pasos: [p('Cuenta regiones y pares libres de cada una.', '¿Cuál manda?', 'Las regiones. Los pares libres solo afinan unos grados.')],
        truco: 'Si hay una lineal, es la mayor. Si hay una octaédrica, la menor.' },
      'qu34-6': { piden: 'Si la molécula es polar, mirando las flechas.', f: 'molecula-polar', metodo: 'Suma las flechas. Si se compensan, no polar.',
        pasos: [p('Mira si las flechas están repartidas parejo.', '¿Qué significa parejo?', 'Que por cada tirón hay otros que lo anulan.')],
        truco: '¿Todas apuntan hacia un mismo lado? Polar.' },
      'qu34-7': { piden: 'La molécula polar (o la no polar).', f: 'molecula-polar', metodo: 'Vecinos iguales y centro sin pares libres: no polar. Con vecinos distintos o pares libres: casi siempre polar.',
        pasos: [p('Revisa cada opción con las dos preguntas.', '¿Cuál es la trampa?', 'Las que tienen enlaces polares que se cancelan.')],
        truco: T`Apréndete las no polares típicas: $\ce{CO2}$, $\ce{BF3}$, $\ce{CH4}$, $\ce{CCl4}$, $\ce{SO3}$, $\ce{SF6}$.` },
      'qu34-8': { piden: 'Los pares libres del centro, sin dibujo.', f: 'metodo-lewis', metodo: 'Total de electrones, menos enlaces, menos los de los átomos de afuera.',
        pasos: [p('Suma los electrones y resta los que ya tienen sitio.', '¿Cuántos necesita cada vecino?', 'Ocho en total. El H, dos.'), p('Divide lo que sobra para 2.', '¿Y si no sobra nada?', 'El centro no tiene pares libres.')],
        truco: 'Atajo para moléculas sin carga: valencia del centro menos los enlaces que forma, dividido para 2.' },
      'qu34-9': { piden: 'Tres datos en cadena: tipo AXE, forma y polaridad.', f: 'molecula-polar', metodo: 'Cada dato sale del anterior. Ve en orden.',
        pasos: [p('Cuenta vecinos (X) y pares libres (E).', '¿Qué dice AX₃E?', 'Tres átomos unidos y un par libre.'), p('Nombra la forma y decide si los tirones se cancelan.', '¿Puedo decidir la polaridad sin la forma?', 'No. El mismo enlace polar se cancela en una forma y en otra no.')],
        truco: 'Con el tipo AXE bien hecho, suele quedar una sola opción.' },
      'qu34-10': { piden: 'Por qué dos fórmulas parecidas tienen formas distintas.', f: 'contar-regiones', metodo: 'Compara los pares libres del centro. Ahí está la diferencia.',
        pasos: [p('Cuenta los pares libres de cada centro.', '¿Por qué la fórmula no lo muestra?', 'Solo escribe átomos. Los pares libres hay que calcularlos.')],
        truco: 'Busca la opción que habla de pares libres del centro y tiene bien el número.' },
      'qu34-11': { piden: 'El ángulo aproximado.', f: 'angulos-pares-libres', metodo: 'Halla el ángulo ideal por las regiones. Con pares libres, baja unos grados.',
        pasos: [p('Cuenta regiones y pares libres.', '¿Cuánto baja?', 'Poco: de 1 a 5 grados. No cambia de 120 a 90.')],
        truco: 'Memoriza tres: CH₄ 109,5°, NH₃ 107°, H₂O 104,5°.' },
      'qu34-12': { piden: 'Los pares libres del centro en especies grandes o con carga.', f: 'metodo-lewis', metodo: 'Cuenta todos los electrones con la carga. Resta los enlaces y los pares de afuera.',
        pasos: [p('Suma y ajusta la carga.', '¿Puede el centro pasar de 8?', 'Sí, si está en la fila 3 o más abajo.'), p('Resta y divide para 2.', '¿Cómo reviso?', 'Suma electrones dibujados: deben ser los del total.')],
        truco: 'Con flúor alrededor: cada uno gasta un electrón del centro. Lo que le quede, entre 2.' },
      'qu34-13': { piden: 'La forma o el ángulo alrededor de un átomo de una molécula larga.', f: 'contar-regiones', metodo: 'Mira solo ese átomo, como si fuera el centro. Cuenta sus regiones.',
        pasos: [p('Ubica el átomo que piden y cuenta vecinos y pares libres.', '¿Los demás átomos importan?', 'No para esta pregunta. Cada centro tiene su propia forma.')],
        truco: 'Carbono con cuatro vecinos: tetraédrico. Con tres: plano. Con dos: lineal. Oxígeno con dos: angular.' },
      'qu34-14': { piden: 'Por qué una es polar y otra no, con la misma forma.', f: 'molecula-polar', metodo: 'Mira los vecinos: si no son todos iguales, los tirones no se cancelan.',
        pasos: [p('Compara los átomos unidos al centro.', '¿La forma no decide?', 'Decide solo si todos los vecinos son iguales.')],
        truco: 'Cambia un vecino y se rompe el empate.' },
      'qu34-15': { piden: 'La causa de que un ángulo sea más pequeño.', f: 'angulos-pares-libres', metodo: 'Busca pares libres en el centro: ocupan más espacio y cierran el ángulo.',
        pasos: [p('Compara los pares libres de las dos.', '¿Por qué ocupan más?', 'Los sujeta un solo núcleo. Los de enlace están estirados entre dos.')],
        truco: 'Descarta las opciones que hablan de masa o de polaridad.' },

      'qu35-1': { piden: 'Qué fuerzas hay entre las moléculas.', f: 'fuerzas-intermoleculares', metodo: 'London siempre. Si es polar, dipolo-dipolo. Si hay H unido a F, O o N, puente.',
        pasos: [p('Haz las tres preguntas en orden.', '¿Puede haber varias a la vez?', 'Sí. El agua tiene las tres.')],
        truco: 'Tacha las opciones sin London y las que nombran un enlace.' },
      'qu35-2': { piden: 'Qué les pasa a las moléculas al hervir.', f: 'fuerzas-intermoleculares', metodo: 'Se separan unas de otras. Cada una queda entera y del mismo tamaño.',
        pasos: [p('Descarta lo que rompa o agrande moléculas.', '¿Qué se vence?', 'Las fuerzas entre moléculas, que son débiles.')],
        truco: 'Cambio de estado: mismas moléculas, más separadas.' },
      'qu35-3': { piden: 'Cuántas sustancias forman puentes consigo mismas.', f: 'puente-hidrogeno', metodo: 'Busca en cada una un H unido directamente a F, O o N.',
        pasos: [p('Revisa sustancia por sustancia.', '¿Cómo lo veo en la fórmula?', 'Los alcoholes terminan en OH. El amoníaco, el agua y el HF también cumplen.')],
        truco: 'H junto a C, Si, S o Cl: no cuenta.' },
      'qu35-4': { piden: 'Por qué dos sustancias están en estados distintos.', f: 'comparar-ebullicion', metodo: 'La que está líquida o sólida se atrae más. Busca qué fuerza lo explica.',
        pasos: [p('Mira qué recuadro es gas y cuál no.', '¿Qué dice eso?', 'En el gas, las atracciones no alcanzan a retener las moléculas.'), p('Compara fuerzas: puentes y número de electrones.', '¿Tienen que ver los enlaces?', 'No. Los enlaces están dentro y siguen enteros en los dos.')],
        truco: 'Tacha las opciones que hablan de enlaces más fuertes.' },
      'qu35-5': { piden: 'La sustancia que hierve más alto (o más bajo).', f: 'comparar-ebullicion', metodo: 'Busca puentes de hidrógeno. Después compara electrones. La polaridad desempata.',
        pasos: [p('Anota las fuerzas de cada una.', '¿Y si ninguna tiene puentes?', 'Decide el número de electrones.'), p('Elige la que más se atrae, o la que menos.', '¿Qué error es común?', 'Usar solo la masa y olvidar los puentes.')],
        truco: T`El $\ce{H2}$ es siempre el más bajo: tiene solo dos electrones.` },
      'qu35-6': { piden: 'Qué se disuelve mejor en un líquido.', f: 'semejante-disuelve', metodo: 'Polar o iónico con polar. No polar con no polar.',
        pasos: [p('Decide si el líquido es polar y busca una opción parecida.', '¿Por qué no se mezclan aceite y agua?', 'Las moléculas de agua se atraen tanto entre sí que dejan fuera a las no polares.')],
        truco: 'En agua: sales, alcoholes y amoníaco. En CCl₄: yodo, grasas y otras no polares.' },
      'qu35-7': { piden: 'Qué son las líneas punteadas del dibujo.', f: 'puente-hidrogeno', metodo: 'Continuas, enlaces dentro. Punteadas, puentes de hidrógeno entre moléculas.',
        pasos: [p('Mira qué átomos une cada punteada.', '¿Qué hace falta para que exista?', 'Un H unido a F, O o N, y un F, O o N con par libre en la vecina.')],
        truco: 'Al hervir desaparecen las punteadas, nunca las continuas.' },
      'qu35-8': { piden: 'Cuántas sustancias tienen fuerzas dipolo-dipolo.', f: 'molecula-polar', metodo: 'Solo las polares. Decide la polaridad de cada una con su forma.',
        pasos: [p('Revisa una por una: ¿se cancelan los tirones?', '¿Cuáles parecen polares y no lo son?', T`$\ce{BeCl2}$, $\ce{BF3}$, $\ce{SO3}$, $\ce{CCl4}$: enlaces polares que se cancelan.`)],
        truco: 'Tacha primero las de vecinos iguales y sin pares libres.' },
      'qu35-9': { piden: 'Cómo se acomoda el agua alrededor de un ion.', f: 'semejante-disuelve', metodo: 'Opuestos se atraen. El O del agua es δ− y sus H son δ+.',
        pasos: [p('Mira el signo del ion y elige el extremo contrario.', '¿El agua se rompe?', 'No. Solo gira hasta quedar bien orientada.')],
        truco: 'Ion positivo, oxígeno hacia él. Ion negativo, hidrógenos hacia él.' },
      'qu35-10': { piden: 'Quién hierve más alto: la polar o la grande.', f: 'comparar-ebullicion', metodo: 'Compara cuántos electrones tiene cada una. Con mucha diferencia, gana la que tiene más.',
        pasos: [p('Cuenta los electrones de las dos.', '¿Por qué más electrones atraen más?', 'La nube es más grande y se deforma con facilidad: London crece.'), p('Compara con los puntos de ebullición reales.', '¿Entonces la polaridad no sirve?', 'Sirve para desempatar entre moléculas de tamaño parecido.')],
        truco: 'Con cuatro cloros o con yodo, casi siempre gana por tamaño.' },
      'qu35-11': { piden: 'Qué punto de ebullición le toca a una sustancia.', f: 'comparar-ebullicion', metodo: 'Ordena las sustancias por sus fuerzas y los números de menor a mayor. Después empareja.',
        pasos: [p('Anota las fuerzas y los electrones de cada una.', '¿Qué separo primero?', 'Las que tienen puentes de hidrógeno.'), p('Ordena de la que menos se atrae a la que más.', '¿Qué hago con las que se parecen?', 'Cuenta electrones.'), p('Empareja con los números ordenados.', '¿Tengo que emparejar todas?', 'No. Con saber el lugar de la que piden alcanza.')],
        truco: 'El más bajo suele ser el H₂. El más alto, el agua o la más pesada.' },
      'qu35-12': { piden: 'Qué par de sustancias forma (o no) puentes entre sí.', f: 'puente-hidrogeno', metodo: 'Una pone el H (unido a F, O o N). La otra pone un F, O o N con par libre.',
        pasos: [p('Busca quién pone el H y quién el par libre.', '¿Tienen que cumplir las dos cosas ambas?', 'No. Alcanza con que entre las dos junten las dos partes.')],
        truco: 'Si ninguna tiene H unido a F, O o N, no hay puente. Eso tacha casi todo.' },
      'qu35-13': { piden: 'El dibujo de una sal disuelta.', f: 'semejante-disuelve', metodo: 'Busca iones sueltos, con su signo y en la proporción de la fórmula.',
        pasos: [p('Escribe en qué iones se separa.', '¿Se separa en átomos?', 'No. Los iones conservan su carga.'), p('Descarta los otros recuadros.', '¿Qué errores muestran?', 'Parejas pegadas, átomos sin carga o la red todavía junta.')],
        truco: 'Sueltos, con signo y bien contados.' },
      'qu35-14': { piden: 'Cuál se evapora más rápido y por qué.', f: 'comparar-ebullicion', metodo: 'El de menor punto de ebullición. Sus moléculas se atraen menos.',
        pasos: [p('Compara las dos temperaturas.', '¿Por qué se evapora sin hervir?', 'Las moléculas más rápidas de la superficie escapan aunque el líquido esté tibio.')],
        truco: 'Revisa la causa: débil ENTRE moléculas, no enlaces débiles.' },
      'qu35-15': { piden: 'Qué es más fuerte: el enlace o la fuerza entre moléculas.', f: 'fuerzas-intermoleculares', metodo: 'El enlace gana siempre, y por mucho.',
        pasos: [p('Compara romper la molécula con separarla de sus vecinas.', '¿Y el puente de hidrógeno?', 'Es fuerte entre las fuerzas, pero unas veinte veces más débil que un enlace.')],
        truco: 'Dentro, fuerte. Entre, débil. Sin excepciones en este nivel.' }
    }
  });
})(window);
